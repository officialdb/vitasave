import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/pin_authorization_sheet.dart';

class CaregiverSetupScreen extends StatefulWidget {
  const CaregiverSetupScreen({super.key});

  @override
  State<CaregiverSetupScreen> createState() => _CaregiverSetupScreenState();
}

class _CaregiverSetupScreenState extends State<CaregiverSetupScreen> {
  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _surfaceContainerLow = Color(0xFFF3F3FA);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _statusInfoBg = Color(0xFFE6EEFF);
  static const Color _statusSuccessBg = Color(0xFFE8F5E9);
  static const Color _statusSuccessText = Color(0xFF2E7D32);

  final TextEditingController _nameController = TextEditingController();
  final TextEditingController _phoneController = TextEditingController();
  final TextEditingController _emailController = TextEditingController();
  String _relationship = 'Parent';
  String _accessLevel = 'View only';

  @override
  void dispose() {
    _nameController.dispose();
    _phoneController.dispose();
    _emailController.dispose();
    super.dispose();
  }

  Future<void> _invite() async {
    final confirmed = await PinAuthorizationSheet.show(
      context,
      actionDescription: 'Confirm this caregiver invitation before sending it.',
    );
    if (!mounted || confirmed != true) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text('Caregiver invitation sent', style: GoogleFonts.inter(fontSize: 14)), behavior: SnackBarBehavior.floating),
    );
    Navigator.of(context).pop(true);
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
        title: Text('Add Caregiver', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _primary)),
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
                      color: _statusSuccessBg,
                      shape: BoxShape.circle,
                      border: Border.all(color: _statusSuccessText.withValues(alpha: 0.2), width: 0.5),
                    ),
                    child: const Icon(Icons.family_restroom_outlined, color: _statusSuccessText, size: 38),
                  ),
                  const SizedBox(height: 16),
                  Text('Invite a trusted caregiver', style: GoogleFonts.inter(fontSize: 20, fontWeight: FontWeight.w700, color: _onSurface)),
                  const SizedBox(height: 6),
                  Text('Choose the level of access they should have.', textAlign: TextAlign.center, style: GoogleFonts.inter(fontSize: 13, color: _onSurfaceVariant)),
                ],
              ),
            ),
            const SizedBox(height: 20),
            _Field(controller: _nameController, label: 'Caregiver Name', hint: 'Enter full name', icon: Icons.person_outline),
            const SizedBox(height: 12),
            _Field(controller: _phoneController, label: 'Phone Number', hint: 'Enter phone number', icon: Icons.phone_outlined, keyboardType: TextInputType.phone),
            const SizedBox(height: 12),
            _Field(controller: _emailController, label: 'Email Address', hint: 'Enter email address', icon: Icons.mail_outline, keyboardType: TextInputType.emailAddress),
            const SizedBox(height: 12),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: _surfaceContainerLowest,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: _outlineVariant, width: 0.5),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('Relationship', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: _onSurfaceVariant, letterSpacing: 0.88)),
                  const SizedBox(height: 10),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: [
                      _Choice(label: 'Parent', selected: _relationship == 'Parent', onTap: () => setState(() => _relationship = 'Parent')),
                      _Choice(label: 'Spouse', selected: _relationship == 'Spouse', onTap: () => setState(() => _relationship = 'Spouse')),
                      _Choice(label: 'Sibling', selected: _relationship == 'Sibling', onTap: () => setState(() => _relationship = 'Sibling')),
                      _Choice(label: 'Other', selected: _relationship == 'Other', onTap: () => setState(() => _relationship = 'Other')),
                    ],
                  ),
                ],
              ),
            ),
            const SizedBox(height: 12),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: _surfaceContainerLowest,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: _outlineVariant, width: 0.5),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('Access Level', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: _onSurfaceVariant, letterSpacing: 0.88)),
                  const SizedBox(height: 10),
                  _AccessRow(title: 'View only', subtitle: 'Can see balances, history, and appointments', active: _accessLevel == 'View only', onTap: () => setState(() => _accessLevel = 'View only')),
                  const SizedBox(height: 8),
                  _AccessRow(title: 'View and assist', subtitle: 'Can help with sessions and approvals', active: _accessLevel == 'View and assist', onTap: () => setState(() => _accessLevel = 'View and assist')),
                ],
              ),
            ),
            const SizedBox(height: 20),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: _statusInfoBg,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: _primary.withValues(alpha: 0.2), width: 0.5),
              ),
              child: Text(
                'Invited caregivers can be managed later from the caregiver dashboard.',
                style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant, height: 1.5),
              ),
            ),
            const SizedBox(height: 24),
            SizedBox(
              height: 48,
              child: ElevatedButton(
                onPressed: _invite,
                style: ElevatedButton.styleFrom(
                  backgroundColor: _primary,
                  foregroundColor: _onPrimary,
                  elevation: 0,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                ),
                child: Text('Send Invite', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _Field extends StatelessWidget {
  final TextEditingController controller;
  final String label;
  final String hint;
  final IconData icon;
  final TextInputType keyboardType;

  const _Field({
    required this.controller,
    required this.label,
    required this.hint,
    required this.icon,
    this.keyboardType = TextInputType.text,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: _CaregiverSetupScreenState._surfaceContainerLowest,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: _CaregiverSetupScreenState._outlineVariant, width: 0.5),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(label, style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: _CaregiverSetupScreenState._onSurfaceVariant, letterSpacing: 0.88)),
          const SizedBox(height: 8),
          TextField(
            controller: controller,
            keyboardType: keyboardType,
            style: GoogleFonts.inter(fontSize: 14, color: _CaregiverSetupScreenState._onSurface),
            decoration: InputDecoration(
              prefixIcon: Icon(icon, color: _CaregiverSetupScreenState._onSurfaceVariant, size: 18),
              hintText: hint,
              hintStyle: GoogleFonts.inter(fontSize: 14, color: _CaregiverSetupScreenState._onSurfaceVariant),
              filled: true,
              fillColor: _CaregiverSetupScreenState._surfaceContainerLow,
              border: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: BorderSide.none),
              contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 14),
            ),
          ),
        ],
      ),
    );
  }
}

class _Choice extends StatelessWidget {
  final String label;
  final bool selected;
  final VoidCallback onTap;

  const _Choice({required this.label, required this.selected, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return ChoiceChip(
      label: Text(label, style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w600, color: selected ? _CaregiverSetupScreenState._onPrimary : _CaregiverSetupScreenState._onSurfaceVariant)),
      selected: selected,
      onSelected: (_) => onTap(),
      selectedColor: _CaregiverSetupScreenState._primary,
      backgroundColor: _CaregiverSetupScreenState._surfaceContainerLowest,
      side: BorderSide(color: selected ? _CaregiverSetupScreenState._primary : _CaregiverSetupScreenState._outlineVariant, width: 0.5),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(999)),
      labelPadding: const EdgeInsets.symmetric(horizontal: 10),
    );
  }
}

class _AccessRow extends StatelessWidget {
  final String title;
  final String subtitle;
  final bool active;
  final VoidCallback onTap;

  const _AccessRow({required this.title, required this.subtitle, required this.active, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: Container(
        padding: const EdgeInsets.all(14),
        decoration: BoxDecoration(
          color: active ? _CaregiverSetupScreenState._statusInfoBg : _CaregiverSetupScreenState._surfaceContainerLow,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: active ? _CaregiverSetupScreenState._primary : _CaregiverSetupScreenState._outlineVariant, width: 0.5),
        ),
        child: Row(
          children: [
            Icon(active ? Icons.radio_button_checked : Icons.radio_button_off, color: active ? _CaregiverSetupScreenState._primary : _CaregiverSetupScreenState._onSurfaceVariant, size: 18),
            const SizedBox(width: 10),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(title, style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600, color: _CaregiverSetupScreenState._onSurface)),
                  const SizedBox(height: 2),
                  Text(subtitle, style: GoogleFonts.inter(fontSize: 12, color: _CaregiverSetupScreenState._onSurfaceVariant)),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
