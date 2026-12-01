import 'dart:ui';
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/services/biometric_service.dart';

class BiometricEnrollmentScreen extends StatefulWidget {
  const BiometricEnrollmentScreen({super.key, this.nextScreen});

  final Widget? nextScreen;

  @override
  State<BiometricEnrollmentScreen> createState() =>
      _BiometricEnrollmentScreenState();
}

class _BiometricEnrollmentScreenState extends State<BiometricEnrollmentScreen>
    with SingleTickerProviderStateMixin {
  late AnimationController _pulseController;
  bool _isSubmitting = false;
  String _title = 'Enable Biometrics?';
  String _subtitle = 'Use Face ID or Touch ID for faster, secure access to your medical wallet.';

  @override
  void initState() {
    super.initState();
    _pulseController = AnimationController(
      vsync: this,
      duration: const Duration(seconds: 2),
    )..repeat(reverse: true);
    _loadBiometricCopy();
  }

  @override
  void dispose() {
    _pulseController.dispose();
    super.dispose();
  }

  Future<void> _loadBiometricCopy() async {
    final service = BiometricService.instance;
    final biometrics = await service.availableBiometrics();
    if (!mounted) {
      return;
    }
    setState(() {
      if (biometrics.isEmpty) {
        _title = 'Enable device unlock?';
        _subtitle = 'This device does not expose Face ID or fingerprint to VitaSave yet.';
      } else if (service.faceOrFingerprintLabel(biometrics) == 'Face ID') {
        _title = 'Enable Face ID?';
        _subtitle = 'Use Face ID for faster, secure access to your medical wallet.';
      } else {
        _title = 'Enable Fingerprint?';
        _subtitle = 'Use fingerprint for faster, secure access to your medical wallet.';
      }
    });
  }

  Future<void> _enableBiometrics() async {
    final service = BiometricService.instance;
    final available = await service.isAvailable();
    if (!available) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Biometrics are not available on this device.')),
      );
      _navigateNext();
      return;
    }

    setState(() {
      _isSubmitting = true;
    });

    final authenticated = await service.authenticate(
      reason: 'Confirm biometric enrollment for VitaSave',
      biometricOnly: true,
    );

    if (!mounted) {
      return;
    }

    if (authenticated) {
      await service.setEnabled(true);
      await service.setApprovePaymentsEnabled(true);
      await service.setConfirmSessionsEnabled(true);
      if (!mounted) {
        return;
      }
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Biometrics enabled for this device.')),
      );
      setState(() {
        _isSubmitting = false;
      });
      _navigateNext();
      return;
    }

    setState(() {
      _isSubmitting = false;
    });
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Biometric enrollment was cancelled.')),
    );
  }

  void _navigateNext() {
    if (widget.nextScreen != null) {
      Navigator.pushReplacement(
        context,
        MaterialPageRoute(builder: (context) => widget.nextScreen!),
      );
    } else {
      Navigator.pop(context);
    }
  }

  @override
  Widget build(BuildContext context) {
    // Design System Colors
    const Color surface = Color(0xFFF9F9FF);
    const Color surfaceContainerLowest = Color(0xFFFFFFFF);
    const Color outlineVariant = Color(0xFFC4C5D7);
    const Color onSurface = Color(0xFF1A1C21);
    const Color onSurfaceVariant = Color(0xFF434655);
    const Color primary = Color(0xFF0030A0);
    const Color primaryFixedDim = Color(0xFFB7C4FF);
    const Color onPrimary = Color(0xFFFFFFFF);

    return Scaffold(
      backgroundColor: surface,
      body: Stack(
        children: [
          // Subtle Background Glow
          Positioned.fill(
            child: Center(
              child: Container(
                width: MediaQuery.of(context).size.width * 1.2,
                height: MediaQuery.of(context).size.width * 1.2,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color: primaryFixedDim.withValues(alpha: 0.3),
                ),
                child: BackdropFilter(
                  filter: ImageFilter.blur(sigmaX: 100, sigmaY: 100),
                  child: Container(),
                ),
              ),
            ),
          ),
          
          // Decorative Top Accent Line
          Positioned(
            top: 0,
            left: 0,
            right: 0,
            child: Container(
              height: 3,
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  colors: [
                    primary.withValues(alpha: 0.0),
                    primary,
                    primary.withValues(alpha: 0.0),
                  ],
                  begin: Alignment.centerLeft,
                  end: Alignment.centerRight,
                ),
              ),
            ),
          ),

          SafeArea(
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 40.0),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const Spacer(flex: 2),

                  // Illustration Container
                  SizedBox(
                    width: 200,
                    height: 200,
                    child: Stack(
                      alignment: Alignment.center,
                      children: [
                        // Pulsing Halo 1
                        AnimatedBuilder(
                          animation: _pulseController,
                          builder: (context, child) {
                            return Transform.scale(
                              scale: 1.0 + (_pulseController.value * 0.2),
                              child: Opacity(
                                opacity: 1.0 - (_pulseController.value * 0.5),
                                child: Container(
                                  width: 160,
                                  height: 160,
                                  decoration: BoxDecoration(
                                    shape: BoxShape.circle,
                                    color: const Color(0xFF0F45CF)
                                        .withValues(alpha: 0.2),
                                  ),
                                ),
                              ),
                            );
                          },
                        ),
                        // Pulsing Halo 2
                        AnimatedBuilder(
                          animation: _pulseController,
                          builder: (context, child) {
                            return Transform.scale(
                              scale: 1.0 + ((1.0 - _pulseController.value) * 0.3),
                              child: Opacity(
                                opacity: (_pulseController.value * 0.4),
                                child: Container(
                                  width: 180,
                                  height: 180,
                                  decoration: BoxDecoration(
                                    shape: BoxShape.circle,
                                    color: const Color(0xFFDDE1FF)
                                        .withValues(alpha: 0.3),
                                  ),
                                ),
                              ),
                            );
                          },
                        ),
                        // Icon Box
                        Container(
                          width: 128,
                          height: 128,
                          decoration: BoxDecoration(
                            color: surfaceContainerLowest,
                            shape: BoxShape.circle,
                            border:
                                Border.all(color: outlineVariant, width: 0.5),
                            boxShadow: [
                              BoxShadow(
                                color: Colors.black.withValues(alpha: 0.05),
                                blurRadius: 4,
                                offset: const Offset(0, 2),
                              ),
                            ],
                          ),
                          child: const Center(
                            child: Icon(
                              Icons.fingerprint,
                              size: 64,
                              color: primary,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),

                  const Spacer(),

                  // Typography Section
                  Text(
                    _title,
                    textAlign: TextAlign.center,
                    style: GoogleFonts.inter(
                      fontSize: 32,
                      fontWeight: FontWeight.w700,
                      color: onSurface,
                      height: 1.2,
                      letterSpacing: -0.64,
                    ),
                  ),
                  const SizedBox(height: 12),
                  Text(
                    _subtitle,
                    textAlign: TextAlign.center,
                    style: GoogleFonts.inter(
                      fontSize: 15,
                      fontWeight: FontWeight.w400,
                      color: onSurfaceVariant,
                      height: 22 / 15,
                    ),
                  ),

                  const Spacer(flex: 2),

                  // Actions Container
                  SizedBox(
                    width: double.infinity,
                    height: 48,
                    child: ElevatedButton(
                      onPressed: _isSubmitting ? null : _enableBiometrics,
                      style: ElevatedButton.styleFrom(
                        backgroundColor: primary,
                        foregroundColor: onPrimary,
                        elevation: 0,
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(4),
                        ),
                      ),
                      child: _isSubmitting
                          ? const SizedBox(
                              width: 18,
                              height: 18,
                              child: CircularProgressIndicator(strokeWidth: 2, color: onPrimary),
                            )
                          : Text(
                              'Enable',
                              style: GoogleFonts.inter(
                                fontSize: 14,
                                fontWeight: FontWeight.w500,
                              ),
                            ),
                    ),
                  ),
                  const SizedBox(height: 12),
                  SizedBox(
                    width: double.infinity,
                    height: 48,
                    child: TextButton(
                      onPressed: _isSubmitting
                          ? null
                          : () async {
                              await BiometricService.instance.setEnabled(false);
                              if (!context.mounted) {
                                return;
                              }
                              _navigateNext();
                            },
                      style: TextButton.styleFrom(
                        foregroundColor: primary,
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(4),
                        ),
                      ),
                      child: Text(
                        'Skip for now',
                        style: GoogleFonts.inter(
                          fontSize: 14,
                          fontWeight: FontWeight.w500,
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(height: 24),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
