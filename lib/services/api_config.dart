class ApiConfig {
  // 10.0.2.2 = Android emulator alias for host's localhost
  // For physical device testing, use your machine's local network IP.
  // Run `hostname -I` on your dev machine to find the correct IP.
  static const String baseUrl = String.fromEnvironment(
    'VITASAVE_API_BASE_URL',
    defaultValue: 'http://10.145.204.123:8001/api/v1',
  );
}

