import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:vitasave/services/wallet_notifier.dart';
import 'package:vitasave/screens/top_up_screen.dart';
import 'package:vitasave/screens/transaction_history_screen.dart';
import 'package:vitasave/screens/transaction_detail_screen.dart';

class WalletOverviewScreen extends ConsumerWidget {
  const WalletOverviewScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final walletState = ref.watch(walletProvider);
    String formatCurrency(double amount) {
      return '₦${amount.toStringAsFixed(2).replaceAllMapped(RegExp(r'(\d{1,3})(?=(\d{3})+(?!\d))'), (Match m) => '${m[1]},')}';
    }
    // Design System Colors
    const Color surfaceContainerLow = Color(0xFFF3F3FA);
    const Color surfaceVariant = Color(0xFFE2E2E9);
    const Color outlineVariant = Color(0xFFC4C5D7);
    const Color onSurface = Color(0xFF1A1C21);
    const Color onSurfaceVariant = Color(0xFF434655);
    const Color primary = Color(0xFF0030A0);
    const Color onPrimary = Color(0xFFFFFFFF);
    const Color secondaryFixed = Color(0xFFC7F32C);
    const Color error = Color(0xFFBA1A1A);
    const Color statusSuccessBg = Color(0xFFE8F5E9);
    const Color statusSuccessText = Color(0xFF2E7D32);
    const Color statusWarningBg = Color(0xFFFFF8E1);
    const Color statusWarningText = Color(0xFFF57F17);

    return SafeArea(
      child: SingleChildScrollView(

          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // ── Section Header ─────────────────────────────────────────
              Text('Wallet Overview',
                style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w600, color: onSurface)),
              const SizedBox(height: 16),

              // ── Total Balance Card ──────────────────────────────────────
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(20),
                decoration: BoxDecoration(
                  color: surfaceContainerLow,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: outlineVariant, width: 0.5),
                ),
                clipBehavior: Clip.antiAlias,
                child: Stack(
                  children: [
                    Positioned(
                      right: -40, top: -40,
                      child: Container(
                        width: 128, height: 128,
                        decoration: BoxDecoration(
                          color: secondaryFixed.withValues(alpha: 0.2),
                          shape: BoxShape.circle,
                        ),
                      ),
                    ),
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('TOTAL BALANCE',
                          style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: onSurfaceVariant, letterSpacing: 0.88)),
                        const SizedBox(height: 8),
                        walletState.when(
                          data: (data) => Text(
                            formatCurrency(data.wallet.totalBalance),
                            style: GoogleFonts.inter(fontSize: 32, fontWeight: FontWeight.w700, color: onSurface, letterSpacing: -0.64, height: 1.2),
                          ),
                          loading: () => const CircularProgressIndicator(),
                          error: (err, stack) => const Text('Error loading balance'),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 12),

              // ── Available + In-Escrow ───────────────────────────────────
              Row(
                children: [
                  // Available
                  Expanded(
                    child: Container(
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: surfaceContainerLow,
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: outlineVariant, width: 0.5),
                      ),
                      clipBehavior: Clip.antiAlias,
                      child: Stack(
                        children: [
                          Positioned(
                            right: -32, bottom: -32,
                            child: Container(
                              width: 96, height: 96,
                              decoration: BoxDecoration(
                                color: primary.withValues(alpha: 0.08),
                                shape: BoxShape.circle,
                              ),
                            ),
                          ),
                          Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('AVAILABLE',
                                style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: onSurfaceVariant, letterSpacing: 0.88)),
                              const SizedBox(height: 8),
                              walletState.when(
                                data: (data) => Text(
                                  formatCurrency(data.wallet.availableBalance),
                                  style: GoogleFonts.inter(fontSize: 20, fontWeight: FontWeight.w700, color: primary, letterSpacing: -0.4),
                                ),
                                loading: () => const SizedBox.shrink(),
                                error: (err, stack) => const SizedBox.shrink(),
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(width: 12),
                  // In-Escrow
                  Expanded(
                    child: Container(
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: surfaceContainerLow,
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: outlineVariant, width: 0.5),
                      ),
                      clipBehavior: Clip.antiAlias,
                      child: Stack(
                        children: [
                          Positioned(
                            left: -32, bottom: -32,
                            child: Container(
                              width: 96, height: 96,
                              decoration: BoxDecoration(
                                color: error.withValues(alpha: 0.08),
                                shape: BoxShape.circle,
                              ),
                            ),
                          ),
                          Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('IN-ESCROW',
                                style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: onSurfaceVariant, letterSpacing: 0.88)),
                              const SizedBox(height: 8),
                              walletState.when(
                                data: (data) => Text(
                                  formatCurrency(data.wallet.pendingBalance),
                                  style: GoogleFonts.inter(fontSize: 20, fontWeight: FontWeight.w700, color: error, letterSpacing: -0.4),
                                ),
                                loading: () => const SizedBox.shrink(),
                                error: (err, stack) => const SizedBox.shrink(),
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 16),

              // ── Action Buttons ──────────────────────────────────────────
              Row(
                children: [
                  Expanded(
                    child: SizedBox(
                      height: 44,
                      child: ElevatedButton(
                        onPressed: () {
                          Navigator.push(
                            context,
                            MaterialPageRoute(
                              builder: (context) => const TopUpScreen(),
                            ),
                          );
                        },
                        style: ElevatedButton.styleFrom(
                          backgroundColor: primary,
                          foregroundColor: onPrimary,
                          elevation: 0,
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                        ),
                        child: Text('Top-Up',
                          style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
                      ),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: SizedBox(
                      height: 44,
                      child: OutlinedButton(
                        onPressed: () {},
                        style: OutlinedButton.styleFrom(
                          foregroundColor: primary,
                          side: const BorderSide(color: primary, width: 1.5),
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                        ),
                        child: Text('Withdraw',
                          style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 32),

              // ── Recent Transactions ─────────────────────────────────────
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text('Recent Transactions',
                    style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w600, color: onSurface)),
                  GestureDetector(
                    onTap: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(
                          builder: (context) => const TransactionHistoryScreen(),
                        ),
                      );
                    },
                    child: Text('View All',
                      style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500, color: primary)),
                  ),
                ],
              ),
              const SizedBox(height: 12),

              Container(
                decoration: BoxDecoration(
                  color: surfaceContainerLow,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: outlineVariant, width: 0.5),
                ),
                child: Column(
                  children: [
                    _buildTransaction(
                      context: context,
                      icon: Icons.medical_services_outlined,
                      iconColor: primary,
                      iconBg: surfaceVariant,
                      title: 'Dr. Smith Consultation',
                      subtitle: 'Today, 10:30 AM',
                      amount: '-₦150.00',
                      amountColor: onSurface,
                      badge: 'Completed',
                      badgeBg: statusSuccessBg,
                      badgeColor: statusSuccessText,
                      isLast: false,
                      outlineVariant: outlineVariant,
                      onSurface: onSurface,
                      onSurfaceVariant: onSurfaceVariant,
                    ),
                    _buildTransaction(
                      context: context,
                      icon: Icons.account_balance_outlined,
                      iconColor: primary,
                      iconBg: surfaceVariant,
                      title: 'Bank Transfer Top-Up',
                      subtitle: 'Yesterday',
                      amount: '+₦500.00',
                      amountColor: statusSuccessText,
                      badge: 'Completed',
                      badgeBg: statusSuccessBg,
                      badgeColor: statusSuccessText,
                      isLast: false,
                      outlineVariant: outlineVariant,
                      onSurface: onSurface,
                      onSurfaceVariant: onSurfaceVariant,
                    ),
                    _buildTransaction(
                      context: context,
                      icon: Icons.lock_outline,
                      iconColor: error,
                      iconBg: surfaceVariant,
                      title: 'Procedure Escrow',
                      subtitle: 'Oct 12, 2024',
                      amount: '-₦2,250.00',
                      amountColor: error,
                      badge: 'In-Escrow',
                      badgeBg: statusWarningBg,
                      badgeColor: statusWarningText,
                      isLast: true,
                      outlineVariant: outlineVariant,
                      onSurface: onSurface,
                      onSurfaceVariant: onSurfaceVariant,
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      );
  }

  Widget _buildTransaction({
    required BuildContext context,
    required IconData icon,
    required Color iconColor,
    required Color iconBg,
    required String title,
    required String subtitle,
    required String amount,
    required Color amountColor,
    required String badge,
    required Color badgeBg,
    required Color badgeColor,
    required bool isLast,
    required Color outlineVariant,
    required Color onSurface,
    required Color onSurfaceVariant,
  }) {
    return Material(
      color: Colors.transparent,
      child: InkWell(
        onTap: () {
          Navigator.push(
            context,
            MaterialPageRoute(
              builder: (context) => const TransactionDetailScreen(),
            ),
          );
        },
        child: Container(
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(
            border: isLast
                ? null
                : Border(bottom: BorderSide(color: outlineVariant, width: 0.5)),
          ),
      child: Row(
        children: [
          Container(
            width: 40, height: 40,
            decoration: BoxDecoration(color: iconBg, shape: BoxShape.circle),
            child: Icon(icon, color: iconColor, size: 20),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title,
                  style: GoogleFonts.inter(fontSize: 15, fontWeight: FontWeight.w500, color: onSurface)),
                Text(subtitle,
                  style: GoogleFonts.inter(fontSize: 12, color: onSurfaceVariant)),
              ],
            ),
          ),
          Column(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Text(amount,
                style: GoogleFonts.inter(fontSize: 15, fontWeight: FontWeight.w500, color: amountColor)),
              const SizedBox(height: 2),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                decoration: BoxDecoration(
                  color: badgeBg,
                  borderRadius: BorderRadius.circular(99),
                ),
                child: Text(badge,
                  style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w500, color: badgeColor)),
              ),
            ],
          ),
        ],
      ),
    ),
  ),
);
}
}
