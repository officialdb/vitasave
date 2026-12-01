import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/pin_confirmation_screen.dart';

class PinSetupScreen extends StatefulWidget {
  const PinSetupScreen({super.key, this.isReset = false});

  final bool isReset;

  @override
  State<PinSetupScreen> createState() => _PinSetupScreenState();
}

class _PinSetupScreenState extends State<PinSetupScreen> {
  String _pin = '';
  final int _pinLength = 6;

  void _onKeypadPressed(String value) {
    if (_pin.length < _pinLength) {
      setState(() {
        _pin += value;
      });
      
      if (_pin.length == _pinLength) {
        Future.delayed(const Duration(milliseconds: 250), () {
          if (!mounted) {
            return;
          }
          Navigator.push(
            context,
            MaterialPageRoute(
              builder: (context) => PinConfirmationScreen(
                expectedPin: _pin,
                isReset: widget.isReset,
              ),
            ),
          );
        });
      }
    }
  }

  void _onBackspacePressed() {
    if (_pin.isNotEmpty) {
      setState(() {
        _pin = _pin.substring(0, _pin.length - 1);
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    // Design System Colors
    const Color surface = Color(0xFFF9F9FF);
    const Color surfaceContainerLowest = Color(0xFFFFFFFF);
    const Color surfaceVariant = Color(0xFFE2E2E9);
    const Color outlineVariant = Color(0xFFC4C5D7);
    const Color onSurface = Color(0xFF1A1C21);
    const Color onSurfaceVariant = Color(0xFF434655);
    const Color primary = Color(0xFF0030A0);

    return Scaffold(
      backgroundColor: surface,
      appBar: AppBar(
        backgroundColor: surface,
        elevation: 0,
        scrolledUnderElevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: primary),
          onPressed: () {
            // Navigator.of(context).pop();
          },
        ),
        title: Text(
          'VitaSave',
          style: GoogleFonts.inter(
            fontSize: 24,
            fontWeight: FontWeight.w600,
            color: primary,
            letterSpacing: -0.48,
          ),
        ),
        centerTitle: true,
      ),
      body: SafeArea(
        child: Column(
          children: [
            Expanded(
              child: SingleChildScrollView(
                child: Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 24.0),
                  child: Column(
                    children: [
                      const SizedBox(height: 40),
                      // Header Text
                      Text(
                        'Create a security PIN',
                        textAlign: TextAlign.center,
                        style: GoogleFonts.inter(
                          fontSize: 32,
                          fontWeight: FontWeight.w700,
                          color: onSurface,
                          height: 1.2,
                          letterSpacing: -0.64,
                        ),
                      ),
                      const SizedBox(height: 8),
                      Padding(
                        padding: const EdgeInsets.symmetric(horizontal: 16.0),
                        child: Text(
                          'You\'ll use this 6-digit PIN to authorize payments and logins.',
                          textAlign: TextAlign.center,
                          style: GoogleFonts.inter(
                            fontSize: 15,
                            fontWeight: FontWeight.w400,
                            color: onSurfaceVariant,
                            height: 22 / 15,
                          ),
                        ),
                      ),
                      const SizedBox(height: 40),

                      // PIN Input Boxes
                      LayoutBuilder(
                        builder: (context, constraints) {
                          final totalGaps = (_pinLength - 1) * 12.0;
                          final boxWidth = (constraints.maxWidth - totalGaps) / _pinLength;
                          final clampedWidth = boxWidth.clamp(36.0, 56.0);
                          return Row(
                            mainAxisAlignment: MainAxisAlignment.center,
                            children: List.generate(_pinLength, (index) {
                              bool isFilled = index < _pin.length;
                              bool isActive = index == _pin.length;
                              return Row(
                                children: [
                                  SizedBox(
                                    width: clampedWidth,
                                    height: 56,
                                    child: Container(
                                      decoration: BoxDecoration(
                                        color: surfaceContainerLowest,
                                        borderRadius: BorderRadius.circular(8),
                                        border: Border.all(
                                          color: isFilled || isActive ? primary : outlineVariant,
                                          width: 1.5,
                                        ),
                                        boxShadow: isActive
                                            ? [BoxShadow(color: const Color(0xFF0F45CF).withValues(alpha: 0.12), spreadRadius: 3)]
                                            : null,
                                      ),
                                      child: Center(
                                        child: isFilled
                                            ? Text('●', style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w600, color: primary))
                                            : isActive
                                                ? _BlinkingCursor(color: primary)
                                                : null,
                                      ),
                                    ),
                                  ),
                                  if (index < _pinLength - 1) const SizedBox(width: 12),
                                ],
                              );
                            }),
                          );
                        },
                      ),
                    ],
                  ),
                ),
              ),
            ),

            // Numeric Keypad
            Padding(
              padding: const EdgeInsets.only(
                  left: 24.0, right: 24.0, bottom: 40.0, top: 20.0),
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 320),
                child: Column(
                  children: [
                    _buildKeypadRow(['1', '2', '3']),
                    const SizedBox(height: 8),
                    _buildKeypadRow(['4', '5', '6']),
                    const SizedBox(height: 8),
                    _buildKeypadRow(['7', '8', '9']),
                    const SizedBox(height: 8),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                      children: [
                        const SizedBox(width: 80, height: 64),
                        _buildKeypadButton('0'),
                        SizedBox(
                          width: 80,
                          height: 64,
                          child: InkWell(
                            onTap: _onBackspacePressed,
                            borderRadius: BorderRadius.circular(32),
                            splashColor: surfaceVariant,
                            child: const Center(
                              child: Icon(
                                Icons.backspace_outlined,
                                size: 28,
                                color: onSurfaceVariant,
                              ),
                            ),
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildKeypadRow(List<String> keys) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceEvenly,
      children: keys.map((key) => _buildKeypadButton(key)).toList(),
    );
  }

  Widget _buildKeypadButton(String key) {
    const Color surfaceVariant = Color(0xFFE2E2E9);
    const Color onSurface = Color(0xFF1A1C21);

    return SizedBox(
      width: 80,
      height: 64,
      child: InkWell(
        onTap: () => _onKeypadPressed(key),
        borderRadius: BorderRadius.circular(32),
        splashColor: surfaceVariant,
        child: Center(
          child: Text(
            key,
            style: GoogleFonts.inter(
              fontSize: 32,
              fontWeight: FontWeight.w700,
              color: onSurface,
              letterSpacing: -0.64,
            ),
          ),
        ),
      ),
    );
  }
}

class _BlinkingCursor extends StatefulWidget {
  final Color color;

  const _BlinkingCursor({required this.color});

  @override
  State<_BlinkingCursor> createState() => _BlinkingCursorState();
}

class _BlinkingCursorState extends State<_BlinkingCursor>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 500),
    )..repeat(reverse: true);
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return FadeTransition(
      opacity: _controller,
      child: Container(
        width: 2,
        height: 24,
        decoration: BoxDecoration(
          color: widget.color,
          borderRadius: BorderRadius.circular(1),
        ),
      ),
    );
  }
}
