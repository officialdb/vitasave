import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class TransactionDetailScreen extends StatelessWidget {
  const TransactionDetailScreen({super.key});

  @override
  Widget build(BuildContext context) {
    // Design System Colors
    const Color surface = Color(0xFFF9F9FF);
    const Color surfaceContainerLowest = Color(0xFFFFFFFF);
    const Color surfaceContainerLow = Color(0xFFF3F3FA);
    const Color outlineVariant = Color(0xFFC4C5D7);
    const Color onSurface = Color(0xFF1A1C21);
    const Color onSurfaceVariant = Color(0xFF434655);
    const Color primary = Color(0xFF0030A0);
    const Color onPrimary = Color(0xFFFFFFFF);
    const Color statusSuccessBg = Color(0xFFE8F5E9);
    const Color statusSuccessText = Color(0xFF2E7D32);

    return Scaffold(
      backgroundColor: surface,
      appBar: AppBar(
        backgroundColor: surface,
        elevation: 0,
        scrolledUnderElevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: primary),
          onPressed: () => Navigator.of(context).pop(),
        ),
        title: Text(
          'Transaction Detail',
          style: GoogleFonts.inter(
            fontSize: 18,
            fontWeight: FontWeight.w700,
            color: primary,
            letterSpacing: -0.48,
          ),
        ),
        centerTitle: true,
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(0.5),
          child: Container(color: outlineVariant, height: 0.5),
        ),
      ),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 24),
          child: Column(
            children: [
              Expanded(
                child: SingleChildScrollView(
                  child: Column(
                    children: [
                      // ── Hero Amount Section ──────────────────────────────────
                      const SizedBox(height: 32),
                      Container(
                        width: 64, height: 64,
                        decoration: BoxDecoration(
                          color: surfaceContainerLow,
                          shape: BoxShape.circle,
                          border: Border.all(color: outlineVariant, width: 0.5),
                        ),
                        clipBehavior: Clip.antiAlias,
                        child: Image.network(
                          'https://lh3.googleusercontent.com/aida-public/AB6AXuBMD28gMOIz8HWOGfLmu9WUv9Awq45NiJ-hXzGgHwjYfhhEohwY3U0fGFDww7rIapWIO-G5DpEl5i-R2D9myn4b5TrwTUFT_OAME1zbo1T_nVsMYCV82pXj_LrFUAZa6K2ccwN-wn6c_HVTBfsNMWt__fcVnAAzCFPWXaC1DrNbvSyqiZe66MKLDJVhNxcPX13JXHwoKG-xQZazfSUX8-vXF9s6zLAIRZ8OmcdNWVqkEt9SlhP86xGABNH8kEIWUOboN2ccyIoIFwQ',
                          fit: BoxFit.cover,
                        ),
                      ),
                      const SizedBox(height: 12),
                      Text('-\$150.00', style: GoogleFonts.inter(fontSize: 32, fontWeight: FontWeight.w700, color: onSurface, letterSpacing: -0.64)),
                      const SizedBox(height: 4),
                      Text('MedLab Services', style: GoogleFonts.inter(fontSize: 15, color: onSurfaceVariant)),
                      const SizedBox(height: 12),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                        decoration: BoxDecoration(
                          color: statusSuccessBg,
                          borderRadius: BorderRadius.circular(99),
                          border: Border.all(color: outlineVariant, width: 0.5),
                        ),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            const Icon(Icons.verified, color: statusSuccessText, size: 16),
                            const SizedBox(width: 4),
                            Text('VERIFIED', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: statusSuccessText, letterSpacing: 0.88)),
                          ],
                        ),
                      ),
                      const SizedBox(height: 32),

                      // ── Details Bento Grid ───────────────────────────────────
                      Container(
                        padding: const EdgeInsets.all(16),
                        decoration: BoxDecoration(
                          color: surfaceContainerLowest,
                          borderRadius: BorderRadius.circular(12),
                          border: Border.all(color: outlineVariant, width: 0.5),
                          boxShadow: [
                            BoxShadow(
                              color: onSurface.withValues(alpha: 0.05),
                              blurRadius: 4,
                              offset: const Offset(0, 2),
                            )
                          ],
                        ),
                        child: Column(
                          children: [
                            _buildDetailRow('Transaction ID', 'VS-TX-9876', outlineVariant, onSurface, onSurfaceVariant),
                            _buildDetailRow('Date', 'Oct 24, 2023', outlineVariant, onSurface, onSurfaceVariant),
                            _buildDetailRow('Time', '14:32 EST', outlineVariant, onSurface, onSurfaceVariant),
                            _buildDetailRowWithIcon('Payment Method', 'HSA Visa •••• 4201', Icons.credit_card, outlineVariant, onSurface, onSurfaceVariant),
                            _buildDescriptionRow('Description', 'Payment to MedLab Services for standard preliminary Blood Test panel.', onSurface, onSurfaceVariant),
                          ],
                        ),
                      ),
                      const SizedBox(height: 24),
                    ],
                  ),
                ),
              ),

              // ── Action Buttons ──────────────────────────────────────────────
              Column(
                children: [
                  SizedBox(
                    width: double.infinity,
                    height: 48,
                    child: ElevatedButton.icon(
                      onPressed: () {},
                      icon: const Icon(Icons.download, size: 20),
                      label: Text('Download Receipt', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
                      style: ElevatedButton.styleFrom(
                        backgroundColor: primary,
                        foregroundColor: onPrimary,
                        elevation: 0,
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                      ),
                    ),
                  ),
                  const SizedBox(height: 12),
                  SizedBox(
                    width: double.infinity,
                    height: 48,
                    child: OutlinedButton.icon(
                      onPressed: () {},
                      icon: const Icon(Icons.report_problem, size: 20),
                      label: Text('Report an Issue', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
                      style: OutlinedButton.styleFrom(
                        foregroundColor: primary,
                        side: const BorderSide(color: primary, width: 1.5),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                      ),
                    ),
                  ),
                  const SizedBox(height: 24),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildDetailRow(String label, String value, Color outlineVariant, Color onSurface, Color onSurfaceVariant) {
    return Container(
      padding: const EdgeInsets.only(bottom: 12, top: 12),
      decoration: BoxDecoration(border: Border(bottom: BorderSide(color: outlineVariant, width: 0.5))),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: GoogleFonts.inter(fontSize: 15, color: onSurfaceVariant)),
          Text(value, style: GoogleFonts.inter(fontSize: 15, fontWeight: FontWeight.w500, color: onSurface)),
        ],
      ),
    );
  }

  Widget _buildDetailRowWithIcon(String label, String value, IconData icon, Color outlineVariant, Color onSurface, Color onSurfaceVariant) {
    return Container(
      padding: const EdgeInsets.only(bottom: 12, top: 12),
      decoration: BoxDecoration(border: Border(bottom: BorderSide(color: outlineVariant, width: 0.5))),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: GoogleFonts.inter(fontSize: 15, color: onSurfaceVariant)),
          Row(
            children: [
              Icon(icon, size: 16, color: onSurfaceVariant),
              const SizedBox(width: 8),
              Text(value, style: GoogleFonts.inter(fontSize: 15, fontWeight: FontWeight.w500, color: onSurface)),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildDescriptionRow(String label, String value, Color onSurface, Color onSurfaceVariant) {
    return Padding(
      padding: const EdgeInsets.only(top: 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(label, style: GoogleFonts.inter(fontSize: 15, color: onSurfaceVariant)),
          const SizedBox(height: 4),
          Text(value, style: GoogleFonts.inter(fontSize: 15, color: onSurface, height: 1.5)),
        ],
      ),
    );
  }
}
