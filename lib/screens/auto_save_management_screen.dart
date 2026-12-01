import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class AutoSaveManagementScreen extends StatefulWidget {
  const AutoSaveManagementScreen({super.key});

  @override
  State<AutoSaveManagementScreen> createState() => _AutoSaveManagementScreenState();
}

class _AutoSaveManagementScreenState extends State<AutoSaveManagementScreen> {
  bool _isAutoSaveActive = true;

  // Design System Colors
  static const Color _background = Color(0xFFF9F9FF);
  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _surfaceContainer = Color(0xFFEDEDF4);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _outline = Color(0xFF747686);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _statusSuccessBg = Color(0xFFE8F5E9);
  static const Color _statusSuccessText = Color(0xFF2E7D32);
  static const Color _error = Color(0xFFBA1A1A);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: _background,
      appBar: AppBar(
        backgroundColor: _surface,
        elevation: 0,
        scrolledUnderElevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: _onSurfaceVariant),
          onPressed: () => Navigator.of(context).pop(),
        ),
        title: Text(
          'Auto-Save',
          style: GoogleFonts.inter(
            fontSize: 18,
            fontWeight: FontWeight.w600,
            color: _primary,
            letterSpacing: -0.48,
          ),
        ),
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(0.5),
          child: Container(color: _outlineVariant, height: 0.5),
        ),
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // ── Status Card ─────────────────────────────────────────────
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: _surfaceContainerLowest,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                  boxShadow: [
                    BoxShadow(
                      color: _onSurface.withValues(alpha: 0.02),
                      blurRadius: 8,
                      offset: const Offset(0, 4),
                    ),
                  ],
                ),
                child: Column(
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text('ACTIVE MANDATE', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: _onSurfaceVariant, letterSpacing: 0.88)),
                            const SizedBox(height: 4),
                            Row(
                              crossAxisAlignment: CrossAxisAlignment.baseline,
                              textBaseline: TextBaseline.alphabetic,
                              children: [
                                Text('₦5,000 ', style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700, color: _onSurface)),
                                Text('/ Weekly', style: GoogleFonts.inter(fontSize: 15, color: _onSurfaceVariant)),
                              ],
                            ),
                          ],
                        ),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                          decoration: BoxDecoration(
                            color: _statusSuccessBg,
                            borderRadius: BorderRadius.circular(99),
                            border: Border.all(color: _statusSuccessText.withValues(alpha: 0.2), width: 0.5),
                          ),
                          child: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              const Icon(Icons.check_circle, color: _statusSuccessText, size: 16),
                              const SizedBox(width: 4),
                              Text('Active', style: GoogleFonts.inter(fontSize: 12, fontWeight: FontWeight.w500, color: _statusSuccessText)),
                            ],
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    Divider(color: _outlineVariant, thickness: 0.5),
                    const SizedBox(height: 12),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text('Auto-save Active', style: GoogleFonts.inter(fontSize: 15, fontWeight: FontWeight.w500, color: _onSurface)),
                            Text('Next debit on Fri, Oct 27', style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant)),
                          ],
                        ),
                        Switch(
                          value: _isAutoSaveActive,
                          onChanged: (val) {
                            setState(() {
                              _isAutoSaveActive = val;
                            });
                          },
                          activeThumbColor: _primary,
                          activeTrackColor: _primary.withValues(alpha: 0.3),
                          inactiveThumbColor: _outlineVariant,
                          inactiveTrackColor: _surfaceContainer,
                        ),
                      ],
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),

              // ── Configuration Options ───────────────────────────────────
              _buildConfigCard(
                icon: Icons.payments_outlined,
                title: 'Edit Amount',
                subtitle: 'Change how much you save',
              ),
              const SizedBox(height: 12),
              _buildConfigCard(
                icon: Icons.event_repeat_outlined,
                title: 'Change Frequency',
                subtitle: 'Daily, weekly, or monthly',
              ),
              const SizedBox(height: 12),
              _buildConfigCard(
                icon: Icons.account_balance_outlined,
                title: 'Funding Source',
                subtitle: 'Guaranty Trust Bank •••• 4592',
              ),
              const SizedBox(height: 48),

              // ── Danger Zone ─────────────────────────────────────────────
              SizedBox(
                width: double.infinity,
                height: 48,
                child: OutlinedButton.icon(
                  onPressed: () {},
                  icon: const Icon(Icons.cancel_outlined, size: 20),
                  label: Text('Cancel Mandate', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
                  style: OutlinedButton.styleFrom(
                    foregroundColor: _error,
                    side: const BorderSide(color: _error, width: 1.5),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                  ),
                ),
              ),
              const SizedBox(height: 12),
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 16),
                child: Text(
                  'Canceling will stop future automatic savings. Your current balance remains safe.',
                  textAlign: TextAlign.center,
                  style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildConfigCard({
    required IconData icon,
    required String title,
    required String subtitle,
  }) {
    return Material(
      color: Colors.transparent,
      child: InkWell(
        onTap: () {},
        borderRadius: BorderRadius.circular(12),
        child: Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: _surfaceContainerLowest,
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: _outlineVariant, width: 0.5),
          ),
          child: Row(
            children: [
              Container(
                width: 40, height: 40,
                decoration: const BoxDecoration(
                  color: _surfaceContainer,
                  shape: BoxShape.circle,
                ),
                child: Icon(icon, color: _primary, size: 20),
              ),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(title, style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w600, color: _onSurface)),
                    const SizedBox(height: 2),
                    Text(subtitle, style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant)),
                  ],
                ),
              ),
              const Icon(Icons.chevron_right, color: _outline, size: 24),
            ],
          ),
        ),
      ),
    );
  }
}
