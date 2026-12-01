import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/login_screen.dart';
import 'package:vitasave/screens/registration_screen.dart';

class WelcomeScreen extends StatelessWidget {
  const WelcomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    // Colors from the design system
    const Color primaryColor = Color(0xFF0030A0);
    const Color onSurface = Color(0xFF1A1C21);
    const Color onSurfaceVariant = Color(0xFF434655);
    const Color surfaceContainerLowest = Color(0xFFFFFFFF);
    const Color borderNeutral = Color(0xFFCAD1E4);
    const Color onPrimary = Color(0xFFFFFFFF);
    
    // Feature Colors
    const Color primaryContainer = Color(0xFF0F45CF);
    const Color secondaryColor = Color(0xFF516600);
    const Color secondaryContainer = Color(0xFFC7F32C);
    const Color surfaceContainerHigh = Color(0xFFE8E7EF);

    return Scaffold(
      backgroundColor: const Color(0xFFF9F9FF),
      body: SingleChildScrollView(
        child: Column(
          children: [
            // Hero Section
            Container(
              width: double.infinity,
              decoration: const BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: [
                    Color(0xFFE7EBF4), // rgba(231,235,244,1)
                    Color(0xFFF9F9FF), // rgba(249,249,255,1)
                  ],
                ),
              ),
              padding: const EdgeInsets.only(
                top: 80.0,
                left: 24.0,
                right: 24.0,
                bottom: 40.0,
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Logo
                  Row(
                    children: [
                      const Icon(
                        Icons.health_and_safety,
                        color: primaryColor,
                        size: 32,
                      ),
                      const SizedBox(width: 4),
                      Text(
                        'VitaSave',
                        style: GoogleFonts.inter(
                          fontSize: 24,
                          fontWeight: FontWeight.w600,
                          color: primaryColor,
                          letterSpacing: -0.5,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 32),
                  // Headline
                  Text(
                    'Your Health, Secured.',
                    style: GoogleFonts.inter(
                      fontSize: 32,
                      fontWeight: FontWeight.w700,
                      color: onSurface,
                      height: 1.2,
                      letterSpacing: -0.64, // -0.02em
                    ),
                  ),
                  const SizedBox(height: 16),
                  // Subheadline
                  Text(
                    'The easiest way to save for and manage your medical expenses.',
                    style: GoogleFonts.inter(
                      fontSize: 15,
                      fontWeight: FontWeight.w400,
                      color: onSurfaceVariant,
                      height: 22 / 15,
                    ),
                  ),
                  const SizedBox(height: 32),
                  // Buttons
                  SizedBox(
                    width: double.infinity,
                    height: 48,
                    child: ElevatedButton(
                      onPressed: () {
                        Navigator.push(
                          context,
                          MaterialPageRoute(
                            builder: (context) => const RegistrationScreen(),
                          ),
                        );
                      },
                      style: ElevatedButton.styleFrom(
                        backgroundColor: primaryColor,
                        foregroundColor: onPrimary,
                        elevation: 0,
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(4),
                        ),
                      ),
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Text(
                            'Get Started',
                            style: GoogleFonts.inter(
                              fontSize: 14,
                              fontWeight: FontWeight.w500,
                            ),
                          ),
                          const SizedBox(width: 4),
                          const Icon(Icons.arrow_forward, size: 18),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(height: 12),
                  SizedBox(
                    width: double.infinity,
                    height: 48,
                    child: OutlinedButton(
                      onPressed: () {
                        Navigator.push(
                          context,
                          MaterialPageRoute(
                            builder: (context) => const LoginScreen(),
                          ),
                        );
                      },
                      style: OutlinedButton.styleFrom(
                        foregroundColor: primaryColor,
                        side: const BorderSide(color: primaryColor, width: 1.5),
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(4),
                        ),
                      ),
                      child: Text(
                        'Log In',
                        style: GoogleFonts.inter(
                          fontSize: 14,
                          fontWeight: FontWeight.w500,
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(height: 40),
                  // Hero Image (Placeholder using network image from design)
                  Center(
                    child: Stack(
                      children: [
                        Container(
                          width: double.infinity,
                          constraints: const BoxConstraints(maxHeight: 300),
                          decoration: BoxDecoration(
                            borderRadius: BorderRadius.circular(12),
                            border: Border.all(color: borderNeutral, width: 0.5),
                            color: surfaceContainerLowest,
                            boxShadow: [
                              BoxShadow(
                                color: primaryColor.withValues(alpha: 0.05),
                                blurRadius: 40,
                                spreadRadius: 0,
                              ),
                            ],
                          ),
                          clipBehavior: Clip.antiAlias,
                          child: Image.network(
                            'https://lh3.googleusercontent.com/aida-public/AB6AXuAlcWlASG5jYK_H4zQAhNxIOufQKXcAKdcBGJfzqGJX5SGcT3-i8ZDPZA94iBzsAgSLV9br1RkizZHvUXPp1oYIl7QwOJGPWaHxh_3OKpsSGfp0yL9YSwBedKGgdnZrXXkCHwcqCFsfGbZ2nYaJr3FBgoWfvUsZVmNtLOxmBx2fUwKxvojJXyKZwwCHAwl3lBq2zNkIl0vx8MTAb723YU_5VvJZFwjmqhOQTi7nz0zzSLC82dxF8LDUc4HWmXA1bVFfyKBrrgoRUH8',
                            fit: BoxFit.cover,
                            errorBuilder: (context, error, stackTrace) =>
                                const Center(
                              child: Icon(Icons.image,
                                  size: 64, color: borderNeutral),
                            ),
                          ),
                        ),
                        // Decorative elements
                        Positioned(
                          top: 16,
                          right: 16,
                          child: Container(
                            padding: const EdgeInsets.all(8),
                            decoration: BoxDecoration(
                              color: surfaceContainerLowest,
                              borderRadius: BorderRadius.circular(8),
                              border:
                                  Border.all(color: borderNeutral, width: 0.5),
                              boxShadow: const [
                                BoxShadow(
                                  color: Colors.black12,
                                  blurRadius: 4,
                                  offset: Offset(0, 2),
                                )
                              ],
                            ),
                            child: Row(
                              children: [
                                Container(
                                  padding: const EdgeInsets.all(4),
                                  decoration: const BoxDecoration(
                                    color: Color(0xFFE8F5E9),
                                    shape: BoxShape.circle,
                                  ),
                                  child: const Icon(
                                    Icons.trending_up,
                                    color: Color(0xFF2E7D32),
                                    size: 16,
                                  ),
                                ),
                                const SizedBox(width: 8),
                                Text(
                                  '+12.4%',
                                  style: GoogleFonts.inter(
                                    fontSize: 11,
                                    fontWeight: FontWeight.w600,
                                    color: onSurface,
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),
                        Positioned(
                          bottom: 16,
                          left: 16,
                          child: Container(
                            padding: const EdgeInsets.all(8),
                            decoration: BoxDecoration(
                              color: surfaceContainerLowest,
                              borderRadius: BorderRadius.circular(8),
                              border:
                                  Border.all(color: borderNeutral, width: 0.5),
                              boxShadow: const [
                                BoxShadow(
                                  color: Colors.black12,
                                  blurRadius: 4,
                                  offset: Offset(0, 2),
                                )
                              ],
                            ),
                            child: Row(
                              children: [
                                Container(
                                  padding: const EdgeInsets.all(4),
                                  decoration: const BoxDecoration(
                                    color: Color(0xFFE6EEFF),
                                    shape: BoxShape.circle,
                                  ),
                                  child: const Icon(
                                    Icons.security,
                                    color: primaryColor,
                                    size: 16,
                                  ),
                                ),
                                const SizedBox(width: 8),
                                Text(
                                  'Coverage Active',
                                  style: GoogleFonts.inter(
                                    fontSize: 11,
                                    fontWeight: FontWeight.w600,
                                    color: onSurface,
                                  ),
                                ),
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
            
            // Features Section
            Padding(
              padding: const EdgeInsets.all(24.0),
              child: Column(
                children: [
                  _FeatureCard(
                    icon: Icons.account_balance_wallet,
                    iconColor: primaryColor,
                    iconBgColor: primaryContainer.withValues(alpha: 0.1),
                    title: 'Smart Savings',
                    description:
                        'Automated transfers and intelligent goal tracking to ensure you\'re ready for unexpected costs.',
                  ),
                  const SizedBox(height: 12),
                  _FeatureCard(
                    icon: Icons.payments,
                    iconColor: secondaryColor,
                    iconBgColor: secondaryContainer.withValues(alpha: 0.3),
                    title: 'Seamless Payments',
                    description:
                        'Pay providers directly from your account with zero hidden fees and instant confirmations.',
                  ),
                  const SizedBox(height: 12),
                  _FeatureCard(
                    icon: Icons.verified_user,
                    iconColor: onSurface,
                    iconBgColor: surfaceContainerHigh,
                    title: 'Bank-Level Security',
                    description:
                        'Your medical and financial data is protected with military-grade encryption.',
                  ),
                ],
              ),
            ),
            
            // Footer
            Container(
              width: double.infinity,
              padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 24),
              decoration: const BoxDecoration(
                color: Color(0xFFEDEDF4),
                border: Border(
                  top: BorderSide(color: borderNeutral, width: 0.5),
                ),
              ),
              child: Column(
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      const Icon(
                        Icons.health_and_safety,
                        color: onSurfaceVariant,
                        size: 18,
                      ),
                      const SizedBox(width: 4),
                      Text(
                        'VITASAVE © 2026',
                        style: GoogleFonts.inter(
                          fontSize: 11,
                          fontWeight: FontWeight.w600,
                          color: onSurfaceVariant,
                          letterSpacing: 0.88,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      _FooterLink('Terms of Service'),
                      const SizedBox(width: 16),
                      _FooterLink('Privacy Policy'),
                      const SizedBox(width: 16),
                      _FooterLink('Contact Support'),
                    ],
                  ),
                  const SizedBox(height: 24),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _FeatureCard extends StatelessWidget {
  final IconData icon;
  final Color iconColor;
  final Color iconBgColor;
  final String title;
  final String description;

  const _FeatureCard({
    required this.icon,
    required this.iconColor,
    required this.iconBgColor,
    required this.title,
    required this.description,
  });

  @override
  Widget build(BuildContext context) {
    const Color surfaceContainerLowest = Color(0xFFFFFFFF);
    const Color borderNeutral = Color(0xFFCAD1E4);
    const Color onSurface = Color(0xFF1A1C21);
    const Color onSurfaceVariant = Color(0xFF434655);

    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: surfaceContainerLowest,
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: borderNeutral, width: 0.5),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 48,
            height: 48,
            decoration: BoxDecoration(
              color: iconBgColor,
              borderRadius: BorderRadius.circular(8),
            ),
            child: Icon(icon, color: iconColor),
          ),
          const SizedBox(height: 8),
          Text(
            title,
            style: GoogleFonts.inter(
              fontSize: 18,
              fontWeight: FontWeight.w600,
              color: onSurface,
              height: 24 / 18,
            ),
          ),
          const SizedBox(height: 8),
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
    );
  }
}

class _FooterLink extends StatelessWidget {
  final String text;

  const _FooterLink(this.text);

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: () {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text('$text — coming soon'),
            behavior: SnackBarBehavior.floating,
          ),
        );
      },
      child: Text(
        text,
        style: GoogleFonts.inter(
          fontSize: 12,
          fontWeight: FontWeight.w400,
          color: const Color(0xFF434655),
          height: 16 / 12,
        ),
      ),
    );
  }
}
