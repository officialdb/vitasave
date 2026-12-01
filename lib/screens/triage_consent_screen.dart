import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/triage_chat_screen.dart';

class TriageConsentScreen extends StatefulWidget {
  const TriageConsentScreen({super.key});

  @override
  State<TriageConsentScreen> createState() => _TriageConsentScreenState();
}

class _TriageConsentScreenState extends State<TriageConsentScreen> {
  // Design System Colors
  static const Color _background = Color(0xFFF9F9FF);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _primaryContainer = Color(0xFF0F45CF);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _statusInfoBg = Color(0xFFE6EEFF);
  static const Color _borderNeutral = Color(0xFFCAD1E4);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _outline = Color(0xFF747686);
  static const Color _statusWarningBg = Color(0xFFFFF8E1);
  static const Color _statusWarningText = Color(0xFFF57F17);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _surfaceContainerLow = Color(0xFFF3F3FA);

  bool _isAtBottom = false;
  final ScrollController _scrollController = ScrollController();

  @override
  void initState() {
    super.initState();
    _scrollController.addListener(_scrollListener);
  }

  @override
  void dispose() {
    _scrollController.removeListener(_scrollListener);
    _scrollController.dispose();
    super.dispose();
  }

  void _scrollListener() {
    if (_scrollController.position.pixels >= _scrollController.position.maxScrollExtent - 20) {
      if (!_isAtBottom) {
        setState(() {
          _isAtBottom = true;
        });
      }
    } else {
      if (_isAtBottom) {
        setState(() {
          _isAtBottom = false;
        });
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: _background,
      appBar: AppBar(
        backgroundColor: Colors.transparent,
        elevation: 0,
        scrolledUnderElevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.close, color: _onSurfaceVariant),
          onPressed: () => Navigator.of(context).pop(),
        ),
      ),
      body: SafeArea(
        child: Column(
          children: [
            Expanded(
              child: SingleChildScrollView(
                padding: const EdgeInsets.fromLTRB(24, 0, 24, 24),
                child: Column(
                  children: [
                    // Header Section
                    Container(
                      width: 64,
                      height: 64,
                      decoration: BoxDecoration(
                        color: _statusInfoBg,
                        shape: BoxShape.circle,
                        border: Border.all(color: _borderNeutral, width: 0.5),
                      ),
                      child: const Center(
                        child: Icon(Icons.health_and_safety, color: _primary, size: 32),
                      ),
                    ),
                    const SizedBox(height: 12),
                    Text(
                      'AI Triage Consent',
                      style: GoogleFonts.inter(
                        fontSize: 32,
                        fontWeight: FontWeight.w700,
                        color: _primary,
                        letterSpacing: -0.64,
                        height: 1.2,
                      ),
                      textAlign: TextAlign.center,
                    ),
                    const SizedBox(height: 8),
                    Text(
                      'Please review our assessment limitations and data policies before proceeding with the triage.',
                      style: GoogleFonts.inter(fontSize: 15, color: _onSurfaceVariant, height: 1.5),
                      textAlign: TextAlign.center,
                    ),
                    const SizedBox(height: 32),

                    // Main Content Canvas
                    Container(
                      width: double.infinity,
                      decoration: BoxDecoration(
                        color: _surfaceContainerLowest,
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: _outlineVariant, width: 0.5),
                        boxShadow: [
                          BoxShadow(
                            color: _primaryContainer.withValues(alpha: 0.04),
                            blurRadius: 24,
                            offset: const Offset(0, 4),
                          ),
                        ],
                      ),
                      clipBehavior: Clip.antiAlias,
                      child: Column(
                        children: [
                          // MDCN Disclaimer Badge
                          Container(
                            padding: const EdgeInsets.all(16),
                            decoration: const BoxDecoration(
                              color: _statusWarningBg,
                              border: Border(bottom: BorderSide(color: _outlineVariant, width: 0.5)),
                            ),
                            child: Row(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                const Icon(Icons.warning, color: _statusWarningText, size: 20),
                                const SizedBox(width: 12),
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: [
                                      Text(
                                        'MDCN REGULATORY NOTICE',
                                        style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: _statusWarningText, letterSpacing: 0.88),
                                      ),
                                      const SizedBox(height: 4),
                                      Text(
                                        'The AI Triage system is designed for preliminary assessment only and does not constitute a formal medical diagnosis or replace professional clinical judgment.',
                                        style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant, height: 1.4),
                                      ),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                          ),

                          // Scrollable Terms Area
                          Container(
                            height: 300,
                            color: _surfaceContainerLow,
                            child: Stack(
                              children: [
                                SingleChildScrollView(
                                  controller: _scrollController,
                                  padding: const EdgeInsets.all(24),
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: [
                                      _buildSection('1. Scope of Service', 'This tool analyzes symptoms to suggest potential urgency levels and relevant clinical pathways. It is not an emergency response system. If you are experiencing a life-threatening emergency, please contact local emergency services immediately.'),
                                      const SizedBox(height: 16),
                                      _buildSection('2. Data Privacy & Security', 'Your symptom inputs and triage outcomes are securely encrypted and processed in compliance with healthcare data regulations. We utilize your data solely to facilitate this triage assessment and, if requested, seamlessly transition your case to an authorized medical professional within our network.'),
                                      const SizedBox(height: 16),
                                      _buildSection('3. Accuracy & Liability', 'While our algorithms are trained on extensive clinical data, they may not account for all nuances of your personal medical history. You acknowledge that reliance on any information provided by this tool is solely at your own risk. VitaSave and its partners bear no liability for outcomes resulting from independent actions taken based on this preliminary assessment.'),
                                      const SizedBox(height: 16),
                                      _buildSection('4. Medical Professional Review', 'We strongly recommend discussing the results of this triage with a licensed healthcare provider before making any significant health decisions or starting new treatments.'),
                                    ],
                                  ),
                                ),
                                // Gradient fade for scroll indication
                                if (!_isAtBottom)
                                  Positioned(
                                    bottom: 0, left: 0, right: 0,
                                    height: 40,
                                    child: IgnorePointer(
                                      child: Container(
                                        decoration: BoxDecoration(
                                          gradient: LinearGradient(
                                            begin: Alignment.topCenter,
                                            end: Alignment.bottomCenter,
                                            colors: [
                                              _surfaceContainerLow.withValues(alpha: 0.0),
                                              _surfaceContainerLow,
                                            ],
                                          ),
                                        ),
                                      ),
                                    ),
                                  ),
                              ],
                            ),
                          ),

                          // Bottom Action Area inside card
                          Container(
                            padding: const EdgeInsets.all(16),
                            decoration: const BoxDecoration(
                              color: _surfaceContainerLowest,
                              border: Border(top: BorderSide(color: _outlineVariant, width: 0.5)),
                            ),
                            child: Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Row(
                                  children: [
                                    const Icon(Icons.verified_user_outlined, color: _outline, size: 16),
                                    const SizedBox(width: 8),
                                    Text('End-to-end Encrypted', style: GoogleFonts.inter(fontSize: 12, color: _outline)),
                                  ],
                                ),
                                if (!_isAtBottom)
                                  Row(
                                    children: [
                                      Text('Scroll to bottom', style: GoogleFonts.inter(fontSize: 12, color: _outline)),
                                      const SizedBox(width: 4),
                                      const Icon(Icons.arrow_downward, color: _outline, size: 16),
                                    ],
                                  ),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),

            // Fixed Bottom Action Bar
            Container(
              padding: const EdgeInsets.all(24),
              decoration: const BoxDecoration(
                color: _surfaceContainerLowest,
                border: Border(top: BorderSide(color: _outlineVariant, width: 0.5)),
              ),
              child: Row(
                children: [
                  Expanded(
                    child: OutlinedButton(
                      onPressed: () => Navigator.pop(context),
                      style: OutlinedButton.styleFrom(
                        foregroundColor: _primary,
                        side: const BorderSide(color: _primary, width: 1.5),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                        padding: const EdgeInsets.symmetric(vertical: 14),
                      ),
                      child: Text('Decline', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
                    ),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    flex: 2,
                    child: ElevatedButton(
                      onPressed: () {
                        Navigator.push(
                          context,
                          MaterialPageRoute(
                            builder: (context) => const TriageChatScreen(),
                          ),
                        );
                      },
                      style: ElevatedButton.styleFrom(
                        backgroundColor: _primaryContainer,
                        foregroundColor: _onPrimary,
                        elevation: 0,
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                        padding: const EdgeInsets.symmetric(vertical: 14),
                      ),
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Text('I Accept & Continue', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
                          const SizedBox(width: 8),
                          const Icon(Icons.arrow_forward, size: 18),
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
    );
  }

  Widget _buildSection(String title, String content) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(title, style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w600, color: _onSurface)),
        const SizedBox(height: 8),
        Text(content, style: GoogleFonts.inter(fontSize: 15, color: _onSurfaceVariant, height: 1.5)),
      ],
    );
  }
}
