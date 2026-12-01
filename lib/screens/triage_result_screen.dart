import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/triage_history_screen.dart';

class TriageResultScreen extends StatefulWidget {
  const TriageResultScreen({super.key});

  @override
  State<TriageResultScreen> createState() => _TriageResultScreenState();
}

class _TriageResultScreenState extends State<TriageResultScreen> with SingleTickerProviderStateMixin {
  // Design System Colors
  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _surfaceContainerHigh = Color(0xFFE8E7EF);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _primaryContainer = Color(0xFF0F45CF);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _urgentColor = Color(0xFFED7048);

  late AnimationController _pulseController;
  late Animation<double> _pulseAnimation;

  @override
  void initState() {
    super.initState();
    _pulseController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 2000),
    )..repeat(reverse: false);
    _pulseAnimation = Tween<double>(begin: 0.0, end: 1.0).animate(_pulseController);
  }

  @override
  void dispose() {
    _pulseController.dispose();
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
        title: Text(
          'VitaSave Triage',
          style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _primary, letterSpacing: -0.36),
        ),
        centerTitle: true,
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(0.5),
          child: Container(color: _outlineVariant, height: 0.5),
        ),
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(16, 24, 16, 100),
          child: Column(
            children: [
              // Urgency Alert Banner
              Container(
                width: double.infinity,
                decoration: BoxDecoration(
                  color: _surfaceContainerLowest,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                ),
                clipBehavior: Clip.antiAlias,
                child: Column(
                  children: [
                    // Orange top stripe
                    Container(height: 4, color: _urgentColor),

                    Padding(
                      padding: const EdgeInsets.fromLTRB(24, 24, 24, 24),
                      child: Column(
                        children: [
                          // Pulsing icon — fixed size, pulse via opacity only
                          SizedBox(
                            width: 80,
                            height: 80,
                            child: AnimatedBuilder(
                              animation: _pulseAnimation,
                              builder: (_, child) => Stack(
                                alignment: Alignment.center,
                                children: [
                                  // Pulse ring (opacity only — no size change)
                                  Opacity(
                                    opacity: (1.0 - _pulseAnimation.value).clamp(0.0, 1.0),
                                    child: Container(
                                      width: 80, height: 80,
                                      decoration: BoxDecoration(
                                        shape: BoxShape.circle,
                                        color: _urgentColor.withValues(alpha: 0.25),
                                      ),
                                    ),
                                  ),
                                  child!,
                                ],
                              ),
                              child: Container(
                                width: 64, height: 64,
                                decoration: BoxDecoration(
                                  color: _urgentColor.withValues(alpha: 0.1),
                                  shape: BoxShape.circle,
                                  border: Border.all(color: _urgentColor, width: 1.5),
                                ),
                                child: const Icon(Icons.warning_rounded, color: _urgentColor, size: 32),
                              ),
                            ),
                          ),
                          const SizedBox(height: 16),
                          Text(
                            'HIGH URGENCY',
                            style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600, color: _urgentColor, letterSpacing: 1.2),
                          ),
                          const SizedBox(height: 8),
                          Text(
                            'Suspected Appendicitis',
                            style: GoogleFonts.inter(fontSize: 28, fontWeight: FontWeight.w700, color: _onSurface, letterSpacing: -0.56, height: 1.2),
                            textAlign: TextAlign.center,
                          ),
                          const SizedBox(height: 12),
                          Text(
                            'Based on your symptoms, this condition requires immediate medical evaluation to prevent serious complications.',
                            style: GoogleFonts.inter(fontSize: 15, color: _onSurfaceVariant, height: 1.5),
                            textAlign: TextAlign.center,
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 16),

              // Actions + Immediate: stacked column to avoid overflow
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Immediate Actions
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                      color: _surfaceContainerLowest,
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: _outlineVariant, width: 0.5),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            const Icon(Icons.info, color: _primary, size: 20),
                            const SizedBox(width: 8),
                            Text('Immediate Actions', style: GoogleFonts.inter(fontSize: 16, fontWeight: FontWeight.w600, color: _onSurface)),
                          ],
                        ),
                        Divider(color: _outlineVariant, height: 20),
                        _buildActionItem('1', 'Do not eat or drink anything. This is crucial in case you require emergency surgery.'),
                        const SizedBox(height: 12),
                        _buildActionItem('2', 'Avoid pain medications or laxatives. They can mask symptoms or worsen the condition.'),
                        const SizedBox(height: 12),
                        _buildActionItem('3', 'Rest in a comfortable position. Minimize movement until you reach a medical facility.'),
                      ],
                    ),
                  ),
                  const SizedBox(height: 12),

                  // Emergency Button
                  GestureDetector(
                    onTap: () {},
                    child: Container(
                      width: double.infinity,
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: _urgentColor,
                        borderRadius: BorderRadius.circular(12),
                      ),
                      child: Row(
                        children: [
                          const Icon(Icons.emergency, color: Colors.white, size: 28),
                          const SizedBox(width: 16),
                          Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('Call Emergency Services', style: GoogleFonts.inter(fontSize: 15, fontWeight: FontWeight.w700, color: Colors.white)),
                              Text('Tap to dial 112 immediately', style: GoogleFonts.inter(fontSize: 12, color: Colors.white70)),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(height: 12),

                  // Clinic Button
                  GestureDetector(
                    onTap: () {},
                    child: Container(
                      width: double.infinity,
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: _primary,
                        borderRadius: BorderRadius.circular(12),
                      ),
                      child: Row(
                        children: [
                          const Icon(Icons.local_hospital, color: Colors.white, size: 28),
                          const SizedBox(width: 16),
                          Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('Find Nearby Clinics', style: GoogleFonts.inter(fontSize: 15, fontWeight: FontWeight.w700, color: Colors.white)),
                              Text('Locate urgent care or ER', style: GoogleFonts.inter(fontSize: 12, color: Colors.white70)),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 16),

              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  gradient: const LinearGradient(
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                    colors: [Color(0xFFF4F6FF), Color(0xFFE8EEFF)],
                  ),
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Container(
                          width: 40,
                          height: 40,
                          decoration: BoxDecoration(
                            color: _surfaceContainerLowest,
                            shape: BoxShape.circle,
                            border: Border.all(color: _outlineVariant, width: 0.5),
                          ),
                          child: const Icon(Icons.location_on, color: _primary, size: 20),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('Nearby care options', style: GoogleFonts.inter(fontSize: 16, fontWeight: FontWeight.w700, color: _onSurface)),
                              const SizedBox(height: 4),
                              Text('Facilities close to your location based on this triage result.', style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant, height: 1.45)),
                            ],
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 16),
                    Container(
                      height: 88,
                      width: double.infinity,
                      decoration: BoxDecoration(
                        color: _surfaceContainerLowest,
                        borderRadius: BorderRadius.circular(10),
                        border: Border.all(color: _outlineVariant, width: 0.5),
                      ),
                      child: Stack(
                        children: [
                          Positioned.fill(
                            child: CustomPaint(
                              painter: _MapMockPainter(),
                            ),
                          ),
                          Positioned(
                            left: 16,
                            top: 16,
                            child: _FacilityDot(label: 'ER', color: _urgentColor),
                          ),
                          Positioned(
                            left: 52,
                            top: 42,
                            child: _FacilityDot(label: 'Clinic', color: _primary),
                          ),
                          Positioned(
                            right: 22,
                            bottom: 18,
                            child: _FacilityDot(label: 'Pharmacy', color: _primaryContainer),
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(height: 12),
                    Wrap(
                      spacing: 8,
                      runSpacing: 8,
                      children: const [
                        _FacilityPill(label: 'Lagos General Hospital', value: '1.2 mi'),
                        _FacilityPill(label: 'City Care Clinic', value: '2.8 mi'),
                        _FacilityPill(label: '24/7 Pharmacy', value: '3.9 mi'),
                      ],
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),

              // View History Button
              OutlinedButton.icon(
                onPressed: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(builder: (_) => const TriageHistoryScreen()),
                  );
                },
                icon: const Icon(Icons.history),
                label: Text('View Triage History', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
                style: OutlinedButton.styleFrom(
                  foregroundColor: _primaryContainer,
                  side: BorderSide(color: _primaryContainer, width: 1.5),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                  padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
                ),
              ),
            ],
          ),
        ),
      ),
      bottomNavigationBar: Container(
        padding: const EdgeInsets.all(16),
        decoration: const BoxDecoration(
          color: _surfaceContainerLowest,
          border: Border(top: BorderSide(color: _outlineVariant, width: 0.5)),
        ),
        child: SizedBox(
          height: 48,
          child: ElevatedButton(
            onPressed: () {
              // Pop all triage screens back to dashboard
              Navigator.of(context).popUntil((route) => route.isFirst || route.settings.name == '/dashboard');
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: _primaryContainer,
              foregroundColor: _onPrimary,
              elevation: 0,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
            ),
            child: Text('Return to Dashboard', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
          ),
        ),
      ),
    );
  }

  Widget _buildActionItem(String number, String text) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          width: 24, height: 24,
          decoration: const BoxDecoration(color: _surfaceContainerHigh, shape: BoxShape.circle),
          child: Center(
            child: Text(number, style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: _onSurfaceVariant)),
          ),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Text(text, style: GoogleFonts.inter(fontSize: 13, color: _onSurfaceVariant, height: 1.4)),
        ),
      ],
    );
  }
}

class _FacilityDot extends StatelessWidget {
  final String label;
  final Color color;

  const _FacilityDot({required this.label, required this.color});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.9),
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: color.withValues(alpha: 0.2), width: 0.5),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(
            width: 8,
            height: 8,
            decoration: BoxDecoration(color: color, shape: BoxShape.circle),
          ),
          const SizedBox(width: 6),
          Text(label, style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: _TriageResultScreenState._onSurface)),
        ],
      ),
    );
  }
}

class _FacilityPill extends StatelessWidget {
  final String label;
  final String value;

  const _FacilityPill({required this.label, required this.value});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      decoration: BoxDecoration(
        color: _TriageResultScreenState._surfaceContainerLowest,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: _TriageResultScreenState._outlineVariant, width: 0.5),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(label, style: GoogleFonts.inter(fontSize: 12, fontWeight: FontWeight.w700, color: _TriageResultScreenState._onSurface)),
          const SizedBox(height: 2),
          Text(value, style: GoogleFonts.inter(fontSize: 11, color: _TriageResultScreenState._onSurfaceVariant)),
        ],
      ),
    );
  }
}

class _MapMockPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final gridPaint = Paint()
      ..color = const Color(0xFFD8DDEE)
      ..strokeWidth = 1;
    final routePaint = Paint()
      ..color = const Color(0xFF0F45CF).withValues(alpha: 0.55)
      ..strokeWidth = 2.5
      ..style = PaintingStyle.stroke;

    for (var x = 16.0; x < size.width; x += 28) {
      canvas.drawLine(Offset(x, 0), Offset(x, size.height), gridPaint);
    }
    for (var y = 14.0; y < size.height; y += 22) {
      canvas.drawLine(Offset(0, y), Offset(size.width, y), gridPaint);
    }

    final path = Path()
      ..moveTo(28, size.height - 16)
      ..quadraticBezierTo(size.width * 0.35, size.height * 0.70, size.width * 0.45, size.height * 0.52)
      ..quadraticBezierTo(size.width * 0.62, size.height * 0.34, size.width - 26, 18);
    canvas.drawPath(path, routePaint);

    final markerPaint = Paint()..color = const Color(0xFF0030A0);
    canvas.drawCircle(Offset(size.width * 0.42, size.height * 0.48), 5, markerPaint);
    canvas.drawCircle(Offset(size.width * 0.74, size.height * 0.22), 5, markerPaint);
    canvas.drawCircle(Offset(size.width * 0.18, size.height * 0.68), 5, markerPaint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
