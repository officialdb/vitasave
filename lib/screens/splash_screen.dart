import 'dart:math';

import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import 'package:vitasave/screens/account_suspended_screen.dart';
import 'package:vitasave/screens/welcome_screen.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:vitasave/services/auth_notifier.dart';

import 'package:vitasave/screens/quick_unlock_screen.dart';
import 'package:vitasave/screens/pin_setup_screen.dart';

class SplashScreen extends ConsumerStatefulWidget {
  const SplashScreen({super.key});

  @override
  ConsumerState<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends ConsumerState<SplashScreen>
    with TickerProviderStateMixin {
  late AnimationController _pulseController;
  late AnimationController _progressController;

  @override
  void initState() {
    super.initState();
    _pulseController = AnimationController(
      vsync: this,
      duration: const Duration(seconds: 3),
    )..repeat(reverse: true);

    _progressController = AnimationController(
      vsync: this,
      duration: const Duration(seconds: 2),
    )..repeat();

  }

  @override
  void dispose() {
    _pulseController.dispose();
    _progressController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    ref.listen(authProvider, (previous, next) {
      if (next.isLoaded && (previous?.isLoaded != true)) {
        Widget nextScreen;
        if (next.isAuthenticated) {
          final user = next.currentUser;
          if (user != null && !user.isActive) {
            nextScreen = const AccountSuspendedScreen();
          } else if (next.hasPinSetup) {
            nextScreen = const QuickUnlockScreen();
          } else {
            nextScreen = const PinSetupScreen();
          }
        } else {
          nextScreen = const WelcomeScreen();
        }

        // Add a tiny artificial delay just to show off the beautiful splash screen :)
        final navigator = Navigator.of(context);
        Future.delayed(const Duration(milliseconds: 1500), () {
          if (mounted) {
            navigator.pushReplacement(
              MaterialPageRoute(builder: (_) => nextScreen),
            );
          }
        });
      }
    });

    // Colors from the design
    const Color surfaceColor = Color(0xFFF9F9FF);
    const Color primaryColor = Color(0xFF0030A0);
    const Color sapphireColor = Color(0xFF0F45CF);
    const Color onSurfaceVariant = Color(0xFF434655);
    const Color surfaceContainerHigh = Color(0xFFE8E7EF);
    const Color outlineColor = Color(0xFF747686);

    return Scaffold(
      backgroundColor: surfaceColor,
      body: Stack(
        children: [
          // Background Pulse Effect
          AnimatedBuilder(
            animation: _pulseController,
            builder: (context, child) {
              // Sine wave for pulsing glow (0.5 to 1.0)
              final pulse = 0.5 + 0.5 * sin(_pulseController.value * pi);
              
              return Container(
                decoration: BoxDecoration(
                  gradient: RadialGradient(
                    center: Alignment.center,
                    radius: 0.8 + 0.2 * pulse,
                    colors: [
                      sapphireColor.withValues(alpha: 0.8 + 0.2 * pulse),
                      surfaceColor,
                    ],
                    stops: const [0.0, 1.0],
                  ),
                ),
              );
            },
          ),
          
          // Overlay for text readability
          Container(
            color: surfaceColor.withValues(alpha: 0.4),
          ),

          // Main Content Container
          SafeArea(
            child: Center(
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 24.0),
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    // Logo Group
                    Text(
                      'VitaSave',
                      style: GoogleFonts.inter(
                        fontSize: 48,
                        fontWeight: FontWeight.w700,
                        color: primaryColor,
                        height: 1.2,
                        letterSpacing: -0.96, // -0.02em
                        shadows: [
                          const Shadow(
                            color: Colors.black12,
                            offset: Offset(0, 1),
                            blurRadius: 2,
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(height: 8),
                    Text(
                      'Save. Triage. Pay.',
                      style: GoogleFonts.inter(
                        fontSize: 18,
                        fontWeight: FontWeight.w600,
                        color: onSurfaceVariant.withValues(alpha: 0.9),
                        height: 24 / 18,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),

          // Loading Indicator Area
          Positioned(
            bottom: 40, // section-margin
            left: 0,
            right: 0,
            child: Column(
              children: [
                // Indeterminate Progress Bar
                Container(
                  width: 200,
                  height: 3,
                  decoration: BoxDecoration(
                    color: surfaceContainerHigh,
                    borderRadius: BorderRadius.circular(1.5),
                  ),
                  child: ClipRRect(
                    borderRadius: BorderRadius.circular(1.5),
                    child: AnimatedBuilder(
                      animation: _progressController,
                      builder: (context, child) {
                        return CustomPaint(
                          painter: _ProgressBarPainter(
                            progress: _progressController.value,
                            color: primaryColor,
                          ),
                        );
                      },
                    ),
                  ),
                ),
                const SizedBox(height: 8), // space-y-sm
                AnimatedBuilder(
                  animation: _pulseController,
                  builder: (context, child) {
                    return Opacity(
                      opacity: 0.5 + 0.5 * _pulseController.value,
                      child: Text(
                        'INITIALIZING...',
                        style: GoogleFonts.inter(
                          fontSize: 11,
                          fontWeight: FontWeight.w600,
                          color: outlineColor,
                          letterSpacing: 0.88, // 0.08em
                        ),
                      ),
                    );
                  },
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _ProgressBarPainter extends CustomPainter {
  final double progress;
  final Color color;

  _ProgressBarPainter({required this.progress, required this.color});

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = color
      ..style = PaintingStyle.fill;

    // Simulate indeterminate progress: left moves slower, right moves faster
    // This is a simplified version of Material's indeterminate bar
    
    // Width of the animated segment is 50%
    final segmentWidth = size.width * 0.5;
    
    // The segment moves from left to right (and loops)
    // When progress is 0, left is -50%, right is 0%
    // When progress is 1, left is 100%, right is 150%
    final left = size.width * (progress * 2 - 0.5);
    final right = left + segmentWidth;

    canvas.drawRRect(
      RRect.fromLTRBAndCorners(
        left.clamp(0.0, size.width),
        0,
        right.clamp(0.0, size.width),
        size.height,
        topLeft: const Radius.circular(1.5),
        topRight: const Radius.circular(1.5),
        bottomLeft: const Radius.circular(1.5),
        bottomRight: const Radius.circular(1.5),
      ),
      paint,
    );
  }

  @override
  bool shouldRepaint(covariant _ProgressBarPainter oldDelegate) {
    return oldDelegate.progress != progress || oldDelegate.color != color;
  }
}
