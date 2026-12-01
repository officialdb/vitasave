class Wallet {
  final String id;
  final String userId;
  final String currencyCode;
  final int availableBalanceCents;
  final int pendingBalanceCents;
  final bool autosaveEnabled;

  Wallet({
    required this.id,
    required this.userId,
    required this.currencyCode,
    required this.availableBalanceCents,
    required this.pendingBalanceCents,
    required this.autosaveEnabled,
  });

  factory Wallet.fromJson(Map<String, dynamic> json) {
    return Wallet(
      id: json['id'] as String,
      userId: json['user_id'] as String,
      currencyCode: json['currency_code'] as String,
      availableBalanceCents: json['available_balance_cents'] as int,
      pendingBalanceCents: json['pending_balance_cents'] as int,
      autosaveEnabled: json['autosave_enabled'] as bool,
    );
  }

  double get availableBalance => availableBalanceCents / 100.0;
  double get pendingBalance => pendingBalanceCents / 100.0;
  double get totalBalance => availableBalance + pendingBalance;
}

class Transaction {
  // A simple mock for now since the backend doesn't have full transaction models yet
  final String id;
  final String title;
  final String type;
  final int amountCents;
  final DateTime date;

  Transaction({
    required this.id,
    required this.title,
    required this.type,
    required this.amountCents,
    required this.date,
  });

  factory Transaction.fromJson(Map<String, dynamic> json) {
    return Transaction(
      id: json['id'] as String? ?? '',
      title: json['title'] as String? ?? 'Unknown',
      type: json['type'] as String? ?? 'unknown',
      amountCents: json['amount_cents'] as int? ?? 0,
      date: json['date'] != null ? DateTime.parse(json['date'] as String) : DateTime.now(),
    );
  }

  double get amount => amountCents / 100.0;
}

class WalletOverview {
  final Wallet wallet;
  final List<Transaction> recentTransactions;

  WalletOverview({
    required this.wallet,
    required this.recentTransactions,
  });

  factory WalletOverview.fromJson(Map<String, dynamic> json) {
    return WalletOverview(
      wallet: Wallet.fromJson(json['wallet'] as Map<String, dynamic>),
      recentTransactions: (json['recent_transactions'] as List<dynamic>?)
              ?.map((e) => Transaction.fromJson(e as Map<String, dynamic>))
              .toList() ??
          [],
    );
  }
}
