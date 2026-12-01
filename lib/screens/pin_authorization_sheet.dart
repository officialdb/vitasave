import 'dart:async';
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:vitasave/services/auth_notifier.dart';

class PinAuthorizationSheet extends ConsumerStatefulWidget {
  const PinAuthorizationSheet({
    super.key,
    required this.actionDescription,
  });

  final String actionDescription;

  static Future<bool> show(BuildContext context, {required String actionDescription}) async {
    final result = await showModalBottomSheet<bool>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (context) => PinAuthorizationSheet(actionDescription: actionDescription),
    );
    return result ?? false;
  }

  @override
  ConsumerState<PinAuthorizationSheet> createState() => _PinAuthorizationSheetState();
}

class _PinAuthorizationSheetState extends ConsumerState<PinAuthorizationSheet> {
  String _pin = '';
  final int _pinLength = 6;
  bool _hasError = false;
  bool _isLoading = false;

  void _onKeypadPressed(String value) {
    if (_pin.length < _pinLength && !_hasError && !_isLoading) {
      setState(() {
        _pin += value;
        _hasError = false;
      });

      if (_pin.length == _pinLength) {
        _verifyPin();
      }
    }
  }

  void _onBackspacePressed() {
    if (_pin.isNotEmpty && !_hasError && !_isLoading) {
      setState(() {
        _pin = _pin.substring(0, _pin.length - 1);
      });
    }
  }

  Future<void> _verifyPin() async {
    setState(() {
      _isLoading = true;
    });

    final result = await ref.read(authProvider.notifier).verifyPin(_pin);
    
    if (!mounted) return;

    if (result.isValid) {
      Navigator.of(context).pop(true);
    } else {
      setState(() {
        _hasError = true;
        _isLoading = false;
      });
      Timer(const Duration(milliseconds: 600), () {
        if (mounted) {
          setState(() {
            _pin = '';
            _hasError = false;
          });
        }
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    const Color surface = Color(0xFFF9F9FF);
    const Color onSurface = Color(0xFF1A1C21);
    const Color onSurfaceVariant = Color(0xFF434655);
    const Color primary = Color(0xFF0030A0);
    const Color error = Color(0xFFBA1A1A);
    const Color borderNeutral = Color(0xFFCAD1E4);
    const Color surfaceVariant = Color(0xFFE2E2E9);

    return Container(
      padding: const EdgeInsets.only(top: 24, left: 24, right: 24, bottom: 40),
      decoration: const BoxDecoration(
        color: surface,
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      child: SafeArea(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Container(
              width: 48,
              height: 4,
              decoration: BoxDecoration(
                color: surfaceVariant,
                borderRadius: BorderRadius.circular(2),
              ),
            ),
            const SizedBox(height: 24),
            Text(
              'Enter PIN',
              style: GoogleFonts.inter(
                fontSize: 24,
                fontWeight: FontWeight.w700,
                color: onSurface,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              widget.actionDescription,
              textAlign: TextAlign.center,
              style: GoogleFonts.inter(
                fontSize: 14,
                fontWeight: FontWeight.w400,
                color: onSurfaceVariant,
              ),
            ),
            const SizedBox(height: 32),

            // PIN Dots
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: List.generate(_pinLength, (index) {
                bool isFilled = index < _pin.length;
                return Container(
                  margin: const EdgeInsets.symmetric(horizontal: 8),
                  width: 16,
                  height: 16,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    color: _hasError
                        ? error
                        : isFilled
                            ? primary
                            : Colors.transparent,
                    border: Border.all(
                      color: _hasError
                          ? error
                          : isFilled
                              ? primary
                              : borderNeutral,
                      width: 1.5,
                    ),
                  ),
                );
              }),
            ),
            if (_hasError) ...[
              const SizedBox(height: 16),
              Text(
                'Incorrect PIN. Try again.',
                style: GoogleFonts.inter(
                  color: error,
                  fontSize: 14,
                  fontWeight: FontWeight.w500,
                ),
              ),
            ],
            if (_isLoading) ...[
              const SizedBox(height: 16),
              const CircularProgressIndicator(),
            ],
            const SizedBox(height: 40),

            // Keypad
            GridView.count(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              crossAxisCount: 3,
              childAspectRatio: 1.5,
              mainAxisSpacing: 16,
              crossAxisSpacing: 16,
              children: [
                for (int i = 1; i <= 9; i++)
                  _buildKey(context, i.toString(), onSurface),
                const SizedBox.shrink(),
                _buildKey(context, '0', onSurface),
                InkWell(
                  onTap: _onBackspacePressed,
                  borderRadius: BorderRadius.circular(32),
                  child: Center(
                    child: Icon(Icons.backspace_outlined, color: onSurface, size: 28),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildKey(BuildContext context, String value, Color textColor) {
    return InkWell(
      onTap: () => _onKeypadPressed(value),
      borderRadius: BorderRadius.circular(32),
      child: Center(
        child: Text(
          value,
          style: GoogleFonts.inter(
            fontSize: 28,
            fontWeight: FontWeight.w500,
            color: textColor,
          ),
        ),
      ),
    );
  }
}
