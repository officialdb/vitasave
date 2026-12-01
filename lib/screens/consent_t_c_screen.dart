import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/privacy_consent_screen.dart';

class ConsentTcScreen extends StatefulWidget {
  const ConsentTcScreen({super.key});

  @override
  State<ConsentTcScreen> createState() => _ConsentTcScreenState();
}

class _ConsentTcScreenState extends State<ConsentTcScreen> {
  bool _isAgreed = false;
  bool _isProcessing = false;
  bool _isDone = false;

  void _handleAccept() async {
    if (_isAgreed && !_isProcessing && !_isDone) {
      setState(() {
        _isProcessing = true;
      });

      // Simulate processing
      await Future.delayed(const Duration(seconds: 1));

      if (mounted) {
        setState(() {
          _isProcessing = false;
          _isDone = true;
        });

        // Navigate to Privacy Consent screen after a short delay
        await Future.delayed(const Duration(milliseconds: 500));
        if (mounted) {
          Navigator.of(context).push(
            MaterialPageRoute(
              builder: (context) => const PrivacyConsentScreen(),
            ),
          );
        }
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    // Design System Colors
    const Color surface = Color(0xFFF9F9FF);
    const Color surfaceContainerLowest = Color(0xFFFFFFFF);
    const Color surfaceContainerLow = Color(0xFFF3F3FA);
    const Color onSurface = Color(0xFF1A1C21);
    const Color onSurfaceVariant = Color(0xFF434655);
    const Color primary = Color(0xFF0030A0);
    const Color outlineVariant = Color(0xFFC4C5D7);
    const Color outline = Color(0xFF747686);
    const Color surfaceTint = Color(0xFF2351D9);
    const Color secondary = Color(0xFF516600);
    const Color onSecondary = Color(0xFFFFFFFF);

    return Scaffold(
      backgroundColor: surface,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(16.0),
          child: Container(
            decoration: BoxDecoration(
              color: surfaceContainerLowest,
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: outlineVariant),
              boxShadow: [
                BoxShadow(
                  color: const Color(0xFF0F45CF).withValues(alpha: 0.06),
                  blurRadius: 24,
                  offset: const Offset(0, 4),
                ),
              ],
            ),
            child: Column(
              children: [
                // Header
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
                  decoration: const BoxDecoration(
                    border: Border(
                      bottom: BorderSide(color: outlineVariant),
                    ),
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        'VitaSave',
                        style: GoogleFonts.inter(
                          fontSize: 24,
                          fontWeight: FontWeight.w600,
                          color: primary,
                          height: 32 / 24,
                        ),
                      ),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                        decoration: BoxDecoration(
                          color: surfaceContainerLow,
                          borderRadius: BorderRadius.circular(9999),
                          border: Border.all(color: outlineVariant),
                        ),
                        child: Text(
                          'v1.2.0',
                          style: GoogleFonts.inter(
                            fontSize: 11,
                            fontWeight: FontWeight.w600,
                            color: outline,
                            letterSpacing: 0.88,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),

                // Content Area
                Expanded(
                  child: Padding(
                    padding: const EdgeInsets.all(24.0),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Terms & Conditions',
                          style: GoogleFonts.inter(
                            fontSize: 18,
                            fontWeight: FontWeight.w600,
                            color: onSurface,
                            height: 24 / 18,
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          'Please read our terms of service and privacy policy carefully before proceeding.',
                          style: GoogleFonts.inter(
                            fontSize: 15,
                            fontWeight: FontWeight.w400,
                            color: onSurfaceVariant,
                            height: 22 / 15,
                          ),
                        ),
                        const SizedBox(height: 16),

                        // Scrollable Terms
                        Expanded(
                          child: Container(
                            decoration: BoxDecoration(
                              color: surfaceContainerLow,
                              borderRadius: BorderRadius.circular(8),
                              border: Border.all(color: outlineVariant),
                            ),
                            child: Stack(
                              children: [
                                SingleChildScrollView(
                                  padding: const EdgeInsets.all(16),
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: [
                                      _TermSection(
                                        title: '1. Introduction',
                                        content:
                                            'Welcome to VitaSave. These Terms and Conditions govern your use of the VitaSave application, website, and services (collectively, the "Service"). By accessing or using the Service, you agree to be bound by these Terms. If you disagree with any part of the terms, you may not access the Service.',
                                      ),
                                      _TermSection(
                                        title: '2. Accounts and Registration',
                                        content:
                                            'To use certain features of the Service, you must register for an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete.\n\nYou are responsible for safeguarding your password and for all activities that occur under your account. VitaSave employs strict security measures, but you must immediately notify us of any unauthorized use of your account.',
                                      ),
                                      _TermSection(
                                        title: '3. Financial Information and Healthcare Savings',
                                        content:
                                            'VitaSave acts as a platform to assist you in managing healthcare-related savings and expenses. We are not a bank or a registered investment advisor. The financial projections and savings suggestions provided are for informational purposes only and do not constitute financial advice.\n\nWe connect with third-party financial institutions to facilitate your transactions. By using the Service, you authorize us to access and transmit your data securely to these partners in accordance with our Privacy Policy.',
                                      ),
                                      _TermSection(
                                        title: '4. Data Privacy and Security',
                                        content:
                                            'Your privacy is paramount. We handle your personal and financial data in strict adherence to applicable data protection laws. Our use of your data is detailed in our Privacy Policy.\n\nWe utilize industry-standard encryption and security protocols to protect your information. However, no method of transmission over the Internet is 100% secure.',
                                      ),
                                      _TermSection(
                                        title: '5. Limitations of Liability',
                                        content:
                                            'In no event shall VitaSave, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.',
                                      ),
                                      _TermSection(
                                        title: '6. Modifications to Terms',
                                        content:
                                            'We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide reasonable notice of any significant changes. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.',
                                      ),
                                      _TermSection(
                                        title: '7. Contact Information',
                                        content:
                                            'If you have any questions about these Terms, please contact us at support@vitasave.example.com.',
                                      ),
                                    ],
                                  ),
                                ),
                                // Gradient Overlay at bottom
                                Positioned(
                                  bottom: 0,
                                  left: 0,
                                  right: 0,
                                  height: 48,
                                  child: IgnorePointer(
                                    child: Container(
                                      decoration: BoxDecoration(
                                        gradient: LinearGradient(
                                          begin: Alignment.bottomCenter,
                                          end: Alignment.topCenter,
                                          colors: [
                                            surfaceContainerLow,
                                            surfaceContainerLow.withValues(alpha: 0),
                                          ],
                                        ),
                                      ),
                                    ),
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),
                        const SizedBox(height: 24),

                        // Actions Area
                        Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            SizedBox(
                              width: 24,
                              height: 24,
                              child: Checkbox(
                                value: _isAgreed,
                                onChanged: (value) {
                                  setState(() {
                                    _isAgreed = value ?? false;
                                  });
                                },
                                activeColor: primary,
                                shape: RoundedRectangleBorder(
                                  borderRadius: BorderRadius.circular(4),
                                ),
                                side: const BorderSide(color: outline),
                              ),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              child: GestureDetector(
                                onTap: () {
                                  setState(() {
                                    _isAgreed = !_isAgreed;
                                  });
                                },
                                child: RichText(
                                  text: TextSpan(
                                    style: GoogleFonts.inter(
                                      fontSize: 15,
                                      fontWeight: FontWeight.w400,
                                      color: onSurface,
                                      height: 22 / 15,
                                    ),
                                    children: [
                                      const TextSpan(text: 'I have read and agree to the '),
                                      TextSpan(
                                        text: 'Terms of Service',
                                        style: GoogleFonts.inter(
                                          fontWeight: FontWeight.w500,
                                          color: surfaceTint,
                                        ),
                                      ),
                                      const TextSpan(text: ' and '),
                                      TextSpan(
                                        text: 'Privacy Policy',
                                        style: GoogleFonts.inter(
                                          fontWeight: FontWeight.w500,
                                          color: surfaceTint,
                                        ),
                                      ),
                                      const TextSpan(text: '.'),
                                    ],
                                  ),
                                ),
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 24),

                        // Button
                        SizedBox(
                          width: double.infinity,
                          height: 48,
                          child: ElevatedButton(
                            onPressed: _isAgreed ? _handleAccept : null,
                            style: ElevatedButton.styleFrom(
                              backgroundColor: _isDone ? secondary : primary,
                              foregroundColor: _isDone ? onSecondary : Colors.white,
                              disabledBackgroundColor: outlineVariant,
                              disabledForegroundColor: Colors.white,
                              elevation: 0,
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(4),
                              ),
                            ),
                            child: Row(
                              mainAxisAlignment: MainAxisAlignment.center,
                              children: [
                                if (_isProcessing)
                                  const SizedBox(
                                    width: 18,
                                    height: 18,
                                    child: CircularProgressIndicator(
                                      strokeWidth: 2,
                                      color: Colors.white,
                                    ),
                                  )
                                else ...[
                                  Text(
                                    _isDone ? 'Done' : 'Accept and Finish',
                                    style: GoogleFonts.inter(
                                      fontSize: 14,
                                      fontWeight: FontWeight.w500,
                                    ),
                                  ),
                                  const SizedBox(width: 8),
                                  Icon(
                                    _isDone ? Icons.task_alt : Icons.check_circle,
                                    size: 18,
                                  ),
                                ]
                              ],
                            ),
                          ),
                        ),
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
}

class _TermSection extends StatelessWidget {
  final String title;
  final String content;

  const _TermSection({required this.title, required this.content});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 16.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            title,
            style: GoogleFonts.inter(
              fontSize: 18,
              fontWeight: FontWeight.w600,
              color: const Color(0xFF1A1C21),
              height: 24 / 18,
            ),
          ),
          const SizedBox(height: 8),
          Text(
            content,
            style: GoogleFonts.inter(
              fontSize: 15,
              fontWeight: FontWeight.w400,
              color: const Color(0xFF434655),
              height: 22 / 15,
            ),
          ),
        ],
      ),
    );
  }
}
