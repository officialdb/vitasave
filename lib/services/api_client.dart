import 'dart:convert';
import 'dart:io';

import 'api_config.dart';

typedef RefreshTokenCallback = Future<Map<String, dynamic>?> Function(
  String refreshToken,
);

typedef ShouldRefreshCallback = bool Function();

class ApiException implements Exception {
  ApiException(this.message, {this.statusCode});

  final String message;
  final int? statusCode;

  @override
  String toString() {
    if (statusCode == null) {
      return message;
    }
    return 'ApiException($statusCode): $message';
  }
}

class ApiClient {
  ApiClient({HttpClient? client}) : _client = client ?? HttpClient();

  final HttpClient _client;
  RefreshTokenCallback? onRefreshToken;
  ShouldRefreshCallback? shouldRefreshToken;

  Future<Map<String, dynamic>> getJson(
    String path, {
    String? bearerToken,
    String? refreshToken,
  }) {
    return _sendJsonWithRetry(
      'GET',
      path,
      bearerToken: bearerToken,
      refreshToken: refreshToken,
    );
  }

  Future<Map<String, dynamic>> postJson(
    String path, {
    Map<String, dynamic>? body,
    String? bearerToken,
    String? refreshToken,
  }) {
    return _sendJsonWithRetry(
      'POST',
      path,
      body: body,
      bearerToken: bearerToken,
      refreshToken: refreshToken,
    );
  }

  Future<Map<String, dynamic>> patchJson(
    String path, {
    Map<String, dynamic>? body,
    String? bearerToken,
    String? refreshToken,
  }) {
    return _sendJsonWithRetry(
      'PATCH',
      path,
      body: body,
      bearerToken: bearerToken,
      refreshToken: refreshToken,
    );
  }

  Future<Map<String, dynamic>> deleteJson(
    String path, {
    String? bearerToken,
    String? refreshToken,
  }) {
    return _sendJsonWithRetry(
      'DELETE',
      path,
      bearerToken: bearerToken,
      refreshToken: refreshToken,
    );
  }

  Future<Map<String, dynamic>> _sendJson(
    String method,
    String path, {
    Map<String, dynamic>? body,
    String? bearerToken,
  }) async {
    final uri = Uri.parse('${ApiConfig.baseUrl}$path');
    final request = await _client.openUrl(method, uri);
    request.headers.set(HttpHeaders.acceptHeader, 'application/json');
    request.headers.set(HttpHeaders.contentTypeHeader, 'application/json');
    if (bearerToken != null && bearerToken.isNotEmpty) {
      request.headers.set(HttpHeaders.authorizationHeader, 'Bearer $bearerToken');
    }
    if (body != null) {
      request.write(jsonEncode(body));
    }

    final response = await request.close();
    final responseText = await response.transform(utf8.decoder).join();
    final dynamic decoded = responseText.isEmpty ? <String, dynamic>{} : jsonDecode(responseText);

    if (response.statusCode >= 400) {
      final message = decoded is Map<String, dynamic>
          ? (decoded['detail'] ?? decoded['message'] ?? response.reasonPhrase)
          : response.reasonPhrase;
      throw ApiException(message.toString(), statusCode: response.statusCode);
    }

    if (decoded is Map<String, dynamic>) {
      return decoded;
    }

    throw ApiException('Unexpected response format', statusCode: response.statusCode);
  }

  Future<Map<String, dynamic>> _sendJsonWithRetry(
    String method,
    String path, {
    Map<String, dynamic>? body,
    String? bearerToken,
    String? refreshToken,
  }) async {
    // Proactive refresh: check if token is expiring soon before sending the request
    if (bearerToken != null &&
        refreshToken != null &&
        refreshToken.isNotEmpty &&
        onRefreshToken != null &&
        shouldRefreshToken != null &&
        shouldRefreshToken!()) {
      final newTokens = await onRefreshToken!(refreshToken);
      if (newTokens != null) {
        bearerToken = newTokens['access_token'] as String?;
      }
    }

    try {
      return await _sendJson(
        method,
        path,
        body: body,
        bearerToken: bearerToken,
      );
    } on ApiException catch (e) {
      // Reactive refresh: if we got a 401 and haven't already refreshed, try now
      if (e.statusCode != 401 ||
          refreshToken == null ||
          refreshToken.isEmpty ||
          onRefreshToken == null) {
        rethrow;
      }

      final newTokens = await onRefreshToken!(refreshToken);
      if (newTokens == null) {
        throw ApiException('Token refresh failed', statusCode: 401);
      }

      return await _sendJson(
        method,
        path,
        body: body,
        bearerToken: newTokens['access_token'] as String?,
      );
    }
  }
}

