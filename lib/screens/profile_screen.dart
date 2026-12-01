import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:vitasave/screens/biometric_settings_screen.dart';
import 'package:vitasave/screens/change_pin_screen.dart';
import 'package:vitasave/screens/edit_profile_screen.dart';
import 'package:vitasave/screens/caregiver_management_screen.dart';
import 'package:vitasave/screens/help_support_screen.dart';
import 'package:vitasave/screens/login_screen.dart';
import 'package:vitasave/screens/notification_preferences_screen.dart';
import 'package:vitasave/screens/transaction_history_screen.dart';
import 'package:vitasave/screens/wallet_overview_screen.dart';
import 'package:vitasave/services/auth_notifier.dart';
import 'package:vitasave/services/auth_models.dart';
import 'package:vitasave/services/biometric_service.dart';

class ProfileScreen extends ConsumerStatefulWidget {
  const ProfileScreen({super.key});

  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _surfaceContainerLow = Color(0xFFF3F3FA);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _primaryContainer = Color(0xFF0F45CF);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _statusSuccessBg = Color(0xFFE8F5E9);
  static const Color _statusSuccessText = Color(0xFF2E7D32);

  @override
  ConsumerState<ProfileScreen> createState() => _ProfileScreenState();
}

class _ProfileScreenState extends ConsumerState<ProfileScreen> {
  bool _biometricsEnabled = false;
  bool _isLoading = true;

  @override
  void initState() {
    super.initState();
    _loadProfileState();
  }

  Future<void> _loadProfileState() async {
    // User data comes reactively from authProvider — just load biometric state
    final biometricsEnabled = await BiometricService.instance.isEnabled();
    if (!mounted) return;
    setState(() {
      _biometricsEnabled = biometricsEnabled;
      _isLoading = false;
    });
  }

  String _resolvedDisplayName(AuthUser? user) {
    final fullName = user?.fullName?.trim() ?? '';
    if (fullName.isNotEmpty) {
      return fullName;
    }

    final email = user?.email.trim() ?? '';
    if (email.contains('@')) {
      return email.split('@').first;
    }

    return 'Account';
  }

  String _initialsFor(String value) {
    final parts = value
        .trim()
        .split(RegExp(r'\s+'))
        .where((part) => part.isNotEmpty)
        .toList();
    if (parts.isEmpty) {
      return 'VS';
    }
    if (parts.length == 1) {
      final word = parts.first;
      return word.isNotEmpty ? word[0].toUpperCase() : 'VS';
    }
    return '${parts.first[0]}${parts.last[0]}'.toUpperCase();
  }

  Future<void> _handleSignOut() async {
    await ref.read(authProvider.notifier).logout();
    if (!mounted) return;
    Navigator.of(context).pushAndRemoveUntil(
      MaterialPageRoute(builder: (_) => const LoginScreen()),
      (route) => false,
    );
  }

  Future<void> _handleDeleteAccount() async {
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Delete Account'),
        content: const Text(
          'This action is permanent. All your data, savings, and sessions will be revoked. This cannot be undone.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text('Cancel'),
          ),
          TextButton(
            onPressed: () => Navigator.of(context).pop(true),
            style: TextButton.styleFrom(foregroundColor: const Color(0xFFC62828)),
            child: const Text('Delete'),
          ),
        ],
      ),
    );
    if (!mounted || confirmed != true) return;

    await ref.read(authProvider.notifier).deleteAccount();
    if (!mounted) return;
    Navigator.of(context).pushAndRemoveUntil(
      MaterialPageRoute(builder: (_) => const LoginScreen()),
      (route) => false,
    );
  }

  @override
  Widget build(BuildContext context) {
    final user = ref.watch(authProvider).currentUser;
    final displayName = _resolvedDisplayName(user);
    final email = user?.email.trim().isNotEmpty == true ? user!.email : 'No email on file';
    final phoneNumber = user?.phoneNumber?.trim().isNotEmpty == true ? user!.phoneNumber! : 'Not provided';
    final role = user?.role.trim().isNotEmpty == true ? user!.role : 'user';

    return Scaffold(
      backgroundColor: ProfileScreen._surface,
      appBar: AppBar(
        backgroundColor: ProfileScreen._surface,
        elevation: 0,
        scrolledUnderElevation: 0,
        automaticallyImplyLeading: false,
        titleSpacing: 24,
        title: Row(
          children: [
            CircleAvatar(
              radius: 18,
              backgroundColor: ProfileScreen._primaryContainer,
              child: Text(
                _initialsFor(displayName),
                style: GoogleFonts.inter(
                  fontSize: 13,
                  fontWeight: FontWeight.w700,
                  color: ProfileScreen._onPrimary,
                ),
              ),
            ),
            const SizedBox(width: 12),
            Text(
              'VitaSave',
              style: GoogleFonts.inter(
                fontSize: 28,
                fontWeight: FontWeight.w700,
                color: ProfileScreen._primary,
              ),
            ),
          ],
        ),
        actions: [
          Padding(
            padding: const EdgeInsets.only(right: 16),
            child: IconButton(
              icon: const Icon(Icons.notifications_none, color: ProfileScreen._primary),
              onPressed: () {
                Navigator.of(context).push(
                  MaterialPageRoute(
                    builder: (_) => const NotificationPreferencesScreen(),
                  ),
                );
              },
            ),
          ),
        ],
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(0.5),
          child: Container(color: ProfileScreen._outlineVariant, height: 0.5),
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
                    color: ProfileScreen._surfaceContainerLowest,
                    borderRadius: BorderRadius.circular(20),
                    border: Border.all(
                      color: ProfileScreen._outlineVariant,
                      width: 0.5,
                    ),
                  ),
                  child: Column(
                    children: [
                      CircleAvatar(
                        radius: 40,
                        backgroundColor: ProfileScreen._statusSuccessBg,
                        child: Text(
                          _initialsFor(displayName),
                          style: GoogleFonts.inter(
                            fontSize: 28,
                            fontWeight: FontWeight.w700,
                            color: ProfileScreen._statusSuccessText,
                          ),
                        ),
                      ),
                      const SizedBox(height: 16),
                      Text(
                        displayName,
                        textAlign: TextAlign.center,
                        style: GoogleFonts.inter(
                          fontSize: 24,
                          fontWeight: FontWeight.w700,
                          color: ProfileScreen._onSurface,
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        email,
                        textAlign: TextAlign.center,
                        style: GoogleFonts.inter(
                          fontSize: 14,
                          color: ProfileScreen._onSurfaceVariant,
                        ),
                      ),
                      const SizedBox(height: 12),
                      Wrap(
                        alignment: WrapAlignment.center,
                        spacing: 8,
                        runSpacing: 8,
                        children: [
                          _Badge(
                            icon: Icons.login,
                            label: 'Signed in',
                            background: ProfileScreen._statusSuccessBg,
                            foreground: ProfileScreen._statusSuccessText,
                          ),
                          _Badge(
                            icon: Icons.verified_user_outlined,
                            label: 'Role: $role',
                            background: ProfileScreen._surfaceContainerLow,
                            foreground: ProfileScreen._primary,
                          ),
                          _Badge(
                            icon: Icons.fingerprint,
                            label: _biometricsEnabled
                                ? 'Biometrics On'
                                : 'Biometrics Off',
                            background: ProfileScreen._surfaceContainerLow,
                            foreground: ProfileScreen._primary,
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 24),
                Text(
                  'Account Details',
                  style: GoogleFonts.inter(
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    color: ProfileScreen._onSurfaceVariant,
                    letterSpacing: 0.88,
                  ),
                ),
                const SizedBox(height: 12),
                Container(
                  decoration: BoxDecoration(
                    color: ProfileScreen._surfaceContainerLowest,
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(
                      color: ProfileScreen._outlineVariant,
                      width: 0.5,
                    ),
                  ),
                  child: Column(
                    children: [
                      _DetailRow(label: 'Full Name', value: displayName),
                      const Divider(
                        height: 1,
                        thickness: 0.5,
                        color: ProfileScreen._outlineVariant,
                      ),
                      _DetailRow(label: 'Email Address', value: email),
                      const Divider(
                        height: 1,
                        thickness: 0.5,
                        color: ProfileScreen._outlineVariant,
                      ),
                      _DetailRow(label: 'Phone Number', value: phoneNumber),
                      const Divider(
                        height: 1,
                        thickness: 0.5,
                        color: ProfileScreen._outlineVariant,
                      ),
                      _DetailRow(label: 'Role', value: role),
                    ],
                  ),
                ),
                const SizedBox(height: 24),
                Text(
                  'Account',
                  style: GoogleFonts.inter(
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    color: ProfileScreen._onSurfaceVariant,
                    letterSpacing: 0.88,
                  ),
                ),
                const SizedBox(height: 12),
                _MenuCard(
                  children: [
                _MenuTile(
                  icon: Icons.person_outline,
                  title: 'Personal Information',
                  onTap: () async {
                    final updated = await Navigator.of(context).push<bool>(
                      MaterialPageRoute(
                        builder: (_) => const EditProfileScreen(),
                      ),
                    );
                    if (updated == true && mounted) {
                      await _loadProfileState();
                    }
                  },
                ),
                    _MenuTile(
                      icon: Icons.account_balance_wallet_outlined,
                      title: 'Payment Methods',
                      onTap: () {
                        Navigator.of(context).push(
                          MaterialPageRoute(
                            builder: (_) => const WalletOverviewScreen(),
                          ),
                        );
                      },
                    ),
                    _MenuTile(
                      icon: Icons.receipt_long_outlined,
                      title: 'Transaction History',
                      onTap: () {
                        Navigator.of(context).push(
                          MaterialPageRoute(
                            builder: (_) => const TransactionHistoryScreen(),
                          ),
                        );
                      },
                    ),
                    _MenuTile(
                      icon: Icons.family_restroom_outlined,
                      title: 'Caregivers',
                      onTap: () {
                        Navigator.of(context).push(
                          MaterialPageRoute(
                            builder: (_) => const CaregiverManagementScreen(),
                          ),
                        );
                      },
                    ),
                  ],
                ),
                const SizedBox(height: 20),
                Text(
                  'Security',
                  style: GoogleFonts.inter(
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    color: ProfileScreen._onSurfaceVariant,
                    letterSpacing: 0.88,
                  ),
                ),
                const SizedBox(height: 12),
                _MenuCard(
                  children: [
                    _MenuTile(
                      icon: Icons.fingerprint,
                      title: 'Biometrics',
                      onTap: () {
                        Navigator.of(context).push(
                          MaterialPageRoute(
                            builder: (_) => const BiometricSettingsScreen(),
                          ),
                        );
                      },
                    ),
                    _MenuTile(
                      icon: Icons.pin_outlined,
                      title: 'Change PIN',
                      onTap: () {
                        Navigator.of(context).push(
                          MaterialPageRoute(
                            builder: (_) => const ChangePinScreen(),
                          ),
                        );
                      },
                    ),
                    _MenuTile(
                      icon: Icons.notifications_outlined,
                      title: 'Notification Preferences',
                      onTap: () {
                        Navigator.of(context).push(
                          MaterialPageRoute(
                            builder: (_) => const NotificationPreferencesScreen(),
                          ),
                        );
                      },
                    ),
                  ],
                ),
                const SizedBox(height: 20),
                Text(
                  'Support',
                  style: GoogleFonts.inter(
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    color: ProfileScreen._onSurfaceVariant,
                    letterSpacing: 0.88,
                  ),
                ),
                const SizedBox(height: 12),
                _MenuCard(
                  children: [
                    _MenuTile(
                      icon: Icons.help_outline,
                      title: 'Help & Support',
                      onTap: () {
                        Navigator.of(context).push(
                          MaterialPageRoute(
                            builder: (_) => const HelpSupportScreen(),
                          ),
                        );
                      },
                    ),
                    _MenuTile(
                      icon: Icons.logout,
                      title: 'Sign Out',
                      onTap: _handleSignOut,
                    ),
                    const Divider(height: 1, thickness: 0.5, color: Color(0xFFC4C5D7)),
                    _MenuTile(
                      icon: Icons.delete_forever,
                      title: 'Delete Account',
                      onTap: _handleDeleteAccount,
                    ),
                  ],
                ),
              ],
            ),
      ),
    );
  }
}

class _Badge extends StatelessWidget {
  final IconData icon;
  final String label;
  final Color background;
  final Color foreground;

  const _Badge({
    required this.icon,
    required this.label,
    required this.background,
    required this.foreground,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
      decoration: BoxDecoration(
        color: background,
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: foreground.withValues(alpha: 0.2), width: 0.5),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, color: foreground, size: 14),
          const SizedBox(width: 4),
          Text(
            label,
            style: GoogleFonts.inter(
              fontSize: 11,
              fontWeight: FontWeight.w700,
              color: foreground,
            ),
          ),
        ],
      ),
    );
  }
}

class _DetailRow extends StatelessWidget {
  final String label;
  final String value;

  const _DetailRow({
    required this.label,
    required this.value,
  });

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            flex: 4,
            child: Text(
              label,
              style: GoogleFonts.inter(
                fontSize: 13,
                fontWeight: FontWeight.w600,
                color: ProfileScreen._onSurfaceVariant,
              ),
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            flex: 6,
            child: Text(
              value,
              textAlign: TextAlign.end,
              style: GoogleFonts.inter(
                fontSize: 13,
                fontWeight: FontWeight.w600,
                color: ProfileScreen._onSurface,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _MenuCard extends StatelessWidget {
  final List<Widget> children;
  const _MenuCard({required this.children});

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: ProfileScreen._surfaceContainerLowest,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: ProfileScreen._outlineVariant, width: 0.5),
      ),
      child: Column(children: children),
    );
  }
}

class _MenuTile extends StatelessWidget {
  final IconData icon;
  final String title;
  final VoidCallback onTap;

  const _MenuTile({
    required this.icon,
    required this.title,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        InkWell(
          onTap: onTap,
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Row(
              children: [
                Container(
                  width: 36,
                  height: 36,
                  decoration: const BoxDecoration(
                    color: ProfileScreen._surfaceContainerLow,
                    shape: BoxShape.circle,
                  ),
                  child: Icon(icon, color: ProfileScreen._primary, size: 18),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Text(
                    title,
                    style: GoogleFonts.inter(
                      fontSize: 14,
                      fontWeight: FontWeight.w600,
                      color: ProfileScreen._onSurface,
                    ),
                  ),
                ),
                const Icon(Icons.chevron_right, color: ProfileScreen._outlineVariant),
              ],
            ),
          ),
        ),
        if (title != 'Sign Out' && title != 'Delete Account')
          const Divider(height: 1, thickness: 0.5, color: Color(0xFFC4C5D7)),
      ],
    );
  }
}
