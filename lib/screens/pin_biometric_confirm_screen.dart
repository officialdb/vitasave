import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/services/auth_notifier.dart';
import 'package:vitasave/services/biometric_service.dart';

class PinBiometricConfirmScreen extends ConsumerStatefulWidget {
  final String title;
  final String subtitle;
  final String actionLabel;

  const PinBiometricConfirmScreen({
    super.key,
    this.title = 'Confirm Identity',
    this.subtitle = 'Use your PIN or biometrics to continue.',
    this.actionLabel = 'Confirm',
  });

  @override
  ConsumerState<PinBiometricConfirmScreen> createState() => _PinBiometricConfirmScreenState();
}

class _PinBiometricConfirmScreenState extends ConsumerState<PinBiometricConfirmScreen> {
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
  static const Color _statusDangerBg = Color(0xFFFDECEA);
  static const Color _statusDangerText = Color(0xFFC62828);

  final String _biometricLabel = 'Use biometrics instead';
  String _pin = '';
  bool _error = false;
  bool _confirmed = false;

  void _onKey(String value) {
    if (_error || _confirmed || _pin.length >= 6) return;
    setState(() {
      _pin += value;
    });
    if (_pin.length == 6) {
      _verifyPin();
    }
  }

  Future<void> _verifyPin() async {
    final result = await ref.read(authProvider.notifier).verifyPin(_pin);
    if (!mounted) return;
    if (result.isValid) {
      setState(() {
        _confirmed = true;
        _error = false;
      });
    } else {
      setState(() {
        _error = true;
      });
      Future<void>.delayed(const Duration(milliseconds: 550), () {
        if (!mounted) return;
        setState(() {
          _pin = '';
          _error = false;
        });
      });
    }
  }

  void _backspace() {
    if (_pin.isEmpty || _error || _confirmed) return;
    setState(() {
      _pin = _pin.substring(0, _pin.length - 1);
    });
  }

  void _useBiometrics() {
    if (_confirmed) return;
    _authenticateWithBiometrics();
  }

  Future<void> _authenticateWithBiometrics() async {
    final service = BiometricService.instance;
    final available = await service.isAvailable();
    if (!available) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Biometrics are not available on this device.')),
      );
      return;
    }

    final authenticated = await service.authenticate(
      reason: widget.subtitle,
    );
    if (!mounted) return;
    if (authenticated) {
      setState(() {
        _confirmed = true;
        _error = false;
      });
      _finish();
    }
  }

  void _finish() {
    Navigator.of(context).pop(true);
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
          icon: const Icon(Icons.close, color: _primary),
          onPressed: () => Navigator.of(context).pop(false),
        ),
        title: Text(widget.title, style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _primary)),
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
                      decoration: BoxDecoration(
                        color: _statusSuccessBg,
                        shape: BoxShape.circle,
                        border: Border.all(color: _statusSuccessText.withValues(alpha: 0.2), width: 0.5),
                      ),
                      child: const Icon(Icons.fingerprint, color: _statusSuccessText, size: 38),
                    ),
                    const SizedBox(height: 16),
                    Text(widget.title, textAlign: TextAlign.center, style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700, color: _onSurface)),
                    const SizedBox(height: 6),
                    Text(widget.subtitle, textAlign: TextAlign.center, style: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant, height: 1.45)),
                  ],
                ),
              ),
              const SizedBox(height: 20),
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(20),
                decoration: BoxDecoration(
                  color: _surfaceContainerLowest,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                ),
                child: Column(
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: List.generate(6, (index) {
                        final active = index < _pin.length;
                        final fill = _confirmed
                            ? _statusSuccessText
                            : _error
                                ? _statusDangerText
                                : active
                                    ? _primary
                                    : _surfaceContainerLow;
                        final border = _confirmed
                            ? _statusSuccessText
                            : _error
                                ? _statusDangerText
                                : active
                                    ? _primary
                                    : _outlineVariant;
                        return Container(
                          width: 16,
                          height: 16,
                          margin: EdgeInsets.only(right: index == 5 ? 0 : 12),
                          decoration: BoxDecoration(color: fill, shape: BoxShape.circle, border: Border.all(color: border, width: 1)),
                        );
                      }),
                    ),
                    const SizedBox(height: 16),
                    if (_error)
                      Container(
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          color: _statusDangerBg,
                          borderRadius: BorderRadius.circular(12),
                          border: Border.all(color: _statusDangerText.withValues(alpha: 0.2), width: 0.5),
                        ),
                        child: Row(
                          children: [
                            const Icon(Icons.error_outline, color: _statusDangerText, size: 18),
                            const SizedBox(width: 10),
                            Expanded(
                              child: Text('PIN did not match. Try again.', style: GoogleFonts.inter(fontSize: 12, color: _statusDangerText)),
                            ),
                          ],
                        ),
                      ),
                    if (_error) const SizedBox(height: 16),
                    if (_confirmed)
                      Container(
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          color: _statusSuccessBg,
                          borderRadius: BorderRadius.circular(12),
                          border: Border.all(color: _statusSuccessText.withValues(alpha: 0.2), width: 0.5),
                        ),
                        child: Row(
                          children: [
                            const Icon(Icons.verified, color: _statusSuccessText, size: 18),
                            const SizedBox(width: 10),
                            Expanded(
                              child: Text('Identity confirmed.', style: GoogleFonts.inter(fontSize: 12, color: _statusSuccessText)),
                            ),
                          ],
                        ),
                      ),
                    if (_confirmed) const SizedBox(height: 16),
                    SizedBox(
                      width: double.infinity,
                      height: 48,
                      child: ElevatedButton(
                        onPressed: _confirmed ? _finish : _useBiometrics,
                        style: ElevatedButton.styleFrom(
                          backgroundColor: _confirmed ? _primary : _surfaceContainerLow,
                          foregroundColor: _confirmed ? _onPrimary : _primary,
                          elevation: 0,
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                          side: BorderSide(color: _confirmed ? Colors.transparent : _outlineVariant, width: 0.5),
                        ),
                        child: Text(_confirmed ? widget.actionLabel : _biometricLabel, style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 20),
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: _surfaceContainerLowest,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                ),
                child: Column(
                  children: [
                    Text('Enter your 6-digit PIN', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: _onSurfaceVariant, letterSpacing: 0.88)),
                    const SizedBox(height: 16),
                    _Keypad(
                      onKey: _onKey,
                      onBackspace: _backspace,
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

class _Keypad extends StatelessWidget {
  final ValueChanged<String> onKey;
  final VoidCallback onBackspace;

  const _Keypad({required this.onKey, required this.onBackspace});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        _KeypadRow(keys: const ['1', '2', '3'], onKey: onKey),
        const SizedBox(height: 8),
        _KeypadRow(keys: const ['4', '5', '6'], onKey: onKey),
        const SizedBox(height: 8),
        _KeypadRow(keys: const ['7', '8', '9'], onKey: onKey),
        const SizedBox(height: 8),
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceEvenly,
          children: [
            const SizedBox(width: 80, height: 64),
            _KeyButton(label: '0', onTap: () => onKey('0')),
            SizedBox(
              width: 80,
              height: 64,
              child: InkWell(
                onTap: onBackspace,
                borderRadius: BorderRadius.circular(32),
                child: const Center(
                  child: Icon(Icons.backspace_outlined, size: 28, color: Color(0xFF434655)),
                ),
              ),
            ),
          ],
        ),
      ],
    );
  }
}

class _KeypadRow extends StatelessWidget {
  final List<String> keys;
  final ValueChanged<String> onKey;

  const _KeypadRow({required this.keys, required this.onKey});

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceEvenly,
      children: keys.map((key) => _KeyButton(label: key, onTap: () => onKey(key))).toList(),
    );
  }
}

class _KeyButton extends StatelessWidget {
  final String label;
  final VoidCallback onTap;

  const _KeyButton({required this.label, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: 80,
      height: 64,
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(32),
        child: Center(
          child: Text(
            label,
            style: GoogleFonts.inter(fontSize: 32, fontWeight: FontWeight.w700, color: const Color(0xFF1A1C21), letterSpacing: -0.64),
          ),
        ),
      ),
    );
  }
}
