import 'dart:async';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:vitasave/services/auth_notifier.dart';
import 'package:vitasave/services/biometric_service.dart';
import 'package:vitasave/services/wallet_models.dart';
import 'package:vitasave/services/wallet_repository.dart';

final walletProvider = AsyncNotifierProvider<WalletNotifier, WalletOverview>(() {
  return WalletNotifier();
});

class WalletNotifier extends AsyncNotifier<WalletOverview> {
  @override
  Future<WalletOverview> build() async {
    return _fetchOverview();
  }

  Future<WalletOverview> _fetchOverview() async {
    final authState = ref.read(authProvider);
    final token = authState.accessToken;
    final refreshToken = authState.refreshToken;

    if (token == null) {
      return WalletOverview(
        wallet: Wallet(
          id: '',
          userId: '',
          currencyCode: 'KES',
          availableBalanceCents: 0,
          pendingBalanceCents: 0,
          autosaveEnabled: false,
        ),
        recentTransactions: [],
      );
    }

    final repo = ref.read(walletRepositoryProvider);
    return repo.getOverview(token, refreshToken: refreshToken);
  }

  Future<void> refreshWallet() async {
    state = const AsyncValue.loading();
    state = await AsyncValue.guard(() => _fetchOverview());
  }

  Future<void> topUp(double amount, {bool requireBiometricIfEnabled = true}) async {
    final token = ref.read(authProvider).accessToken;
    if (token == null) {
      throw Exception('Not authenticated');
    }

    // Check if biometric payment approval is required
    if (requireBiometricIfEnabled && await BiometricService.instance.approvePaymentsEnabled()) {
      final authenticated = await BiometricService.instance.authenticate(
        reason: 'Approve wallet top-up of KES ${amount.toStringAsFixed(2)}',
      );
      if (!authenticated) {
        throw Exception('Biometric authentication required for payment');
      }
    }

    // Convert amount to cents
    final int amountCents = (amount * 100).round();

    final repo = ref.read(walletRepositoryProvider);
    await repo.topUp(token, amountCents);

    // Refresh the overview to get updated balances
    await refreshWallet();
  }
}
