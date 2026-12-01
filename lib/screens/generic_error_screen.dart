import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class GenericErrorScreen extends StatelessWidget {
  final String title;
  final String message;
  final String errorCode;
  final String primaryActionLabel;
  final VoidCallback? onPrimaryAction;

  const GenericErrorScreen({
    super.key,
    this.title = 'Something went wrong',
    this.message = 'We could not complete that request right now.',
    this.errorCode = 'ERR-104',
    this.primaryActionLabel = 'Try Again',
    this.onPrimaryAction,
  });

  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _statusDangerBg = Color(0xFFFDECEA);
  static const Color _statusDangerText = Color(0xFFC62828);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: _surface,
      body: SafeArea(
        child: Center(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(24),
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 420),
              child: Container(
                padding: const EdgeInsets.all(24),
                decoration: BoxDecoration(
                  color: _surfaceContainerLowest,
                  borderRadius: BorderRadius.circular(20),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                ),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Container(
                      width: 76,
                      height: 76,
                      decoration: BoxDecoration(
                        color: _statusDangerBg,
                        shape: BoxShape.circle,
                        border: Border.all(color: _statusDangerText.withValues(alpha: 0.2), width: 0.5),
                      ),
                      child: const Icon(Icons.error_outline, color: _statusDangerText, size: 40),
                    ),
                    const SizedBox(height: 18),
                    Text(title, textAlign: TextAlign.center, style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700, color: _onSurface)),
                    const SizedBox(height: 8),
                    Text(message, textAlign: TextAlign.center, style: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant, height: 1.5)),
                    const SizedBox(height: 16),
                    Container(
                      width: double.infinity,
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        color: _statusDangerBg,
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: _statusDangerText.withValues(alpha: 0.2), width: 0.5),
                      ),
                      child: Text('Reference code: $errorCode', textAlign: TextAlign.center, style: GoogleFonts.inter(fontSize: 12, fontWeight: FontWeight.w700, color: _statusDangerText)),
                    ),
                    const SizedBox(height: 24),
                    SizedBox(
                      height: 48,
                      width: double.infinity,
                      child: ElevatedButton(
                        onPressed: onPrimaryAction ?? () => Navigator.of(context).pop(),
                        style: ElevatedButton.styleFrom(
                          backgroundColor: _primary,
                          foregroundColor: _onPrimary,
                          elevation: 0,
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                        ),
                        child: Text(primaryActionLabel, style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                      ),
                    ),
                    const SizedBox(height: 12),
                    SizedBox(
                      height: 48,
                      width: double.infinity,
                      child: OutlinedButton(
                        onPressed: () => Navigator.of(context).pop(),
                        style: OutlinedButton.styleFrom(
                          foregroundColor: _primary,
                          side: const BorderSide(color: _outlineVariant, width: 0.5),
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                        ),
                        child: Text('Go Back', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
