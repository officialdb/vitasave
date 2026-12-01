import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:vitasave/services/api_client.dart';
import 'package:vitasave/services/auth_repository.dart';
import 'package:vitasave/services/wallet_models.dart';

final walletRepositoryProvider = Provider<WalletRepository>((ref) {
  return WalletRepository(ref.read(apiClientProvider));
});

class WalletRepository {
  final ApiClient _client;

  WalletRepository(this._client);

  Future<WalletOverview> getOverview(String token, {String? refreshToken}) async {
    final payload = await _client.getJson(
      '/wallet/overview',
      bearerToken: token,
      refreshToken: refreshToken,
    );
    return WalletOverview.fromJson(payload);
  }

  Future<Wallet> topUp(String token, int amountCents, {String? refreshToken}) async {
    final payload = await _client.postJson(
      '/wallet/topups',
      body: {'amount_cents': amountCents},
      bearerToken: token,
      refreshToken: refreshToken,
    );
    return Wallet.fromJson(payload);
  }
}
