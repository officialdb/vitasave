import 'package:local_auth/local_auth.dart';
import 'package:shared_preferences/shared_preferences.dart';

class BiometricService {
  BiometricService._();

  static final BiometricService instance = BiometricService._();

  static const String _appUnlockEnabledKey = 'biometrics_app_unlock_enabled';
  static const String _approvePaymentsEnabledKey = 'biometrics_approve_payments_enabled';
  static const String _confirmSessionsEnabledKey = 'biometrics_confirm_sessions_enabled';
  final LocalAuthentication _auth = LocalAuthentication();

  Future<bool> isAvailable() async {
    final deviceSupported = await _auth.isDeviceSupported();
    final canCheck = await _auth.canCheckBiometrics;
    return deviceSupported && canCheck;
  }

  Future<List<BiometricType>> availableBiometrics() async {
    try {
      return await _auth.getAvailableBiometrics();
    } catch (_) {
      return const <BiometricType>[];
    }
  }

  Future<bool> isEnabled() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getBool(_appUnlockEnabledKey) ?? false;
  }

  Future<void> setEnabled(bool enabled) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(_appUnlockEnabledKey, enabled);
  }

  Future<bool> approvePaymentsEnabled() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getBool(_approvePaymentsEnabledKey) ?? false;
  }

  Future<void> setApprovePaymentsEnabled(bool enabled) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(_approvePaymentsEnabledKey, enabled);
  }

  Future<bool> confirmSessionsEnabled() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getBool(_confirmSessionsEnabledKey) ?? false;
  }

  Future<void> setConfirmSessionsEnabled(bool enabled) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(_confirmSessionsEnabledKey, enabled);
  }

  String faceOrFingerprintLabel(List<BiometricType> biometrics) {
    if (biometrics.contains(BiometricType.face)) {
      return 'Face ID';
    }
    if (biometrics.contains(BiometricType.strong) || biometrics.contains(BiometricType.fingerprint)) {
      return 'Fingerprint';
    }
    if (biometrics.isNotEmpty) {
      return 'Biometric';
    }
    return 'Biometric';
  }

  Future<bool> authenticate({
    required String reason,
    bool biometricOnly = true,
  }) async {
    try {
      return await _auth.authenticate(
        localizedReason: reason,
        options: AuthenticationOptions(
          biometricOnly: biometricOnly,
          stickyAuth: true,
          useErrorDialogs: true,
        ),
      );
    } catch (_) {
      return false;
    }
  }
}
