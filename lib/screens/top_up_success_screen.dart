import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/dashboard_home_screen.dart';

class TopUpSuccessScreen extends StatelessWidget {
  const TopUpSuccessScreen({super.key});

  @override
  Widget build(BuildContext context) {
    // Design System Colors
    const Color background = Color(0xFFF9F9FF);
    const Color surfaceContainerLowest = Color(0xFFFFFFFF);
    const Color outlineVariant = Color(0xFFC4C5D7);
    const Color onBackground = Color(0xFF1A1C21);
    const Color onSurfaceVariant = Color(0xFF434655);
    const Color primary = Color(0xFF0030A0);
    const Color onPrimary = Color(0xFFFFFFFF);
    const Color primaryContainer = Color(0xFF0F45CF);
    const Color secondaryContainer = Color(0xFFC7F32C);
    const Color secondaryFixedDim = Color(0xFFADD500);

    return Scaffold(
      backgroundColor: background,
      body: Stack(
        children: [
          // Ambient Background Effect
          Center(
            child: Container(
              width: 400,
              height: 400,
              decoration: BoxDecoration(
                color: secondaryContainer.withValues(alpha: 0.05),
                shape: BoxShape.circle,
              ),
            ),
          ),
          
          SafeArea(
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 40.0),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                crossAxisAlignment: CrossAxisAlignment.center,
                children: [
                  const Spacer(),
                  
                  // ── Celebratory Icon ─────────────────────────────────────
                  Stack(
                    alignment: Alignment.center,
                    children: [
                      Container(
                        width: 96, height: 96,
                        decoration: BoxDecoration(
                          color: secondaryContainer.withValues(alpha: 0.2),
                          shape: BoxShape.circle,
                        ),
                      ),
                      const Icon(Icons.check_circle, size: 48, color: secondaryFixedDim),
                    ],
                  ),
                  const SizedBox(height: 32),

                  // ── Text Content ─────────────────────────────────────────
                  Text('Wallet Funded Successfully',
                    textAlign: TextAlign.center,
                    style: GoogleFonts.inter(fontSize: 32, fontWeight: FontWeight.w700, color: onBackground, height: 1.2, letterSpacing: -0.64),
                  ),
                  const SizedBox(height: 8),
                  Text('Your top-up has been processed.',
                    textAlign: TextAlign.center,
                    style: GoogleFonts.inter(fontSize: 15, color: onSurfaceVariant),
                  ),
                  const SizedBox(height: 40),

                  // ── Receipt Card ─────────────────────────────────────────
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(24),
                    decoration: BoxDecoration(
                      color: surfaceContainerLowest,
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: outlineVariant, width: 0.5),
                      boxShadow: [
                        BoxShadow(
                          color: const Color(0xFF0F45CF).withValues(alpha: 0.08),
                          blurRadius: 24,
                          offset: const Offset(0, 4),
                          spreadRadius: -12,
                        )
                      ],
                    ),
                    clipBehavior: Clip.antiAlias,
                    child: Stack(
                      children: [
                        Positioned(
                          right: -40, top: -40,
                          child: Container(
                            width: 128, height: 128,
                            decoration: BoxDecoration(
                              color: primaryContainer.withValues(alpha: 0.05),
                              shape: BoxShape.circle,
                            ),
                          ),
                        ),
                        Column(
                          children: [
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Text('Amount Added', style: GoogleFonts.inter(fontSize: 15, color: onSurfaceVariant)),
                                Text('₦10,000', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w600, color: onBackground)),
                              ],
                            ),
                            const SizedBox(height: 16),
                            Divider(color: outlineVariant, thickness: 0.5),
                            const SizedBox(height: 16),
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Text('New Balance', style: GoogleFonts.inter(fontSize: 15, color: onSurfaceVariant)),
                                Text('₦22,450.00', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w600, color: primary)),
                              ],
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                  const Spacer(),
                  
                  // ── Actions ──────────────────────────────────────────────
                  SizedBox(
                    width: double.infinity,
                    height: 48,
                    child: ElevatedButton(
                      onPressed: () {
                        // Pop back to the Dashboard shell
                        Navigator.pushAndRemoveUntil(
                          context,
                          MaterialPageRoute(builder: (context) => const DashboardHomeScreen()),
                          (route) => false,
                        );
                      },
                      style: ElevatedButton.styleFrom(
                        backgroundColor: primary,
                        foregroundColor: onPrimary,
                        elevation: 0,
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                      ),
                      child: Text('Back to Wallet', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
                    ),
                  ),
                  const SizedBox(height: 12),
                  SizedBox(
                    width: double.infinity,
                    height: 48,
                    child: OutlinedButton.icon(
                      onPressed: () {},
                      icon: const Icon(Icons.share, size: 20),
                      label: Text('Share Receipt', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
                      style: OutlinedButton.styleFrom(
                        foregroundColor: primary,
                        side: const BorderSide(color: primary, width: 0.5),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                        backgroundColor: Colors.transparent,
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
