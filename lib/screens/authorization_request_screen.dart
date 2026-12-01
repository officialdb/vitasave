import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/claim_detail_screen.dart';

class AuthorizationRequestScreen extends StatefulWidget {
  const AuthorizationRequestScreen({super.key});

  @override
  State<AuthorizationRequestScreen> createState() => _AuthorizationRequestScreenState();
}

class _AuthorizationRequestScreenState extends State<AuthorizationRequestScreen> {
  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _surfaceContainerLow = Color(0xFFF3F3FA);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _outline = Color(0xFF747686);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _primaryContainer = Color(0xFF0F45CF);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _statusWarningBg = Color(0xFFFFF8E1);
  static const Color _statusWarningText = Color(0xFFF57F17);

  bool _showIdentityCheck = false;
  final List<TextEditingController> _pinControllers = List.generate(4, (_) => TextEditingController());

  @override
  void dispose() {
    for (final controller in _pinControllers) {
      controller.dispose();
    }
    super.dispose();
  }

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
              child: Stack(
                children: [
                  Container(
                    decoration: BoxDecoration(
                      color: _surfaceContainerLowest,
                      borderRadius: BorderRadius.circular(20),
                      border: Border.all(color: _outlineVariant, width: 0.5),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        Container(
                          padding: const EdgeInsets.fromLTRB(24, 24, 24, 20),
                          decoration: const BoxDecoration(
                            color: _surface,
                            borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
                          ),
                          child: Column(
                            children: [
                              Container(
                                width: 64,
                                height: 64,
                                decoration: BoxDecoration(
                                  color: _statusWarningBg,
                                  shape: BoxShape.circle,
                                  border: Border.all(color: _statusWarningText.withValues(alpha: 0.2), width: 0.5),
                                ),
                                child: const Icon(Icons.assignment_late, color: _statusWarningText, size: 32),
                              ),
                              const SizedBox(height: 16),
                              Text('Authorization Required', textAlign: TextAlign.center, style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700, color: _onSurface)),
                              const SizedBox(height: 6),
                              Text('Please review the following claim details.', textAlign: TextAlign.center, style: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant)),
                            ],
                          ),
                        ),
                        Padding(
                          padding: const EdgeInsets.all(24),
                          child: Column(
                            children: [
                              _InfoRow(icon: Icons.local_hospital, label: 'Provider', value: 'General Hospital Lagos'),
                              const SizedBox(height: 16),
                              _InfoRow(icon: Icons.medical_services, label: 'Service', value: 'Consultation'),
                              const SizedBox(height: 16),
                              Container(
                                padding: const EdgeInsets.all(16),
                                decoration: BoxDecoration(
                                  color: _surfaceContainerLow,
                                  borderRadius: BorderRadius.circular(12),
                                  border: Border.all(color: _outlineVariant, width: 0.5),
                                ),
                                child: Row(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    const Icon(Icons.payments, color: _primary, size: 22),
                                    const SizedBox(width: 12),
                                    Expanded(
                                      child: Column(
                                        crossAxisAlignment: CrossAxisAlignment.start,
                                        children: [
                                          Text('Claim Amount', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: _outline, letterSpacing: 0.88)),
                                          const SizedBox(height: 6),
                                          Text('₦5,000', style: GoogleFonts.inter(fontSize: 28, fontWeight: FontWeight.w700, color: _primary)),
                                        ],
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                              const SizedBox(height: 12),
                              Text(
                                'Approving this request will deduct the amount from your available health balance.',
                                style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant, height: 1.5),
                              ),
                              const SizedBox(height: 24),
                              Row(
                                children: [
                                  Expanded(
                                    child: OutlinedButton(
                                      onPressed: () => Navigator.of(context).pop(),
                                      style: OutlinedButton.styleFrom(
                                        foregroundColor: _primary,
                                        side: const BorderSide(color: _primary, width: 1.5),
                                        minimumSize: const Size.fromHeight(48),
                                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                                      ),
                                      child: Text('Decline', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                                    ),
                                  ),
                                  const SizedBox(width: 12),
                                  Expanded(
                                    child: ElevatedButton(
                                      onPressed: () => setState(() => _showIdentityCheck = true),
                                      style: ElevatedButton.styleFrom(
                                        backgroundColor: _primary,
                                        foregroundColor: _onPrimary,
                                        elevation: 0,
                                        minimumSize: const Size.fromHeight(48),
                                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                                      ),
                                      child: Text('Approve', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                                    ),
                                  ),
                                ],
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                  if (_showIdentityCheck)
                    Positioned.fill(
                      child: Container(
                        decoration: BoxDecoration(
                          color: _surfaceContainerLowest.withValues(alpha: 0.96),
                          borderRadius: BorderRadius.circular(20),
                        ),
                        child: Center(
                          child: Padding(
                            padding: const EdgeInsets.all(24),
                            child: Column(
                              mainAxisAlignment: MainAxisAlignment.center,
                              children: [
                                const Icon(Icons.fingerprint, color: _primary, size: 56),
                                const SizedBox(height: 16),
                                Text('Confirm Identity', style: GoogleFonts.inter(fontSize: 20, fontWeight: FontWeight.w700, color: _onSurface)),
                                const SizedBox(height: 8),
                                Text('Use Touch ID or enter PIN to authorize ₦5,000', textAlign: TextAlign.center, style: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant)),
                                const SizedBox(height: 20),
                                Row(
                                  mainAxisAlignment: MainAxisAlignment.center,
                                  children: List.generate(4, (index) {
                                    return Container(
                                      width: 48,
                                      height: 56,
                                      margin: const EdgeInsets.symmetric(horizontal: 4),
                                      decoration: BoxDecoration(
                                        color: _surfaceContainerLowest,
                                        borderRadius: BorderRadius.circular(12),
                                        border: Border.all(color: _outlineVariant, width: 1.5),
                                      ),
                                      child: TextField(
                                        controller: _pinControllers[index],
                                        maxLength: 1,
                                        textAlign: TextAlign.center,
                                        obscureText: true,
                                        keyboardType: TextInputType.number,
                                        style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700, color: _onSurface),
                                        decoration: const InputDecoration(counterText: '', border: InputBorder.none),
                                      ),
                                    );
                                  }),
                                ),
                                const SizedBox(height: 12),
                                Row(
                                  mainAxisAlignment: MainAxisAlignment.center,
                                  children: [
                                    TextButton(
                                      onPressed: () => setState(() => _showIdentityCheck = false),
                                      child: Text('Cancel', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600, color: _outline)),
                                    ),
                                    const SizedBox(width: 12),
                                    ElevatedButton(
                                      onPressed: () {
                                        Navigator.push(
                                          context,
                                          MaterialPageRoute(builder: (_) => const ClaimDetailScreen()),
                                        );
                                      },
                                      style: ElevatedButton.styleFrom(
                                        backgroundColor: _primaryContainer,
                                        foregroundColor: _onPrimary,
                                        elevation: 0,
                                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                                      ),
                                      child: Text('Authorize', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                                    ),
                                  ],
                                ),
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
        ),
      ),
    );
  }
}

class _InfoRow extends StatelessWidget {
  final IconData icon;
  final String label;
  final String value;

  const _InfoRow({required this.icon, required this.label, required this.value});

  @override
  Widget build(BuildContext context) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Icon(icon, color: _AuthorizationRequestScreenState._primary, size: 22),
        const SizedBox(width: 12),
        Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(label.toUpperCase(), style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: _AuthorizationRequestScreenState._outline, letterSpacing: 0.88)),
            const SizedBox(height: 4),
            Text(value, style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600, color: _AuthorizationRequestScreenState._onSurface)),
          ],
        ),
      ],
    );
  }
}
