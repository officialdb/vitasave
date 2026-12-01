import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/account_suspended_screen.dart';
import 'package:vitasave/screens/generic_error_screen.dart';
import 'package:vitasave/screens/offline_mode_screen.dart';

class HelpSupportScreen extends StatelessWidget {
  const HelpSupportScreen({super.key});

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
        title: Text('Help & Support', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _primary)),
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
                    child: const Icon(Icons.support_agent_outlined, color: _primary, size: 38),
                  ),
                  const SizedBox(height: 16),
                  Text('We can help', style: GoogleFonts.inter(fontSize: 20, fontWeight: FontWeight.w700, color: _onSurface)),
                  const SizedBox(height: 6),
                  Text('Choose the fastest way to get help with your account, wallet, or care flows.', textAlign: TextAlign.center, style: GoogleFonts.inter(fontSize: 13, color: _onSurfaceVariant, height: 1.5)),
                ],
              ),
            ),
            const SizedBox(height: 20),
            _ActionCard(
              icon: Icons.chat_bubble_outline,
              iconBg: _statusInfoBg,
              iconColor: _primary,
              title: 'Start Live Chat',
              subtitle: 'Chat with a support agent about the issue you are facing.',
              buttonLabel: 'Open Chat',
              onPressed: () {
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(content: Text('Live chat is not connected yet', style: GoogleFonts.inter(fontSize: 14)), behavior: SnackBarBehavior.floating),
                );
              },
            ),
            _ActionCard(
              icon: Icons.phone_in_talk_outlined,
              iconBg: _statusSuccessBg,
              iconColor: _statusSuccessText,
              title: 'Call Support',
              subtitle: 'Reach the help desk for urgent account or payment issues.',
              buttonLabel: 'Call Now',
              onPressed: () {
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(content: Text('Calling support is not wired yet', style: GoogleFonts.inter(fontSize: 14)), behavior: SnackBarBehavior.floating),
                );
              },
            ),
            _ActionCard(
              icon: Icons.article_outlined,
              iconBg: _surfaceContainerLow,
              iconColor: _onSurfaceVariant,
              title: 'Read FAQs',
              subtitle: 'Browse common questions about profile, wallet, and health flows.',
              buttonLabel: 'View FAQs',
              onPressed: () {
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(content: Text('FAQ content is coming next', style: GoogleFonts.inter(fontSize: 14)), behavior: SnackBarBehavior.floating),
                );
              },
            ),
            const SizedBox(height: 20),
            Text('Common Topics', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: _onSurfaceVariant, letterSpacing: 0.88)),
            const SizedBox(height: 12),
            _TopicCard(
              title: 'Account access',
              subtitle: 'PIN resets, biometrics, and sign-in help.',
            ),
            const SizedBox(height: 12),
            _TopicCard(
              title: 'Wallet and claims',
              subtitle: 'Top-ups, payments, reimbursements, and approvals.',
            ),
            const SizedBox(height: 12),
            _TopicCard(
              title: 'Care sessions',
              subtitle: 'Triage, providers, live sessions, and referrals.',
            ),
            const SizedBox(height: 20),
            Text('App States', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: _onSurfaceVariant, letterSpacing: 0.88)),
            const SizedBox(height: 12),
            _StateLaunchCard(
              title: 'Generic Error',
              subtitle: 'Preview the standard error screen.',
              buttonLabel: 'Open Error',
              onPressed: () {
                Navigator.of(context).push(MaterialPageRoute(builder: (_) => const GenericErrorScreen()));
              },
            ),
            _StateLaunchCard(
              title: 'Offline Mode',
              subtitle: 'Preview the no-connection experience.',
              buttonLabel: 'Open Offline',
              onPressed: () {
                Navigator.of(context).push(MaterialPageRoute(builder: (_) => const OfflineModeScreen()));
              },
            ),
            _StateLaunchCard(
              title: 'Account Suspended',
              subtitle: 'Preview the suspended account notice.',
              buttonLabel: 'Open Notice',
              onPressed: () {
                Navigator.of(context).push(MaterialPageRoute(builder: (_) => const AccountSuspendedScreen()));
              },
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
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Icon(Icons.info_outline, color: _primary, size: 18),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Text(
                      'If this is a medical emergency, use the emergency actions in the triage flow immediately.',
                      style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant, height: 1.5),
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 24),
            SizedBox(
              height: 48,
              child: OutlinedButton(
                onPressed: () => Navigator.of(context).pop(),
                style: OutlinedButton.styleFrom(
                  foregroundColor: _primary,
                  side: const BorderSide(color: _outlineVariant, width: 0.5),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                ),
                child: Text('Close', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _ActionCard extends StatelessWidget {
  final IconData icon;
  final Color iconBg;
  final Color iconColor;
  final String title;
  final String subtitle;
  final String buttonLabel;
  final VoidCallback onPressed;

  const _ActionCard({
    required this.icon,
    required this.iconBg,
    required this.iconColor,
    required this.title,
    required this.subtitle,
    required this.buttonLabel,
    required this.onPressed,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: HelpSupportScreen._surfaceContainerLowest,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: HelpSupportScreen._outlineVariant, width: 0.5),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 44,
            height: 44,
            decoration: BoxDecoration(color: iconBg, shape: BoxShape.circle),
            child: Icon(icon, color: iconColor, size: 22),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: GoogleFonts.inter(fontSize: 16, fontWeight: FontWeight.w700, color: HelpSupportScreen._onSurface)),
                const SizedBox(height: 4),
                Text(subtitle, style: GoogleFonts.inter(fontSize: 13, color: HelpSupportScreen._onSurfaceVariant, height: 1.45)),
                const SizedBox(height: 12),
                SizedBox(
                  height: 40,
                  child: ElevatedButton(
                    onPressed: onPressed,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: HelpSupportScreen._primary,
                      foregroundColor: HelpSupportScreen._onPrimary,
                      elevation: 0,
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                    ),
                    child: Text(buttonLabel, style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w600)),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _TopicCard extends StatelessWidget {
  final String title;
  final String subtitle;

  const _TopicCard({required this.title, required this.subtitle});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: HelpSupportScreen._surfaceContainerLowest,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: HelpSupportScreen._outlineVariant, width: 0.5),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w700, color: HelpSupportScreen._onSurface)),
          const SizedBox(height: 4),
          Text(subtitle, style: GoogleFonts.inter(fontSize: 12, color: HelpSupportScreen._onSurfaceVariant, height: 1.45)),
        ],
      ),
    );
  }
}

class _StateLaunchCard extends StatelessWidget {
  final String title;
  final String subtitle;
  final String buttonLabel;
  final VoidCallback onPressed;

  const _StateLaunchCard({
    required this.title,
    required this.subtitle,
    required this.buttonLabel,
    required this.onPressed,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: HelpSupportScreen._surfaceContainerLowest,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: HelpSupportScreen._outlineVariant, width: 0.5),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 44,
            height: 44,
            decoration: BoxDecoration(color: HelpSupportScreen._surfaceContainerLow, shape: BoxShape.circle),
            child: const Icon(Icons.privacy_tip_outlined, color: HelpSupportScreen._primary, size: 22),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: GoogleFonts.inter(fontSize: 16, fontWeight: FontWeight.w700, color: HelpSupportScreen._onSurface)),
                const SizedBox(height: 4),
                Text(subtitle, style: GoogleFonts.inter(fontSize: 13, color: HelpSupportScreen._onSurfaceVariant, height: 1.45)),
                const SizedBox(height: 12),
                SizedBox(
                  height: 40,
                  child: OutlinedButton(
                    onPressed: onPressed,
                    style: OutlinedButton.styleFrom(
                      foregroundColor: HelpSupportScreen._primary,
                      side: const BorderSide(color: HelpSupportScreen._outlineVariant, width: 0.5),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                    ),
                    child: Text(buttonLabel, style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w600)),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
