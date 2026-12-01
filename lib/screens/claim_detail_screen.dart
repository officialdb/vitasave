import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class ClaimDetailScreen extends StatelessWidget {
  const ClaimDetailScreen({super.key});

  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _statusSuccessBg = Color(0xFFE8F5E9);
  static const Color _statusSuccessText = Color(0xFF2E7D32);
  static const Color _statusDangerText = Color(0xFFC62828);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: _surface,
      appBar: AppBar(
        backgroundColor: _surface,
        elevation: 0,
        scrolledUnderElevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: _onSurfaceVariant),
          onPressed: () => Navigator.of(context).pop(),
        ),
        actions: [
          IconButton(
            icon: const Icon(Icons.more_vert, color: _onSurfaceVariant),
            onPressed: () {},
          ),
        ],
        title: Text('Claim Details', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _onSurface)),
        centerTitle: true,
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(0.5),
          child: Container(color: _outlineVariant, height: 0.5),
        ),
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(24, 24, 24, 32),
          child: Column(
            children: [
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(24),
                decoration: BoxDecoration(
                  color: _surfaceContainerLowest,
                  borderRadius: BorderRadius.circular(20),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                ),
                child: Column(
                  children: [
                    Container(
                      width: 72,
                      height: 72,
                      decoration: const BoxDecoration(color: _statusSuccessBg, shape: BoxShape.circle),
                      child: const Icon(Icons.check_circle, color: _statusSuccessText, size: 40),
                    ),
                    const SizedBox(height: 18),
                    Text('₦4,750', style: GoogleFonts.inter(fontSize: 32, fontWeight: FontWeight.w700, color: _onSurface)),
                    const SizedBox(height: 6),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                      decoration: BoxDecoration(
                        color: _statusSuccessBg,
                        borderRadius: BorderRadius.circular(999),
                        border: Border.all(color: _statusSuccessText.withValues(alpha: 0.2), width: 0.5),
                      ),
                      child: Text('Approved', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: _statusSuccessText)),
                    ),
                    const SizedBox(height: 12),
                    Text('Claim ID: CLM-2023-8910A', style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant)),
                  ],
                ),
              ),
              const SizedBox(height: 20),
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: _surfaceContainerLowest,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Breakdown', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _onSurface)),
                    const SizedBox(height: 12),
                    _Row(label: 'Provider', value: 'General Hospital'),
                    _Divider(),
                    _Row(label: 'Gross Amount', value: '₦5,000'),
                    _Divider(),
                    _Row(label: 'Processing Fee', value: '- ₦250', valueColor: _statusDangerText),
                    _Divider(),
                    _Row(label: 'Net Payout', value: '₦4,750', valueColor: _primary),
                  ],
                ),
              ),
              const SizedBox(height: 20),
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: _surfaceContainerLowest,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                ),
                child: Column(
                  children: [
                    _Row(label: 'Date of Service', value: 'Oct 24, 2023'),
                    _Divider(),
                    _Row(label: 'Processed Date', value: 'Oct 26, 2023'),
                    _Divider(),
                    _Row(label: 'Patient', value: 'Sarah Connor'),
                  ],
                ),
              ),
              const SizedBox(height: 24),
              Row(
                children: [
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed: () {},
                      icon: const Icon(Icons.download, size: 18),
                      label: Text('Receipt', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                      style: OutlinedButton.styleFrom(
                        foregroundColor: _onSurface,
                        side: const BorderSide(color: _outlineVariant, width: 0.5),
                        minimumSize: const Size.fromHeight(48),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                      ),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: ElevatedButton(
                      onPressed: () {},
                      style: ElevatedButton.styleFrom(
                        backgroundColor: _primary,
                        foregroundColor: _onPrimary,
                        elevation: 0,
                        minimumSize: const Size.fromHeight(48),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                      ),
                      child: Text('Report Issue', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _Row extends StatelessWidget {
  final String label;
  final String value;
  final Color? valueColor;

  const _Row({required this.label, required this.value, this.valueColor});

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Text(label, style: GoogleFonts.inter(fontSize: 14, color: ClaimDetailScreen._onSurfaceVariant)),
        Text(value, style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600, color: valueColor ?? ClaimDetailScreen._onSurface)),
      ],
    );
  }
}

class _Divider extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.symmetric(vertical: 12),
      height: 0.5,
      color: ClaimDetailScreen._outlineVariant,
    );
  }
}
