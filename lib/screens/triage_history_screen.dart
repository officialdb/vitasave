import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/triage_session_detail_screen.dart';

class TriageHistoryScreen extends StatelessWidget {
  const TriageHistoryScreen({super.key});

  // Design System Colors
  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLow = Color(0xFFF3F3FA);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _outline = Color(0xFF747686);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _primaryContainer = Color(0xFF0F45CF);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _statusInfoBg = Color(0xFFE6EEFF);
  static const Color _statusWarningBg = Color(0xFFFFF8E1);
  static const Color _statusWarningText = Color(0xFFF57F17);
  static const Color _statusDangerBg = Color(0xFFFDECEA);
  static const Color _statusDangerText = Color(0xFFC62828);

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
          'Triage History',
          style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _primary, letterSpacing: -0.36),
        ),
        centerTitle: true,
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(0.5),
          child: Container(color: _outlineVariant, height: 0.5),
        ),
      ),
      body: SafeArea(
        child: Column(
          children: [
            // Search + filter row
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 16, 16, 0),
              child: Row(
                children: [
                  Expanded(
                    child: Container(
                      decoration: BoxDecoration(
                        color: _surfaceContainerLow,
                        borderRadius: BorderRadius.circular(8),
                        border: Border.all(color: _outlineVariant, width: 0.5),
                      ),
                      child: Row(
                        children: [
                          const Padding(
                            padding: EdgeInsets.only(left: 12),
                            child: Icon(Icons.search, color: _outline, size: 20),
                          ),
                          Expanded(
                            child: TextField(
                              style: GoogleFonts.inter(fontSize: 15, color: _onSurface),
                              decoration: InputDecoration(
                                hintText: 'Search history...',
                                hintStyle: GoogleFonts.inter(fontSize: 15, color: _outline),
                                border: InputBorder.none,
                                contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Container(
                    padding: const EdgeInsets.all(10),
                    decoration: BoxDecoration(
                      color: _surfaceContainerLow,
                      borderRadius: BorderRadius.circular(8),
                      border: Border.all(color: _outlineVariant, width: 0.5),
                    ),
                    child: const Icon(Icons.filter_list, color: _onSurfaceVariant, size: 20),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 12),

            Expanded(
              child: ListView(
                padding: const EdgeInsets.fromLTRB(16, 4, 16, 24),
                children: [
                  _buildHistoryItem(
                    context: context,
                    icon: Icons.warning,
                    iconBg: _statusDangerBg,
                    iconColor: _statusDangerText,
                    title: 'Chest Pain & Shortness of Breath',
                    date: 'Oct 24, 2023 • 14:30 PM',
                    urgencyLabel: 'High',
                    urgencyBg: _statusDangerBg,
                    urgencyColor: _statusDangerText,
                  ),
                  const SizedBox(height: 8),
                  _buildHistoryItem(
                    context: context,
                    icon: Icons.error,
                    iconBg: _statusWarningBg,
                    iconColor: _statusWarningText,
                    title: 'Severe Abdominal Pain',
                    date: 'Oct 12, 2023 • 09:15 AM',
                    urgencyLabel: 'Medium',
                    urgencyBg: _statusWarningBg,
                    urgencyColor: _statusWarningText,
                  ),
                  const SizedBox(height: 8),
                  _buildHistoryItem(
                    context: context,
                    icon: Icons.info,
                    iconBg: _statusInfoBg,
                    iconColor: _primary,
                    title: 'Persistent Cough & Fever',
                    date: 'Sep 28, 2023 • 18:45 PM',
                    urgencyLabel: 'Low',
                    urgencyBg: _statusInfoBg,
                    urgencyColor: _primaryContainer,
                  ),
                  const SizedBox(height: 8),
                  _buildHistoryItem(
                    context: context,
                    icon: Icons.info,
                    iconBg: _statusInfoBg,
                    iconColor: _primary,
                    title: 'Mild Allergic Reaction',
                    date: 'Aug 05, 2023 • 11:20 AM',
                    urgencyLabel: 'Low',
                    urgencyBg: _statusInfoBg,
                    urgencyColor: _primaryContainer,
                  ),
                  const SizedBox(height: 8),
                  _buildHistoryItem(
                    context: context,
                    icon: Icons.info,
                    iconBg: _statusInfoBg,
                    iconColor: _primary,
                    title: 'Sprained Ankle',
                    date: 'Jul 18, 2023 • 16:00 PM',
                    urgencyLabel: 'Low',
                    urgencyBg: _statusInfoBg,
                    urgencyColor: _primaryContainer,
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () => Navigator.of(context).pop(),
        backgroundColor: _primaryContainer,
        foregroundColor: _onPrimary,
        icon: const Icon(Icons.add),
        label: Text('New Assessment', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
      ),
    );
  }

  Widget _buildHistoryItem({
    required BuildContext context,
    required IconData icon,
    required Color iconBg,
    required Color iconColor,
    required String title,
    required String date,
    required String urgencyLabel,
    required Color urgencyBg,
    required Color urgencyColor,
  }) {
    return Material(
      color: Colors.transparent,
      child: InkWell(
        borderRadius: BorderRadius.circular(8),
        onTap: () {
          Navigator.push(context, MaterialPageRoute(builder: (_) => const TriageSessionDetailScreen()));
        },
        child: Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: _surface,
            borderRadius: BorderRadius.circular(8),
            border: Border.all(color: _outlineVariant, width: 0.5),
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
                    Text(title, style: GoogleFonts.inter(fontSize: 16, fontWeight: FontWeight.w600, color: _onSurface)),
                    const SizedBox(height: 2),
                    Text(date, style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant)),
                  ],
                ),
              ),
              Column(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                    decoration: BoxDecoration(
                      color: urgencyBg,
                      borderRadius: BorderRadius.circular(99),
                    ),
                    child: Text(
                      urgencyLabel.toUpperCase(),
                      style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: urgencyColor, letterSpacing: 0.5),
                    ),
                  ),
                  const SizedBox(height: 4),
                  const Icon(Icons.chevron_right, color: _outlineVariant, size: 20),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}
