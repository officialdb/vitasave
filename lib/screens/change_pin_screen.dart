import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/pin_authorization_sheet.dart';
import 'package:vitasave/services/auth_notifier.dart';

class ChangePinScreen extends ConsumerStatefulWidget {
  const ChangePinScreen({super.key});

  @override
  ConsumerState<ChangePinScreen> createState() => _ChangePinScreenState();
}

enum _PinStage { current, next, confirm }

class _ChangePinScreenState extends ConsumerState<ChangePinScreen> {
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

  static const int _pinLength = 6;
  _PinStage _stage = _PinStage.current;
  String _entry = '';
  String _newPin = '';
  bool _error = false;
  bool _readyToSubmit = false;

  void _onKey(String value) {
    if (_error || _readyToSubmit) return;
    if (_entry.length >= _pinLength) return;
    setState(() => _entry += value);
    if (_entry.length == _pinLength) {
      _advanceStage();
    }
  }

  void _backspace() {
    if (_entry.isEmpty || _error || _readyToSubmit) return;
    setState(() => _entry = _entry.substring(0, _entry.length - 1));
  }

  void _advanceStage() {
    switch (_stage) {
      case _PinStage.current:
        setState(() {
          _stage = _PinStage.next;
          _entry = '';
        });
        break;
      case _PinStage.next:
        setState(() {
          _newPin = _entry;
          _stage = _PinStage.confirm;
          _entry = '';
        });
        break;
      case _PinStage.confirm:
        if (_entry == _newPin) {
          setState(() {
            _readyToSubmit = true;
            _error = false;
          });
        } else {
          setState(() => _error = true);
          Future<void>.delayed(const Duration(milliseconds: 500), () {
            if (!mounted) return;
            setState(() {
              _error = false;
              _stage = _PinStage.confirm;
              _entry = '';
            });
          });
        }
        break;
    }
  }

  String get _title {
    switch (_stage) {
      case _PinStage.current:
        return 'Verify Current PIN';
      case _PinStage.next:
        return 'Create New PIN';
      case _PinStage.confirm:
        return 'Confirm New PIN';
    }
  }

  String get _subtitle {
    switch (_stage) {
      case _PinStage.current:
        return 'Enter your current 6-digit PIN to continue.';
      case _PinStage.next:
        return 'Choose a new PIN for account security.';
      case _PinStage.confirm:
        return 'Re-enter the new PIN to confirm it.';
    }
  }

  Color get _statusColor {
    if (_error) return _statusDangerText;
    if (_readyToSubmit) return _statusSuccessText;
    return _primary;
  }

  String get _stageLabel {
    switch (_stage) {
      case _PinStage.current:
        return 'Current PIN';
      case _PinStage.next:
        return 'New PIN';
      case _PinStage.confirm:
        return 'Confirm PIN';
    }
  }

  Future<void> _submit() async {
    if (!_readyToSubmit) return;
    final confirmed = await PinAuthorizationSheet.show(
      context,
      actionDescription: 'Verify your identity before updating your security PIN.',
    );
    if (!mounted || confirmed != true) return;

    try {
      await ref.read(authProvider.notifier).savePin(_newPin);
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('PIN updated', style: GoogleFonts.inter(fontSize: 14)), behavior: SnackBarBehavior.floating),
      );
      Navigator.of(context).pop(true);
    } catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Failed to update PIN')),
      );
    }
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
          icon: const Icon(Icons.arrow_back, color: _primary),
          onPressed: () => Navigator.of(context).pop(),
        ),
        title: Text('Change PIN', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _primary)),
        centerTitle: true,
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(0.5),
          child: Container(color: _outlineVariant, height: 0.5),
        ),
      ),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.fromLTRB(24, 24, 24, 32),
          children: [
            Container(
              padding: const EdgeInsets.all(20),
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
                    child: Icon(Icons.pin_outlined, color: _statusColor, size: 38),
                  ),
                  const SizedBox(height: 16),
                  Text(_title, style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700, color: _onSurface)),
                  const SizedBox(height: 6),
                  Text(_subtitle, textAlign: TextAlign.center, style: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant, height: 1.45)),
                ],
              ),
            ),
            const SizedBox(height: 20),
            Container(
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: _surfaceContainerLowest,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: _outlineVariant, width: 0.5),
              ),
              child: Column(
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: List.generate(
                      3,
                      (index) {
                        final active = index <= _stage.index;
                        final current = index == _stage.index;
                        return Expanded(
                          child: Container(
                            height: 6,
                            margin: EdgeInsets.only(right: index == 2 ? 0 : 8),
                            decoration: BoxDecoration(
                              color: current
                                  ? _primary
                                  : active
                                      ? _statusSuccessBg
                                      : _surfaceContainerLow,
                              borderRadius: BorderRadius.circular(999),
                            ),
                          ),
                        );
                      },
                    ),
                  ),
                  const SizedBox(height: 20),
                  Text(_stageLabel, style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: _onSurfaceVariant, letterSpacing: 0.88)),
                  const SizedBox(height: 16),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: List.generate(_pinLength, (index) {
                      final filled = index < _entry.length;
                      final color = _error ? _statusDangerText : _readyToSubmit ? _statusSuccessText : filled ? _primary : _outlineVariant;
                      return Container(
                        width: 14,
                        height: 14,
                        margin: EdgeInsets.only(right: index == _pinLength - 1 ? 0 : 10),
                        decoration: BoxDecoration(
                          color: filled ? color : _surfaceContainerLow,
                          shape: BoxShape.circle,
                          border: Border.all(color: color, width: 1),
                        ),
                      );
                    }),
                  ),
                  const SizedBox(height: 16),
                  if (_error)
                    Container(
                      width: double.infinity,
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
                            child: Text('PINs did not match. Try again.', style: GoogleFonts.inter(fontSize: 12, color: _statusDangerText)),
                          ),
                        ],
                      ),
                    ),
                  if (_error) const SizedBox(height: 16),
                  if (_readyToSubmit)
                    Container(
                      width: double.infinity,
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
                            child: Text('PIN confirmed and ready to save.', style: GoogleFonts.inter(fontSize: 12, color: _statusSuccessText)),
                          ),
                        ],
                      ),
                    ),
                  if (_readyToSubmit) const SizedBox(height: 16),
                  SizedBox(
                    height: 48,
                    width: double.infinity,
                    child: ElevatedButton(
                      onPressed: _readyToSubmit ? _submit : null,
                      style: ElevatedButton.styleFrom(
                        backgroundColor: _primary,
                        foregroundColor: _onPrimary,
                        elevation: 0,
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                      ),
                      child: Text('Continue', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                    ),
                  ),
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
                  _Keypad(onKey: _onKey, onBackspace: _backspace),
                ],
              ),
            ),
          ],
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
