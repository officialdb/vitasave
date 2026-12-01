import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/notification_detail_screen.dart';
import 'package:vitasave/screens/notification_preferences_screen.dart';

class NotificationsScreen extends StatefulWidget {
  const NotificationsScreen({super.key});

  @override
  State<NotificationsScreen> createState() => _NotificationsScreenState();
}

class _NotificationsScreenState extends State<NotificationsScreen> {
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
  static const Color _statusWarningBg = Color(0xFFFFF8E1);
  static const Color _statusWarningText = Color(0xFFF57F17);
  static const Color _statusDangerBg = Color(0xFFFDECEA);
  static const Color _statusDangerText = Color(0xFFC62828);

  String _selectedFilter = 'All';

  final List<_NotificationItem> _items = [
    _NotificationItem(
      filter: 'Claims',
      icon: Icons.shield_outlined,
      title: 'Claim Approved',
      time: '2m ago',
      body: 'Your recent dental claim for Dr. Smith\'s clinic has been fully approved. Funds will be deposited within 48 hours.',
      unread: true,
      iconBg: _statusInfoBg,
      iconColor: _primary,
    ),
    _NotificationItem(
      filter: 'Wallet',
      icon: Icons.account_balance_wallet_outlined,
      title: 'Employer Match Deposited',
      time: '1h ago',
      body: 'Your Q3 employer matching contribution of USD 450.00 has been successfully added to your VitaSave wallet.',
      unread: true,
      iconBg: _statusSuccessBg,
      iconColor: _statusSuccessText,
    ),
    _NotificationItem(
      filter: 'Sessions',
      icon: Icons.event_outlined,
      title: 'Upcoming Telehealth Session',
      time: 'Yesterday',
      body: 'Reminder: Your consultation with Dr. Miller is scheduled for tomorrow at 10:00 AM EST. Please complete the pre-screening form.',
      unread: false,
      iconBg: _surfaceContainerLow,
      iconColor: _onSurfaceVariant,
    ),
    _NotificationItem(
      filter: 'Referrals',
      icon: Icons.card_membership_outlined,
      title: 'Referral Bonus Earned',
      time: 'Oct 12',
      body: 'Sarah just completed her first premium deposit! A USD 50 wellness credit has been applied to your account.',
      unread: false,
      iconBg: _surfaceContainerLow,
      iconColor: _onSurfaceVariant,
    ),
    _NotificationItem(
      filter: 'Claims',
      icon: Icons.receipt_long_outlined,
      title: 'Action Required: Receipt Missing',
      time: 'Oct 10',
      body: 'We need an itemized receipt to process your vision claim from Oct 5. Please upload it at your earliest convenience.',
      unread: false,
      iconBg: _statusWarningBg,
      iconColor: _statusWarningText,
      actionLabel: 'Upload Document',
    ),
    _NotificationItem(
      filter: 'Security',
      icon: Icons.lock_outline,
      title: 'New Login Detected',
      time: 'Oct 8',
      body: 'We noticed a login to your account from a new device in Lagos. If this was not you, please review your security settings.',
      unread: false,
      iconBg: _statusDangerBg,
      iconColor: _statusDangerText,
    ),
  ];

  @override
  Widget build(BuildContext context) {
    final items = _selectedFilter == 'All'
        ? _items
        : _items.where((item) => item.filter == _selectedFilter).toList();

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
        actions: [
          IconButton(
            icon: const Icon(Icons.tune, color: _primary),
            onPressed: () {
              Navigator.push(context, MaterialPageRoute(builder: (_) => const NotificationPreferencesScreen()));
            },
          ),
        ],
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(0.5),
          child: Container(color: _outlineVariant, height: 0.5),
        ),
      ),
      body: SafeArea(
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(24, 20, 24, 12),
              child: SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                child: Row(
                  children: [
                    _FilterChip(label: 'All', selected: _selectedFilter == 'All', onTap: () => setState(() => _selectedFilter = 'All')),
                    const SizedBox(width: 8),
                    _FilterChip(label: 'Claims', selected: _selectedFilter == 'Claims', onTap: () => setState(() => _selectedFilter = 'Claims')),
                    const SizedBox(width: 8),
                    _FilterChip(label: 'Sessions', selected: _selectedFilter == 'Sessions', onTap: () => setState(() => _selectedFilter = 'Sessions')),
                    const SizedBox(width: 8),
                    _FilterChip(label: 'Referrals', selected: _selectedFilter == 'Referrals', onTap: () => setState(() => _selectedFilter = 'Referrals')),
                  ],
                ),
              ),
            ),
            Expanded(
              child: ListView.separated(
                padding: const EdgeInsets.fromLTRB(24, 8, 24, 24),
                itemCount: items.length,
                separatorBuilder: (context, _) => const SizedBox(height: 12),
                itemBuilder: (context, index) {
                  final item = items[index];
                  return _NotificationTile(
                    item: item,
                    onTap: () {
                      Navigator.push(context, MaterialPageRoute(builder: (_) => const NotificationDetailScreen()));
                    },
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _NotificationItem {
  final String filter;
  final IconData icon;
  final String title;
  final String time;
  final String body;
  final bool unread;
  final Color iconBg;
  final Color iconColor;
  final String? actionLabel;

  const _NotificationItem({
    required this.filter,
    required this.icon,
    required this.title,
    required this.time,
    required this.body,
    required this.unread,
    required this.iconBg,
    required this.iconColor,
    this.actionLabel,
  });
}

class _FilterChip extends StatelessWidget {
  final String label;
  final bool selected;
  final VoidCallback onTap;

  const _FilterChip({required this.label, required this.selected, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return ChoiceChip(
      label: Text(label, style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w600, color: selected ? _NotificationsScreenState._onPrimary : _NotificationsScreenState._onSurfaceVariant)),
      selected: selected,
      onSelected: (_) => onTap(),
      selectedColor: _NotificationsScreenState._primary,
      backgroundColor: _NotificationsScreenState._surfaceContainerLowest,
      side: BorderSide(color: selected ? _NotificationsScreenState._primary : _NotificationsScreenState._outlineVariant, width: 0.5),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(999)),
      labelPadding: const EdgeInsets.symmetric(horizontal: 12),
    );
  }
}

class _NotificationTile extends StatelessWidget {
  final _NotificationItem item;
  final VoidCallback onTap;

  const _NotificationTile({required this.item, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(16),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: _NotificationsScreenState._surfaceContainerLowest,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: _NotificationsScreenState._outlineVariant, width: 0.5),
        ),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Stack(
              children: [
                Container(
                  width: 44,
                  height: 44,
                  decoration: BoxDecoration(color: item.iconBg, shape: BoxShape.circle),
                  child: Icon(item.icon, color: item.iconColor, size: 22),
                ),
                if (item.unread)
                  Positioned(
                    right: 0,
                    top: 0,
                    child: Container(
                      width: 10,
                      height: 10,
                      decoration: const BoxDecoration(color: _NotificationsScreenState._primary, shape: BoxShape.circle),
                    ),
                  ),
              ],
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(
                        child: Text(
                          item.title,
                          style: GoogleFonts.inter(fontSize: 16, fontWeight: item.unread ? FontWeight.w700 : FontWeight.w600, color: _NotificationsScreenState._onSurface),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Text(item.time, style: GoogleFonts.inter(fontSize: 11, color: _NotificationsScreenState._onSurfaceVariant)),
                    ],
                  ),
                  const SizedBox(height: 8),
                  Text(item.body, style: GoogleFonts.inter(fontSize: 13, color: _NotificationsScreenState._onSurfaceVariant, height: 1.45)),
                  if (item.actionLabel != null) ...[
                    const SizedBox(height: 12),
                    Align(
                      alignment: Alignment.centerLeft,
                      child: OutlinedButton(
                        onPressed: () {},
                        style: OutlinedButton.styleFrom(
                          foregroundColor: _NotificationsScreenState._primary,
                          side: const BorderSide(color: _NotificationsScreenState._primary, width: 1.5),
                          minimumSize: const Size(0, 32),
                          padding: const EdgeInsets.symmetric(horizontal: 12),
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(999)),
                        ),
                        child: Text(item.actionLabel!, style: GoogleFonts.inter(fontSize: 12, fontWeight: FontWeight.w600)),
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
