import 'dart:async';
import 'dart:math';
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:vitasave/screens/dashboard_home_screen.dart';
import 'package:vitasave/screens/login_screen.dart';
import 'package:vitasave/screens/verify_password_screen.dart';
import 'package:vitasave/services/biometric_service.dart';
import 'package:vitasave/services/auth_notifier.dart';
import 'package:vitasave/screens/kyc_tier_1_screen.dart';

class QuickUnlockScreen extends ConsumerStatefulWidget {
  const QuickUnlockScreen({super.key});

  @override
  ConsumerState<QuickUnlockScreen> createState() => _QuickUnlockScreenState();
}

class _QuickUnlockScreenState extends ConsumerState<QuickUnlockScreen> with SingleTickerProviderStateMixin {
  String _pin = '';
  final int _pinLength = 6;
  
  bool _hasError = false;
  bool _isSuccess = false;
  bool _biometricEnabled = false;
  int _attemptsRemaining = 5;

  late AnimationController _shakeController;

  @override
  void initState() {
    super.initState();
    _shakeController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 400),
    );
    _checkBiometrics();
  }
  
  Future<void> _checkBiometrics() async {
    final enabled = await BiometricService.instance.isEnabled();
    if (enabled && mounted) {
      setState(() {
        _biometricEnabled = true;
      });
      _promptBiometrics();
    }
  }
  
  Future<void> _promptBiometrics() async {
    final authenticated = await BiometricService.instance.authenticate(
      reason: 'Unlock VitaSave',
      biometricOnly: true,
    );
    if (authenticated && mounted) {
      _triggerSuccess();
    }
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
    Future.delayed(const Duration(milliseconds: 500), () {
      if (!mounted) {
        return;
      }
      final isVerified = ref.read(authProvider).currentUser?.isVerified ?? false;
      Navigator.pushReplacement(
        context,
        MaterialPageRoute(
          builder: (context) => isVerified ? const DashboardHomeScreen() : const KycTier1Screen(),
        ),
      );
    });
  }

  Future<void> _onKeypadPressed(String value) async {
    if (_pin.length < _pinLength && !_hasError && !_isSuccess) {
      setState(() {
        _pin += value;
      });
      
      if (_pin.length == _pinLength) {
        final result = await ref.read(authProvider.notifier).verifyPin(_pin);
        if (mounted) {
          if (result.isValid) {
            _triggerSuccess();
          } else if (result.isLockedOut) {
            // Wipe completed by SessionStore. Just route to LoginScreen.
            Navigator.pushReplacement(
              context,
              MaterialPageRoute(builder: (context) => const LoginScreen()),
            );
          } else {
            setState(() {
              _attemptsRemaining = result.attemptsRemaining;
            });
            _triggerError();
          }
        }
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
  
  Future<void> _handleLogout() async {
    ref.read(authProvider.notifier).logout();
    Navigator.pushReplacement(
      context,
      MaterialPageRoute(builder: (context) => const LoginScreen()),
    );
  }

  @override
  Widget build(BuildContext context) {
    const Color surface = Color(0xFFF9F9FF);
    const Color surfaceVariant = Color(0xFFE2E2E9);
    const Color borderNeutral = Color(0xFFCAD1E4);
    const Color onSurface = Color(0xFF1A1C21);
    const Color onSurfaceVariant = Color(0xFF434655);
    const Color primary = Color(0xFF0030A0);
    const Color error = Color(0xFFBA1A1A);
    const Color statusSuccessText = Color(0xFF2E7D32);
    
    final user = ref.watch(authProvider).currentUser;
    final displayName = user?.fullName?.split(' ').first ?? 'Welcome Back';

    return Scaffold(
      backgroundColor: surface,
      body: SafeArea(
        child: Column(
          children: [
            const SizedBox(height: 64),
            CircleAvatar(
              radius: 36,
              backgroundColor: surfaceVariant,
              child: const Icon(Icons.person, size: 36, color: primary),
            ),
            const SizedBox(height: 16),
            Text(
              displayName,
              textAlign: TextAlign.center,
              style: GoogleFonts.inter(
                fontSize: 24,
                fontWeight: FontWeight.w700,
                color: onSurface,
                letterSpacing: -0.48,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              'Enter PIN to unlock',
              textAlign: TextAlign.center,
              style: GoogleFonts.inter(
                fontSize: 15,
                fontWeight: FontWeight.w400,
                color: onSurfaceVariant,
              ),
            ),
            const SizedBox(height: 40),

            AnimatedBuilder(
              animation: _shakeController,
              builder: (context, child) {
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
                      
                      Color dotColor = isFilled ? primary : Colors.transparent;
                      Color dotBorderColor = isFilled ? primary : borderNeutral;

                      if (_hasError) {
                        dotColor = error;
                        dotBorderColor = error;
                      } else if (_isSuccess) {
                        dotColor = statusSuccessText;
                        dotBorderColor = statusSuccessText;
                      }

                      return AnimatedContainer(
                        duration: const Duration(milliseconds: 150),
                        margin: EdgeInsets.only(
                          right: index < _pinLength - 1 ? 16.0 : 0,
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
                  AnimatedOpacity(
                    opacity: _hasError ? 1.0 : 0.0,
                    duration: const Duration(milliseconds: 200),
                    child: Text(
                      'Incorrect PIN. $_attemptsRemaining attempts remaining.',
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

            const Spacer(),
            
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 16.0),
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
                        SizedBox(
                          width: 80, height: 64,
                          child: _biometricEnabled ? IconButton(
                            icon: const Icon(Icons.fingerprint, size: 32, color: primary),
                            onPressed: _promptBiometrics,
                          ) : null,
                        ),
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
            
            const SizedBox(height: 16),
            TextButton(
              onPressed: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => const VerifyPasswordScreen()),
                );
              },
              child: Text(
                'Forgot PIN?',
                style: GoogleFonts.inter(
                  fontSize: 14,
                  fontWeight: FontWeight.w500,
                  color: primary,
                ),
              ),
            ),
            const SizedBox(height: 8),
            TextButton(
              onPressed: _handleLogout,
              child: Text(
                'Sign in with another account',
                style: GoogleFonts.inter(
                  fontSize: 14,
                  fontWeight: FontWeight.w500,
                  color: onSurfaceVariant,
                ),
              ),
            ),
            const SizedBox(height: 32),
          ],
        ),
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
