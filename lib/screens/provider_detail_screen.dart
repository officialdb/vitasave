import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/authorization_request_screen.dart';
import 'package:vitasave/screens/create_session_screen.dart';

class ProviderDetailScreen extends StatelessWidget {
  final String providerName;
  const ProviderDetailScreen({super.key, required this.providerName});

  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _surfaceContainerLow = Color(0xFFF3F3FA);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _primaryContainer = Color(0xFF0F45CF);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _statusInfoBg = Color(0xFFE6EEFF);
  static const Color _statusSuccessBg = Color(0xFFE8F5E9);
  static const Color _statusSuccessText = Color(0xFF2E7D32);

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
        title: Text('Provider Details', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _primary)),
        centerTitle: true,
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(0.5),
          child: Container(color: _outlineVariant, height: 0.5),
        ),
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(0, 0, 0, 32),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Container(
                height: 280,
                decoration: const BoxDecoration(
                  gradient: LinearGradient(
                    begin: Alignment.topCenter,
                    end: Alignment.bottomCenter,
                    colors: [_primaryContainer, _primary],
                  ),
                ),
                child: Stack(
                  fit: StackFit.expand,
                  children: [
                    Positioned(
                      right: -20,
                      top: 40,
                      child: Container(
                        width: 140,
                        height: 140,
                        decoration: BoxDecoration(
                          color: Colors.white.withValues(alpha: 0.08),
                          shape: BoxShape.circle,
                        ),
                      ),
                    ),
                    Positioned(
                      left: -30,
                      bottom: -24,
                      child: Container(
                        width: 120,
                        height: 120,
                        decoration: BoxDecoration(
                          color: Colors.white.withValues(alpha: 0.06),
                          shape: BoxShape.circle,
                        ),
                      ),
                    ),
                    SafeArea(
                      child: Padding(
                        padding: const EdgeInsets.fromLTRB(24, 16, 24, 24),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          mainAxisAlignment: MainAxisAlignment.end,
                          children: [
                            Container(
                              width: 64,
                              height: 64,
                              decoration: BoxDecoration(
                                color: _surfaceContainerLowest,
                                shape: BoxShape.circle,
                                border: Border.all(color: _outlineVariant, width: 0.5),
                              ),
                              child: const Icon(Icons.local_hospital_outlined, color: _primary, size: 34),
                            ),
                            const SizedBox(height: 16),
                            Text(providerName, style: GoogleFonts.inter(fontSize: 32, fontWeight: FontWeight.w700, color: _surfaceContainerLowest, height: 1.2)),
                            const SizedBox(height: 8),
                            Row(
                              children: [
                                const Icon(Icons.star, color: Color(0xFFFFD54F), size: 16),
                                const SizedBox(width: 4),
                                Text('4.8', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600, color: _surfaceContainerLowest)),
                                const SizedBox(width: 8),
                                Text('(1,204 reviews)', style: GoogleFonts.inter(fontSize: 12, color: _surfaceContainerLowest.withValues(alpha: 0.8))),
                              ],
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
              ),
              Padding(
                padding: const EdgeInsets.fromLTRB(24, 24, 24, 0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Expanded(
                          child: _ActionButton(icon: Icons.call, label: 'Call', onTap: () {}),
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: _ActionButton(icon: Icons.directions, label: 'Directions', onTap: () {}),
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: _ActionButton(icon: Icons.share, label: 'Share', onTap: () {}),
                        ),
                      ],
                    ),
                    const SizedBox(height: 24),
                    Text('Overview', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _onSurface)),
                    const SizedBox(height: 12),
                    Container(
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: _surfaceContainerLowest,
                        borderRadius: BorderRadius.circular(16),
                        border: Border.all(color: _outlineVariant, width: 0.5),
                      ),
                      child: Column(
                        children: [
                          _DetailRow(label: 'Address', value: '1-3 Hospital Way, Victoria Island'),
                          _Divider(),
                          _DetailRow(label: 'Hours', value: 'Open now until 8:00 PM'),
                          _Divider(),
                          _DetailRow(label: 'Coverage', value: 'Accepts VitaSave Direct'),
                        ],
                      ),
                    ),
                    const SizedBox(height: 24),
                    Text('Specialties & Departments', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _onSurface)),
                    const SizedBox(height: 12),
                    Wrap(
                      spacing: 8,
                      runSpacing: 8,
                      children: const [
                        _Chip(label: 'General Surgery'),
                        _Chip(label: 'Cardiology'),
                        _Chip(label: 'Pediatrics'),
                        _Chip(label: '+12 More', active: false),
                      ],
                    ),
                    const SizedBox(height: 24),
                    Container(
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: _statusSuccessBg,
                        borderRadius: BorderRadius.circular(16),
                        border: Border.all(color: _statusSuccessText.withValues(alpha: 0.2), width: 0.5),
                      ),
                      child: Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Icon(Icons.info_outline, color: _statusSuccessText, size: 18),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Text(
                              'This facility can be used to start a care session or review an existing claim authorization.',
                              style: GoogleFonts.inter(fontSize: 13, color: _onSurfaceVariant, height: 1.5),
                            ),
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(height: 24),
                    Row(
                      children: [
                        Expanded(
                          child: OutlinedButton(
                            onPressed: () {
                              Navigator.push(context, MaterialPageRoute(builder: (_) => const AuthorizationRequestScreen()));
                            },
                            style: OutlinedButton.styleFrom(
                              foregroundColor: _primary,
                              side: const BorderSide(color: _primary, width: 1.5),
                              minimumSize: const Size.fromHeight(48),
                              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                            ),
                            child: Text('Request Auth', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                          ),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: ElevatedButton(
                            onPressed: () {
                              Navigator.push(context, MaterialPageRoute(builder: (_) => const CreateSessionScreen()));
                            },
                            style: ElevatedButton.styleFrom(
                              backgroundColor: _primaryContainer,
                              foregroundColor: _onPrimary,
                              elevation: 0,
                              minimumSize: const Size.fromHeight(48),
                              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                            ),
                            child: Text('Start Session Here', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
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
      ),
    );
  }
}

class _ActionButton extends StatelessWidget {
  final IconData icon;
  final String label;
  final VoidCallback onTap;

  const _ActionButton({required this.icon, required this.label, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(8),
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 12),
        decoration: BoxDecoration(
          color: ProviderDetailScreen._surfaceContainerLowest,
          borderRadius: BorderRadius.circular(8),
          border: Border.all(color: ProviderDetailScreen._primary, width: 1.5),
        ),
        child: Column(
          children: [
            Icon(icon, color: ProviderDetailScreen._primary, size: 20),
            const SizedBox(height: 4),
            Text(label, style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w600, color: ProviderDetailScreen._primary)),
          ],
        ),
      ),
    );
  }
}

class _DetailRow extends StatelessWidget {
  final String label;
  final String value;

  const _DetailRow({required this.label, required this.value});

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Expanded(
          child: Text(label, style: GoogleFonts.inter(fontSize: 13, color: ProviderDetailScreen._onSurfaceVariant)),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Text(value, textAlign: TextAlign.end, style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600, color: ProviderDetailScreen._onSurface)),
        ),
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
      color: ProviderDetailScreen._outlineVariant,
    );
  }
}

class _Chip extends StatelessWidget {
  final String label;
  final bool active;
  const _Chip({required this.label, this.active = true});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      decoration: BoxDecoration(
        color: active ? ProviderDetailScreen._statusInfoBg : ProviderDetailScreen._surfaceContainerLow,
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: ProviderDetailScreen._outlineVariant, width: 0.5),
      ),
      child: Text(
        label,
        style: GoogleFonts.inter(
          fontSize: 13,
          fontWeight: FontWeight.w600,
          color: active ? ProviderDetailScreen._primary : ProviderDetailScreen._onSurface,
        ),
      ),
    );
  }
}
