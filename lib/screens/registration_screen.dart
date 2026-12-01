import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:vitasave/screens/login_screen.dart';
import 'package:vitasave/screens/pin_setup_screen.dart';
import 'package:vitasave/services/api_client.dart';
import 'package:vitasave/services/auth_notifier.dart';

class RegistrationScreen extends ConsumerStatefulWidget {
  const RegistrationScreen({super.key});

  @override
  ConsumerState<RegistrationScreen> createState() => _RegistrationScreenState();
}

class _RegistrationScreenState extends ConsumerState<RegistrationScreen> {
  final _formKey = GlobalKey<FormState>();
  final _fullNameController = TextEditingController();
  final _emailController = TextEditingController();
  final _phoneController = TextEditingController();
  final _passwordController = TextEditingController();
  final _confirmPasswordController = TextEditingController();
  bool _obscurePassword = true;
  bool _obscureConfirmPassword = true;
  bool _isSubmitting = false;

  @override
  void dispose() {
    _fullNameController.dispose();
    _emailController.dispose();
    _phoneController.dispose();
    _passwordController.dispose();
    _confirmPasswordController.dispose();
    super.dispose();
  }

  int _calculatePasswordStrength(String password) {
    int score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (password.contains(RegExp(r'[A-Z]'))) score++;
    if (password.contains(RegExp(r'[a-z]'))) score++;
    if (password.contains(RegExp(r'[0-9]'))) score++;
    if (password.contains(RegExp(r'[!@#$%^&*(),.?":{}|<>]'))) score++;
    return score.clamp(0, 5);
  }

  String _getPasswordStrengthLabel(int strength) {
    if (strength <= 1) return 'Very Weak';
    if (strength == 2) return 'Weak';
    if (strength == 3) return 'Fair';
    if (strength == 4) return 'Strong';
    return 'Very Strong';
  }

  Color _getPasswordStrengthColor(int strength) {
    if (strength <= 1) return const Color(0xFFC62828);
    if (strength == 2) return const Color(0xFFF57C00);
    if (strength == 3) return const Color(0xFFF9A825);
    if (strength == 4) return const Color(0xFF43A047);
    return const Color(0xFF2E7D32);
  }

  Future<void> _handleCreateAccount() async {
    if (_formKey.currentState?.validate() ?? false) {
      setState(() {
        _isSubmitting = true;
      });

      try {
        await ref.read(authProvider.notifier).register(
          fullName: _fullNameController.text.trim(),
          email: _emailController.text.trim(),
          phoneNumber: _phoneController.text.trim(),
          password: _passwordController.text,
        );

        if (!mounted) {
          return;
        }

        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Account created. Please log in.')),
        );

        Navigator.pushReplacement(
          context,
          MaterialPageRoute(
            builder: (context) => const PinSetupScreen(),
          ),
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

  @override
  Widget build(BuildContext context) {
    // Design System Colors
    const Color surfaceContainerLowest = Color(0xFFFFFFFF);
    const Color surface = Color(0xFFF9F9FF);
    const Color outlineVariant = Color(0xFFC4C5D7);
    const Color outline = Color(0xFF747686);
    const Color onSurface = Color(0xFF1A1C21);
    const Color onSurfaceVariant = Color(0xFF434655);
    const Color primary = Color(0xFF0030A0);
    const Color primaryContainer = Color(0xFF0F45CF);
    const Color onPrimary = Color(0xFFFFFFFF);

    return Scaffold(
      backgroundColor: surfaceContainerLowest,
      body: Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 40.0),
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 400),
            child: Form(
              key: _formKey,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.center,
                children: [
                  // Brand Header
                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      const Icon(
                        Icons.health_and_safety,
                        color: primary,
                        size: 28,
                      ),
                      const SizedBox(width: 4),
                      Text(
                        'VitaSave',
                        style: GoogleFonts.inter(
                          fontSize: 24,
                          fontWeight: FontWeight.w600,
                          color: primary,
                          letterSpacing: -0.48,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 32),

                  // Title
                  Text(
                    'Create Account',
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
                    'Join thousands saving for a healthier future.',
                    textAlign: TextAlign.center,
                    style: GoogleFonts.inter(
                      fontSize: 15,
                      fontWeight: FontWeight.w400,
                      color: onSurfaceVariant,
                      height: 22 / 15,
                    ),
                  ),
                  const SizedBox(height: 32),

                  // Full Name Field
                  _buildInputField(
                    controller: _fullNameController,
                    label: 'Full Name',
                    hint: 'Full Name',
                    prefixIcon: Icons.person_outline,
                    keyboardType: TextInputType.name,
                    validator: (value) {
                      if (value == null || value.trim().isEmpty) {
                        return 'Enter your full name';
                      }
                      return null;
                    },
                    surface: surface,
                    outlineVariant: outlineVariant,
                    outline: outline,
                    onSurface: onSurface,
                    onSurfaceVariant: onSurfaceVariant,
                    primaryContainer: primaryContainer,
                  ),
                  const SizedBox(height: 12),

                  // Email Field
                  _buildInputField(
                    controller: _emailController,
                    label: 'Email Address',
                    hint: 'Email Address',
                    prefixIcon: Icons.mail_outline,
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
                    outline: outline,
                    onSurface: onSurface,
                    onSurfaceVariant: onSurfaceVariant,
                    primaryContainer: primaryContainer,
                  ),
                  const SizedBox(height: 12),

                  // Phone Number Field
                  _buildInputField(
                    controller: _phoneController,
                    label: 'Phone Number',
                    hint: 'Phone Number',
                    prefixIcon: Icons.phone_outlined,
                    keyboardType: TextInputType.phone,
                    validator: (value) {
                      if (value == null || value.trim().isEmpty) {
                        return 'Enter your phone number';
                      }
                      return null;
                    },
                    surface: surface,
                    outlineVariant: outlineVariant,
                    outline: outline,
                    onSurface: onSurface,
                    onSurfaceVariant: onSurfaceVariant,
                    primaryContainer: primaryContainer,
                  ),
                  const SizedBox(height: 12),

                  // Password Field
                  _buildInputField(
                    controller: _passwordController,
                    label: 'Password',
                    hint: 'Password',
                    prefixIcon: Icons.lock_outline,
                    obscureText: _obscurePassword,
                    validator: (value) {
                      if (value == null || value.isEmpty) {
                        return 'Enter a password';
                      }
                      if (value.length < 8) {
                        return 'Use at least 8 characters';
                      }
                      return null;
                    },
                    surface: surface,
                    outlineVariant: outlineVariant,
                    outline: outline,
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

                  // Password Strength Meter
                  Builder(
                    builder: (context) {
                      final password = _passwordController.text;
                      if (password.isEmpty) return const SizedBox.shrink();
                      final strength = _calculatePasswordStrength(password);
                      final strengthColor = _getPasswordStrengthColor(strength);
                      final strengthLabel = _getPasswordStrengthLabel(strength);
                      return Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          LinearProgressIndicator(
                            value: strength / 5,
                            backgroundColor: outlineVariant.withValues(alpha: 0.3),
                            color: strengthColor,
                            minHeight: 4,
                          ),
                          const SizedBox(height: 4),
                          Text(
                            strengthLabel,
                            style: GoogleFonts.inter(
                              fontSize: 11,
                              fontWeight: FontWeight.w500,
                              color: strengthColor,
                            ),
                          ),
                        ],
                      );
                    },
                  ),
                  const SizedBox(height: 12),

                  // Confirm Password Field
                  _buildInputField(
                    controller: _confirmPasswordController,
                    label: 'Confirm Password',
                    hint: 'Re-enter your password',
                    prefixIcon: Icons.lock_outline,
                    obscureText: _obscureConfirmPassword,
                    validator: (value) {
                      if (value == null || value.isEmpty) {
                        return 'Confirm your password';
                      }
                      if (value != _passwordController.text) {
                        return 'Passwords do not match';
                      }
                      return null;
                    },
                    surface: surface,
                    outlineVariant: outlineVariant,
                    outline: outline,
                    onSurface: onSurface,
                    onSurfaceVariant: onSurfaceVariant,
                    primaryContainer: primaryContainer,
                    suffixIcon: IconButton(
                      icon: Icon(
                        _obscureConfirmPassword
                            ? Icons.visibility_off_outlined
                            : Icons.visibility_outlined,
                        color: onSurfaceVariant,
                        size: 20,
                      ),
                      onPressed: () {
                        setState(() {
                          _obscureConfirmPassword = !_obscureConfirmPassword;
                        });
                      },
                    ),
                  ),
                  const SizedBox(height: 16),

                  // Terms & Privacy
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 4.0),
                    child: RichText(
                      textAlign: TextAlign.center,
                      text: TextSpan(
                        style: GoogleFonts.inter(
                          fontSize: 12,
                          fontWeight: FontWeight.w400,
                          color: onSurfaceVariant,
                          height: 1.6,
                        ),
                        children: [
                          const TextSpan(
                              text: 'By creating an account, you agree to our '),
                          TextSpan(
                            text: 'Terms of Service',
                            style: GoogleFonts.inter(
                              fontSize: 12,
                              fontWeight: FontWeight.w500,
                              color: primaryContainer,
                            ),
                          ),
                          const TextSpan(text: ' and '),
                          TextSpan(
                            text: 'Privacy Policy',
                            style: GoogleFonts.inter(
                              fontSize: 12,
                              fontWeight: FontWeight.w500,
                              color: primaryContainer,
                            ),
                          ),
                          const TextSpan(text: '.'),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(height: 20),

                  // Create Account Button
                  SizedBox(
                    width: double.infinity,
                    height: 48,
                    child: ElevatedButton(
                      onPressed: _isSubmitting ? null : _handleCreateAccount,
                      style: ElevatedButton.styleFrom(
                        backgroundColor: primaryContainer,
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
                              'Create Account',
                              style: GoogleFonts.inter(
                                fontSize: 14,
                                fontWeight: FontWeight.w500,
                              ),
                            ),
                    ),
                  ),
                  const SizedBox(height: 24),

                  // Log In Redirect
                  Wrap(
                    alignment: WrapAlignment.center,
                    crossAxisAlignment: WrapCrossAlignment.center,
                    spacing: 4,
                    children: [
                      Text(
                        'Already have an account?',
                        style: GoogleFonts.inter(
                          fontSize: 15,
                          fontWeight: FontWeight.w400,
                          color: onSurfaceVariant,
                        ),
                      ),
                      GestureDetector(
                        onTap: () {
                          Navigator.pushReplacement(
                            context,
                            MaterialPageRoute(
                              builder: (context) => const LoginScreen(),
                            ),
                          );
                        },
                        child: Text(
                          'Log In',
                          style: GoogleFonts.inter(
                            fontSize: 15,
                            fontWeight: FontWeight.w600,
                            color: primaryContainer,
                          ),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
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
    required Color outline,
    required Color onSurface,
    required Color onSurfaceVariant,
    required Color primaryContainer,
    bool obscureText = false,
    TextInputType keyboardType = TextInputType.text,
    Widget? suffixIcon,
  }) {
    return Container(
      decoration: BoxDecoration(
        color: surface,
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: outlineVariant, width: 0.5),
      ),
      child: Row(
        children: [
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 12),
            child: Icon(prefixIcon, color: outline, size: 22),
          ),
          Expanded(
            child: TextFormField(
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
                labelText: label,
                hintStyle: GoogleFonts.inter(
                  color: outlineVariant,
                ),
                border: InputBorder.none,
                contentPadding: const EdgeInsets.symmetric(vertical: 14),
                suffixIcon: suffixIcon,
              ),
            ),
          ),
        ],
      ),
    );
  }
}
