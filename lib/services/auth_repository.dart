import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:vitasave/services/api_client.dart';
import 'package:vitasave/services/auth_models.dart';

final apiClientProvider = Provider<ApiClient>((ref) {
  return ApiClient();
});

final authRepositoryProvider = Provider<AuthRepository>((ref) {
  return AuthRepository(ref.read(apiClientProvider));
});

class AuthRepository {
  final ApiClient _client;

  AuthRepository(this._client);

  Future<AuthResult> register({
    required String fullName,
    required String email,
    required String phoneNumber,
    required String password,
  }) async {
    final payload = await _client.postJson(
      '/auth/register',
      body: {
        'full_name': fullName,
        'email': email,
        'phone_number': phoneNumber,
        'password': password,
      },
    );
    return AuthResult.fromJson(payload);
  }

  Future<AuthResult> login({
    required String email,
    required String password,
  }) async {
    final payload = await _client.postJson(
      '/auth/login',
      body: {
        'email': email,
        'password': password,
      },
    );
    return AuthResult.fromJson(payload);
  }

  Future<AuthResult> refreshToken(String refreshToken) async {
    final payload = await _client.postJson(
      '/auth/refresh',
      body: {'refresh_token': refreshToken},
    );
    return AuthResult.fromJson(payload);
  }

  Future<void> logout({String? refreshToken}) async {
    await _client.postJson(
      '/auth/logout',
      body: {'refresh_token': refreshToken},
    );
  }

  Future<void> deleteAccount({String? refreshToken}) async {
    await _client.deleteJson(
      '/users/me',
      refreshToken: refreshToken,
    );
  }

  Future<AuthUser> fetchCurrentUser(String token) async {
    final payload = await _client.getJson(
      '/users/me',
      bearerToken: token,
    );
    return AuthUser.fromJson(payload);
  }

  Future<AuthUser> updateProfile({
    required String token,
    String? fullName,
    String? phoneNumber,
    String? pinHash,
  }) async {
    final Map<String, dynamic> body = {};
    if (fullName != null) body['full_name'] = fullName;
    if (phoneNumber != null) body['phone_number'] = phoneNumber;
    if (pinHash != null) body['pin_hash'] = pinHash;

    final payload = await _client.patchJson(
      '/users/me',
      body: body,
      bearerToken: token,
    );
    return AuthUser.fromJson(payload);
  }
}
