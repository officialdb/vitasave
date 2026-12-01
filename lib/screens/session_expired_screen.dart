import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/create_session_screen.dart';
import 'package:vitasave/screens/dashboard_home_screen.dart';

class SessionExpiredScreen extends StatelessWidget {
  const SessionExpiredScreen({super.key});

  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _surfaceContainerLow = Color(0xFFF3F3FA);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _statusSuccessBg = Color(0xFFE8F5E9);
  static const Color _statusSuccessText = Color(0xFF2E7D32);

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
              child: Column(
                children: [
                  Container(
                    width: 80,
                    height: 80,
                    decoration: BoxDecoration(
                      color: _surfaceContainerLow,
                      shape: BoxShape.circle,
                      border: Border.all(color: _outlineVariant, width: 0.5),
                    ),
                    child: const Icon(Icons.lock_clock, color: _primary, size: 38),
                  ),
                  const SizedBox(height: 16),
                  Text('Session Ended', textAlign: TextAlign.center, style: GoogleFonts.inter(fontSize: 28, fontWeight: FontWeight.w700, color: _onSurface)),
                  const SizedBox(height: 8),
                  Text(
                    'The active token expired before the session was completed. Processed claims and wallet refunds are still preserved.',
                    textAlign: TextAlign.center,
                    style: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant, height: 1.5),
                  ),
                  const SizedBox(height: 24),
                  Container(
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                      color: _surfaceContainerLowest,
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: _outlineVariant, width: 0.5),
                    ),
                    child: Column(
                      children: [
                        _MetricRow(label: 'Claims Processed', value: '2'),
                        const SizedBox(height: 12),
                        _MetricRow(label: 'Refund Returned', value: '\$145.00', valueColor: _statusSuccessText, valueChip: true),
                      ],
                    ),
                  ),
                  const SizedBox(height: 24),
                  SizedBox(
                    width: double.infinity,
                    height: 48,
                    child: ElevatedButton(
                      onPressed: () {
                        Navigator.of(context).pushReplacement(
                          MaterialPageRoute(builder: (_) => const CreateSessionScreen()),
                        );
                      },
                      style: ElevatedButton.styleFrom(
                        backgroundColor: _primary,
                        foregroundColor: _onPrimary,
                        elevation: 0,
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                      ),
                      child: Text('Start New Session', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                    ),
                  ),
                  const SizedBox(height: 12),
                  SizedBox(
                    width: double.infinity,
                    height: 48,
                    child: OutlinedButton(
                      onPressed: () {
                        Navigator.of(context).pushAndRemoveUntil(
                          MaterialPageRoute(builder: (_) => const DashboardHomeScreen()),
                          (route) => false,
                        );
                      },
                      style: OutlinedButton.styleFrom(
                        foregroundColor: _primary,
                        side: const BorderSide(color: _primary, width: 1.5),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                      ),
                      child: Text('Back to Dashboard', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _MetricRow extends StatelessWidget {
  final String label;
  final String value;
  final Color? valueColor;
  final bool valueChip;

  const _MetricRow({
    required this.label,
    required this.value,
    this.valueColor,
    this.valueChip = false,
  });

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Row(
          children: [
            const Icon(Icons.receipt_long, color: Color(0xFF434655), size: 18),
            const SizedBox(width: 10),
            Text(label, style: GoogleFonts.inter(fontSize: 14, color: const Color(0xFF434655))),
          ],
        ),
        if (valueChip)
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
            decoration: BoxDecoration(
              color: SessionExpiredScreen._statusSuccessBg,
              borderRadius: BorderRadius.circular(999),
              border: Border.all(color: SessionExpiredScreen._statusSuccessText.withValues(alpha: 0.2), width: 0.5),
            ),
            child: Text(value, style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w700, color: valueColor ?? SessionExpiredScreen._statusSuccessText)),
          )
        else
          Text(value, style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: valueColor ?? const Color(0xFF1A1C21))),
      ],
    );
  }
}
