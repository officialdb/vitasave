import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class TriageSessionDetailScreen extends StatelessWidget {
  const TriageSessionDetailScreen({super.key});

  // Design System Colors
  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceVariant = Color(0xFFE2E2E9);
  static const Color _surfaceContainerLow = Color(0xFFF3F3FA);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _outline = Color(0xFF747686);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _primaryContainer = Color(0xFF0F45CF);
  static const Color _onPrimaryContainer = Color(0xFFBAC6FF);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _statusDangerBg = Color(0xFFFDECEA);
  static const Color _statusDangerText = Color(0xFFC62828);
  static const Color _onError = Color(0xFFFFFFFF);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: _surface,
      appBar: AppBar(
        backgroundColor: _surface,
        elevation: 0,
        scrolledUnderElevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: _primary),
          onPressed: () => Navigator.of(context).pop(),
        ),
        title: Text(
          'Session Details',
          style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _primary),
        ),
        centerTitle: true,
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(0.5),
          child: Container(color: _outlineVariant, height: 0.5),
        ),
      ),
      body: Column(
        children: [
          // Sticky Result Banner
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(16),
            decoration: const BoxDecoration(
              color: _statusDangerBg,
              border: Border(bottom: BorderSide(color: Color(0x33C62828), width: 0.5)),
            ),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Icon(Icons.warning, color: _statusDangerText, size: 20),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'HIGH URGENCY — RECOMMENDED IMMEDIATE CARE',
                        style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w600, color: _statusDangerText),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        'Based on reported symptoms (severe chest pain, shortness of breath). Session concluded on Oct 24, 14:32.',
                        style: GoogleFonts.inter(fontSize: 12, color: _statusDangerText.withValues(alpha: 0.8), height: 1.4),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),

          // Read-only Chat History
          Expanded(
            child: ListView(
              padding: const EdgeInsets.fromLTRB(16, 24, 16, 24),
              children: [
                // Timestamp
                Center(
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                    decoration: BoxDecoration(
                      color: _surfaceVariant,
                      borderRadius: BorderRadius.circular(99),
                    ),
                    child: Text(
                      'OCTOBER 24, 2023 - 14:28',
                      style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: _onSurfaceVariant, letterSpacing: 0.88),
                    ),
                  ),
                ),
                const SizedBox(height: 24),

                // AI message 1
                _buildAIMessage(
                  'Hello. I\'m the VitaSave Triage Assistant. Please describe the primary symptom or reason for your concern today.',
                  '14:28',
                ),
                const SizedBox(height: 20),

                // User message 1
                _buildUserMessage(
                  'I\'ve been having a tight pain in my chest for the last 30 minutes. It feels like someone is sitting on it.',
                  '14:29',
                ),
                const SizedBox(height: 20),

                // AI message 2
                _buildAIMessage(
                  'I need to ask a few critical questions regarding your chest pain. Are you experiencing any of the following?\n\n• Shortness of breath\n• Pain radiating to your arm, neck, jaw, or back\n• Sweating, nausea, or lightheadedness',
                  '14:29',
                ),
                const SizedBox(height: 20),

                // User message 2
                _buildUserMessage(
                  'Yes, I\'m finding it hard to catch my breath and I feel a bit sweaty.',
                  '14:31',
                ),
                const SizedBox(height: 20),

                // AI Critical Warning
                _buildCriticalMessage(
                  'Based on your responses, these symptoms could indicate a serious medical emergency.\n\nPlease stop this chat and immediately call emergency services (112) or go to the nearest emergency room.',
                  '14:31',
                ),
                const SizedBox(height: 24),

                // Session Concluded divider
                Row(
                  children: [
                    const Expanded(child: Divider(color: _outlineVariant)),
                    Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 12),
                      child: Text(
                        'SESSION CONCLUDED',
                        style: GoogleFonts.inter(fontSize: 11, color: _outline, letterSpacing: 0.88, fontWeight: FontWeight.w600),
                      ),
                    ),
                    const Expanded(child: Divider(color: _outlineVariant)),
                  ],
                ),
              ],
            ),
          ),

          // Disabled read-only input area
          Container(
            padding: const EdgeInsets.all(16),
            color: _surface,
            child: Column(
              children: [
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                  decoration: BoxDecoration(
                    color: _surfaceContainerLow,
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(color: _outlineVariant, width: 0.5),
                  ),
                  child: Row(
                    children: [
                      const Icon(Icons.attach_file, color: _outline, size: 20),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          'This session has ended.',
                          style: GoogleFonts.inter(fontSize: 15, color: _outline),
                        ),
                      ),
                      const Icon(Icons.send, color: _outline, size: 20),
                    ],
                  ),
                ),
                const SizedBox(height: 6),
                Text(
                  'This is a read-only record. To start a new assessment, return to Triage.',
                  style: GoogleFonts.inter(fontSize: 11, color: _outline),
                  textAlign: TextAlign.center,
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildAIMessage(String text, String time) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Container(
              width: 24, height: 24,
              decoration: const BoxDecoration(color: _primaryContainer, shape: BoxShape.circle),
              child: const Icon(Icons.smart_toy, color: _onPrimaryContainer, size: 14),
            ),
            const SizedBox(width: 8),
            Text(
              'VITASAVE TRIAGE ASSISTANT',
              style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: _outline, letterSpacing: 0.88),
            ),
          ],
        ),
        const SizedBox(height: 6),
        Container(
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(
            color: _surfaceContainerLow,
            borderRadius: const BorderRadius.only(
              topLeft: Radius.circular(4),
              topRight: Radius.circular(12),
              bottomLeft: Radius.circular(12),
              bottomRight: Radius.circular(12),
            ),
            border: Border.all(color: _outlineVariant, width: 0.5),
          ),
          child: Text(text, style: GoogleFonts.inter(fontSize: 15, color: _onSurface, height: 1.5)),
        ),
        const SizedBox(height: 4),
        Padding(
          padding: const EdgeInsets.only(left: 32),
          child: Text(time, style: GoogleFonts.inter(fontSize: 11, color: _outline)),
        ),
      ],
    );
  }

  Widget _buildUserMessage(String text, String time) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.end,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.end,
          children: [
            Text(
              'YOU',
              style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: _outline, letterSpacing: 0.88),
            ),
          ],
        ),
        const SizedBox(height: 6),
        Container(
          padding: const EdgeInsets.all(12),
          decoration: const BoxDecoration(
            color: _primary,
            borderRadius: BorderRadius.only(
              topLeft: Radius.circular(12),
              topRight: Radius.circular(4),
              bottomLeft: Radius.circular(12),
              bottomRight: Radius.circular(12),
            ),
          ),
          child: Text(text, style: GoogleFonts.inter(fontSize: 15, color: _onPrimary, height: 1.5)),
        ),
        const SizedBox(height: 4),
        Text(time, style: GoogleFonts.inter(fontSize: 11, color: _outline)),
      ],
    );
  }

  Widget _buildCriticalMessage(String text, String time) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Container(
              width: 24, height: 24,
              decoration: const BoxDecoration(color: _statusDangerText, shape: BoxShape.circle),
              child: const Icon(Icons.warning, color: _onError, size: 14),
            ),
            const SizedBox(width: 8),
            Text(
              'SYSTEM ALERT',
              style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: _statusDangerText, letterSpacing: 0.88),
            ),
          ],
        ),
        const SizedBox(height: 6),
        Container(
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(
            color: _statusDangerBg,
            borderRadius: const BorderRadius.only(
              topLeft: Radius.circular(4),
              topRight: Radius.circular(12),
              bottomLeft: Radius.circular(12),
              bottomRight: Radius.circular(12),
            ),
            border: Border.all(color: _statusDangerText.withValues(alpha: 0.3), width: 0.5),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Based on your responses, these symptoms could indicate a serious medical emergency.',
                style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500, color: _statusDangerText, height: 1.4),
              ),
              const SizedBox(height: 8),
              Text(
                text.split('\n\n').last,
                style: GoogleFonts.inter(fontSize: 14, color: _onSurface, height: 1.5),
              ),
              const SizedBox(height: 12),
              Container(
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: _surfaceContainerLowest,
                  borderRadius: BorderRadius.circular(8),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                ),
                child: Row(
                  children: [
                    const Icon(Icons.local_hospital_outlined, color: _outline, size: 20),
                    const SizedBox(width: 8),
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('Nearest Emergency Center', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500, color: _onSurface)),
                        Text('0.8 miles away', style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant)),
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 4),
        Padding(
          padding: const EdgeInsets.only(left: 32),
          child: Text(time, style: GoogleFonts.inter(fontSize: 11, color: _outline)),
        ),
      ],
    );
  }
}
