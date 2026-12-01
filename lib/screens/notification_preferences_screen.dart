import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class NotificationPreferencesScreen extends StatefulWidget {
  const NotificationPreferencesScreen({super.key});

  @override
  State<NotificationPreferencesScreen> createState() => _NotificationPreferencesScreenState();
}

class _NotificationPreferencesScreenState extends State<NotificationPreferencesScreen> {
  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _statusInfoBg = Color(0xFFE6EEFF);
  static const Color _statusSuccessBg = Color(0xFFE8F5E9);
  static const Color _statusDangerBg = Color(0xFFFDECEA);

  bool _masterEnabled = true;
  bool _claimUpdates = true;
  bool _sessionReminders = true;
  bool _securityAlerts = true;
  bool _emailAlerts = true;
  bool _smsAlerts = false;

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
        title: Text('Notifications', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _primary)),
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
            Text('Manage how we contact you', style: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant)),
            const SizedBox(height: 20),
            _SectionCard(
              icon: Icons.notifications_active,
              iconColor: _primary,
              iconBg: _statusInfoBg,
              title: 'Master Notification Switch',
              subtitle: 'Pause all non-critical alerts',
              trailing: Switch.adaptive(
                value: _masterEnabled,
                onChanged: (value) => setState(() => _masterEnabled = value),
              ),
            ),
            const SizedBox(height: 20),
            Text('Push Notifications', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: _onSurfaceVariant, letterSpacing: 0.88)),
            const SizedBox(height: 12),
            _ToggleRow(
              icon: Icons.receipt_long,
              iconBg: _statusSuccessBg,
              iconColor: const Color(0xFF2E7D32),
              title: 'Claim Updates',
              subtitle: 'Status changes on your medical claims',
              value: _claimUpdates,
              onChanged: (value) => setState(() => _claimUpdates = value),
            ),
            _ToggleRow(
              icon: Icons.event,
              iconBg: _statusInfoBg,
              iconColor: _primary,
              title: 'Session Reminders',
              subtitle: 'Upcoming appointments and wellness sessions',
              value: _sessionReminders,
              onChanged: (value) => setState(() => _sessionReminders = value),
            ),
            _ToggleRow(
              icon: Icons.lock_outline,
              iconBg: _statusDangerBg,
              iconColor: const Color(0xFFC62828),
              title: 'Security Alerts',
              subtitle: 'New logins, password changes, MFA',
              value: _securityAlerts,
              enabled: false,
              onChanged: (value) => setState(() => _securityAlerts = value),
            ),
            const SizedBox(height: 20),
            Text('Delivery Channels', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: _onSurfaceVariant, letterSpacing: 0.88)),
            const SizedBox(height: 12),
            _ToggleRow(
              icon: Icons.mail_outline,
              iconBg: _surfaceContainerLowest,
              iconColor: _onSurfaceVariant,
              title: 'Email Alerts',
              subtitle: 'Receive notification summaries by email',
              value: _emailAlerts,
              onChanged: (value) => setState(() => _emailAlerts = value),
            ),
            _ToggleRow(
              icon: Icons.sms_outlined,
              iconBg: _surfaceContainerLowest,
              iconColor: _onSurfaceVariant,
              title: 'SMS Alerts',
              subtitle: 'Receive critical alerts by SMS',
              value: _smsAlerts,
              onChanged: (value) => setState(() => _smsAlerts = value),
            ),
            const SizedBox(height: 20),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: _surfaceContainerLowest,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: _outlineVariant, width: 0.5),
              ),
              child: Text(
                'Security alerts cannot be disabled for your protection.',
                style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant, height: 1.5),
              ),
            ),
            const SizedBox(height: 24),
            SizedBox(
              height: 48,
              child: ElevatedButton(
                onPressed: () {
                  ScaffoldMessenger.of(context).showSnackBar(
                    SnackBar(content: Text('Notification preferences saved', style: GoogleFonts.inter(fontSize: 14)), behavior: SnackBarBehavior.floating),
                  );
                },
                style: ElevatedButton.styleFrom(
                  backgroundColor: _primary,
                  foregroundColor: Colors.white,
                  elevation: 0,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                ),
                child: Text('Save Changes', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _SectionCard extends StatelessWidget {
  final IconData icon;
  final Color iconColor;
  final Color iconBg;
  final String title;
  final String subtitle;
  final Widget trailing;

  const _SectionCard({
    required this.icon,
    required this.iconColor,
    required this.iconBg,
    required this.title,
    required this.subtitle,
    required this.trailing,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: _NotificationPreferencesScreenState._surfaceContainerLowest,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: _NotificationPreferencesScreenState._outlineVariant, width: 0.5),
      ),
      child: Row(
        children: [
          Container(
            width: 44,
            height: 44,
            decoration: BoxDecoration(color: iconBg, shape: BoxShape.circle),
            child: Icon(icon, color: iconColor),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: GoogleFonts.inter(fontSize: 16, fontWeight: FontWeight.w600, color: _NotificationPreferencesScreenState._onSurface)),
                const SizedBox(height: 4),
                Text(subtitle, style: GoogleFonts.inter(fontSize: 13, color: _NotificationPreferencesScreenState._onSurfaceVariant)),
              ],
            ),
          ),
          trailing,
        ],
      ),
    );
  }
}

class _ToggleRow extends StatelessWidget {
  final IconData icon;
  final Color iconBg;
  final Color iconColor;
  final String title;
  final String subtitle;
  final bool value;
  final ValueChanged<bool> onChanged;
  final bool enabled;

  const _ToggleRow({
    required this.icon,
    required this.iconBg,
    required this.iconColor,
    required this.title,
    required this.subtitle,
    required this.value,
    required this.onChanged,
    this.enabled = true,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: _NotificationPreferencesScreenState._surfaceContainerLowest,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: _NotificationPreferencesScreenState._outlineVariant, width: 0.5),
      ),
      child: Row(
        children: [
          Container(
            width: 36,
            height: 36,
            decoration: BoxDecoration(color: iconBg, shape: BoxShape.circle),
            child: Icon(icon, color: iconColor, size: 18),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600, color: _NotificationPreferencesScreenState._onSurface)),
                const SizedBox(height: 4),
                Text(subtitle, style: GoogleFonts.inter(fontSize: 12, color: _NotificationPreferencesScreenState._onSurfaceVariant)),
              ],
            ),
          ),
          Switch.adaptive(value: value, onChanged: enabled ? onChanged : null),
        ],
      ),
    );
  }
}
