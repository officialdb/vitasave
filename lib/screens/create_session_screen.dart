import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/session_token_screen.dart';

class CreateSessionScreen extends StatefulWidget {
  const CreateSessionScreen({super.key});

  @override
  State<CreateSessionScreen> createState() => _CreateSessionScreenState();
}

class _CreateSessionScreenState extends State<CreateSessionScreen> {
  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _surfaceContainerLow = Color(0xFFF3F3FA);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _primaryContainer = Color(0xFF0F45CF);
  static const Color _statusSuccessBg = Color(0xFFE8F5E9);
  static const Color _statusSuccessText = Color(0xFF2E7D32);

  int _selectedProvider = 0;
  final TextEditingController _budgetController = TextEditingController(text: '20,000');

  @override
  void dispose() {
    _budgetController.dispose();
    super.dispose();
  }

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
        title: Text('Set Session Budget', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _onSurface)),
        centerTitle: true,
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(16),
          child: Padding(
            padding: const EdgeInsets.fromLTRB(24, 0, 24, 16),
            child: Row(
              children: [
                Expanded(child: Container(height: 4, decoration: BoxDecoration(color: _primaryContainer, borderRadius: BorderRadius.circular(99)))),
                const SizedBox(width: 8),
                Expanded(child: Container(height: 4, decoration: BoxDecoration(color: _surfaceContainerLow, borderRadius: BorderRadius.circular(99)))),
                const SizedBox(width: 8),
                Expanded(child: Container(height: 4, decoration: BoxDecoration(color: _surfaceContainerLow, borderRadius: BorderRadius.circular(99)))),
              ],
            ),
          ),
        ),
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(24, 24, 24, 32),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Select Primary Provider', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _onSurface)),
              const SizedBox(height: 6),
              Text('Choose the medical facility for this triage session.', style: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant)),
              const SizedBox(height: 16),
              _ProviderOption(
                selected: _selectedProvider == 0,
                title: 'Mercy General Hospital',
                subtitle: 'Tier 1 - 2.4km away',
                onTap: () => setState(() => _selectedProvider = 0),
              ),
              const SizedBox(height: 12),
              _ProviderOption(
                selected: _selectedProvider == 1,
                title: 'LifeCare Specialist Clinic',
                subtitle: 'Tier 2 - 5.1km away',
                onTap: () => setState(() => _selectedProvider = 1),
              ),
              const SizedBox(height: 24),
              Text('Allocate Funds', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _onSurface)),
              const SizedBox(height: 6),
              Text('Set a maximum spend limit for this specific session.', style: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant)),
              const SizedBox(height: 16),
              Container(
                padding: const EdgeInsets.all(18),
                decoration: BoxDecoration(
                  color: _surfaceContainerLowest,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                ),
                child: Column(
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('₦', style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700, color: _onSurfaceVariant)),
                        const SizedBox(width: 6),
                        IntrinsicWidth(
                          child: TextField(
                            controller: _budgetController,
                            textAlign: TextAlign.center,
                            keyboardType: TextInputType.number,
                            style: GoogleFonts.inter(fontSize: 34, fontWeight: FontWeight.w700, color: _onSurface),
                            decoration: const InputDecoration(border: InputBorder.none, isDense: true, contentPadding: EdgeInsets.zero),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 10),
                    Container(
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        color: _surfaceContainerLow,
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: _outlineVariant, width: 0.5),
                      ),
                      child: Column(
                        children: [
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Text('Tier 1 Limit Utilization', style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant)),
                              Text('₦20,000 / ₦200,000', style: GoogleFonts.inter(fontSize: 12, fontWeight: FontWeight.w600, color: _onSurface)),
                            ],
                          ),
                          const SizedBox(height: 8),
                          ClipRRect(
                            borderRadius: BorderRadius.circular(99),
                            child: LinearProgressIndicator(
                              value: 0.1,
                              minHeight: 8,
                              backgroundColor: _surfaceContainerLowest,
                              valueColor: const AlwaysStoppedAnimation<Color>(_primaryContainer),
                            ),
                          ),
                          const SizedBox(height: 8),
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Text('10% allocated', style: GoogleFonts.inter(fontSize: 11, color: _onSurfaceVariant)),
                              Row(
                                children: [
                                  const Icon(Icons.check_circle, size: 14, color: _statusSuccessText),
                                  const SizedBox(width: 4),
                                  Text('Safe Zone', style: GoogleFonts.inter(fontSize: 11, color: _statusSuccessText, fontWeight: FontWeight.w600)),
                                ],
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: _statusSuccessBg,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: _statusSuccessText.withValues(alpha: 0.2), width: 0.5),
                ),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Icon(Icons.info_outline, color: _statusSuccessText, size: 18),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Text(
                        'Funds are reserved only for this session and can be refunded if unused.',
                        style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant, height: 1.5),
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),
              SizedBox(
                height: 48,
                width: double.infinity,
                child: ElevatedButton(
                  onPressed: () {
                    Navigator.push(context, MaterialPageRoute(builder: (_) => const SessionTokenScreen()));
                  },
                  style: ElevatedButton.styleFrom(
                    backgroundColor: _primary,
                    foregroundColor: _onPrimary,
                    elevation: 0,
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Text('Continue', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                      const SizedBox(width: 8),
                      const Icon(Icons.arrow_forward, size: 18),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _ProviderOption extends StatelessWidget {
  final bool selected;
  final String title;
  final String subtitle;
  final VoidCallback onTap;

  const _ProviderOption({
    required this.selected,
    required this.title,
    required this.subtitle,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(16),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: selected ? const Color(0xFFF3F3FA) : const Color(0xFFFFFFFF),
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: selected ? const Color(0xFF0030A0) : const Color(0xFFC4C5D7), width: selected ? 1.5 : 0.5),
        ),
        child: Row(
          children: [
            Container(
              width: 44,
              height: 44,
              decoration: BoxDecoration(color: const Color(0xFFE6EEFF), shape: BoxShape.circle, border: Border.all(color: const Color(0xFFC4C5D7), width: 0.5)),
              child: const Icon(Icons.local_hospital_outlined, color: Color(0xFF0030A0)),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(title, style: GoogleFonts.inter(fontSize: 16, fontWeight: FontWeight.w600, color: const Color(0xFF1A1C21))),
                  const SizedBox(height: 4),
                  Text(subtitle, style: GoogleFonts.inter(fontSize: 13, color: const Color(0xFF434655))),
                ],
              ),
            ),
            const SizedBox(width: 12),
            Icon(selected ? Icons.radio_button_checked : Icons.radio_button_unchecked, color: selected ? const Color(0xFF0030A0) : const Color(0xFFC4C5D7), size: 24),
          ],
        ),
      ),
    );
  }
}
