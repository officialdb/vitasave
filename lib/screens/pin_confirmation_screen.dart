import 'dart:async';
import 'dart:math';
import 'dart:ui';
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:vitasave/screens/biometric_enrollment_screen.dart';
import 'package:vitasave/services/auth_notifier.dart';
import 'package:vitasave/screens/dashboard_home_screen.dart';
import 'package:vitasave/screens/kyc_tier_1_screen.dart';

class PinConfirmationScreen extends ConsumerStatefulWidget {
  const PinConfirmationScreen({
    super.key,
    this.expectedPin = '',
    this.isReset = false,
  });

  final String expectedPin;
  final bool isReset;

  @override
  ConsumerState<PinConfirmationScreen> createState() => _PinConfirmationScreenState();
}

class _PinConfirmationScreenState extends ConsumerState<PinConfirmationScreen>
    with SingleTickerProviderStateMixin {
  String _pin = '';
  final int _pinLength = 6;
  
  bool _hasError = false;
  bool _isSuccess = false;

  late AnimationController _shakeController;

  @override
  void initState() {
    super.initState();
    _shakeController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 400),
    );
  }

  @override
  void dispose() {
    _shakeController.dispose();
    super.dispose();
  }

  void _triggerError() {
    setState(() {
      _hasError = true;
    });
    
    _shakeController.forward(from: 0.0).then((_) {
      Timer(const Duration(milliseconds: 600), () {
        if (mounted) {
          setState(() {
            _hasError = false;
            _pin = '';
          });
        }
      });
    });
  }
  
  void _triggerSuccess() {
    setState(() {
      _isSuccess = true;
    });
    Future.delayed(const Duration(milliseconds: 500), () async {
      final hash = await ref.read(authProvider.notifier).savePin(_pin);
      
      try {
        await ref.read(authProvider.notifier).updateProfile(pinHash: hash);
      } catch (e) {
        // Even if syncing to the backend fails (e.g. network error), we have it locally.
        // In a production app, we might retry later or show a non-blocking error.
      }

      if (!mounted) {
        return;
      }
      
      if (widget.isReset) {
        // If this is a PIN reset, the user is already verified and fully onboarded.
        Navigator.pushAndRemoveUntil(
          context,
          MaterialPageRoute(
            builder: (context) => const DashboardHomeScreen(),
          ),
          (route) => false,
        );
        return;
      }

      final isVerified = ref.read(authProvider).currentUser?.isVerified ?? false;
      final nextScreen = isVerified ? const DashboardHomeScreen() : const KycTier1Screen();

      Navigator.pushReplacement(
        context,
        MaterialPageRoute(
          builder: (context) => BiometricEnrollmentScreen(nextScreen: nextScreen),
        ),
      );
    });
  }

  void _onKeypadPressed(String value) {
    if (_pin.length < _pinLength && !_hasError && !_isSuccess) {
      setState(() {
        _pin += value;
      });
      
      if (_pin.length == _pinLength) {
        Timer(const Duration(milliseconds: 100), () {
          if (widget.expectedPin.isNotEmpty && _pin != widget.expectedPin) {
            _triggerError();
          } else {
            _triggerSuccess();
          }
        });
      }
    }
  }

  void _onBackspacePressed() {
    if (_pin.isNotEmpty && !_hasError && !_isSuccess) {
      setState(() {
        _pin = _pin.substring(0, _pin.length - 1);
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    // Design System Colors
    const Color surface = Color(0xFFF9F9FF);
    const Color surfaceVariant = Color(0xFFE2E2E9);
    const Color borderNeutral = Color(0xFFCAD1E4);
    const Color onSurface = Color(0xFF1A1C21);
    const Color onSurfaceVariant = Color(0xFF434655);
    const Color primary = Color(0xFF0030A0);
    const Color primaryFixedDim = Color(0xFFB7C4FF);
    const Color secondaryFixed = Color(0xFFC7F32C);
    const Color error = Color(0xFFBA1A1A);
    const Color statusSuccessText = Color(0xFF2E7D32);

    return Scaffold(
      backgroundColor: surface,
      body: Stack(
        children: [
          // Decorative Background
          Positioned(
            top: -100,
            left: -100,
            child: Container(
              width: MediaQuery.of(context).size.width * 0.8,
              height: MediaQuery.of(context).size.width * 0.8,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: primaryFixedDim.withValues(alpha: 0.2),
              ),
              child: BackdropFilter(
                filter:
                    ImageFilter.blur(sigmaX: 100, sigmaY: 100), // simulate blur
                child: Container(),
              ),
            ),
          ),
          Positioned(
            bottom: -100,
            right: -100,
            child: Container(
              width: MediaQuery.of(context).size.width * 0.8,
              height: MediaQuery.of(context).size.width * 0.8,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: secondaryFixed.withValues(alpha: 0.2),
              ),
              child: BackdropFilter(
                filter: ImageFilter.blur(sigmaX: 100, sigmaY: 100),
                child: Container(),
              ),
            ),
          ),

          SafeArea(
            child: Column(
              children: [
                // AppBar
                SizedBox(
                  height: 64,
                  child: Row(
                    children: [
                      const SizedBox(width: 8),
                      IconButton(
                        icon: const Icon(Icons.arrow_back, color: primary),
                        onPressed: () {
                          // Navigator.pop(context);
                        },
                      ),
                      Expanded(
                        child: Center(
                          child: Text(
                            'VitaSave',
                            style: GoogleFonts.inter(
                              fontSize: 24,
                              fontWeight: FontWeight.w600,
                              color: primary,
                              letterSpacing: -0.48,
                            ),
                          ),
                        ),
                      ),
                      const SizedBox(width: 56), // Balance the row
                    ],
                  ),
                ),

                Expanded(
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      // Header Text
                      Text(
                        'Confirm your PIN',
                        textAlign: TextAlign.center,
                        style: GoogleFonts.inter(
                          fontSize: 32,
                          fontWeight: FontWeight.w700,
                          color: onSurface,
                          height: 1.2,
                          letterSpacing: -0.64,
                        ),
                      ),
                      const SizedBox(height: 8),
                      Text(
                        'Please re-enter your 6-digit security PIN.',
                        textAlign: TextAlign.center,
                        style: GoogleFonts.inter(
                          fontSize: 15,
                          fontWeight: FontWeight.w400,
                          color: onSurfaceVariant,
                          height: 22 / 15,
                        ),
                      ),
                      const SizedBox(height: 40),

                      // PIN Display Area with Shake Animation
                      AnimatedBuilder(
                        animation: _shakeController,
                        builder: (context, child) {
                          // Shake calculation
                          final sinValue = sin(_shakeController.value * 4 * pi);
                          final offset = _hasError ? sinValue * 10 : 0.0;
                          return Transform.translate(
                            offset: Offset(offset, 0),
                            child: child,
                          );
                        },
                        child: Column(
                          children: [
                            Row(
                              mainAxisAlignment: MainAxisAlignment.center,
                              children: List.generate(_pinLength, (index) {
                                bool isFilled = index < _pin.length;
                                
                                Color dotColor;
                                Color dotBorderColor;

                                if (_hasError) {
                                  dotColor = error;
                                  dotBorderColor = error;
                                } else if (_isSuccess) {
                                  dotColor = statusSuccessText;
                                  dotBorderColor = statusSuccessText;
                                } else if (isFilled) {
                                  dotColor = primary;
                                  dotBorderColor = primary;
                                } else {
                                  dotColor = Colors.transparent;
                                  dotBorderColor = borderNeutral;
                                }

                                return AnimatedContainer(
                                  duration: const Duration(milliseconds: 150),
                                  margin: EdgeInsets.only(
                                    right: index < _pinLength - 1 ? 12.0 : 0,
                                  ),
                                  width: 16,
                                  height: 16,
                                  decoration: BoxDecoration(
                                    shape: BoxShape.circle,
                                    color: dotColor,
                                    border: Border.all(
                                      color: dotBorderColor,
                                      width: 1.0,
                                    ),
                                  ),
                                );
                              }),
                            ),
                            const SizedBox(height: 16),
                            // Error Message
                            AnimatedOpacity(
                              opacity: _hasError ? 1.0 : 0.0,
                              duration: const Duration(milliseconds: 200),
                              child: Text(
                                'PINs do not match',
                                style: GoogleFonts.inter(
                                  fontSize: 12,
                                  fontWeight: FontWeight.w400,
                                  color: error,
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),

                // Numeric Keypad
                Padding(
                  padding: const EdgeInsets.only(
                      left: 24.0, right: 24.0, bottom: 40.0),
                  child: ConstrainedBox(
                    constraints: const BoxConstraints(maxWidth: 320),
                    child: Column(
                      children: [
                        _buildKeypadRow(['1', '2', '3']),
                        const SizedBox(height: 8),
                        _buildKeypadRow(['4', '5', '6']),
                        const SizedBox(height: 8),
                        _buildKeypadRow(['7', '8', '9']),
                        const SizedBox(height: 8),
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                          children: [
                            const SizedBox(width: 80, height: 64),
                            _buildKeypadButton('0'),
                            SizedBox(
                              width: 80,
                              height: 64,
                              child: InkWell(
                                onTap: _onBackspacePressed,
                                borderRadius: BorderRadius.circular(8),
                                splashColor: surfaceVariant,
                                child: const Center(
                                  child: Icon(
                                    Icons.backspace_outlined,
                                    size: 28,
                                    color: onSurface,
                                  ),
                                ),
                              ),
                            ),
                          ],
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
    );
  }

  Widget _buildKeypadRow(List<String> keys) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceEvenly,
      children: keys.map((key) => _buildKeypadButton(key)).toList(),
    );
  }

  Widget _buildKeypadButton(String key) {
    const Color surfaceVariant = Color(0xFFE2E2E9);
    const Color onSurface = Color(0xFF1A1C21);

    return SizedBox(
      width: 80,
      height: 64,
      child: InkWell(
        onTap: () => _onKeypadPressed(key),
        borderRadius: BorderRadius.circular(8),
        splashColor: surfaceVariant,
        child: Center(
          child: Text(
            key,
            style: GoogleFonts.inter(
              fontSize: 32,
              fontWeight: FontWeight.w700,
              color: onSurface,
              letterSpacing: -0.64,
            ),
          ),
        ),
      ),
    );
  }
}
