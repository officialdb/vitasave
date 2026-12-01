import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/wallet_overview_screen.dart';

class NotificationDetailScreen extends StatelessWidget {
  const NotificationDetailScreen({super.key});

  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _surfaceContainerLow = Color(0xFFF3F3FA);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _statusSuccessBg = Color(0xFFE8F5E9);
  static const Color _statusSuccessText = Color(0xFF2E7D32);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: _surface,
      appBar: AppBar(
        backgroundColor: _surface,
        elevation: 0,
        scrolledUnderElevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: _primary),
          onPressed: () => Navigator.of(context).pop(),
        ),
        title: Text('Notification Detail', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _primary)),
        centerTitle: true,
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(0.5),
          child: Container(color: _outlineVariant, height: 0.5),
        ),
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(24, 24, 24, 32),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Container(
                padding: const EdgeInsets.all(24),
                decoration: BoxDecoration(
                  color: _surfaceContainerLowest,
                  borderRadius: BorderRadius.circular(20),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                ),
                child: Column(
                  children: [
                    Container(
                      width: 80,
                      height: 80,
                      decoration: const BoxDecoration(color: _statusSuccessBg, shape: BoxShape.circle),
                      child: const Icon(Icons.account_balance_wallet, color: _statusSuccessText, size: 42),
                    ),
                    const SizedBox(height: 18),
                    Text('Deposit Successful', textAlign: TextAlign.center, style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700, color: _onSurface)),
                    const SizedBox(height: 6),
                    Text(
                      'Your wallet top-up has been completed and is now available for use.',
                      textAlign: TextAlign.center,
                      style: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant, height: 1.45),
                    ),
                    const SizedBox(height: 20),
                    Container(
                      width: double.infinity,
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: _surfaceContainerLow,
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: _outlineVariant, width: 0.5),
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text('Amount Added', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: _onSurfaceVariant, letterSpacing: 0.88)),
                          const SizedBox(height: 6),
                          Text('+₦1,250.00', style: GoogleFonts.inter(fontSize: 28, fontWeight: FontWeight.w700, color: _statusSuccessText)),
                        ],
                      ),
                    ),
                    const SizedBox(height: 16),
                    _DetailRow(label: 'Transaction ID', value: 'TXN-9824-HSA'),
                    _DetailRow(label: 'Source', value: 'Visa Card •••• 4201'),
                    _DetailRow(label: 'Destination', value: 'VitaSave Wallet'),
                    _DetailRow(label: 'Status', value: 'Completed', valueColor: _statusSuccessText, valueBg: _statusSuccessBg),
                  ],
                ),
              ),
              const SizedBox(height: 20),
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: _surfaceContainerLowest,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                ),
                child: Text(
                  'This confirmation was sent so you can keep a record of the deposit. You can also review the balance in your wallet at any time.',
                  style: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant, height: 1.6),
                ),
              ),
              const SizedBox(height: 24),
              SizedBox(
                height: 48,
                child: ElevatedButton(
                  onPressed: () {
                    Navigator.push(context, MaterialPageRoute(builder: (_) => const WalletOverviewScreen()));
                  },
                  style: ElevatedButton.styleFrom(
                    backgroundColor: _primary,
                    foregroundColor: _onPrimary,
                    elevation: 0,
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                  ),
                  child: Text('View Wallet', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                ),
              ),
              const SizedBox(height: 12),
              SizedBox(
                height: 48,
                child: OutlinedButton(
                  onPressed: () {
                    ScaffoldMessenger.of(context).showSnackBar(
                      SnackBar(content: Text('Receipt download is not connected yet', style: GoogleFonts.inter(fontSize: 14)), behavior: SnackBarBehavior.floating),
                    );
                  },
                  style: OutlinedButton.styleFrom(
                    foregroundColor: _primary,
                    side: const BorderSide(color: _primary, width: 1.5),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                  ),
                  child: Text('Download Receipt', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _DetailRow extends StatelessWidget {
  final String label;
  final String value;
  final Color? valueColor;
  final Color? valueBg;

  const _DetailRow({required this.label, required this.value, this.valueColor, this.valueBg});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(vertical: 12),
      decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: Color(0xFFC4C5D7), width: 0.5))),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: GoogleFonts.inter(fontSize: 14, color: const Color(0xFF434655))),
          if (valueBg != null)
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
              decoration: BoxDecoration(
                color: valueBg,
                borderRadius: BorderRadius.circular(999),
                border: Border.all(color: (valueColor ?? const Color(0xFF2E7D32)).withValues(alpha: 0.2), width: 0.5),
              ),
              child: Text(value, style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: valueColor ?? const Color(0xFF2E7D32))),
            )
          else
            Flexible(
              child: Text(value, textAlign: TextAlign.end, style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600, color: valueColor ?? const Color(0xFF1A1C21))),
            ),
        ],
      ),
    );
  }
}
