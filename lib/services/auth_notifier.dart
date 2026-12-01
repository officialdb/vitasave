import 'dart:async';
import 'dart:convert';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:bcrypt/bcrypt.dart';

import 'package:vitasave/services/auth_state.dart';
import 'package:vitasave/services/auth_models.dart';
import 'package:vitasave/services/auth_repository.dart';
import 'package:vitasave/services/biometric_service.dart';
import 'package:vitasave/services/jwt_utils.dart';

const _accessTokenKey = 'access_token';
const _refreshTokenKey = 'refresh_token';
const _currentUserKey = 'current_user';
const _pinHashKey = 'pin_hash';
const _failedPinAttemptsKey = 'failed_pin_attempts';

class PinVerifyResult {
  final bool isValid;
  final bool isLockedOut;
  final int attemptsRemaining;

  PinVerifyResult({
    required this.isValid,
    required this.isLockedOut,
    required this.attemptsRemaining,
  });
}

final secureStorageProvider = Provider<FlutterSecureStorage>((ref) {
  return const FlutterSecureStorage();
});

// Using an AsyncNotifier because we need to asynchronously initialize from SharedPreferences.
// However, since we want a synchronous state most of the time, a Notifier that starts unloaded is better.
class AuthNotifier extends Notifier<AuthState> {
  late final AuthRepository _repository;
  late final FlutterSecureStorage _secureStorage;

  // Refresh lock: only one refresh runs at a time. Concurrent requests wait on this Completer.
  Completer<Map<String, dynamic>?>? _refreshCompleter;

  @override
  AuthState build() {
    _repository = ref.watch(authRepositoryProvider);
    _secureStorage = ref.watch(secureStorageProvider);

    // Wire up automatic token refresh on the shared ApiClient
    final apiClient = ref.read(apiClientProvider);
    apiClient.onRefreshToken = _handleTokenRefresh;
    apiClient.shouldRefreshToken = _shouldRefreshProactively;

    // Trigger initialization asynchronously
    _initialize();

    return const AuthState();
  }

  /// Returns true if the current access token is expiring soon (within 5 minutes).
  bool _shouldRefreshProactively() {
    final token = state.accessToken;
    if (token == null || token.isEmpty) return false;
    return isTokenExpiringSoon(token, thresholdMinutes: 5);
  }

  Future<Map<String, dynamic>?> _handleTokenRefresh(String refreshToken) async {
    // If a refresh is already in progress, wait for it instead of starting a new one.
    if (_refreshCompleter != null) {
      return _refreshCompleter!.future;
    }

    final completer = Completer<Map<String, dynamic>?>();
    _refreshCompleter = completer;
    try {
      final result = await _repository.refreshToken(refreshToken);
      await _updateTokens(result);
      final newTokens = {
        'access_token': result.accessToken,
        'refresh_token': result.refreshToken,
      };
      completer.complete(newTokens);
      return newTokens;
    } catch (_) {
      // Refresh failed — clear session
      await _clearLocalData();
      state = const AuthState(isLoaded: true);
      completer.complete(null);
      return null;
    } finally {
      _refreshCompleter = null;
    }
  }

  Future<void> _updateTokens(AuthResult result) async {
    await _secureStorage.write(key: _accessTokenKey, value: result.accessToken);
    await _secureStorage.write(key: _refreshTokenKey, value: result.refreshToken);
    state = state.copyWith(
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
      currentUser: result.user,
    );
  }

  Future<void> _initialize() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final accessToken = await _secureStorage.read(key: _accessTokenKey);
      final refreshToken = await _secureStorage.read(key: _refreshTokenKey);
      final hasPinSetup = (await _secureStorage.read(key: _pinHashKey)) != null;

      final userJsonString = prefs.getString(_currentUserKey);
      AuthUser? user;
      if (userJsonString != null) {
        user = AuthUser.fromJson(jsonDecode(userJsonString));
      }

      if (accessToken != null && refreshToken != null && user != null) {
        state = state.copyWith(
          isLoaded: true,
          accessToken: accessToken,
          refreshToken: refreshToken,
          currentUser: user,
          hasPinSetup: hasPinSetup,
        );
      } else {
        await _clearLocalData();
        state = state.copyWith(isLoaded: true);
      }
    } catch (e) {
      await _clearLocalData();
      state = state.copyWith(isLoaded: true);
    }
  }

  Future<void> _clearLocalData() async {
    final prefs = await SharedPreferences.getInstance();
    await _secureStorage.delete(key: _accessTokenKey);
    await _secureStorage.delete(key: _refreshTokenKey);
    await _secureStorage.delete(key: _pinHashKey);
    await prefs.remove(_accessTokenKey);
    await prefs.remove(_refreshTokenKey);
    await prefs.remove(_currentUserKey);
    await prefs.remove(_failedPinAttemptsKey);
  }

  Future<void> _updateLocalData(AuthResult result) async {
    final prefs = await SharedPreferences.getInstance();
    await _secureStorage.write(key: _accessTokenKey, value: result.accessToken);
    await _secureStorage.write(key: _refreshTokenKey, value: result.refreshToken);
    await prefs.setString(_currentUserKey, jsonEncode(result.user.toJson()));

    bool hasPin = state.hasPinSetup;
    if (result.user.pinHash != null && result.user.pinHash!.isNotEmpty) {
      await _secureStorage.write(key: _pinHashKey, value: result.user.pinHash!);
      hasPin = true;
    }

    state = state.copyWith(
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
      currentUser: result.user,
      hasPinSetup: hasPin,
    );
  }

  Future<void> login({required String email, required String password}) async {
    final result = await _repository.login(email: email, password: password);
    await _updateLocalData(result);
  }

  Future<void> register({
    required String fullName,
    required String email,
    required String phoneNumber,
    required String password,
  }) async {
    final result = await _repository.register(
      fullName: fullName,
      email: email,
      phoneNumber: phoneNumber,
      password: password,
    );
    await _updateLocalData(result);
  }

  Future<void> logout() async {
    final refreshToken = state.refreshToken;
    try {
      await _repository.logout(refreshToken: refreshToken);
    } catch (_) {
      // Backend may be unavailable — clear local data anyway
    }
    await _clearLocalData();
    state = const AuthState(isLoaded: true);
  }

  Future<void> deleteAccount() async {
    final refreshToken = state.refreshToken;
    try {
      await _repository.deleteAccount(refreshToken: refreshToken);
    } catch (_) {
      // Backend may be unavailable — proceed with local cleanup
    }
    await _clearLocalData();
    state = const AuthState(isLoaded: true);
  }

  Future<void> updateCurrentUser(AuthUser user) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_currentUserKey, jsonEncode(user.toJson()));
    state = state.copyWith(currentUser: user);
  }

  Future<void> updateProfile({
    String? fullName,
    String? phoneNumber,
    String? pinHash,
  }) async {
    final token = state.accessToken;
    if (token == null) {
      throw Exception('Not authenticated');
    }

    // Check if biometric session confirmation is required
    if (await BiometricService.instance.confirmSessionsEnabled()) {
      final authenticated = await BiometricService.instance.authenticate(
        reason: 'Confirm profile update',
      );
      if (!authenticated) {
        throw Exception('Biometric authentication required');
      }
    }

    final user = await _repository.updateProfile(
      token: token,
      fullName: fullName,
      phoneNumber: phoneNumber,
      pinHash: pinHash,
    );
    await updateCurrentUser(user);
  }

  Future<String> savePin(String pin) async {
    // Check if biometric session confirmation is required
    if (await BiometricService.instance.confirmSessionsEnabled()) {
      final authenticated = await BiometricService.instance.authenticate(
        reason: 'Confirm PIN change',
      );
      if (!authenticated) {
        throw Exception('Biometric authentication required');
      }
    }

    final hash = BCrypt.hashpw(pin, BCrypt.gensalt());
    await _secureStorage.write(key: _pinHashKey, value: hash);
    state = state.copyWith(hasPinSetup: true);
    return hash;
  }

  Future<PinVerifyResult> verifyPin(String pin) async {
    final hash = await _secureStorage.read(key: _pinHashKey);
    if (hash == null || hash.isEmpty) {
      return PinVerifyResult(isValid: false, isLockedOut: false, attemptsRemaining: 5);
    }
    
    bool isValid = false;
    try {
      isValid = BCrypt.checkpw(pin, hash);
    } catch (_) {}

    final prefs = await SharedPreferences.getInstance();
    int failedAttempts = prefs.getInt(_failedPinAttemptsKey) ?? 0;

    if (isValid) {
      await prefs.remove(_failedPinAttemptsKey);
      return PinVerifyResult(isValid: true, isLockedOut: false, attemptsRemaining: 5);
    } else {
      failedAttempts++;
      if (failedAttempts >= 5) {
        await logout(); // Using our new logout method clears everything
        return PinVerifyResult(isValid: false, isLockedOut: true, attemptsRemaining: 0);
      } else {
        await prefs.setInt(_failedPinAttemptsKey, failedAttempts);
        return PinVerifyResult(isValid: false, isLockedOut: false, attemptsRemaining: 5 - failedAttempts);
      }
    }
  }
}

final authProvider = NotifierProvider<AuthNotifier, AuthState>(() {
  return AuthNotifier();
});
