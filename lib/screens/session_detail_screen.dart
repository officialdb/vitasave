import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/session_closed_screen.dart';
import 'package:vitasave/screens/session_token_screen.dart';

class SessionDetailScreen extends StatelessWidget {
  const SessionDetailScreen({super.key});

  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _surfaceContainerLow = Color(0xFFF3F3FA);
  static const Color _surfaceContainerHigh = Color(0xFFE8E7EF);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _statusSuccessBg = Color(0xFFE8F5E9);
  static const Color _statusSuccessText = Color(0xFF2E7D32);
  static const Color _statusInfoBg = Color(0xFFE6EEFF);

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
        title: Text('Session Details', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _primary)),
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
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Center(
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                  decoration: BoxDecoration(
                    color: _statusSuccessBg,
                    borderRadius: BorderRadius.circular(999),
                    border: Border.all(color: _statusSuccessText.withValues(alpha: 0.2), width: 0.5),
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      const Icon(Icons.bolt, size: 14, color: _statusSuccessText),
                      const SizedBox(width: 4),
                      Text('Active', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: _statusSuccessText)),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 24),
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(20),
                decoration: BoxDecoration(
                  color: _surfaceContainerLowest,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Current Session', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: _onSurfaceVariant, letterSpacing: 0.88)),
                    const SizedBox(height: 8),
                    Text('ID: VS-2023-8891', style: GoogleFonts.inter(fontSize: 28, fontWeight: FontWeight.w700, color: _onSurface)),
                    const SizedBox(height: 6),
                    Text('Started today at 09:45', style: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant)),
                    const SizedBox(height: 20),
                    Row(
                      children: [
                        Expanded(child: _MetricCard(label: 'Total Budget', value: '₦50,000', valueColor: _primary)),
                        const SizedBox(width: 12),
                        Expanded(child: _MetricCard(label: 'Remaining', value: '₦20,000', valueColor: _statusSuccessText)),
                      ],
                    ),
                    const SizedBox(height: 16),
                    ClipRRect(
                      borderRadius: BorderRadius.circular(999),
                      child: LinearProgressIndicator(
                        value: 0.6,
                        minHeight: 10,
                        backgroundColor: _surfaceContainerHigh,
                        valueColor: const AlwaysStoppedAnimation<Color>(_primary),
                      ),
                    ),
                    const SizedBox(height: 8),
                    Text('60% of the budget has been used', style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant)),
                  ],
                ),
              ),
              const SizedBox(height: 24),
              Text('Care Team', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _onSurface)),
              const SizedBox(height: 12),
              _ProviderCard(
                icon: Icons.local_hospital_outlined,
                title: 'Lagos University Teaching Hospital',
                subtitle: 'Primary Care - General Consultation',
                tag: 'Primary',
              ),
              const SizedBox(height: 12),
              _ProviderCard(
                icon: Icons.science_outlined,
                title: 'Synlab Diagnostics',
                subtitle: 'Laboratory - Blood Panel',
                tag: 'Lab',
              ),
              const SizedBox(height: 24),
              Text('Referral Summary', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _onSurface)),
              const SizedBox(height: 12),
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: _surfaceContainerLowest,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                ),
                child: Column(
                  children: [
                    Row(
                      children: [
                        Container(
                          width: 40,
                          height: 40,
                          decoration: const BoxDecoration(color: _statusInfoBg, shape: BoxShape.circle),
                          child: const Icon(Icons.forward_to_inbox, color: _primary),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('Cardiology Consultation', style: GoogleFonts.inter(fontSize: 16, fontWeight: FontWeight.w600, color: _onSurface)),
                              const SizedBox(height: 4),
                              Text('Referred by Dr. Adebayo at LUTH.', style: GoogleFonts.inter(fontSize: 13, color: _onSurfaceVariant)),
                            ],
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 16),
                    Container(
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        color: _statusInfoBg,
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: _primary.withValues(alpha: 0.2), width: 0.5),
                      ),
                      child: Text(
                        'Pending appointment confirmation. The session budget is reserved and can be settled once the provider finalizes the claim.',
                        style: GoogleFonts.inter(fontSize: 13, color: _onSurfaceVariant, height: 1.5),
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
                      onPressed: () {
                        Navigator.push(context, MaterialPageRoute(builder: (_) => const SessionClosedScreen()));
                      },
                      style: OutlinedButton.styleFrom(
                        foregroundColor: _primary,
                        side: const BorderSide(color: _primary, width: 1.5),
                        minimumSize: const Size.fromHeight(48),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                      ),
                      child: Text('End Session', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: ElevatedButton(
                      onPressed: () {
                        Navigator.push(context, MaterialPageRoute(builder: (_) => const SessionTokenScreen()));
                      },
                      style: ElevatedButton.styleFrom(
                        backgroundColor: _primary,
                        foregroundColor: _onPrimary,
                        elevation: 0,
                        minimumSize: const Size.fromHeight(48),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                      ),
                      child: Text('View Token', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                    ),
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

class _MetricCard extends StatelessWidget {
  final String label;
  final String value;
  final Color valueColor;

  const _MetricCard({required this.label, required this.value, required this.valueColor});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: SessionDetailScreen._surfaceContainerLow,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: SessionDetailScreen._outlineVariant, width: 0.5),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(label, style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: SessionDetailScreen._onSurfaceVariant)),
          const SizedBox(height: 6),
          Text(value, style: GoogleFonts.inter(fontSize: 20, fontWeight: FontWeight.w700, color: valueColor)),
        ],
      ),
    );
  }
}

class _ProviderCard extends StatelessWidget {
  final IconData icon;
  final String title;
  final String subtitle;
  final String tag;

  const _ProviderCard({
    required this.icon,
    required this.title,
    required this.subtitle,
    required this.tag,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: SessionDetailScreen._surfaceContainerLowest,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: SessionDetailScreen._outlineVariant, width: 0.5),
      ),
      child: Row(
        children: [
          Container(
            width: 44,
            height: 44,
            decoration: const BoxDecoration(color: SessionDetailScreen._statusInfoBg, shape: BoxShape.circle),
            child: Icon(icon, color: SessionDetailScreen._primary),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: GoogleFonts.inter(fontSize: 16, fontWeight: FontWeight.w600, color: SessionDetailScreen._onSurface)),
                const SizedBox(height: 4),
                Text(subtitle, style: GoogleFonts.inter(fontSize: 13, color: SessionDetailScreen._onSurfaceVariant)),
              ],
            ),
          ),
          const SizedBox(width: 12),
          Text(tag, style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: SessionDetailScreen._primary)),
        ],
      ),
    );
  }
}
