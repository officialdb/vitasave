import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/kyc_tier_2_screen.dart';
import 'dart:ui';

class KycStatusScreen extends StatelessWidget {
  const KycStatusScreen({super.key});

  @override
  Widget build(BuildContext context) {
    // Design System Colors
    const Color surface = Color(0xFFF9F9FF);
    const Color surfaceContainerLowest = Color(0xFFFFFFFF);
    const Color surfaceContainerLow = Color(0xFFF3F3FA);
    const Color surfaceVariant = Color(0xFFE2E2E9);
    const Color outlineVariant = Color(0xFFC4C5D7);
    const Color onSurface = Color(0xFF1A1C21);
    const Color onSurfaceVariant = Color(0xFF434655);
    const Color primary = Color(0xFF0030A0);
    const Color onPrimary = Color(0xFFFFFFFF);
    const Color primaryContainer = Color(0xFF0F45CF);
    const Color primaryFixedDim = Color(0xFFB7C4FF);
    const Color secondaryContainer = Color(0xFFC7F32C);
    const Color secondaryFixed = Color(0xFFC7F32C);
    const Color statusSuccessBg = Color(0xFFE8F5E9);
    const Color statusSuccessText = Color(0xFF2E7D32);
    const Color statusWarningText = Color(0xFFF57F17);
    const Color statusInfoBg = Color(0xFFE6EEFF);

    return Scaffold(
      backgroundColor: surface,
      appBar: AppBar(
        backgroundColor: surface,
        elevation: 0,
        scrolledUnderElevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.menu, color: primary),
          onPressed: () {
            // Handle menu action
          },
        ),
        title: Text(
          'VitaSave',
          style: GoogleFonts.inter(
            fontSize: 24,
            fontWeight: FontWeight.w700,
            color: primary,
            letterSpacing: -0.48,
          ),
        ),
        centerTitle: false,
        actions: [
          Padding(
            padding: const EdgeInsets.only(right: 16.0),
            child: CircleAvatar(
              radius: 16,
              backgroundImage: const NetworkImage(
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuDczNJUzw2VW4kwFnnkdmsSKJ-BMge5HZ0GVp1dg4xYe4PATdvrKF8UfHpCx5P0w609RyMeVc_ckIWXThVo-KfIuHtV9DgwF1jnIeewH8FgpYkSnFtpwmHBtsWdiPxMAWo0GpHUmXMWaPguy-X-mSX1WOJJ-7l9MSjsOYm3fFuZJLBdeL_ShaghbJSY6cRe7BlrxfLAQktV65ReIBoT0qGMQT8XHSyJ4JWxrNoy_TtOI2LAqwzVJAPj4Nh5D3SB-pLC3ZGt-mHghqo'),
              backgroundColor: outlineVariant,
            ),
          ),
        ],
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(1.0),
          child: Container(
            color: outlineVariant,
            height: 0.5,
          ),
        ),
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          child: Padding(
            padding:
                const EdgeInsets.symmetric(horizontal: 24.0, vertical: 24.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Page Header
                Text(
                  'Verification Status',
                  style: GoogleFonts.inter(
                    fontSize: 24,
                    fontWeight: FontWeight.w600,
                    color: onSurface,
                    height: 32 / 24,
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  'Manage your account limits and ensure your financial health data remains secure.',
                  style: GoogleFonts.inter(
                    fontSize: 15,
                    fontWeight: FontWeight.w400,
                    color: onSurfaceVariant,
                    height: 22 / 15,
                  ),
                ),
                const SizedBox(height: 24),

                // Current Tier Card
                Container(
                  decoration: BoxDecoration(
                    color: surfaceContainerLowest,
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(color: outlineVariant, width: 0.5),
                    boxShadow: [
                      BoxShadow(
                        color: Colors.black.withValues(alpha: 0.05),
                        blurRadius: 2,
                        offset: const Offset(0, 1),
                      ),
                    ],
                  ),
                  clipBehavior: Clip.antiAlias,
                  child: IntrinsicHeight(
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        // Left Green Indicator Bar
                        Container(
                          width: 4,
                          color: statusSuccessBg,
                        ),
                        Expanded(
                          child: Padding(
                            padding: const EdgeInsets.all(24.0),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Row(
                                  mainAxisAlignment:
                                      MainAxisAlignment.spaceBetween,
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Expanded(
                                      child: Column(
                                        crossAxisAlignment:
                                            CrossAxisAlignment.start,
                                        children: [
                                          Row(
                                            children: [
                                              const Icon(
                                                Icons.verified_user,
                                                color: statusSuccessText,
                                                size: 24,
                                              ),
                                              const SizedBox(width: 8),
                                              Text(
                                                'Tier 1 Verified',
                                                style: GoogleFonts.inter(
                                                  fontSize: 18,
                                                  fontWeight: FontWeight.w600,
                                                  color: onSurface,
                                                ),
                                              ),
                                            ],
                                          ),
                                          const SizedBox(height: 4),
                                          Text(
                                            'Identity confirmed via Government ID.',
                                            style: GoogleFonts.inter(
                                              fontSize: 12,
                                              fontWeight: FontWeight.w400,
                                              color: onSurfaceVariant,
                                            ),
                                          ),
                                        ],
                                      ),
                                    ),
                                    Container(
                                      padding: const EdgeInsets.symmetric(
                                          horizontal: 12, vertical: 4),
                                      decoration: BoxDecoration(
                                        color: statusSuccessBg,
                                        borderRadius: BorderRadius.circular(16),
                                        border: Border.all(
                                          color: const Color(0xFFA5D6A7),
                                          width: 0.5,
                                        ),
                                      ),
                                      child: Text(
                                        'Active',
                                        style: GoogleFonts.inter(
                                          fontSize: 11,
                                          fontWeight: FontWeight.w600,
                                          color: statusSuccessText,
                                          letterSpacing: 0.88,
                                        ),
                                      ),
                                    ),
                                  ],
                                ),
                                const SizedBox(height: 24),
                                const Divider(
                                    color: outlineVariant, height: 1),
                                const SizedBox(height: 24),
                                Text(
                                  'Current Usage & Limits',
                                  style: GoogleFonts.inter(
                                    fontSize: 14,
                                    fontWeight: FontWeight.w500,
                                    color: onSurface,
                                  ),
                                ),
                                const SizedBox(height: 16),

                                // Daily Limit
                                _buildProgressItem(
                                  title: 'Daily Spending',
                                  warningText: 'Approaching limit',
                                  currentVal: '\$450',
                                  maxVal: '/ \$500',
                                  progress: 0.9,
                                  onSurface: onSurface,
                                  onSurfaceVariant: onSurfaceVariant,
                                  primary: primary,
                                  surfaceVariant: surfaceVariant,
                                  outlineVariant: outlineVariant,
                                  warningColor: statusWarningText,
                                ),
                                const SizedBox(height: 16),

                                // Monthly Limit
                                _buildProgressItem(
                                  title: 'Monthly Spending',
                                  warningText: null,
                                  currentVal: '\$1,200',
                                  maxVal: '/ \$2,500',
                                  progress: 0.48,
                                  onSurface: onSurface,
                                  onSurfaceVariant: onSurfaceVariant,
                                  primary: primary,
                                  surfaceVariant: surfaceVariant,
                                  outlineVariant: outlineVariant,
                                  warningColor: statusWarningText,
                                ),
                              ],
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 24),

                // Upgrade Bento Card
                Container(
                  decoration: BoxDecoration(
                    color: surfaceContainerLow,
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(color: primaryFixedDim, width: 0.5),
                  ),
                  clipBehavior: Clip.antiAlias,
                  child: Stack(
                    children: [
                      // Shaders/Blobs
                      Positioned(
                        right: -128,
                        top: -128,
                        child: Container(
                          width: 384,
                          height: 384,
                          decoration: BoxDecoration(
                            color: primaryFixedDim.withValues(alpha: 0.4),
                            shape: BoxShape.circle,
                          ),
                          child: BackdropFilter(
                            filter: ImageFilter.blur(sigmaX: 80, sigmaY: 80),
                            child: Container(color: Colors.transparent),
                          ),
                        ),
                      ),
                      Positioned(
                        left: -64,
                        bottom: -64,
                        child: Container(
                          width: 256,
                          height: 256,
                          decoration: BoxDecoration(
                            color: secondaryFixed.withValues(alpha: 0.2),
                            shape: BoxShape.circle,
                          ),
                          child: BackdropFilter(
                            filter: ImageFilter.blur(sigmaX: 60, sigmaY: 60),
                            child: Container(color: Colors.transparent),
                          ),
                        ),
                      ),
                      // Content
                      Padding(
                        padding: const EdgeInsets.all(24.0),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              'RECOMMENDED UPGRADE',
                              style: GoogleFonts.inter(
                                fontSize: 11,
                                fontWeight: FontWeight.w600,
                                color: primary,
                                letterSpacing: 1.1,
                              ),
                            ),
                            const SizedBox(height: 8),
                            Row(
                              children: [
                                Text(
                                  'Unlock Tier 2',
                                  style: GoogleFonts.inter(
                                    fontSize: 18,
                                    fontWeight: FontWeight.w600,
                                    color: onSurface,
                                  ),
                                ),
                                const SizedBox(width: 8),
                                const Icon(Icons.stars,
                                    color: secondaryContainer),
                              ],
                            ),
                            const SizedBox(height: 8),
                            Text(
                              'Provide proof of address to dramatically increase your limits and access international healthcare provider networks.',
                              style: GoogleFonts.inter(
                                fontSize: 15,
                                fontWeight: FontWeight.w400,
                                color: onSurfaceVariant,
                              ),
                            ),
                            const SizedBox(height: 16),
                            _buildBenefitItem(
                              icon: Icons.trending_up,
                              title: 'Increased Capacities',
                              subtitle: '\$5,000 Daily / \$25,000 Monthly Limits',
                              primary: primary,
                              primaryContainer: primaryContainer,
                              onSurface: onSurface,
                              onSurfaceVariant: onSurfaceVariant,
                            ),
                            const SizedBox(height: 12),
                            _buildBenefitItem(
                              icon: Icons.public,
                              title: 'Global Health Access',
                              subtitle:
                                  'Pay certified medical providers internationally',
                              primary: primary,
                              primaryContainer: primaryContainer,
                              onSurface: onSurface,
                              onSurfaceVariant: onSurfaceVariant,
                            ),
                            const SizedBox(height: 12),
                            _buildBenefitItem(
                              icon: Icons.speed,
                              title: 'Accelerated Clearances',
                              subtitle:
                                  'Faster withdrawal and settlement times',
                              primary: primary,
                              primaryContainer: primaryContainer,
                              onSurface: onSurface,
                              onSurfaceVariant: onSurfaceVariant,
                            ),
                            const SizedBox(height: 24),
                            // Action Button Area
                            Container(
                              width: double.infinity,
                              padding: const EdgeInsets.all(16),
                              decoration: BoxDecoration(
                                color: surface.withValues(alpha: 0.5),
                                borderRadius: BorderRadius.circular(8),
                                border: Border.all(
                                    color: outlineVariant.withValues(alpha: 0.3),
                                    width: 0.5),
                              ),
                              child: Column(
                                children: [
                                  SizedBox(
                                    width: double.infinity,
                                    height: 48,
                                    child: ElevatedButton(
                                      onPressed: () {
                                        Navigator.push(
                                          context,
                                          MaterialPageRoute(
                                            builder: (context) => const KycTier2Screen(),
                                          ),
                                        );
                                      },
                                      style: ElevatedButton.styleFrom(
                                        backgroundColor: primary,
                                        foregroundColor: onPrimary,
                                        elevation: 0,
                                        shape: RoundedRectangleBorder(
                                          borderRadius:
                                              BorderRadius.circular(4),
                                        ),
                                      ),
                                      child: Row(
                                        mainAxisAlignment:
                                            MainAxisAlignment.center,
                                        children: [
                                          Text(
                                            'Upgrade to Tier 2',
                                            style: GoogleFonts.inter(
                                              fontSize: 14,
                                              fontWeight: FontWeight.w500,
                                            ),
                                          ),
                                          const SizedBox(width: 8),
                                          const Icon(Icons.arrow_forward,
                                              size: 18),
                                        ],
                                      ),
                                    ),
                                  ),
                                  const SizedBox(height: 8),
                                  Row(
                                    mainAxisAlignment: MainAxisAlignment.center,
                                    children: [
                                      Icon(Icons.timer_outlined,
                                          size: 14, color: onSurfaceVariant),
                                      const SizedBox(width: 4),
                                      Text(
                                        'Est. time: 3 minutes',
                                        style: GoogleFonts.inter(
                                          fontSize: 12,
                                          color: onSurfaceVariant,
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
                    ],
                  ),
                ),
                const SizedBox(height: 24),

                // Information Note
                Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: statusInfoBg,
                    borderRadius: BorderRadius.circular(8),
                    border: Border.all(
                        color: primaryFixedDim.withValues(alpha: 0.5),
                        width: 0.5),
                  ),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Padding(
                        padding: EdgeInsets.only(top: 2, right: 12),
                        child: Icon(Icons.info_outline,
                            color: primary, size: 20),
                      ),
                      Expanded(
                        child: RichText(
                          text: TextSpan(
                            style: GoogleFonts.inter(
                              fontSize: 12,
                              fontWeight: FontWeight.w400,
                              color: onSurfaceVariant,
                              height: 16 / 12,
                            ),
                            children: const [
                              TextSpan(
                                text:
                                    'VitaSave complies with international financial regulations. Your data is encrypted end-to-end and is only used for mandatory verification purposes. ',
                              ),
                              TextSpan(
                                text: 'Read our privacy policy',
                                style: TextStyle(
                                  color: primary,
                                  decoration: TextDecoration.underline,
                                ),
                              ),
                              TextSpan(text: '.'),
                            ],
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildProgressItem({
    required String title,
    required String? warningText,
    required String currentVal,
    required String maxVal,
    required double progress,
    required Color onSurface,
    required Color onSurfaceVariant,
    required Color primary,
    required Color surfaceVariant,
    required Color outlineVariant,
    required Color warningColor,
  }) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          crossAxisAlignment: CrossAxisAlignment.end,
          children: [
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: GoogleFonts.inter(
                    fontSize: 15,
                    fontWeight: FontWeight.w400,
                    color: onSurface,
                  ),
                ),
                if (warningText != null)
                  Padding(
                    padding: const EdgeInsets.only(top: 4.0),
                    child: Row(
                      children: [
                        Icon(Icons.warning_amber_rounded,
                            size: 14, color: warningColor),
                        const SizedBox(width: 4),
                        Text(
                          warningText,
                          style: GoogleFonts.inter(
                            fontSize: 12,
                            color: warningColor,
                          ),
                        ),
                      ],
                    ),
                  ),
              ],
            ),
            RichText(
              text: TextSpan(
                style: GoogleFonts.inter(
                  fontSize: 14,
                  fontWeight: FontWeight.w500,
                  color: onSurface,
                ),
                children: [
                  TextSpan(text: currentVal),
                  TextSpan(
                    text: ' $maxVal',
                    style: GoogleFonts.inter(
                      fontWeight: FontWeight.w400,
                      color: onSurfaceVariant,
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
        const SizedBox(height: 8),
        Container(
          height: 12,
          width: double.infinity,
          decoration: BoxDecoration(
            color: surfaceVariant,
            borderRadius: BorderRadius.circular(6),
            border: Border.all(
                color: outlineVariant.withValues(alpha: 0.5), width: 0.5),
          ),
          child: LayoutBuilder(
            builder: (context, constraints) {
              return Stack(
                children: [
                  Container(
                    width: constraints.maxWidth * progress,
                    decoration: BoxDecoration(
                      color: primary,
                      borderRadius: BorderRadius.circular(6),
                    ),
                  ),
                ],
              );
            },
          ),
        ),
      ],
    );
  }

  Widget _buildBenefitItem({
    required IconData icon,
    required String title,
    required String subtitle,
    required Color primary,
    required Color primaryContainer,
    required Color onSurface,
    required Color onSurfaceVariant,
  }) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          padding: const EdgeInsets.all(4),
          decoration: BoxDecoration(
            color: primaryContainer.withValues(alpha: 0.2),
            shape: BoxShape.circle,
            border: Border.all(color: primary.withValues(alpha: 0.2), width: 0.5),
          ),
          child: Icon(icon, color: primary, size: 20),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                title,
                style: GoogleFonts.inter(
                  fontSize: 14,
                  fontWeight: FontWeight.w500,
                  color: onSurface,
                ),
              ),
              Text(
                subtitle,
                style: GoogleFonts.inter(
                  fontSize: 12,
                  fontWeight: FontWeight.w400,
                  color: onSurfaceVariant,
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }

}
