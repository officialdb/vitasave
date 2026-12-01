import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/create_session_screen.dart';
import 'package:vitasave/screens/session_detail_screen.dart';

class ActiveSessionsListScreen extends StatelessWidget {
  const ActiveSessionsListScreen({super.key});

  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _surfaceContainerLow = Color(0xFFF3F3FA);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _outline = Color(0xFF747686);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _statusInfoBg = Color(0xFFE6EEFF);
  static const Color _statusSuccessBg = Color(0xFFE8F5E9);
  static const Color _statusSuccessText = Color(0xFF2E7D32);
  static const Color _statusWarningBg = Color(0xFFFFF8E1);
  static const Color _statusWarningText = Color(0xFFF57F17);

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
        title: Text('Active Sessions', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _primary)),
        centerTitle: true,
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(0.5),
          child: Container(color: _outlineVariant, height: 0.5),
        ),
      ),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.fromLTRB(24, 24, 24, 32),
          children: [
            Text('Manage your ongoing care consultations.', style: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant)),
            const SizedBox(height: 20),
            _SessionCard(
              statusLabel: 'ACTIVE',
              statusBg: _statusSuccessBg,
              statusText: _statusSuccessText,
              title: 'Dr. Sarah Jenkins',
              subtitle: 'Cardiology Consultation • ID: VS-8924',
              meta1: '14:30 started',
              meta2: 'Video Link Sent',
              onPrimary: () {
                Navigator.push(context, MaterialPageRoute(builder: (_) => const SessionDetailScreen()));
              },
              primaryLabel: 'Join Call',
              secondaryLabel: 'More',
            ),
            const SizedBox(height: 12),
            _SessionCard(
              statusLabel: 'WAITING',
              statusBg: _statusWarningBg,
              statusText: _statusWarningText,
              title: 'PT. Marcus Thorne',
              subtitle: 'Physical Therapy Follow-up • ID: VS-8941',
              meta1: 'Today, 16:00',
              meta2: 'In Queue: 2nd',
              onPrimary: () {
                Navigator.push(context, MaterialPageRoute(builder: (_) => const SessionDetailScreen()));
              },
              primaryLabel: 'View Details',
              secondaryLabel: 'More',
            ),
            const SizedBox(height: 12),
            _SessionCard(
              statusLabel: 'SCHEDULED',
              statusBg: _surfaceContainerLow,
              statusText: _outline,
              title: 'Lab Results Review',
              subtitle: 'General Practitioner • ID: VS-8812',
              meta1: 'Tomorrow, 09:15',
              meta2: null,
              onPrimary: () {
                Navigator.push(context, MaterialPageRoute(builder: (_) => const CreateSessionScreen()));
              },
              primaryLabel: 'Reschedule',
              secondaryLabel: 'More',
              secondaryVisible: false,
            ),
            const SizedBox(height: 20),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: _statusInfoBg,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: _primary.withValues(alpha: 0.2), width: 0.5),
              ),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Icon(Icons.info_outline, color: _primary, size: 18),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Text(
                      'Use this list to jump into ongoing care, review status, or start a new session.',
                      style: GoogleFonts.inter(fontSize: 13, color: _onSurfaceVariant, height: 1.5),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _SessionCard extends StatelessWidget {
  final String statusLabel;
  final Color statusBg;
  final Color statusText;
  final String title;
  final String subtitle;
  final String meta1;
  final String? meta2;
  final VoidCallback onPrimary;
  final String primaryLabel;
  final String secondaryLabel;
  final bool secondaryVisible;

  const _SessionCard({
    required this.statusLabel,
    required this.statusBg,
    required this.statusText,
    required this.title,
    required this.subtitle,
    required this.meta1,
    required this.onPrimary,
    required this.primaryLabel,
    required this.secondaryLabel,
    this.meta2,
    this.secondaryVisible = true,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: ActiveSessionsListScreen._surfaceContainerLowest,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: ActiveSessionsListScreen._outlineVariant, width: 0.5),
      ),
      child: Column(
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                width: 48,
                height: 48,
                decoration: const BoxDecoration(color: ActiveSessionsListScreen._statusInfoBg, shape: BoxShape.circle),
                child: const Icon(Icons.medical_services_outlined, color: ActiveSessionsListScreen._primary, size: 24),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Expanded(
                          child: Text(title, style: GoogleFonts.inter(fontSize: 16, fontWeight: FontWeight.w700, color: ActiveSessionsListScreen._onSurface)),
                        ),
                        const SizedBox(width: 8),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                          decoration: BoxDecoration(color: statusBg, borderRadius: BorderRadius.circular(999)),
                          child: Text(statusLabel, style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: statusText)),
                        ),
                      ],
                    ),
                    const SizedBox(height: 4),
                    Text(subtitle, style: GoogleFonts.inter(fontSize: 13, color: ActiveSessionsListScreen._onSurfaceVariant)),
                    const SizedBox(height: 8),
                    Row(
                      children: [
                        const Icon(Icons.schedule, size: 14, color: ActiveSessionsListScreen._onSurfaceVariant),
                        const SizedBox(width: 4),
                        Text(meta1, style: GoogleFonts.inter(fontSize: 12, color: ActiveSessionsListScreen._onSurfaceVariant)),
                        if (meta2 != null) ...[
                          const SizedBox(width: 8),
                          const Text('•', style: TextStyle(color: ActiveSessionsListScreen._onSurfaceVariant)),
                          const SizedBox(width: 8),
                          Text(meta2!, style: GoogleFonts.inter(fontSize: 12, color: ActiveSessionsListScreen._onSurfaceVariant)),
                        ],
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          Row(
            children: [
              Expanded(
                child: ElevatedButton(
                  onPressed: onPrimary,
                  style: ElevatedButton.styleFrom(
                    backgroundColor: ActiveSessionsListScreen._primary,
                    foregroundColor: ActiveSessionsListScreen._onPrimary,
                    elevation: 0,
                    minimumSize: const Size.fromHeight(44),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                  ),
                  child: Text(primaryLabel, style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                ),
              ),
              if (secondaryVisible) ...[
                const SizedBox(width: 12),
                OutlinedButton(
                  onPressed: () {},
                  style: OutlinedButton.styleFrom(
                    foregroundColor: ActiveSessionsListScreen._onSurfaceVariant,
                    side: const BorderSide(color: ActiveSessionsListScreen._outlineVariant, width: 0.5),
                    minimumSize: const Size(44, 44),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                  ),
                  child: Text(secondaryLabel, style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                ),
              ],
            ],
          ),
        ],
      ),
    );
  }
}
