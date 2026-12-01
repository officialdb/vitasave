import 'package:vitasave/services/auth_models.dart';

class AuthState {
  final bool isLoaded;
  final AuthUser? currentUser;
  final String? accessToken;
  final String? refreshToken;
  final bool hasPinSetup;

  const AuthState({
    this.isLoaded = false,
    this.currentUser,
    this.accessToken,
    this.refreshToken,
    this.hasPinSetup = false,
  });

  bool get isAuthenticated => accessToken != null && currentUser != null;

  AuthState copyWith({
    bool? isLoaded,
    AuthUser? currentUser,
    String? accessToken,
    String? refreshToken,
    bool? hasPinSetup,
  }) {
    return AuthState(
      isLoaded: isLoaded ?? this.isLoaded,
      currentUser: currentUser ?? this.currentUser,
      accessToken: accessToken ?? this.accessToken,
      refreshToken: refreshToken ?? this.refreshToken,
      hasPinSetup: hasPinSetup ?? this.hasPinSetup,
    );
  }
}
