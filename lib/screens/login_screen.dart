import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/account_suspended_screen.dart';
import 'package:vitasave/screens/biometric_enrollment_screen.dart';
import 'package:vitasave/screens/forgot_password_screen.dart';
import 'package:vitasave/screens/registration_screen.dart';
import 'package:vitasave/screens/kyc_tier_1_screen.dart';
import 'package:vitasave/screens/pin_setup_screen.dart';
import 'package:vitasave/screens/dashboard_home_screen.dart';
import 'package:vitasave/services/api_client.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:vitasave/services/auth_notifier.dart';
import 'package:vitasave/services/biometric_service.dart';

class LoginScreen extends ConsumerStatefulWidget {
  const LoginScreen({super.key, this.initialEmail});

  final String? initialEmail;

  @override
  ConsumerState<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends ConsumerState<LoginScreen> {
  final _formKey = GlobalKey<FormState>();
  late final TextEditingController _identifierController;
  final _passwordController = TextEditingController();
  bool _obscurePassword = true;
  bool _isSubmitting = false;
  bool _biometricAvailable = false;
  bool _biometricEnabled = false;
  String _biometricLabel = 'Biometric Login';

  bool get _canUseBiometricLogin =>
      _biometricAvailable &&
      (!_biometricEnabled || ref.read(authProvider).isAuthenticated);

  @override
  void initState() {
    super.initState();
    _identifierController = TextEditingController(text: widget.initialEmail ?? '');
    _loadBiometricState();
  }

  @override
  void dispose() {
    _identifierController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  Future<void> _loadBiometricState() async {
    final service = BiometricService.instance;
    final available = await service.isAvailable();
    final enabled = await service.isEnabled();
    final biometrics = await service.availableBiometrics();
    if (!mounted) {
      return;
    }
    setState(() {
      _biometricAvailable = available;
      _biometricEnabled = enabled;
      _biometricLabel = !available
          ? 'Biometrics Unavailable'
          : !enabled
          ? 'Enable Biometrics'
          : !ref.read(authProvider).isAuthenticated
              ? 'Sign in first'
              : biometrics.isNotEmpty
                  ? 'Use ${service.faceOrFingerprintLabel(biometrics)}'
                  : 'Biometric Login';
    });
  }

  Future<void> _handleLogin() async {
    if (_formKey.currentState?.validate() ?? false) {
      setState(() {
        _isSubmitting = true;
      });
      try {
        await ref.read(authProvider.notifier).login(
          email: _identifierController.text.trim(),
          password: _passwordController.text,
        );
        if (!mounted) {
          return;
        }
        
        final authState = ref.read(authProvider);
        final user = authState.currentUser;
        final hasPin = authState.hasPinSetup;
        final isVerified = user?.isVerified ?? false;
        final isActive = user?.isActive ?? true;

        Widget nextScreen;
        if (!isActive) {
          nextScreen = const AccountSuspendedScreen();
        } else if (!hasPin) {
          nextScreen = const PinSetupScreen();
        } else if (!isVerified) {
          nextScreen = const KycTier1Screen();
        } else {
          nextScreen = const DashboardHomeScreen();
        }

        Navigator.pushReplacement(
          context,
          MaterialPageRoute(builder: (context) => nextScreen),
        );
      } on ApiException catch (error) {
        if (!mounted) {
          return;
        }
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text(error.message)),
        );
      } finally {
        if (mounted) {
          setState(() {
            _isSubmitting = false;
          });
        }
      }
    }
  }

  Future<void> _handleBiometricLogin() async {
    final service = BiometricService.instance;
    final enabled = await service.isEnabled();
    final available = await service.isAvailable();
    if (!ref.read(authProvider).isAuthenticated) {
      if (!mounted) {
        return;
      }
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Please sign in with email and password first.')),
      );
      return;
    }
    if (!available) {
      if (!mounted) {
        return;
      }
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Biometrics are not available on this device.')),
      );
      return;
    }

    if (!enabled) {
      if (!mounted) {
        return;
      }
      await Navigator.push(
        context,
        MaterialPageRoute(
          builder: (context) => const BiometricEnrollmentScreen(),
        ),
      );
      if (mounted) {
        await _loadBiometricState();
      }
      return;
    }

    final authenticated = await service.authenticate(
      reason: 'Authenticate to unlock VitaSave',
    );
    if (!authenticated || !mounted) {
      return;
    }

    final authState = ref.read(authProvider);
    final user = authState.currentUser;
    final hasPin = authState.hasPinSetup;
    final isVerified = user?.isVerified ?? false;

    Widget nextScreen;
    if (!hasPin) {
      nextScreen = const PinSetupScreen();
    } else if (!isVerified) {
      nextScreen = const KycTier1Screen();
    } else {
      nextScreen = const DashboardHomeScreen();
    }

    Navigator.pushReplacement(
      context,
      MaterialPageRoute(builder: (context) => nextScreen),
    );
  }

  @override
  Widget build(BuildContext context) {
    // Design System Colors
    const Color backgroundSurface = Color(0xFFE7EBF4);
    const Color surface = Color(0xFFF9F9FF);
    const Color surfaceContainerLowest = Color(0xFFFFFFFF);
    const Color outlineVariant = Color(0xFFC4C5D7);
    const Color outline = Color(0xFF747686);
    const Color onSurface = Color(0xFF1A1C21);
    const Color onSurfaceVariant = Color(0xFF434655);
    const Color primary = Color(0xFF0030A0);
    const Color primaryContainer = Color(0xFF0F45CF);
    const Color onPrimary = Color(0xFFFFFFFF);
    const Color borderNeutral = Color(0xFFCAD1E4);

    return Scaffold(
      backgroundColor: backgroundSurface,
      body: Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24.0),
          child: Container(
            constraints: const BoxConstraints(maxWidth: 448),
            decoration: BoxDecoration(
              color: surfaceContainerLowest,
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: borderNeutral, width: 0.5),
            ),
            child: Stack(
              children: [
                // Decorative blob
                Positioned(
                  top: -64,
                  right: -64,
                  child: Container(
                    width: 128,
                    height: 128,
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      color: primaryContainer.withValues(alpha: 0.05),
                    ),
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.all(24.0),
                  child: Form(
                    key: _formKey,
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        const SizedBox(height: 8),

                        // Logo + Brand
                        Container(
                          width: 64,
                          height: 64,
                          decoration: BoxDecoration(
                            color: primaryContainer,
                            borderRadius: BorderRadius.circular(12),
                          ),
                          child: const Icon(
                            Icons.health_and_safety,
                            size: 32,
                            color: onPrimary,
                          ),
                        ),
                        const SizedBox(height: 12),
                        Text(
                          'VitaSave',
                          style: GoogleFonts.inter(
                            fontSize: 32,
                            fontWeight: FontWeight.w700,
                            color: primary,
                            letterSpacing: -0.64,
                          ),
                        ),
                        const SizedBox(height: 16),
                        Text(
                          'Welcome Back',
                          style: GoogleFonts.inter(
                            fontSize: 24,
                            fontWeight: FontWeight.w600,
                            color: onSurface,
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          'Securely access your health savings',
                          style: GoogleFonts.inter(
                            fontSize: 15,
                            fontWeight: FontWeight.w400,
                            color: onSurfaceVariant,
                          ),
                        ),
                        const SizedBox(height: 32),

                        // Phone / Email Field
                        _buildInputField(
                          controller: _identifierController,
                          label: 'Email Address',
                          hint: 'Enter your email',
                          prefixIcon: Icons.person_outline,
                          keyboardType: TextInputType.emailAddress,
                          validator: (value) {
                            final email = value?.trim() ?? '';
                            if (email.isEmpty) {
                              return 'Enter your email';
                            }
                            if (!RegExp(r'^[^@]+@[^@]+\.[^@]+').hasMatch(email)) {
                              return 'Enter a valid email';
                            }
                            return null;
                          },
                          surface: surface,
                          outlineVariant: outlineVariant,
                          onSurface: onSurface,
                          onSurfaceVariant: onSurfaceVariant,
                          primaryContainer: primaryContainer,
                        ),
                        const SizedBox(height: 16),

                        // Password Field
                        _buildInputField(
                          controller: _passwordController,
                          label: 'Password',
                          hint: '••••••••',
                          prefixIcon: Icons.lock_outline,
                          obscureText: _obscurePassword,
                          validator: (value) {
                            if (value == null || value.isEmpty) {
                              return 'Enter your password';
                            }
                            if (value.length < 8) {
                              return 'Use at least 8 characters';
                            }
                            return null;
                          },
                          surface: surface,
                          outlineVariant: outlineVariant,
                          onSurface: onSurface,
                          onSurfaceVariant: onSurfaceVariant,
                          primaryContainer: primaryContainer,
                          suffixIcon: IconButton(
                            icon: Icon(
                              _obscurePassword
                                  ? Icons.visibility_off_outlined
                                  : Icons.visibility_outlined,
                              color: onSurfaceVariant,
                              size: 20,
                            ),
                            onPressed: () {
                              setState(() {
                                _obscurePassword = !_obscurePassword;
                              });
                            },
                          ),
                        ),
                        const SizedBox(height: 8),

                        // Forgot Password
                        Align(
                          alignment: Alignment.centerRight,
                          child: GestureDetector(
                            onTap: () {
                              Navigator.push(
                                context,
                                MaterialPageRoute(
                                  builder: (context) => const ForgotPasswordScreen(),
                                ),
                              );
                            },
                            child: Text(
                              'Forgot Password?',
                              style: GoogleFonts.inter(
                                fontSize: 11,
                                fontWeight: FontWeight.w600,
                                color: primaryContainer,
                                letterSpacing: 0.88,
                              ),
                            ),
                          ),
                        ),
                        const SizedBox(height: 16),

                        // Log In Button
                        SizedBox(
                          width: double.infinity,
                          height: 48,
                          child: ElevatedButton(
                            onPressed: _isSubmitting ? null : _handleLogin,
                            style: ElevatedButton.styleFrom(
                              backgroundColor: primaryContainer,
                              foregroundColor: onPrimary,
                              elevation: 0,
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(8),
                              ),
                            ),
                            child: _isSubmitting
                                ? const SizedBox(
                                    width: 18,
                                    height: 18,
                                    child: CircularProgressIndicator(
                                      strokeWidth: 2,
                                      color: onPrimary,
                                    ),
                                  )
                                : Text(
                                    'Log In',
                                    style: GoogleFonts.inter(
                                      fontSize: 14,
                                      fontWeight: FontWeight.w500,
                                    ),
                                  ),
                          ),
                        ),
                        const SizedBox(height: 24),

                        // Divider
                        Row(
                          children: [
                            const Expanded(
                              child: Divider(color: outlineVariant, height: 1),
                            ),
                            Padding(
                              padding:
                                  const EdgeInsets.symmetric(horizontal: 12),
                              child: Text(
                                'OR CONTINUE WITH',
                                style: GoogleFonts.inter(
                                  fontSize: 11,
                                  fontWeight: FontWeight.w600,
                                  color: outline,
                                  letterSpacing: 0.88,
                                ),
                              ),
                            ),
                            const Expanded(
                              child: Divider(color: outlineVariant, height: 1),
                            ),
                          ],
                        ),
                        const SizedBox(height: 16),

                        // Biometric Button
                        SizedBox(
                          width: double.infinity,
                          height: 48,
                          child: OutlinedButton.icon(
                            onPressed: _canUseBiometricLogin ? _handleBiometricLogin : null,
                            icon: const Icon(Icons.fingerprint, size: 20),
                            label: Text(
                              _biometricLabel,
                              style: GoogleFonts.inter(
                                fontSize: 14,
                                fontWeight: FontWeight.w500,
                              ),
                            ),
                            style: OutlinedButton.styleFrom(
                              foregroundColor: primaryContainer,
                              side: const BorderSide(
                                  color: primaryContainer, width: 1.5),
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(8),
                              ),
                            ),
                          ),
                        ),
                        const SizedBox(height: 24),

                        // Create Account
                        Wrap(
                          alignment: WrapAlignment.center,
                          crossAxisAlignment: WrapCrossAlignment.center,
                          spacing: 4,
                          children: [
                            Text(
                              "Don't have an account?",
                              style: GoogleFonts.inter(
                                fontSize: 15,
                                color: onSurfaceVariant,
                              ),
                            ),
                            GestureDetector(
                              onTap: () {
                                Navigator.push(
                                  context,
                                  MaterialPageRoute(
                                    builder: (context) =>
                                        const RegistrationScreen(),
                                  ),
                                );
                              },
                              child: Text(
                                'Create Account',
                                style: GoogleFonts.inter(
                                  fontSize: 15,
                                  fontWeight: FontWeight.w600,
                                  color: primaryContainer,
                                ),
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 8),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildInputField({
    required TextEditingController controller,
    required String label,
    required String hint,
    required IconData prefixIcon,
    required String? Function(String?) validator,
    required Color surface,
    required Color outlineVariant,
    required Color onSurface,
    required Color onSurfaceVariant,
    required Color primaryContainer,
    bool obscureText = false,
    TextInputType keyboardType = TextInputType.text,
    Widget? suffixIcon,
  }) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          label,
          style: GoogleFonts.inter(
            fontSize: 11,
            fontWeight: FontWeight.w600,
            color: onSurface,
            letterSpacing: 0.88,
          ),
        ),
        const SizedBox(height: 4),
        TextFormField(
          controller: controller,
          obscureText: obscureText,
          keyboardType: keyboardType,
          validator: validator,
          autovalidateMode: AutovalidateMode.onUserInteraction,
          style: GoogleFonts.inter(
            fontSize: 15,
            fontWeight: FontWeight.w400,
            color: onSurface,
          ),
          decoration: InputDecoration(
            hintText: hint,
            hintStyle: GoogleFonts.inter(
              color: onSurfaceVariant.withValues(alpha: 0.5),
            ),
            prefixIcon: Icon(prefixIcon, color: outlineVariant, size: 20),
            suffixIcon: suffixIcon,
            filled: true,
            fillColor: surface,
            contentPadding:
                const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
            enabledBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(8),
              borderSide: BorderSide(color: outlineVariant, width: 0.5),
            ),
            focusedBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(8),
              borderSide: BorderSide(color: primaryContainer, width: 1.5),
            ),
          ),
        ),
      ],
    );
  }
}
