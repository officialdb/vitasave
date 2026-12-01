import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class PrivacyConsentScreen extends StatelessWidget {
  const PrivacyConsentScreen({super.key});

  @override
  Widget build(BuildContext context) {
    // Design System Colors
    const Color surface = Color(0xFFF9F9FF);
    const Color surfaceBright = Color(0xFFF9F9FF);
    const Color surfaceVariant = Color(0xFFE2E2E9);
    const Color outlineVariant = Color(0xFFC4C5D7);
    const Color outline = Color(0xFF747686);
    
    const Color onSurface = Color(0xFF1A1C21);
    const Color onSurfaceVariant = Color(0xFF434655);
    
    const Color primary = Color(0xFF0030A0);
    
    const Color secondary = Color(0xFF516600);
    const Color secondaryFixed = Color(0xFFC7F32C);
    
    const Color error = Color(0xFFBA1A1A);
    const Color onError = Color(0xFFFFFFFF);
    const Color errorContainer = Color(0xFFFFDAD6);
    const Color statusDangerBg = Color(0xFFFDECEA);
    
    const Color statusSuccessText = Color(0xFF2E7D32);
    const Color statusInfoBg = Color(0xFFE6EEFF);

    return Scaffold(
      backgroundColor: surfaceBright,
      appBar: AppBar(
        backgroundColor: surface,
        elevation: 0,
        scrolledUnderElevation: 0,
        shape: const Border(
          bottom: BorderSide(color: outlineVariant, width: 0.5),
        ),
        leading: IconButton(
          icon: const Icon(Icons.menu, color: primary),
          onPressed: () {},
        ),
        title: Text(
          'VitaSave',
          style: GoogleFonts.inter(
            fontSize: 24, // display equivalent for app bar
            fontWeight: FontWeight.w700,
            color: primary,
            letterSpacing: -0.48,
          ),
        ),
        centerTitle: true,
        actions: [
          Padding(
            padding: const EdgeInsets.only(right: 16.0),
            child: CircleAvatar(
              radius: 16,
              backgroundColor: outlineVariant,
              backgroundImage: const NetworkImage(
                'https://lh3.googleusercontent.com/aida-public/AB6AXuBrQMvEB9nJ7PUgtnegw1GEE4DvAJP2aQ11t6m2Tb9omXLhD0bmOR8sjghI6QX1Cq7ev_lbQW2f2IhE8KGHhegQDBmU6i2yrvnExVMow-ItlHRoihycUu6ID7ti1-3SBclArGQ5mXeBaw_JhJPqWIsBmR_d8MlRj3XDMINBYdpYjRq6kg_kH6H3S3TqjhA3RWWDCGRpllJmfKWT8RSeTs2htTrYYy5Ud9qmStL9S4xUN9A86h6SnHxgNiAVwsGtdLqwOK2SjlHStm0',
              ),
              child: Container(
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  border: Border.all(color: outlineVariant, width: 0.5),
                ),
              ),
            ),
          ),
        ],
      ),
      body: SingleChildScrollView(
        child: Padding(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Page Header
              Text(
                'Privacy & Consent',
                style: GoogleFonts.inter(
                  fontSize: 24,
                  fontWeight: FontWeight.w600,
                  color: onSurface,
                  height: 32 / 24,
                ),
              ),
              const SizedBox(height: 4),
              Text(
                'Manage how VitaSave uses your personal and health data. You have full control over your active consents and can modify them at any time.',
                style: GoogleFonts.inter(
                  fontSize: 15,
                  fontWeight: FontWeight.w400,
                  color: onSurfaceVariant,
                  height: 22 / 15,
                ),
              ),
              const SizedBox(height: 32),

              // Consents Layout
              _ConsentItem(
                icon: Icons.analytics,
                iconBgColor: statusInfoBg,
                iconColor: primary,
                title: 'Core Data Processing',
                isActive: true,
                statusColor: statusSuccessText,
                statusText: 'Active Consent',
                description:
                    'Allows VitaSave to process your basic health and financial records to provide core savings functionalities.',
                primaryAction: 'Withdraw',
                primaryActionStyle: _ActionStyle.outlinePrimary,
              ),
              const SizedBox(height: 16),
              _ConsentItem(
                icon: Icons.psychology,
                iconBgColor: secondaryFixed,
                iconColor: secondary,
                title: 'AI Health Triage',
                isActive: true,
                statusColor: statusSuccessText,
                statusText: 'Active Consent',
                description:
                    'Enables automated analysis of your symptom reports to suggest relevant health-savings pathways.',
                primaryAction: 'Withdraw',
                primaryActionStyle: _ActionStyle.outlinePrimary,
              ),
              const SizedBox(height: 16),
              Opacity(
                opacity: 0.75,
                child: _ConsentItem(
                  icon: Icons.handshake,
                  iconBgColor: surfaceVariant,
                  iconColor: onSurfaceVariant,
                  title: 'Partner Data Sharing',
                  isActive: false,
                  statusColor: outline,
                  statusText: 'Withdrawn',
                  description:
                      'Sharing anonymized data with clinical partners for research and tailored financial offers.',
                  primaryAction: 'Opt-In Again',
                  primaryActionStyle: _ActionStyle.solidPrimary,
                ),
              ),
              const SizedBox(height: 40),

              // Danger Zone
              Container(
                decoration: const BoxDecoration(
                  border: Border(
                    top: BorderSide(color: outlineVariant, width: 0.5),
                  ),
                ),
                padding: const EdgeInsets.only(top: 24),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        const Icon(Icons.warning, color: error, size: 20),
                        const SizedBox(width: 4),
                        Text(
                          'Danger Zone',
                          style: GoogleFonts.inter(
                            fontSize: 18,
                            fontWeight: FontWeight.w600,
                            color: error,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 16),
                    Container(
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: statusDangerBg,
                        borderRadius: BorderRadius.circular(8),
                        border: Border.all(color: errorContainer, width: 0.5),
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Request Data Deletion',
                            style: GoogleFonts.inter(
                              fontSize: 14,
                              fontWeight: FontWeight.w700,
                              color: onSurface,
                            ),
                          ),
                          const SizedBox(height: 4),
                          Text(
                            'Permanently delete your account and all associated health and financial data. This action cannot be undone.',
                            style: GoogleFonts.inter(
                              fontSize: 12,
                              fontWeight: FontWeight.w400,
                              color: onSurfaceVariant,
                              height: 16 / 12,
                            ),
                          ),
                          const SizedBox(height: 16),
                          SizedBox(
                            width: double.infinity,
                            height: 40,
                            child: ElevatedButton(
                              onPressed: () {},
                              style: ElevatedButton.styleFrom(
                                backgroundColor: error,
                                foregroundColor: onError,
                                elevation: 0,
                                shape: RoundedRectangleBorder(
                                  borderRadius: BorderRadius.circular(4),
                                ),
                              ),
                              child: Text(
                                'Delete Data',
                                style: GoogleFonts.inter(
                                  fontSize: 14,
                                  fontWeight: FontWeight.w500,
                                ),
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 40),
            ],
          ),
        ),
      ),
      bottomNavigationBar: Container(
        decoration: const BoxDecoration(
          border: Border(
            top: BorderSide(color: outlineVariant, width: 0.5),
          ),
        ),
        child: BottomNavigationBar(
          backgroundColor: surface,
          type: BottomNavigationBarType.fixed,
          selectedItemColor: primary,
          unselectedItemColor: onSurfaceVariant,
          selectedLabelStyle: GoogleFonts.inter(
            fontSize: 10,
            fontWeight: FontWeight.w700,
          ),
          unselectedLabelStyle: GoogleFonts.inter(
            fontSize: 10,
            fontWeight: FontWeight.w400,
          ),
          currentIndex: 3, // Settings
          items: const [
            BottomNavigationBarItem(
              icon: Icon(Icons.home_outlined),
              activeIcon: Icon(Icons.home),
              label: 'Home',
            ),
            BottomNavigationBarItem(
              icon: Icon(Icons.medical_services_outlined),
              activeIcon: Icon(Icons.medical_services),
              label: 'Health',
            ),
            BottomNavigationBarItem(
              icon: Icon(Icons.account_balance_wallet_outlined),
              activeIcon: Icon(Icons.account_balance_wallet),
              label: 'Wealth',
            ),
            BottomNavigationBarItem(
              icon: Icon(Icons.settings),
              label: 'Settings',
            ),
          ],
        ),
      ),
    );
  }
}

enum _ActionStyle { solidPrimary, outlinePrimary }

class _ConsentItem extends StatelessWidget {
  final IconData icon;
  final Color iconBgColor;
  final Color iconColor;
  final String title;
  final bool isActive;
  final Color statusColor;
  final String statusText;
  final String description;
  final String primaryAction;
  final _ActionStyle primaryActionStyle;

  const _ConsentItem({
    required this.icon,
    required this.iconBgColor,
    required this.iconColor,
    required this.title,
    required this.isActive,
    required this.statusColor,
    required this.statusText,
    required this.description,
    required this.primaryAction,
    required this.primaryActionStyle,
  });

  @override
  Widget build(BuildContext context) {
    const Color surface = Color(0xFFF9F9FF);
    const Color outlineVariant = Color(0xFFC4C5D7);
    const Color onSurface = Color(0xFF1A1C21);
    const Color onSurfaceVariant = Color(0xFF434655);
    const Color primary = Color(0xFF0030A0);
    const Color onPrimary = Color(0xFFFFFFFF);

    return Container(
      decoration: BoxDecoration(
        color: surface,
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: outlineVariant, width: 0.5),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.all(16.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Expanded(
                      child: Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Container(
                            width: 40,
                            height: 40,
                            decoration: BoxDecoration(
                              color: iconBgColor,
                              shape: BoxShape.circle,
                            ),
                            child: Icon(icon, color: iconColor, size: 20),
                          ),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  title,
                                  style: GoogleFonts.inter(
                                    fontSize: 18,
                                    fontWeight: FontWeight.w600,
                                    color: onSurface,
                                    height: 24 / 18,
                                  ),
                                ),
                                const SizedBox(height: 4),
                                Row(
                                  children: [
                                    Container(
                                      width: 8,
                                      height: 8,
                                      decoration: BoxDecoration(
                                        color: statusColor,
                                        shape: BoxShape.circle,
                                      ),
                                    ),
                                    const SizedBox(width: 4),
                                    Text(
                                      statusText,
                                      style: GoogleFonts.inter(
                                        fontSize: 12,
                                        fontWeight: FontWeight.w400,
                                        color: statusColor,
                                      ),
                                    ),
                                  ],
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ),
                    IconButton(
                      padding: EdgeInsets.zero,
                      constraints: const BoxConstraints(),
                      icon: const Icon(Icons.more_vert, color: onSurfaceVariant),
                      onPressed: () {},
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                Text(
                  description,
                  style: GoogleFonts.inter(
                    fontSize: 15,
                    fontWeight: FontWeight.w400,
                    color: onSurfaceVariant,
                    height: 22 / 15,
                  ),
                ),
              ],
            ),
          ),
          Container(
            padding: const EdgeInsets.all(16),
            decoration: const BoxDecoration(
              border: Border(
                top: BorderSide(color: outlineVariant, width: 0.5),
              ),
            ),
            child: Row(
              children: [
                if (isActive) ...[
                  Expanded(
                    child: SizedBox(
                      height: 40,
                      child: OutlinedButton.icon(
                        onPressed: () {},
                        icon: const Icon(Icons.visibility, size: 18),
                        label: Text(
                          'View Policy',
                          style: GoogleFonts.inter(
                            fontSize: 14,
                            fontWeight: FontWeight.w500,
                          ),
                        ),
                        style: OutlinedButton.styleFrom(
                          foregroundColor: onSurface,
                          side: const BorderSide(
                            color: outlineVariant,
                            width: 0.5,
                          ),
                          shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(4),
                          ),
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                ],
                Expanded(
                  child: SizedBox(
                    height: 40,
                    child: primaryActionStyle == _ActionStyle.outlinePrimary
                        ? OutlinedButton(
                            onPressed: () {},
                            style: OutlinedButton.styleFrom(
                              foregroundColor: primary,
                              side: const BorderSide(
                                color: primary,
                                width: 1.5,
                              ),
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(4),
                              ),
                            ),
                            child: Text(
                              primaryAction,
                              style: GoogleFonts.inter(
                                fontSize: 14,
                                fontWeight: FontWeight.w500,
                              ),
                            ),
                          )
                        : ElevatedButton(
                            onPressed: () {},
                            style: ElevatedButton.styleFrom(
                              backgroundColor: primary,
                              foregroundColor: onPrimary,
                              elevation: 0,
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(4),
                              ),
                            ),
                            child: Text(
                              primaryAction,
                              style: GoogleFonts.inter(
                                fontSize: 14,
                                fontWeight: FontWeight.w500,
                              ),
                            ),
                          ),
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
