import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:vitasave/services/auth_models.dart';
import 'package:vitasave/services/auth_notifier.dart';
import 'package:vitasave/services/auth_repository.dart';

final kycServiceProvider = Provider<KycService>((ref) {
  return KycService(ref);
});

class KycService {
  final Ref ref;
  KycService(this.ref);

  Future<void> submitTier1(String identityNumber) async {
    final client = ref.read(apiClientProvider);
    final authState = ref.read(authProvider);
    final token = authState.accessToken;
    final refreshToken = authState.refreshToken;

    // The API throws an ApiException if statusCode >= 400
    await client.postJson(
      '/kyc/tier-1',
      body: {'identity_number': identityNumber},
      bearerToken: token,
      refreshToken: refreshToken,
    );

    // The backend auto-verifies Tier 1. Update the local session user so we know they are verified.
    final currentUser = ref.read(authProvider).currentUser;
    if (currentUser != null) {
      final userMap = currentUser.toJson();
      userMap['is_verified'] = true;
      await ref.read(authProvider.notifier).updateCurrentUser(AuthUser.fromJson(userMap));
    }
  }
}
