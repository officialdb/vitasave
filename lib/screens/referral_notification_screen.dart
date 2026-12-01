import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/create_session_screen.dart';

class ReferralNotificationScreen extends StatelessWidget {
  const ReferralNotificationScreen({super.key});

  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _primaryContainer = Color(0xFF0F45CF);
  static const Color _statusInfoBg = Color(0xFFE6EEFF);
  static const Color _statusSuccessBg = Color(0xFFE8F5E9);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: _surface,
      body: SafeArea(
        child: Center(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(24),
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 420),
              child: Container(
                decoration: BoxDecoration(
                  color: _surfaceContainerLowest,
                  borderRadius: BorderRadius.circular(20),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    Container(
                      height: 128,
                      decoration: const BoxDecoration(
                        color: _primaryContainer,
                        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
                      ),
                      child: Stack(
                        alignment: Alignment.center,
                        children: [
                          Positioned(
                            left: -20,
                            top: -20,
                            child: _Bubble(color: Colors.white.withValues(alpha: 0.12), size: 96),
                          ),
                          Positioned(
                            right: -12,
                            bottom: -24,
                            child: _Bubble(color: Colors.white.withValues(alpha: 0.08), size: 112),
                          ),
                          Container(
                            width: 72,
                            height: 72,
                            decoration: BoxDecoration(
                              color: _surfaceContainerLowest,
                              shape: BoxShape.circle,
                              border: Border.all(color: _outlineVariant, width: 0.5),
                            ),
                            child: const Icon(Icons.medical_services_outlined, color: _primary, size: 34),
                          ),
                        ],
                      ),
                    ),
                    Padding(
                      padding: const EdgeInsets.fromLTRB(24, 24, 24, 24),
                      child: Column(
                        children: [
                          Text('Referral Request', textAlign: TextAlign.center, style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700, color: _onSurface)),
                          const SizedBox(height: 6),
                          Text('Action required for your upcoming care.', textAlign: TextAlign.center, style: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant)),
                          const SizedBox(height: 20),
                          _ReferralRow(
                            leadingIcon: Icons.local_hospital,
                            leadingBg: _statusInfoBg,
                            leadingColor: _primary,
                            label: 'Referred By',
                            title: 'General Hospital',
                            subtitle: 'Dr. Sarah Jenkins',
                          ),
                          const SizedBox(height: 16),
                          const Divider(height: 1, color: _outlineVariant),
                          const SizedBox(height: 16),
                          _ReferralRow(
                            leadingIcon: Icons.science,
                            leadingBg: _statusSuccessBg,
                            leadingColor: const Color(0xFF2E7D32),
                            label: 'Referred To',
                            title: 'MedLab Services',
                            subtitle: 'Comprehensive Blood Panel',
                          ),
                          const SizedBox(height: 20),
                          Container(
                            padding: const EdgeInsets.all(16),
                            decoration: BoxDecoration(
                              color: _statusInfoBg,
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(color: _primary.withValues(alpha: 0.2), width: 0.5),
                            ),
                            child: Row(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                const Icon(Icons.account_balance_wallet, color: _primary, size: 18),
                                const SizedBox(width: 12),
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: [
                                      Text('Session Budget Impact', style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w700, color: _primary)),
                                      const SizedBox(height: 4),
                                      Text(
                                        'This referral will reserve part of your budget for a specialist consultation and lab work.',
                                        style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant, height: 1.5),
                                      ),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                          ),
                          const SizedBox(height: 24),
                          Row(
                            children: [
                              Expanded(
                                child: OutlinedButton(
                                  onPressed: () => Navigator.of(context).pop(),
                                  style: OutlinedButton.styleFrom(
                                    foregroundColor: _onSurface,
                                    side: const BorderSide(color: _outlineVariant, width: 1.0),
                                    minimumSize: const Size.fromHeight(48),
                                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                                  ),
                                  child: Text('Decline', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                                ),
                              ),
                              const SizedBox(width: 12),
                              Expanded(
                                child: ElevatedButton(
                                  onPressed: () {
                                    Navigator.push(context, MaterialPageRoute(builder: (_) => const CreateSessionScreen()));
                                  },
                                  style: ElevatedButton.styleFrom(
                                    backgroundColor: _primary,
                                    foregroundColor: _onPrimary,
                                    elevation: 0,
                                    minimumSize: const Size.fromHeight(48),
                                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                                  ),
                                  child: Text('Accept', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                                ),
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _Bubble extends StatelessWidget {
  final Color color;
  final double size;
  const _Bubble({required this.color, required this.size});

  @override
  Widget build(BuildContext context) {
    return Container(width: size, height: size, decoration: BoxDecoration(color: color, shape: BoxShape.circle));
  }
}

class _ReferralRow extends StatelessWidget {
  final IconData leadingIcon;
  final Color leadingBg;
  final Color leadingColor;
  final String label;
  final String title;
  final String subtitle;

  const _ReferralRow({
    required this.leadingIcon,
    required this.leadingBg,
    required this.leadingColor,
    required this.label,
    required this.title,
    required this.subtitle,
  });

  @override
  Widget build(BuildContext context) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          width: 36,
          height: 36,
          decoration: BoxDecoration(color: leadingBg, shape: BoxShape.circle),
          child: Icon(leadingIcon, color: leadingColor, size: 18),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(label.toUpperCase(), style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: const Color(0xFF434655), letterSpacing: 0.88)),
              const SizedBox(height: 4),
              Text(title, style: GoogleFonts.inter(fontSize: 16, fontWeight: FontWeight.w700, color: const Color(0xFF1A1C21))),
              const SizedBox(height: 3),
              Text(subtitle, style: GoogleFonts.inter(fontSize: 13, color: const Color(0xFF434655))),
            ],
          ),
        ),
      ],
    );
  }
}
