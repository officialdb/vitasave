import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/session_expired_screen.dart';

class SessionTokenScreen extends StatefulWidget {
  const SessionTokenScreen({super.key});

  @override
  State<SessionTokenScreen> createState() => _SessionTokenScreenState();
}

class _SessionTokenScreenState extends State<SessionTokenScreen> {
  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _surfaceContainerLow = Color(0xFFF3F3FA);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _borderNeutral = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _statusDangerBg = Color(0xFFFDECEA);
  static const Color _statusDangerText = Color(0xFFC62828);

  Timer? _timer;
  NavigatorState? _navigator;
  ScaffoldMessengerState? _messenger;
  Duration _remaining = const Duration(minutes: 4, seconds: 59);
  final String _token = 'VS-A4K9';

  @override
  void initState() {
    super.initState();
    _timer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (_remaining.inSeconds <= 1) {
        _timer?.cancel();
        _goToExpired();
      } else {
        setState(() {
          _remaining -= const Duration(seconds: 1);
        });
      }
    });
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _navigator = Navigator.of(context);
    _messenger = ScaffoldMessenger.of(context);
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  void _goToExpired() {
    if (!mounted) return;
    _navigator?.pushReplacement(MaterialPageRoute(builder: (_) => const SessionExpiredScreen()));
  }

  void _showCopiedSnackBar(String message) {
    if (!mounted) return;
    _messenger?.showSnackBar(
      SnackBar(content: Text(message, style: GoogleFonts.inter(fontSize: 14)), behavior: SnackBarBehavior.floating),
    );
  }

  String get _countdown {
    final minutes = _remaining.inMinutes.toString().padLeft(2, '0');
    final seconds = (_remaining.inSeconds % 60).toString().padLeft(2, '0');
    return '$minutes:$seconds';
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: _surface,
      body: SafeArea(
        child: Column(
          children: [
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
              decoration: BoxDecoration(
                color: _surface,
                border: Border(bottom: BorderSide(color: _outlineVariant, width: 0.5)),
              ),
              child: Row(
                children: [
                  IconButton(
                    onPressed: () {
                      _goToExpired();
                    },
                    icon: const Icon(Icons.close, color: _primary),
                  ),
                  Expanded(
                    child: Text('Active Session', textAlign: TextAlign.center, style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _onSurface)),
                  ),
                  const SizedBox(width: 48),
                ],
              ),
            ),
            Expanded(
              child: SingleChildScrollView(
                padding: const EdgeInsets.fromLTRB(24, 24, 24, 32),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.center,
                  children: [
                    Text('Token Expires In', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: _onSurfaceVariant, letterSpacing: 0.88)),
                    const SizedBox(height: 8),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
                      decoration: BoxDecoration(
                        color: _statusDangerBg,
                        borderRadius: BorderRadius.circular(999),
                        border: Border.all(color: _statusDangerText.withValues(alpha: 0.2), width: 0.5),
                      ),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          const Icon(Icons.timer, color: _statusDangerText, size: 16),
                          const SizedBox(width: 8),
                          Text(_countdown, style: GoogleFonts.inter(fontSize: 26, fontWeight: FontWeight.w700, color: _statusDangerText)),
                        ],
                      ),
                    ),
                    const SizedBox(height: 24),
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
                          Text('Display for scanning at kiosk', style: GoogleFonts.inter(fontSize: 14, color: _onSurface, fontWeight: FontWeight.w500)),
                          const SizedBox(height: 20),
                          Container(
                            width: 240,
                            height: 240,
                            padding: const EdgeInsets.all(16),
                            decoration: BoxDecoration(
                              color: Colors.white,
                              borderRadius: BorderRadius.circular(16),
                              border: Border.all(color: _borderNeutral, width: 0.5),
                            ),
                            child: GridView.count(
                              crossAxisCount: 9,
                              physics: const NeverScrollableScrollPhysics(),
                              children: List.generate(81, (index) {
                                final on = <int>{0, 1, 2, 3, 8, 9, 10, 11, 15, 17, 18, 20, 22, 27, 29, 30, 34, 36, 38, 39, 40, 41, 42, 45, 47, 49, 52, 54, 56, 60, 62, 63, 64, 65, 67, 69, 72, 74, 78, 80}.contains(index);
                                return Container(
                                  margin: const EdgeInsets.all(1.5),
                                  decoration: BoxDecoration(color: on ? _primary : _surfaceContainerLow, borderRadius: BorderRadius.circular(2)),
                                );
                              }),
                            ),
                          ),
                          const SizedBox(height: 20),
                          Text('Manual Entry Code', style: GoogleFonts.inter(fontSize: 11, color: _onSurfaceVariant, letterSpacing: 0.88)),
                          const SizedBox(height: 6),
                          Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Text(_token, style: GoogleFonts.inter(fontSize: 28, fontWeight: FontWeight.w700, color: _primary, letterSpacing: 4)),
                              IconButton(
                                onPressed: () async {
                                  await Clipboard.setData(ClipboardData(text: _token));
                                  _showCopiedSnackBar('Code copied to clipboard');
                                },
                                icon: const Icon(Icons.content_copy, color: _primary, size: 20),
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(height: 20),
                    SizedBox(
                      height: 48,
                      width: double.infinity,
                      child: ElevatedButton.icon(
                        onPressed: () async {
                          await Clipboard.setData(ClipboardData(text: 'Session code: $_token'));
                          _showCopiedSnackBar('Session token copied to clipboard');
                        },
                        icon: const Icon(Icons.ios_share, size: 18),
                        label: Text('Share Token', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                        style: ElevatedButton.styleFrom(
                          backgroundColor: _primary,
                          foregroundColor: _onPrimary,
                          elevation: 0,
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                        ),
                      ),
                    ),
                    const SizedBox(height: 12),
                    SizedBox(
                      height: 48,
                      width: double.infinity,
                      child: OutlinedButton.icon(
                        onPressed: () {
                          setState(() {
                            _remaining = const Duration(minutes: 4, seconds: 59);
                          });
                        },
                        icon: const Icon(Icons.refresh, size: 18),
                        label: Text('Refresh Token', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w600)),
                        style: OutlinedButton.styleFrom(
                          foregroundColor: _primary,
                          side: const BorderSide(color: _outlineVariant, width: 0.5),
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                        ),
                      ),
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
}
