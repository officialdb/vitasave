import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:vitasave/services/auth_notifier.dart';
import 'package:vitasave/services/wallet_notifier.dart';
import 'package:vitasave/screens/kyc_status_screen.dart';
import 'package:vitasave/screens/wallet_overview_screen.dart';
import 'package:vitasave/screens/top_up_screen.dart';
import 'package:vitasave/screens/triage_consent_screen.dart';
import 'package:vitasave/screens/notifications_screen.dart';
import 'package:vitasave/screens/profile_screen.dart';
import 'package:vitasave/screens/biometric_settings_screen.dart';
import 'package:vitasave/screens/change_pin_screen.dart';
import 'package:vitasave/screens/help_support_screen.dart';
import 'package:vitasave/screens/provider_search_screen.dart';
import 'package:vitasave/screens/active_sessions_list_screen.dart';
import 'package:vitasave/screens/create_session_screen.dart';
import 'package:vitasave/screens/authorization_request_screen.dart';
import 'package:vitasave/screens/claim_detail_screen.dart';
import 'package:vitasave/screens/session_detail_screen.dart';
import 'package:vitasave/screens/triage_history_screen.dart';

// ─── Design System Colors (shared across shell) ─────────────────────────────
const Color _surface = Color(0xFFF9F9FF);
const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
const Color _surfaceVariant = Color(0xFFE2E2E9);
const Color _outlineVariant = Color(0xFFC4C5D7);
const Color _onSurface = Color(0xFF1A1C21);
const Color _onSurfaceVariant = Color(0xFF434655);
const Color _primary = Color(0xFF0030A0);
const Color _primaryContainer = Color(0xFF0F45CF);
const Color _secondary = Color(0xFF516600);
const Color _secondaryFixed = Color(0xFFC7F32C);
const Color _onSecondaryFixed = Color(0xFF171E00);
const Color _statusInfoBg = Color(0xFFE6EEFF);

// ─── Shell ───────────────────────────────────────────────────────────────────
class DashboardHomeScreen extends StatefulWidget {
  const DashboardHomeScreen({super.key});

  @override
  State<DashboardHomeScreen> createState() => _DashboardHomeScreenState();
}

class _DashboardHomeScreenState extends State<DashboardHomeScreen> {
  int _currentIndex = 0;

  final List<_NavItem> _navItems = const [
    _NavItem(icon: Icons.home_outlined, activeIcon: Icons.home, label: 'Home'),
    _NavItem(icon: Icons.medical_services_outlined, activeIcon: Icons.medical_services, label: 'Health'),
    _NavItem(icon: Icons.account_balance_wallet_outlined, activeIcon: Icons.account_balance_wallet, label: 'Wealth'),
    _NavItem(icon: Icons.settings_outlined, activeIcon: Icons.settings, label: 'Settings'),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: _surface,
      appBar: _buildAppBar(),
      body: IndexedStack(
        index: _currentIndex,
        children: const [
          _HomeTab(),
          _HealthTab(),
          WalletOverviewScreen(),
          _SettingsTab(),
        ],
      ),
      bottomNavigationBar: _buildBottomNav(),
    );
  }

  PreferredSizeWidget _buildAppBar() {
    return AppBar(
      backgroundColor: _surface,
      elevation: 0,
      scrolledUnderElevation: 0,
      automaticallyImplyLeading: false,
      titleSpacing: 24,
      title: Row(
        children: [
          Container(
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              border: Border.all(color: _outlineVariant, width: 0.5),
            ),
            child: GestureDetector(
              onTap: () {
                Navigator.push(context, MaterialPageRoute(builder: (_) => const ProfileScreen()));
              },
              child: const CircleAvatar(
                radius: 20,
                backgroundColor: _outlineVariant,
                child: Icon(Icons.person, color: _primary),
              ),
            ),
          ),
          const SizedBox(width: 12),
          Text(
            'VitaSave',
            style: GoogleFonts.inter(
              fontSize: 28,
              fontWeight: FontWeight.w700,
              color: _primary,
              letterSpacing: -0.56,
            ),
          ),
        ],
      ),
      actions: [
        Padding(
          padding: const EdgeInsets.only(right: 16.0),
          child: IconButton(
            icon: const Icon(Icons.notifications_none, color: _primary),
            onPressed: () {
              Navigator.push(context, MaterialPageRoute(builder: (_) => const NotificationsScreen()));
            },
          ),
        ),
      ],
      bottom: PreferredSize(
        preferredSize: const Size.fromHeight(0.5),
        child: Container(color: _outlineVariant, height: 0.5),
      ),
    );
  }

  Widget _buildBottomNav() {
    return Container(
      height: 64,
      decoration: const BoxDecoration(
        color: _surface,
        border: Border(top: BorderSide(color: _outlineVariant, width: 0.5)),
      ),
      child: Row(
        children: List.generate(_navItems.length, (i) {
          final item = _navItems[i];
          final isActive = _currentIndex == i;
          return Expanded(
            child: GestureDetector(
              onTap: () => setState(() => _currentIndex = i),
              behavior: HitTestBehavior.opaque,
              child: AnimatedContainer(
                duration: const Duration(milliseconds: 200),
                margin: const EdgeInsets.symmetric(horizontal: 6, vertical: 8),
                decoration: isActive
                    ? BoxDecoration(
                        color: _secondaryFixed.withValues(alpha: 0.2),
                        borderRadius: BorderRadius.circular(12),
                      )
                    : null,
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Icon(
                      isActive ? item.activeIcon : item.icon,
                      color: isActive ? _primary : _onSurfaceVariant,
                      size: 22,
                    ),
                    const SizedBox(height: 2),
                    Text(
                      item.label,
                      style: GoogleFonts.inter(
                        fontSize: 10,
                        fontWeight: isActive ? FontWeight.w700 : FontWeight.w400,
                        color: isActive ? _primary : _onSurfaceVariant,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          );
        }),
      ),
    );
  }
}

// ─── Nav item model ──────────────────────────────────────────────────────────
class _NavItem {
  final IconData icon;
  final IconData activeIcon;
  final String label;
  const _NavItem({required this.icon, required this.activeIcon, required this.label});
}

// ─── Home Tab ────────────────────────────────────────────────────────────────
class _HomeTab extends ConsumerWidget {
  const _HomeTab();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final user = ref.watch(authProvider).currentUser;
    final userName = user?.fullName?.split(' ').first ?? 'User';
    
    final walletState = ref.watch(walletProvider);
    String formatCurrency(double amount) {
      return '₦${amount.toStringAsFixed(2).replaceAllMapped(RegExp(r'(\d{1,3})(?=(\d{3})+(?!\d))'), (Match m) => '${m[1]},')}';
    }
    return SafeArea(
      child: SingleChildScrollView(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 24.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Welcome Section
              Text(
                'Good Morning, $userName',
                style: GoogleFonts.inter(
                  fontSize: 24,
                  fontWeight: FontWeight.w600,
                  color: _onSurface,
                  height: 32 / 24,
                ),
              ),
              const SizedBox(height: 4),
              Text(
                'Here is your healthcare financial summary.',
                style: GoogleFonts.inter(
                  fontSize: 15,
                  fontWeight: FontWeight.w400,
                  color: _onSurfaceVariant,
                  height: 22 / 15,
                ),
              ),
              const SizedBox(height: 24),

              // Available Balance Card
              Container(
                height: 160,
                width: double.infinity,
                decoration: BoxDecoration(
                  gradient: const LinearGradient(
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                    colors: [Color(0xFF0F45CF), Color(0xFF0030A0)],
                  ),
                  borderRadius: BorderRadius.circular(16),
                  boxShadow: [
                    BoxShadow(
                      color: Colors.black.withValues(alpha: 0.1),
                      blurRadius: 10,
                      offset: const Offset(0, 4),
                    ),
                  ],
                ),
                clipBehavior: Clip.antiAlias,
                child: Stack(
                  children: [
                    Positioned(
                      top: -64, right: -64,
                      child: Container(
                        width: 128, height: 128,
                        decoration: BoxDecoration(
                          color: Colors.white.withValues(alpha: 0.1),
                          shape: BoxShape.circle,
                        ),
                      ),
                    ),
                    Positioned(
                      bottom: -48, left: -48,
                      child: Container(
                        width: 96, height: 96,
                        decoration: BoxDecoration(
                          color: _primaryContainer.withValues(alpha: 0.3),
                          shape: BoxShape.circle,
                        ),
                      ),
                    ),
                    Padding(
                      padding: const EdgeInsets.all(20.0),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text('AVAILABLE BALANCE',
                                    style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: Colors.white.withValues(alpha: 0.7), letterSpacing: 0.88)),
                                  const SizedBox(height: 2),
                                  Text('Virtual Card',
                                    style: GoogleFonts.inter(fontSize: 12, color: Colors.white.withValues(alpha: 0.5))),
                                ],
                              ),
                              Text('VitaSave',
                                style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: Colors.white, letterSpacing: -0.36)),
                            ],
                          ),
                          walletState.when(
                            data: (data) => Text(
                              formatCurrency(data.wallet.availableBalance),
                              style: GoogleFonts.inter(fontSize: 28, fontWeight: FontWeight.w700, color: Colors.white),
                            ),
                            loading: () => const CircularProgressIndicator(color: Colors.white),
                            error: (err, stack) => Text(
                              'Error loading balance',
                              style: GoogleFonts.inter(fontSize: 16, color: Colors.white),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 16),

              // In-Escrow & Total Saved
              Row(
                children: [
                  Expanded(
                    child: Container(
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: _surfaceContainerLowest,
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: _outlineVariant, width: 0.5),
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(children: [
                            Container(padding: const EdgeInsets.all(8), decoration: const BoxDecoration(color: _surfaceVariant, shape: BoxShape.circle),
                              child: const Icon(Icons.lock_outline, size: 16, color: _onSurface)),
                            const SizedBox(width: 8),
                            Text('IN-ESCROW', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: _onSurfaceVariant, letterSpacing: 0.88)),
                          ]),
                          const SizedBox(height: 12),
                          walletState.when(
                            data: (data) => Text(
                              formatCurrency(data.wallet.pendingBalance),
                              style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700, color: _onSurface, letterSpacing: -0.48),
                            ),
                            loading: () => const CircularProgressIndicator(),
                            error: (err, stack) => Text(
                              'Error',
                              style: GoogleFonts.inter(fontSize: 16, color: _onSurface),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: Container(
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: _secondaryFixed.withValues(alpha: 0.1),
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: _secondary.withValues(alpha: 0.2), width: 0.5),
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(children: [
                            Container(padding: const EdgeInsets.all(8), decoration: const BoxDecoration(color: _secondaryFixed, shape: BoxShape.circle),
                              child: const Icon(Icons.savings_outlined, size: 16, color: _onSecondaryFixed)),
                            const SizedBox(width: 8),
                            Text('TOTAL SAVED', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: _onSurfaceVariant, letterSpacing: 0.88)),
                          ]),
                          const SizedBox(height: 12),
                          walletState.when(
                            data: (data) => Text(
                              formatCurrency(data.wallet.totalBalance),
                              style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700, color: _secondary, letterSpacing: -0.48),
                            ),
                            loading: () => const CircularProgressIndicator(),
                            error: (err, stack) => Text(
                              'Error',
                              style: GoogleFonts.inter(fontSize: 16, color: _secondary),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 32),

              // Quick Actions
              Text('Quick Actions', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w600, color: _onSurface)),
              const SizedBox(height: 16),
              Row(
                children: [
                  _QuickActionButton(
                    icon: Icons.medical_information_outlined, 
                    label: 'Triage', 
                    iconColor: _primary, 
                    bgColor: _primary.withValues(alpha: 0.1),
                    onTap: () {
                      Navigator.push(context, MaterialPageRoute(builder: (_) => const TriageConsentScreen()));
                    },
                  ),
                  _QuickActionButton(
                    icon: Icons.add, 
                    label: 'Top-Up', 
                    iconColor: _primary, 
                    bgColor: _primary.withValues(alpha: 0.1),
                    onTap: () {
                      Navigator.push(context, MaterialPageRoute(builder: (_) => const TopUpScreen()));
                    },
                  ),
                  _QuickActionButton(
                    icon: Icons.play_arrow, 
                    label: 'Start Session', 
                    iconColor: _onSecondaryFixed, 
                    bgColor: _secondaryFixed,
                    onTap: () {
                      Navigator.push(context, MaterialPageRoute(builder: (_) => const CreateSessionScreen()));
                    },
                  ),
                ],
              ),
              const SizedBox(height: 32),

              // Active Care Sessions
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text('Active Care Sessions', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w600, color: _onSurface)),
                  GestureDetector(
                    onTap: () {
                      Navigator.push(context, MaterialPageRoute(builder: (_) => const ActiveSessionsListScreen()));
                    },
                    child: Text('View All', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500, color: _primary)),
                  ),
                ],
              ),
              const SizedBox(height: 16),
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: _surfaceContainerLowest,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                ),
                child: Column(
                  children: [
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Expanded(
                          child: Row(
                            children: [
                              Container(
                                width: 40, height: 40,
                                decoration: const BoxDecoration(color: _statusInfoBg, shape: BoxShape.circle),
                                child: const Icon(Icons.local_hospital_outlined, color: _primary, size: 20),
                              ),
                              const SizedBox(width: 12),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text('St. Jude Hospital Visit',
                                      style: GoogleFonts.inter(fontSize: 15, fontWeight: FontWeight.w600, color: _onSurface)),
                                    Text('General Consultation',
                                      style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant)),
                                  ],
                                ),
                              ),
                            ],
                          ),
                        ),
                        const SizedBox(width: 8),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                          decoration: BoxDecoration(
                            color: _primary.withValues(alpha: 0.1),
                            borderRadius: BorderRadius.circular(16),
                          ),
                          child: Text('IN PROGRESS',
                            style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: _primary, letterSpacing: 0.88)),
                        ),
                      ],
                    ),
                    const SizedBox(height: 16),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text('Escrow Funding', style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant)),
                        Text('₦15,000 / ₦30,000', style: GoogleFonts.inter(fontSize: 12, fontWeight: FontWeight.w500, color: _primary)),
                      ],
                    ),
                    const SizedBox(height: 8),
                    LayoutBuilder(builder: (context, constraints) {
                      return Container(
                        height: 8,
                        width: double.infinity,
                        decoration: BoxDecoration(color: _surfaceVariant, borderRadius: BorderRadius.circular(4)),
                        child: Stack(children: [
                          Container(
                            width: constraints.maxWidth * 0.5,
                            decoration: BoxDecoration(color: _primary, borderRadius: BorderRadius.circular(4)),
                          ),
                        ]),
                      );
                    }),
                  ],
                ),
              ),
              const SizedBox(height: 24),
            ],
          ),
        ),
      ),
    );
  }
}

// ─── Quick Action Button ─────────────────────────────────────────────────────
class _QuickActionButton extends StatelessWidget {
  final IconData icon;
  final String label;
  final Color iconColor;
  final Color bgColor;
  final VoidCallback? onTap;

  const _QuickActionButton({
    required this.icon, 
    required this.label, 
    required this.iconColor, 
    required this.bgColor,
    this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 4.0),
        child: GestureDetector(
          onTap: onTap,
          child: Container(
            padding: const EdgeInsets.symmetric(vertical: 16),
            decoration: BoxDecoration(
            color: _surfaceContainerLowest,
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: _outlineVariant, width: 0.5),
          ),
          child: Column(children: [
            Container(
              width: 48, height: 48,
              decoration: BoxDecoration(color: bgColor, shape: BoxShape.circle),
              child: Icon(icon, color: iconColor, size: 24),
            ),
            const SizedBox(height: 8),
            Text(label, style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w500, color: _onSurface), textAlign: TextAlign.center),
          ]),
        ),
      ),
    ),
  );
}
}

// ─── Health Tab ──────────────────────────────────────────────────────────────
class _HealthTab extends StatelessWidget {
  const _HealthTab();

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: SingleChildScrollView(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(24, 24, 24, 32),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Health Records & Care',
                style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700, color: _onSurface)),
              const SizedBox(height: 6),
              Text('Triage, sessions, providers, and claims in one place.',
                style: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant)),
              const SizedBox(height: 24),
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(20),
                decoration: BoxDecoration(
                  gradient: const LinearGradient(
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                    colors: [Color(0xFF0F45CF), Color(0xFF0030A0)],
                  ),
                  borderRadius: BorderRadius.circular(16),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Start a new care flow', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: Colors.white.withValues(alpha: 0.8), letterSpacing: 0.88)),
                    const SizedBox(height: 8),
                    Text('Begin triage or set up a session', style: GoogleFonts.inter(fontSize: 20, fontWeight: FontWeight.w700, color: Colors.white)),
                    const SizedBox(height: 16),
                    Row(
                      children: [
                        Expanded(
                          child: ElevatedButton(
                            onPressed: () {
                              Navigator.push(context, MaterialPageRoute(builder: (_) => const TriageConsentScreen()));
                            },
                            style: ElevatedButton.styleFrom(
                              backgroundColor: Colors.white,
                              foregroundColor: _primary,
                              elevation: 0,
                              minimumSize: const Size.fromHeight(44),
                              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                            ),
                            child: Text('Start Triage', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                          ),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: OutlinedButton(
                            onPressed: () {
                              Navigator.push(context, MaterialPageRoute(builder: (_) => const CreateSessionScreen()));
                            },
                            style: OutlinedButton.styleFrom(
                              foregroundColor: Colors.white,
                              side: const BorderSide(color: Colors.white, width: 1.5),
                              minimumSize: const Size.fromHeight(44),
                              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                            ),
                            child: Text('Set Budget', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),
              Text('Care Tools', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w600, color: _onSurface)),
              const SizedBox(height: 16),
              GridView.count(
                crossAxisCount: 2,
                mainAxisSpacing: 12,
                crossAxisSpacing: 12,
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                childAspectRatio: 1.05,
                children: [
                  _HealthActionTile(
                    icon: Icons.search,
                    title: 'Find Provider',
                    subtitle: 'Search hospitals and specialists',
                    onTap: () {
                      Navigator.push(context, MaterialPageRoute(builder: (_) => const ProviderSearchScreen()));
                    },
                  ),
                  _HealthActionTile(
                    icon: Icons.calendar_month,
                    title: 'Active Sessions',
                    subtitle: 'Join or review care sessions',
                    onTap: () {
                      Navigator.push(context, MaterialPageRoute(builder: (_) => const ActiveSessionsListScreen()));
                    },
                  ),
                  _HealthActionTile(
                    icon: Icons.assignment_outlined,
                    title: 'Authorize Claim',
                    subtitle: 'Review and approve claim requests',
                    onTap: () {
                      Navigator.push(context, MaterialPageRoute(builder: (_) => const AuthorizationRequestScreen()));
                    },
                  ),
                  _HealthActionTile(
                    icon: Icons.receipt_long_outlined,
                    title: 'Claim Detail',
                    subtitle: 'View claim breakdown and receipt',
                    onTap: () {
                      Navigator.push(context, MaterialPageRoute(builder: (_) => const ClaimDetailScreen()));
                    },
                  ),
                  _HealthActionTile(
                    icon: Icons.history,
                    title: 'Triage History',
                    subtitle: 'Review past assessments',
                    onTap: () {
                      Navigator.push(context, MaterialPageRoute(builder: (_) => const TriageHistoryScreen()));
                    },
                  ),
                  _HealthActionTile(
                    icon: Icons.fact_check_outlined,
                    title: 'Session Detail',
                    subtitle: 'Open the current session summary',
                    onTap: () {
                      Navigator.push(context, MaterialPageRoute(builder: (_) => const SessionDetailScreen()));
                    },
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

class _HealthActionTile extends StatelessWidget {
  final IconData icon;
  final String title;
  final String subtitle;
  final VoidCallback onTap;

  const _HealthActionTile({
    required this.icon,
    required this.title,
    required this.subtitle,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(16),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: _surfaceContainerLowest,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: _outlineVariant, width: 0.5),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisAlignment: MainAxisAlignment.start,
          children: [
            Container(
              width: 40,
              height: 40,
              decoration: BoxDecoration(color: _statusInfoBg, shape: BoxShape.circle),
              child: Icon(icon, color: _primary),
            ),
            const SizedBox(height: 12),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w700, color: _onSurface),
                ),
                const SizedBox(height: 4),
                Text(
                  subtitle,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: GoogleFonts.inter(fontSize: 11, color: _onSurfaceVariant),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

// ─── Settings Tab ────────────────────────────────────────────────────────────
class _SettingsTab extends StatelessWidget {
  const _SettingsTab();

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Settings',
              style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w600, color: _onSurface)),
            const SizedBox(height: 4),
            Text('Manage your account & preferences.',
              style: GoogleFonts.inter(fontSize: 15, color: _onSurfaceVariant)),
            const SizedBox(height: 24),

            // KYC & Identity
            _SettingsTile(
              icon: Icons.verified_user_outlined,
              title: 'KYC & Identity',
              subtitle: 'Tier 1 Verified · Tap to upgrade',
              onTap: () => Navigator.push(context,
                MaterialPageRoute(builder: (_) => const KycStatusScreen())),
            ),
            // Notifications
            _SettingsTile(
              icon: Icons.notifications_outlined,
              title: 'Notifications',
              subtitle: 'Manage push & email alerts',
              onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const NotificationsScreen())),
            ),
            // Security — wires to Biometric Enrollment
            _SettingsTile(
              icon: Icons.security_outlined,
              title: 'Security',
              subtitle: 'PIN, biometrics & 2FA',
              onTap: () => _showSecuritySheet(context),
            ),
            _SettingsTile(
              icon: Icons.help_outline,
              title: 'Help & Support',
              subtitle: 'FAQs and contact',
              onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const HelpSupportScreen())),
            ),
          ],
        ),
      ),
    );
  }

  void _showSecuritySheet(BuildContext context) {
    showModalBottomSheet(
      context: context,
      backgroundColor: _surface,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
      ),
      builder: (_) => Padding(
        padding: const EdgeInsets.fromLTRB(24, 16, 24, 32),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Handle
            Center(
              child: Container(
                width: 40, height: 4,
                decoration: BoxDecoration(color: _outlineVariant, borderRadius: BorderRadius.circular(2)),
              ),
            ),
            const SizedBox(height: 20),
            Text('Security', style: GoogleFonts.inter(fontSize: 20, fontWeight: FontWeight.w700, color: _onSurface)),
            const SizedBox(height: 4),
            Text('Manage how you access your account.', style: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant)),
            const SizedBox(height: 20),
            _SettingsTile(
              icon: Icons.fingerprint,
              title: 'Biometrics',
              subtitle: 'Enable Face ID or fingerprint login',
              onTap: () {
                Navigator.pop(context);
                Navigator.push(context, MaterialPageRoute(builder: (_) => const BiometricSettingsScreen()));
              },
            ),
            _SettingsTile(
              icon: Icons.pin_outlined,
              title: 'Change PIN',
              subtitle: 'Update your security PIN',
              onTap: () {
                Navigator.pop(context);
                Navigator.push(context, MaterialPageRoute(builder: (_) => const ChangePinScreen()));
              },
            ),
          ],
        ),
      ),
    );
  }
}

class _SettingsTile extends StatelessWidget {
  final IconData icon;
  final String title;
  final String subtitle;
  final VoidCallback onTap;
  const _SettingsTile({required this.icon, required this.title, required this.subtitle, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: GestureDetector(
        onTap: onTap,
        child: Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: const Color(0xFFFFFFFF),
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: _outlineVariant, width: 0.5),
          ),
          child: Row(
            children: [
              Container(
                width: 44, height: 44,
                decoration: BoxDecoration(color: _primary.withValues(alpha: 0.08), shape: BoxShape.circle),
                child: Icon(icon, color: _primary, size: 22),
              ),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(title, style: GoogleFonts.inter(fontSize: 15, fontWeight: FontWeight.w600, color: _onSurface)),
                    Text(subtitle, style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant)),
                  ],
                ),
              ),
              Icon(Icons.chevron_right, color: _onSurfaceVariant, size: 20),
            ],
          ),
        ),
      ),
    );
  }
}
