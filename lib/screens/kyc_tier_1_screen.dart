import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:vitasave/screens/kyc_success_screen.dart';
import 'package:vitasave/services/api_client.dart';
import 'package:vitasave/services/kyc_service.dart';

class KycTier1Screen extends ConsumerStatefulWidget {
  const KycTier1Screen({super.key});

  @override
  ConsumerState<KycTier1Screen> createState() => _KycTier1ScreenState();
}

class _KycTier1ScreenState extends ConsumerState<KycTier1Screen> {
  final _formKey = GlobalKey<FormState>();
  final _idController = TextEditingController();
  bool _isSubmitting = false;

  @override
  void dispose() {
    _idController.dispose();
    super.dispose();
  }

  Future<void> _handleVerify() async {
    if (!(_formKey.currentState?.validate() ?? false)) {
      return;
    }

    setState(() {
      _isSubmitting = true;
    });

    try {
      await Future<void>.delayed(const Duration(milliseconds: 1500)); // mock delay for UX
      await ref.read(kycServiceProvider).submitTier1(_idController.text.trim());
      
      if (!mounted) return;
      Navigator.pushReplacement(
        context,
        MaterialPageRoute(
          builder: (context) => const KycSuccessScreen(),
        ),
      );
    } on ApiException catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(e.message)),
      );
    } finally {
      if (mounted) {
        setState(() {
          _isSubmitting = false;
        });
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    // Design System Colors
    const Color background = Color(0xFFF9F9FF);
    const Color surface = Color(0xFFF9F9FF);
    const Color surfaceContainerLowest = Color(0xFFFFFFFF);
    const Color surfaceContainerLow = Color(0xFFF3F3FA);
    const Color outline = Color(0xFF747686);
    const Color onSurface = Color(0xFF1A1C21);
    const Color onSurfaceVariant = Color(0xFF434655);
    const Color primary = Color(0xFF0030A0);
    const Color onPrimary = Color(0xFFFFFFFF);
    const Color borderNeutral = Color(0xFFCAD1E4);
    const Color statusInfoBg = Color(0xFFE6EEFF);

    return Scaffold(
      backgroundColor: background,
      appBar: AppBar(
        backgroundColor: surface,
        elevation: 0,
        scrolledUnderElevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: onSurfaceVariant),
          onPressed: () {
            // Navigator.of(context).pop();
          },
        ),
        title: Text(
          'VitaSave',
          style: GoogleFonts.inter(
            fontSize: 24,
            fontWeight: FontWeight.w600,
            color: primary,
            letterSpacing: -0.48,
          ),
        ),
        centerTitle: true,
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 24.0),
          child: Form(
            key: _formKey,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Tier Badge
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                  decoration: BoxDecoration(
                    color: statusInfoBg,
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(
                      color: primary.withValues(alpha: 0.2),
                      width: 1,
                    ),
                  ),
                  child: Text(
                    'Tier 1',
                    style: GoogleFonts.inter(
                      fontSize: 11,
                      fontWeight: FontWeight.w600,
                      color: primary,
                      letterSpacing: 0.88,
                    ),
                  ),
                ),
                const SizedBox(height: 12),

                // Title
                Text(
                  'Verify Identity',
                  style: GoogleFonts.inter(
                    fontSize: 32,
                    fontWeight: FontWeight.w700,
                    color: onSurface,
                    height: 1.2,
                    letterSpacing: -0.64,
                  ),
                ),
                const SizedBox(height: 8),

                // Description
                Text(
                  'To unlock your wallet, please provide your identification details.',
                  style: GoogleFonts.inter(
                    fontSize: 15,
                    fontWeight: FontWeight.w400,
                    color: onSurfaceVariant,
                    height: 22 / 15,
                  ),
                ),
                const SizedBox(height: 32),

                // Form
                Text(
                  'NIN or BVN',
                  style: GoogleFonts.inter(
                    fontSize: 11,
                    fontWeight: FontWeight.w600,
                    color: onSurface,
                    letterSpacing: 0.88,
                  ),
                ),
                const SizedBox(height: 4),

                // Input Field
                Container(
                  decoration: BoxDecoration(
                    color: surfaceContainerLowest,
                    borderRadius: BorderRadius.circular(8),
                    border: Border.all(color: borderNeutral, width: 0.5),
                  ),
                  child: Row(
                    children: [
                      const Padding(
                        padding: EdgeInsets.symmetric(horizontal: 12),
                        child: Icon(Icons.badge_outlined,
                            color: outline, size: 20),
                      ),
                      Expanded(
                        child: TextFormField(
                          controller: _idController,
                          keyboardType: TextInputType.number,
                          maxLength: 11,
                          inputFormatters: [
                            FilteringTextInputFormatter.digitsOnly,
                            LengthLimitingTextInputFormatter(11),
                          ],
                          autovalidateMode: AutovalidateMode.onUserInteraction,
                          validator: (value) {
                            final identifier = value?.trim() ?? '';
                            if (identifier.isEmpty) {
                              return 'Enter your NIN or BVN';
                            }
                            if (!RegExp(r'^\d{11}$').hasMatch(identifier)) {
                              return 'Enter a valid 11-digit NIN or BVN';
                            }
                            return null;
                          },
                          style: GoogleFonts.inter(
                            fontSize: 15,
                            fontWeight: FontWeight.w400,
                            color: onSurface,
                          ),
                          decoration: InputDecoration(
                            hintText: 'Enter your 11-digit number',
                            hintStyle: GoogleFonts.inter(
                              color: outline,
                            ),
                            counterText: '',
                            border: InputBorder.none,
                            contentPadding:
                                const EdgeInsets.symmetric(vertical: 12),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 16),

                // Info Box
                Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: surfaceContainerLow,
                    borderRadius: BorderRadius.circular(8),
                    border: Border.all(color: borderNeutral, width: 0.5),
                  ),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Padding(
                        padding: EdgeInsets.only(top: 2, right: 8),
                        child: Icon(Icons.info_outline,
                            color: primary, size: 20),
                      ),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              'Why we need this?',
                              style: GoogleFonts.inter(
                                fontSize: 14,
                                fontWeight: FontWeight.w600,
                                color: onSurface,
                                height: 1.2,
                              ),
                            ),
                            const SizedBox(height: 4),
                            Text(
                              'This helps us comply with regulations and secure your funds.',
                              style: GoogleFonts.inter(
                                fontSize: 12,
                                fontWeight: FontWeight.w400,
                                color: onSurfaceVariant,
                                height: 16 / 12,
                              ),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),

                const SizedBox(height: 32),

                // Verify Button
                SizedBox(
                  width: double.infinity,
                  height: 48,
                  child: ElevatedButton(
                    onPressed: _isSubmitting ? null : _handleVerify,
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
                            child: CircularProgressIndicator(
                              strokeWidth: 2,
                              color: onPrimary,
                            ),
                          )
                        : Text(
                            'Verify',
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
        ),
      ),
    );
  }
}
