import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/caregiver_setup_screen.dart';

class CaregiverManagementScreen extends StatefulWidget {
  const CaregiverManagementScreen({super.key});

  @override
  State<CaregiverManagementScreen> createState() => _CaregiverManagementScreenState();
}

class _CaregiverManagementScreenState extends State<CaregiverManagementScreen> {
  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _statusInfoBg = Color(0xFFE6EEFF);
  static const Color _statusSuccessBg = Color(0xFFE8F5E9);
  static const Color _statusSuccessText = Color(0xFF2E7D32);
  static const Color _statusWarningBg = Color(0xFFFFF8E1);
  static const Color _statusWarningText = Color(0xFFF57F17);

  final List<_Caregiver> _caregivers = [
    const _Caregiver(
      name: 'John Connor',
      relationship: 'Spouse',
      status: 'Active',
      access: 'View and assist',
      initials: 'JC',
      accentBg: _statusSuccessBg,
      accentText: _statusSuccessText,
    ),
    const _Caregiver(
      name: 'Mary Connor',
      relationship: 'Parent',
      status: 'Pending',
      access: 'View only',
      initials: 'MC',
      accentBg: _statusWarningBg,
      accentText: _statusWarningText,
    ),
  ];

  Future<void> _inviteCaregiver() async {
    final invited = await Navigator.of(context).push<bool>(
      MaterialPageRoute(builder: (_) => const CaregiverSetupScreen()),
    );
    if (!mounted || invited != true) return;
    setState(() {
      _caregivers.insert(
        0,
        const _Caregiver(
          name: 'New Caregiver',
          relationship: 'Other',
          status: 'Invited',
          access: 'View only',
          initials: 'NC',
          accentBg: _statusInfoBg,
          accentText: _primary,
        ),
      );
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
          icon: const Icon(Icons.arrow_back, color: _primary),
          onPressed: () => Navigator.of(context).pop(),
        ),
        title: Text('Caregivers', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _primary)),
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
            Container(
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: _surfaceContainerLowest,
                borderRadius: BorderRadius.circular(20),
                border: Border.all(color: _outlineVariant, width: 0.5),
              ),
              child: Column(
                children: [
                  Container(
                    width: 72,
                    height: 72,
                    decoration: BoxDecoration(
                      color: _statusInfoBg,
                      shape: BoxShape.circle,
                      border: Border.all(color: _primary.withValues(alpha: 0.2), width: 0.5),
                    ),
                    child: const Icon(Icons.family_restroom_outlined, color: _primary, size: 38),
                  ),
                  const SizedBox(height: 16),
                  Text('Trusted care access', style: GoogleFonts.inter(fontSize: 20, fontWeight: FontWeight.w700, color: _onSurface)),
                  const SizedBox(height: 6),
                  Text('Manage people who can help look after your care.', textAlign: TextAlign.center, style: GoogleFonts.inter(fontSize: 13, color: _onSurfaceVariant)),
                ],
              ),
            ),
            const SizedBox(height: 20),
            SizedBox(
              height: 48,
              child: ElevatedButton.icon(
                onPressed: _inviteCaregiver,
                icon: const Icon(Icons.person_add_alt_1, size: 18),
                label: Text('Invite Caregiver', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                style: ElevatedButton.styleFrom(
                  backgroundColor: _primary,
                  foregroundColor: _onPrimary,
                  elevation: 0,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                ),
              ),
            ),
            const SizedBox(height: 20),
            Text('Current Caregivers', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: _onSurfaceVariant, letterSpacing: 0.88)),
            const SizedBox(height: 12),
            ..._caregivers.map(
              (caregiver) => Padding(
                padding: const EdgeInsets.only(bottom: 12),
                child: _CaregiverCard(caregiver: caregiver),
              ),
            ),
            const SizedBox(height: 8),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: _surfaceContainerLowest,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: _outlineVariant, width: 0.5),
              ),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Icon(Icons.info_outline, color: _primary, size: 18),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Text(
                      'You can change access levels or remove a caregiver at any time.',
                      style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant, height: 1.5),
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

class _Caregiver {
  final String name;
  final String relationship;
  final String status;
  final String access;
  final String initials;
  final Color accentBg;
  final Color accentText;

  const _Caregiver({
    required this.name,
    required this.relationship,
    required this.status,
    required this.access,
    required this.initials,
    required this.accentBg,
    required this.accentText,
  });
}

class _CaregiverCard extends StatelessWidget {
  final _Caregiver caregiver;

  const _CaregiverCard({required this.caregiver});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: _CaregiverManagementScreenState._surfaceContainerLowest,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: _CaregiverManagementScreenState._outlineVariant, width: 0.5),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 48,
            height: 48,
            decoration: BoxDecoration(color: caregiver.accentBg, shape: BoxShape.circle),
            child: Center(
              child: Text(
                caregiver.initials,
                style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w700, color: caregiver.accentText),
              ),
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text(caregiver.name, style: GoogleFonts.inter(fontSize: 16, fontWeight: FontWeight.w700, color: _CaregiverManagementScreenState._onSurface)),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                      decoration: BoxDecoration(
                        color: caregiver.accentBg,
                        borderRadius: BorderRadius.circular(999),
                        border: Border.all(color: caregiver.accentText.withValues(alpha: 0.2), width: 0.5),
                      ),
                      child: Text(caregiver.status, style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: caregiver.accentText)),
                    ),
                  ],
                ),
                const SizedBox(height: 4),
                Text('${caregiver.relationship} • ${caregiver.access}', style: GoogleFonts.inter(fontSize: 13, color: _CaregiverManagementScreenState._onSurfaceVariant)),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      child: OutlinedButton(
                        onPressed: () {},
                        style: OutlinedButton.styleFrom(
                          foregroundColor: _CaregiverManagementScreenState._primary,
                          side: const BorderSide(color: _CaregiverManagementScreenState._outlineVariant, width: 0.5),
                          minimumSize: const Size.fromHeight(36),
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                        ),
                        child: Text('Edit', style: GoogleFonts.inter(fontSize: 12, fontWeight: FontWeight.w600)),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: OutlinedButton(
                        onPressed: () {},
                        style: OutlinedButton.styleFrom(
                          foregroundColor: _CaregiverManagementScreenState._onSurfaceVariant,
                          side: const BorderSide(color: _CaregiverManagementScreenState._outlineVariant, width: 0.5),
                          minimumSize: const Size.fromHeight(36),
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                        ),
                        child: Text('Remove', style: GoogleFonts.inter(fontSize: 12, fontWeight: FontWeight.w600)),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
