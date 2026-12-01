import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/biometric_enrollment_screen.dart';
import 'package:vitasave/services/biometric_service.dart';

class BiometricSettingsScreen extends StatefulWidget {
  const BiometricSettingsScreen({super.key});

  @override
  State<BiometricSettingsScreen> createState() => _BiometricSettingsScreenState();
}

class _BiometricSettingsScreenState extends State<BiometricSettingsScreen> {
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
  static const Color _statusInfoBg = Color(0xFFE6EEFF);

  bool _unlockEnabled = true;
  bool _approvePayments = true;
  bool _confirmSessions = false;
  bool _isLoading = true;
  bool _isSaving = false;

  @override
  void initState() {
    super.initState();
    _loadSettings();
  }

  Future<void> _loadSettings() async {
    final service = BiometricService.instance;
    final unlockEnabled = await service.isEnabled();
    final approvePayments = await service.approvePaymentsEnabled();
    final confirmSessions = await service.confirmSessionsEnabled();
    if (!mounted) {
      return;
    }
    setState(() {
      _unlockEnabled = unlockEnabled;
      _approvePayments = approvePayments;
      _confirmSessions = confirmSessions;
      _isLoading = false;
    });
  }

  Future<void> _save() async {
    if (_isSaving) return;

    setState(() => _isSaving = true);

    try {
      final service = BiometricService.instance;
      final hadAnyEnabled = await service.isEnabled()
          || await service.approvePaymentsEnabled()
          || await service.confirmSessionsEnabled();
      final willHaveAnyEnabled = _unlockEnabled || _approvePayments || _confirmSessions;

      // Only require biometric auth when enabling biometrics for the first time
      // (going from all-off to any-on). Turning off or changing between enabled
      // states does not require re-auth.
      if (willHaveAnyEnabled && !hadAnyEnabled) {
        final available = await service.isAvailable();
        if (!available) {
          if (!mounted) return;
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(content: Text('This device does not support biometrics.')),
          );
          return;
        }

        final authenticated = await service.authenticate(
          reason: 'Confirm biometric settings',
        );
        if (!authenticated || !mounted) {
          return;
        }
      }

      // Always save — don't skip even if biometric auth failed (user may have cancelled)
      await service.setEnabled(_unlockEnabled);
      await service.setApprovePaymentsEnabled(_approvePayments);
      await service.setConfirmSessionsEnabled(_confirmSessions);

      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Biometric settings updated', style: GoogleFonts.inter(fontSize: 14)), behavior: SnackBarBehavior.floating),
      );
      Navigator.of(context).pop(true);
    } finally {
      if (mounted) {
        setState(() => _isSaving = false);
      }
    }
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
        title: Text('Biometric Settings', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _primary)),
        centerTitle: true,
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(0.5),
          child: Container(color: _outlineVariant, height: 0.5),
        ),
      ),
      body: SafeArea(
        child: _isLoading
            ? const Center(child: CircularProgressIndicator())
            : ListView(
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
                    child: const Icon(Icons.fingerprint, color: _statusSuccessText, size: 40),
                  ),
                  const SizedBox(height: 16),
                  Text('Manage biometric access', style: GoogleFonts.inter(fontSize: 20, fontWeight: FontWeight.w700, color: _onSurface)),
                  const SizedBox(height: 6),
                  Text('Control where biometrics can be used across VitaSave.', textAlign: TextAlign.center, style: GoogleFonts.inter(fontSize: 13, color: _onSurfaceVariant)),
                ],
              ),
            ),
            const SizedBox(height: 20),
            _ToggleCard(
              icon: Icons.lock_open_outlined,
              iconBg: _statusInfoBg,
              iconColor: _primary,
              title: 'App Unlock',
              subtitle: 'Use Face ID or fingerprint to open the app',
              value: _unlockEnabled,
              onChanged: (value) => setState(() => _unlockEnabled = value),
            ),
            _ToggleCard(
              icon: Icons.payments_outlined,
              iconBg: _statusSuccessBg,
              iconColor: _statusSuccessText,
              title: 'Approve Payments',
              subtitle: 'Require biometrics before sending money',
              value: _approvePayments,
              onChanged: (value) => setState(() => _approvePayments = value),
            ),
            _ToggleCard(
              icon: Icons.event_available_outlined,
              iconBg: _surfaceContainerLow,
              iconColor: _onSurfaceVariant,
              title: 'Session Confirmation',
              subtitle: 'Verify before starting protected sessions',
              value: _confirmSessions,
              onChanged: (value) => setState(() => _confirmSessions = value),
            ),
            const SizedBox(height: 20),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: _surfaceContainerLowest,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: _outlineVariant, width: 0.5),
              ),
              child: Row(
                children: [
                  const Icon(Icons.verified_user_outlined, color: _primary, size: 20),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Text(
                      'Biometrics are tied to your device. Re-enroll after changing phones.',
                      style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant, height: 1.5),
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 12),
            SizedBox(
              height: 48,
              child: OutlinedButton(
                onPressed: () {
                  Navigator.push(context, MaterialPageRoute(builder: (_) => const BiometricEnrollmentScreen()));
                },
                style: OutlinedButton.styleFrom(
                  foregroundColor: _primary,
                  side: const BorderSide(color: _outlineVariant, width: 0.5),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                ),
                child: Text('Re-enroll Biometrics', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
              ),
            ),
            const SizedBox(height: 12),
            SizedBox(
              height: 48,
              child: ElevatedButton(
                onPressed: _isSaving ? null : _save,
                style: ElevatedButton.styleFrom(
                  backgroundColor: _primary,
                  foregroundColor: _onPrimary,
                  elevation: 0,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                ),
                child: _isSaving
                    ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
                    : Text('Save Changes', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _ToggleCard extends StatelessWidget {
  final IconData icon;
  final Color iconBg;
  final Color iconColor;
  final String title;
  final String subtitle;
  final bool value;
  final ValueChanged<bool> onChanged;

  const _ToggleCard({
    required this.icon,
    required this.iconBg,
    required this.iconColor,
    required this.title,
    required this.subtitle,
    required this.value,
    required this.onChanged,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: _BiometricSettingsScreenState._surfaceContainerLowest,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: _BiometricSettingsScreenState._outlineVariant, width: 0.5),
      ),
      child: Row(
        children: [
          Container(
            width: 40,
            height: 40,
            decoration: BoxDecoration(color: iconBg, shape: BoxShape.circle),
            child: Icon(icon, color: iconColor, size: 20),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600, color: _BiometricSettingsScreenState._onSurface)),
                const SizedBox(height: 4),
                Text(subtitle, style: GoogleFonts.inter(fontSize: 12, color: _BiometricSettingsScreenState._onSurfaceVariant)),
              ],
            ),
          ),
          Switch.adaptive(value: value, onChanged: onChanged),
        ],
      ),
    );
  }
}
