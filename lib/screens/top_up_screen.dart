import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:vitasave/screens/top_up_success_screen.dart';
import 'package:vitasave/screens/pin_authorization_sheet.dart';
import 'package:vitasave/services/wallet_notifier.dart';

class TopUpScreen extends ConsumerStatefulWidget {
  const TopUpScreen({super.key});

  @override
  ConsumerState<TopUpScreen> createState() => _TopUpScreenState();
}

class _TopUpScreenState extends ConsumerState<TopUpScreen> {
  final TextEditingController _amountController = TextEditingController(text: '10,000');
  String _selectedPaymentMethod = 'card'; // 'card' or 'transfer'
  
  // Design System Colors
  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _statusInfoBg = Color(0xFFE6EEFF);

  @override
  void dispose() {
    _amountController.dispose();
    super.dispose();
  }

  void _setAmount(String amount) {
    setState(() {
      _amountController.text = amount;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: _surface,
      appBar: AppBar(
        backgroundColor: _surface,
        elevation: 0,
        scrolledUnderElevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: _onSurfaceVariant),
          onPressed: () => Navigator.of(context).pop(),
        ),
        title: Text(
          'Top-Up',
          style: GoogleFonts.inter(
            fontSize: 18,
            fontWeight: FontWeight.w600,
            color: _primary,
            letterSpacing: -0.48,
          ),
        ),
        centerTitle: true,
      ),
      body: SafeArea(
        child: Stack(
          children: [
            SingleChildScrollView(
              padding: const EdgeInsets.fromLTRB(24, 24, 24, 100),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.center,
                children: [
                  // ── Amount Entry Section ──────────────────────────────────
                  Text('ENTER AMOUNT',
                    style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: _onSurfaceVariant, letterSpacing: 0.88)),
                  const SizedBox(height: 16),
                  
                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Padding(
                        padding: const EdgeInsets.only(top: 8.0),
                        child: Text('₦', style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700, color: _onSurfaceVariant)),
                      ),
                      const SizedBox(width: 4),
                      IntrinsicWidth(
                        child: TextField(
                          controller: _amountController,
                          keyboardType: TextInputType.number,
                          textAlign: TextAlign.center,
                          style: GoogleFonts.inter(fontSize: 48, fontWeight: FontWeight.w700, color: _onSurface, height: 1.1),
                          decoration: const InputDecoration(
                            border: InputBorder.none,
                            isDense: true,
                            contentPadding: EdgeInsets.zero,
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 24),

                  // ── Quick Amount Chips ────────────────────────────────────
                  Row(
                    children: [
                      _buildQuickAmountChip('5,000'),
                      const SizedBox(width: 12),
                      _buildQuickAmountChip('10,000'),
                      const SizedBox(width: 12),
                      _buildQuickAmountChip('20,000'),
                    ],
                  ),
                  const SizedBox(height: 32),
                  
                  Divider(color: _outlineVariant, thickness: 0.5),
                  const SizedBox(height: 24),

                  // ── Payment Method Section ────────────────────────────────
                  Align(
                    alignment: Alignment.centerLeft,
                    child: Text('Payment Method',
                      style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w600, color: _onSurface)),
                  ),
                  const SizedBox(height: 16),
                  
                  _buildPaymentMethodOption(
                    id: 'card',
                    icon: Icons.credit_card,
                    title: 'Bank Card',
                    subtitle: 'Instant funding via Paystack',
                  ),
                  const SizedBox(height: 12),
                  _buildPaymentMethodOption(
                    id: 'transfer',
                    icon: Icons.account_balance,
                    title: 'Bank Transfer',
                    subtitle: 'Takes 1-3 minutes to reflect',
                  ),
                  const SizedBox(height: 32),

                  // ── Information Callout ───────────────────────────────────
                  Container(
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: _statusInfoBg,
                      borderRadius: BorderRadius.circular(8),
                      border: Border.all(color: _primary.withValues(alpha: 0.2), width: 0.5),
                    ),
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Icon(Icons.info_outline, color: _primary, size: 18),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Text(
                            'Your funds are held securely. Deposits are free, standard network fees may apply depending on your bank.',
                            style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant, height: 1.5),
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            
            // ── Fixed Bottom Action Area ────────────────────────────────────
            Positioned(
              left: 0, right: 0, bottom: 0,
              child: Container(
                padding: const EdgeInsets.all(24),
                decoration: BoxDecoration(
                  color: _surface.withValues(alpha: 0.9),
                  border: Border(top: BorderSide(color: _outlineVariant, width: 0.5)),
                ),
                child: SizedBox(
                  height: 48,
                  child: ElevatedButton(
                    onPressed: _handleContinue,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: _primary,
                      foregroundColor: _onPrimary,
                      elevation: 0,
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Text('Continue', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
                        const SizedBox(width: 8),
                        const Icon(Icons.arrow_forward, size: 18),
                      ],
                    ),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildQuickAmountChip(String amount) {
    bool isSelected = _amountController.text == amount;
    return Expanded(
      child: GestureDetector(
        onTap: () => _setAmount(amount),
        child: Container(
          padding: const EdgeInsets.symmetric(vertical: 12),
          decoration: BoxDecoration(
            color: isSelected ? _primary.withValues(alpha: 0.05) : _surface,
            borderRadius: BorderRadius.circular(8),
            border: Border.all(
              color: isSelected ? _primary : _outlineVariant,
              width: isSelected ? 1.5 : 0.5,
            ),
          ),
          child: Center(
            child: Text(
              '₦$amount',
              style: GoogleFonts.inter(
                fontSize: 14,
                fontWeight: FontWeight.w500,
                color: isSelected ? _primary : _onSurface,
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildPaymentMethodOption({
    required String id,
    required IconData icon,
    required String title,
    required String subtitle,
  }) {
    bool isSelected = _selectedPaymentMethod == id;
    return GestureDetector(
      onTap: () {
        setState(() {
          _selectedPaymentMethod = id;
        });
      },
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: isSelected ? _primary.withValues(alpha: 0.05) : _surfaceContainerLowest,
          borderRadius: BorderRadius.circular(8),
          border: Border.all(
            color: isSelected ? _primary : _outlineVariant,
            width: isSelected ? 1.5 : 0.5,
          ),
        ),
        child: Row(
          children: [
            Container(
              width: 20, height: 20,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                border: Border.all(
                  color: isSelected ? _primary : _outlineVariant,
                  width: 1.5,
                ),
              ),
              child: isSelected
                  ? Center(
                      child: Container(
                        width: 10, height: 10,
                        decoration: const BoxDecoration(
                          color: _primary,
                          shape: BoxShape.circle,
                        ),
                      ),
                    )
                  : null,
            ),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(title, style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500, color: _onSurface)),
                  Text(subtitle, style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant)),
                ],
              ),
            ),
            Icon(icon, color: isSelected ? _primary : _onSurfaceVariant),
          ],
        ),
      ),
    );
  }
  void _handleContinue() {
    if (_selectedPaymentMethod == 'transfer') {
      _showBankTransferSheet(context);
    } else {
      _showCardSelectionSheet(context);
    }
  }

  Future<void> _processTopUp(BuildContext context) async {
    final amountString = _amountController.text.replaceAll(',', '');
    final amount = double.tryParse(amountString);
    if (amount == null || amount <= 0) return;

    // 1. Prompt for PIN
    final authorized = await PinAuthorizationSheet.show(
      context,
      actionDescription: 'Authorize top-up of ₦${_amountController.text}',
    );

    if (authorized == true) {
      // 2. Call backend
      if (!context.mounted) return;
      
      try {
        // Show loading indicator
        showDialog(
          context: context,
          barrierDismissible: false,
          builder: (_) => const Center(child: CircularProgressIndicator()),
        );

        await ref.read(walletProvider.notifier).topUp(amount);

        if (!context.mounted) return;
        Navigator.pop(context); // pop loading
        Navigator.pop(context); // pop bottom sheet
        Navigator.pushReplacement(context, MaterialPageRoute(builder: (_) => const TopUpSuccessScreen()));
      } catch (e) {
        if (!context.mounted) return;
        Navigator.pop(context); // pop loading
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Top-up failed: $e')),
        );
      }
    }
  }

  void _showBankTransferSheet(BuildContext context) {
    showModalBottomSheet(
      context: context,
      backgroundColor: _surface,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(20))),
      builder: (_) => Padding(
        padding: const EdgeInsets.fromLTRB(24, 16, 24, 32),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Center(
              child: Container(
                width: 40, height: 4,
                decoration: BoxDecoration(color: _outlineVariant, borderRadius: BorderRadius.circular(2)),
              ),
            ),
            const SizedBox(height: 20),
            Text('Bank Transfer', style: GoogleFonts.inter(fontSize: 20, fontWeight: FontWeight.w700, color: _onSurface)),
            const SizedBox(height: 8),
            Text('Please transfer exactly ₦${_amountController.text} to the account below.', style: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant)),
            const SizedBox(height: 24),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: _surfaceContainerLowest,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: _outlineVariant, width: 0.5),
              ),
              child: Column(
                children: [
                  _buildTransferDetailRow('Bank Name', 'Wema Bank'),
                  const Divider(height: 24),
                  _buildTransferDetailRow('Account Number', '0123456789', trailingIcon: Icons.copy),
                  const Divider(height: 24),
                  _buildTransferDetailRow('Account Name', 'VitaSave / Sarah Doe'),
                ],
              ),
            ),
            const SizedBox(height: 32),
            SizedBox(
              width: double.infinity,
              height: 48,
              child: ElevatedButton(
                onPressed: () => _processTopUp(context),
                style: ElevatedButton.styleFrom(
                  backgroundColor: _primary,
                  foregroundColor: _onPrimary,
                  elevation: 0,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                ),
                child: Text("I've made the transfer", style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildTransferDetailRow(String label, String value, {IconData? trailingIcon}) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Text(label, style: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant)),
        Row(
          children: [
            Text(value, style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600, color: _onSurface)),
            if (trailingIcon != null) ...[
              const SizedBox(width: 8),
              Icon(trailingIcon, size: 16, color: _primary),
            ]
          ],
        ),
      ],
    );
  }

  void _showCardSelectionSheet(BuildContext context) {
    showModalBottomSheet(
      context: context,
      backgroundColor: _surface,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(20))),
      builder: (_) => Padding(
        padding: const EdgeInsets.fromLTRB(24, 16, 24, 32),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Center(
              child: Container(
                width: 40, height: 4,
                decoration: BoxDecoration(color: _outlineVariant, borderRadius: BorderRadius.circular(2)),
              ),
            ),
            const SizedBox(height: 20),
            Text('Select Payment Card', style: GoogleFonts.inter(fontSize: 20, fontWeight: FontWeight.w700, color: _onSurface)),
            const SizedBox(height: 24),
            _buildCardTile('Guaranty Trust Bank', '•••• 4592', true),
            const SizedBox(height: 12),
            _buildCardTile('Zenith Bank', '•••• 1234', false),
            const SizedBox(height: 16),
            InkWell(
              onTap: () {},
              child: Row(
                children: [
                  Container(
                    width: 40, height: 40,
                    decoration: BoxDecoration(
                      color: _primary.withValues(alpha: 0.1),
                      shape: BoxShape.circle,
                    ),
                    child: const Icon(Icons.add, color: _primary),
                  ),
                  const SizedBox(width: 16),
                  Text('Add a new card', style: GoogleFonts.inter(fontSize: 15, fontWeight: FontWeight.w500, color: _primary)),
                ],
              ),
            ),
            const SizedBox(height: 32),
            SizedBox(
              width: double.infinity,
              height: 48,
              child: ElevatedButton(
                onPressed: () => _processTopUp(context),
                style: ElevatedButton.styleFrom(
                  backgroundColor: _primary,
                  foregroundColor: _onPrimary,
                  elevation: 0,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                ),
                child: Text('Pay ₦${_amountController.text}', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildCardTile(String bank, String mask, bool isSelected) {
    return GestureDetector(
      onTap: () {}, // For demo purposes
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: isSelected ? _primary.withValues(alpha: 0.05) : _surfaceContainerLowest,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: isSelected ? _primary : _outlineVariant, width: isSelected ? 1.5 : 0.5),
        ),
        child: Row(
          children: [
            const Icon(Icons.credit_card, color: _onSurfaceVariant),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(bank, style: GoogleFonts.inter(fontSize: 15, fontWeight: FontWeight.w500, color: _onSurface)),
                  Text(mask, style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant)),
                ],
              ),
            ),
            if (isSelected) const Icon(Icons.check_circle, color: _primary),
          ],
        ),
      ),
    );
  }
}
