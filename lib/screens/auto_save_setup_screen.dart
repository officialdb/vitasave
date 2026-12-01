import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/auto_save_management_screen.dart';

class AutoSaveSetupScreen extends StatefulWidget {
  const AutoSaveSetupScreen({super.key});

  @override
  State<AutoSaveSetupScreen> createState() => _AutoSaveSetupScreenState();
}

class _AutoSaveSetupScreenState extends State<AutoSaveSetupScreen> {
  final TextEditingController _amountController = TextEditingController(text: '5000');
  String _selectedFrequency = 'Weekly';
  bool _isAutoSaveEnabled = true;

  // Design System Colors
  static const Color _background = Color(0xFFF9F9FF);
  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _surfaceContainerLow = Color(0xFFF3F3FA);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _secondary = Color(0xFF516600);
  static const Color _secondaryContainer = Color(0xFFC7F32C);
  static const Color _onSecondaryContainer = Color(0xFF576C00);
  static const Color _onSecondaryFixed = Color(0xFF171E00);

  @override
  void dispose() {
    _amountController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: _background,
      appBar: AppBar(
        backgroundColor: _surface,
        elevation: 0,
        scrolledUnderElevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: _onSurfaceVariant),
          onPressed: () => Navigator.of(context).pop(),
        ),
        title: Text(
          'VitaSave',
          style: GoogleFonts.inter(
            fontSize: 18,
            fontWeight: FontWeight.w600,
            color: _primary,
          ),
        ),
        centerTitle: true,
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(24, 40, 24, 100),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // ── Header Section ──────────────────────────────────────────
              Text('Automate your savings',
                style: GoogleFonts.inter(fontSize: 32, fontWeight: FontWeight.w700, color: _onSurface, letterSpacing: -0.64)),
              const SizedBox(height: 8),
              Text('Set a regular amount to save towards your health goals.',
                style: GoogleFonts.inter(fontSize: 15, color: _onSurfaceVariant)),
              const SizedBox(height: 32),

              // ── Configuration Section ───────────────────────────────────
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: _surfaceContainerLowest,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                  boxShadow: [
                    BoxShadow(
                      color: _onSurface.withValues(alpha: 0.02),
                      blurRadius: 4,
                      offset: const Offset(0, 2),
                    ),
                  ],
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('AMOUNT (NGN)', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: _onSurfaceVariant, letterSpacing: 0.88)),
                    const SizedBox(height: 8),
                    Container(
                      decoration: BoxDecoration(
                        color: _surfaceContainerLow,
                        borderRadius: BorderRadius.circular(8),
                        border: Border.all(color: _outlineVariant, width: 0.5),
                      ),
                      child: Row(
                        children: [
                          const SizedBox(width: 12),
                          Text('₦', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w600, color: _onSurfaceVariant)),
                          Expanded(
                            child: TextField(
                              controller: _amountController,
                              keyboardType: TextInputType.number,
                              style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w600, color: _onSurface),
                              decoration: const InputDecoration(
                                border: InputBorder.none,
                                contentPadding: EdgeInsets.symmetric(horizontal: 8, vertical: 12),
                                isDense: true,
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(height: 16),
                    Divider(color: _outlineVariant, thickness: 0.5),
                    const SizedBox(height: 16),
                    
                    Text('FREQUENCY', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: _onSurfaceVariant, letterSpacing: 0.88)),
                    const SizedBox(height: 8),
                    Row(
                      children: [
                        _buildFrequencyButton('Daily'),
                        const SizedBox(width: 8),
                        _buildFrequencyButton('Weekly'),
                        const SizedBox(width: 8),
                        _buildFrequencyButton('Monthly'),
                      ],
                    ),
                    const SizedBox(height: 16),
                    Divider(color: _outlineVariant, thickness: 0.5),
                    const SizedBox(height: 16),

                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('Enable Auto-save', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w600, color: _onSurface)),
                              Text('Automatically deduct from primary balance', style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant)),
                            ],
                          ),
                        ),
                        Switch(
                          value: _isAutoSaveEnabled,
                          onChanged: (val) {
                            setState(() {
                              _isAutoSaveEnabled = val;
                            });
                          },
                          activeThumbColor: _primary,
                          activeTrackColor: _primary.withValues(alpha: 0.3),
                          inactiveThumbColor: _outlineVariant,
                          inactiveTrackColor: _surfaceContainerLow,
                        ),
                      ],
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),

              // ── Summary Card ────────────────────────────────────────────
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: _secondaryContainer,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: _secondary.withValues(alpha: 0.5), width: 0.5),
                ),
                clipBehavior: Clip.antiAlias,
                child: Stack(
                  children: [
                    Positioned(
                      top: -40,
                      right: -40,
                      child: Container(
                        width: 128,
                        height: 128,
                        decoration: BoxDecoration(
                          color: _secondary.withValues(alpha: 0.2),
                          shape: BoxShape.circle,
                        ),
                      ),
                    ),
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text('PROJECTED MONTHLY SAVINGS',
                                  style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: _onSecondaryContainer, letterSpacing: 0.88)),
                                const SizedBox(height: 4),
                                Text('₦20,000',
                                  style: GoogleFonts.inter(fontSize: 32, fontWeight: FontWeight.w700, color: _onSecondaryFixed, letterSpacing: -0.64)),
                              ],
                            ),
                            const Icon(Icons.trending_up, color: _secondary, size: 32),
                          ],
                        ),
                        const SizedBox(height: 16),
                        Row(
                          children: [
                            const Icon(Icons.info, color: _onSecondaryContainer, size: 14),
                            const SizedBox(width: 4),
                            Text('Based on ₦5,000 weekly contribution',
                              style: GoogleFonts.inter(fontSize: 12, color: _onSecondaryContainer)),
                          ],
                        ),
                      ],
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 40),

              // ── Actions ─────────────────────────────────────────────────
              SizedBox(
                width: double.infinity,
                height: 48,
                child: ElevatedButton(
                  onPressed: () {
                    Navigator.push(
                      context,
                      MaterialPageRoute(
                        builder: (context) => const AutoSaveManagementScreen(),
                      ),
                    );
                  },
                  style: ElevatedButton.styleFrom(
                    backgroundColor: _primary,
                    foregroundColor: _onPrimary,
                    elevation: 0,
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                  ),
                  child: Text('Set Up Auto-save', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
                ),
              ),
              const SizedBox(height: 12),
              SizedBox(
                width: double.infinity,
                height: 48,
                child: TextButton(
                  onPressed: () => Navigator.of(context).pop(),
                  style: TextButton.styleFrom(
                    foregroundColor: _primary,
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                  ),
                  child: Text('Maybe later', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildFrequencyButton(String label) {
    bool isSelected = _selectedFrequency == label;
    return Expanded(
      child: GestureDetector(
        onTap: () => setState(() => _selectedFrequency = label),
        child: Container(
          padding: const EdgeInsets.symmetric(vertical: 8),
          decoration: BoxDecoration(
            color: isSelected ? _primary : _surface,
            borderRadius: BorderRadius.circular(99),
            border: Border.all(color: isSelected ? _primary : _outlineVariant, width: 0.5),
          ),
          alignment: Alignment.center,
          child: Text(
            label,
            style: GoogleFonts.inter(
              fontSize: 14,
              fontWeight: FontWeight.w500,
              color: isSelected ? _onPrimary : _onSurfaceVariant,
            ),
          ),
        ),
      ),
    );
  }
}
