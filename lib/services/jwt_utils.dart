import 'dart:convert';

/// Extracts the `exp` (expiry) claim from a JWT as a Unix timestamp in seconds.
/// Returns null if the token cannot be decoded.
int? getTokenExpiry(String token) {
  final parts = token.split('.');
  if (parts.length != 3) return null;

  try {
    final payload = jsonDecode(_decodeBase64(parts[1]));
    final exp = payload['exp'];
    if (exp is int) return exp;
    if (exp is num) return exp.toInt();
    return null;
  } catch (_) {
    return null;
  }
}

/// Returns true if the token expires within [thresholdMinutes] minutes.
bool isTokenExpiringSoon(String token, {int thresholdMinutes = 5}) {
  final exp = getTokenExpiry(token);
  if (exp == null) return true; // Can't decode — treat as expiring

  final now = DateTime.now().toUtc().millisecondsSinceEpoch ~/ 1000;
  final threshold = now + (thresholdMinutes * 60);
  return exp < threshold;
}

/// Decodes a base64url-encoded string with padding handling.
String _decodeBase64(String input) {
  String normalized = input.replaceAll('-', '+').replaceAll('_', '/');
  while (normalized.length % 4 != 0) {
    normalized += '=';
  }
  return utf8.decode(base64.decode(normalized));
}
