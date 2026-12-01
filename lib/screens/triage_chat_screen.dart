import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/triage_result_screen.dart';

class TriageChatScreen extends StatefulWidget {
  const TriageChatScreen({super.key});

  @override
  State<TriageChatScreen> createState() => _TriageChatScreenState();
}

class _TriageChatScreenState extends State<TriageChatScreen> with TickerProviderStateMixin {
  // Design System Colors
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
  static const Color _onPrimaryContainer = Color(0xFFBAC6FF);
  static const Color _statusInfoBg = Color(0xFFE6EEFF);

  final TextEditingController _inputController = TextEditingController();
  final ScrollController _scrollController = ScrollController();
  bool _isTyping = false;

  final List<Map<String, dynamic>> _messages = [
    {
      'isAI': true,
      'text': 'Hello. I\'m the VitaSave Triage Assistant. I\'m here to help assess your symptoms and guide you to the right care.\n\nCould you please describe what you are experiencing today?',
      'time': '10:42 AM',
    },
    {
      'isAI': false,
      'text': 'I have a sharp pain in my lower abdomen.',
      'time': '10:43 AM',
    },
    {
      'isAI': true,
      'text': 'I\'m sorry to hear you\'re experiencing that. To help me understand the urgency, could you provide a few more details?\n\n• Is the pain more on the right or left side?\n• How long has it been hurting?\n• Are you experiencing any other symptoms like fever, nausea, or vomiting?',
      'time': '10:43 AM',
    },
  ];

  @override
  void dispose() {
    _inputController.dispose();
    _scrollController.dispose();
    super.dispose();
  }

  void _sendMessage() {
    final text = _inputController.text.trim();
    if (text.isEmpty) return;

    setState(() {
      _messages.add({'isAI': false, 'text': text, 'time': 'Now'});
      _inputController.clear();
      _isTyping = true;
    });

    _scrollToBottom();

    // Simulate AI typing response
    Future.delayed(const Duration(seconds: 2), () {
      if (!mounted) return;
      setState(() {
        _isTyping = false;
        _messages.add({
          'isAI': true,
          'text': 'Thank you for sharing that. Based on your symptoms, I recommend seeking medical attention soon. Would you like me to find nearby clinics?',
          'time': 'Now',
        });
      });
      _scrollToBottom();
    });
  }

  void _scrollToBottom() {
    Future.delayed(const Duration(milliseconds: 100), () {
      if (_scrollController.hasClients) {
        _scrollController.animateTo(
          _scrollController.position.maxScrollExtent,
          duration: const Duration(milliseconds: 300),
          curve: Curves.easeOut,
        );
      }
    });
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
        child: Column(
          children: [
            // Status Pill
            Container(
              margin: const EdgeInsets.symmetric(vertical: 12),
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
              decoration: BoxDecoration(
                color: _statusInfoBg,
                borderRadius: BorderRadius.circular(99),
                border: Border.all(color: _primaryContainer.withValues(alpha: 0.4), width: 0.5),
              ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  const Icon(Icons.medical_information, color: _primary, size: 16),
                  const SizedBox(width: 8),
                  Text(
                    'AI ASSESSMENT IN PROGRESS',
                    style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: _primary, letterSpacing: 0.88),
                  ),
                  const SizedBox(width: 6),
                  _buildPulseDots(),
                ],
              ),
            ),

            // Chat Area
            Expanded(
              child: ListView.separated(
                controller: _scrollController,
                padding: const EdgeInsets.fromLTRB(16, 8, 16, 16),
                itemCount: _messages.length + (_isTyping ? 1 : 0),
                separatorBuilder: (_, child) => const SizedBox(height: 24),
                itemBuilder: (context, index) {
                  if (index == _messages.length && _isTyping) {
                    return _buildTypingIndicator();
                  }
                  final msg = _messages[index];
                  return msg['isAI'] == true
                      ? _buildAIMessage(msg['text'], msg['time'])
                      : _buildUserMessage(msg['text'], msg['time']);
                },
              ),
            ),

            // Input Area
            Container(
              padding: const EdgeInsets.fromLTRB(16, 8, 16, 16),
              decoration: BoxDecoration(
                color: _surface.withValues(alpha: 0.95),
                border: const Border(top: BorderSide(color: _outlineVariant, width: 0.5)),
              ),
              child: Column(
                children: [
                  Container(
                    decoration: BoxDecoration(
                      color: _surfaceContainerLowest,
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: _outlineVariant, width: 0.5),
                      boxShadow: [BoxShadow(color: Colors.black.withValues(alpha: 0.04), blurRadius: 4)],
                    ),
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: [
                        IconButton(
                          icon: const Icon(Icons.add_circle_outline, color: _outline),
                          onPressed: () {},
                        ),
                        Expanded(
                          child: TextField(
                            controller: _inputController,
                            maxLines: 4,
                            minLines: 1,
                            style: GoogleFonts.inter(fontSize: 15, color: _onSurface),
                            decoration: InputDecoration(
                              hintText: 'Describe your symptoms...',
                              hintStyle: GoogleFonts.inter(fontSize: 15, color: _outlineVariant),
                              border: InputBorder.none,
                              contentPadding: const EdgeInsets.symmetric(vertical: 12),
                            ),
                            onSubmitted: (_) => _sendMessage(),
                          ),
                        ),
                        GestureDetector(
                          onTap: _sendMessage,
                          child: Container(
                            margin: const EdgeInsets.all(8),
                            padding: const EdgeInsets.all(10),
                            decoration: BoxDecoration(
                              color: _primary,
                              borderRadius: BorderRadius.circular(8),
                            ),
                            child: const Icon(Icons.send, color: _onPrimary, size: 18),
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    'AI can make mistakes. In an emergency, call 112 immediately.',
                    style: GoogleFonts.inter(fontSize: 10, color: _outline),
                    textAlign: TextAlign.center,
                  ),
                ],
              ),
            ),

            // Finish Assessment Button
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
              child: SizedBox(
                width: double.infinity,
                height: 48,
                child: ElevatedButton(
                  onPressed: () {
                    Navigator.push(
                      context,
                      MaterialPageRoute(builder: (_) => const TriageResultScreen()),
                    );
                  },
                  style: ElevatedButton.styleFrom(
                    backgroundColor: _primaryContainer,
                    foregroundColor: _onPrimary,
                    elevation: 0,
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Text('Finish Assessment', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
                      const SizedBox(width: 8),
                      const Icon(Icons.check_circle_outline, size: 18),
                    ],
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildAIMessage(String text, String time) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          width: 32, height: 32,
          decoration: BoxDecoration(
            color: _primaryContainer,
            shape: BoxShape.circle,
          ),
          child: const Icon(Icons.smart_toy, color: _onPrimaryContainer, size: 16),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('VitaSave AI Assistant', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: _onSurfaceVariant, letterSpacing: 0.4)),
              const SizedBox(height: 4),
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: _surfaceContainerLow,
                  borderRadius: const BorderRadius.only(
                    topLeft: Radius.circular(4),
                    topRight: Radius.circular(12),
                    bottomLeft: Radius.circular(12),
                    bottomRight: Radius.circular(12),
                  ),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                ),
                child: Text(text, style: GoogleFonts.inter(fontSize: 15, color: _onSurface, height: 1.5)),
              ),
              const SizedBox(height: 4),
              Padding(
                padding: const EdgeInsets.only(left: 4),
                child: Text(time, style: GoogleFonts.inter(fontSize: 11, color: _outline)),
              ),
            ],
          ),
        ),
        const SizedBox(width: 40),
      ],
    );
  }

  Widget _buildUserMessage(String text, String time) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const SizedBox(width: 40),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Text('You', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: _onSurfaceVariant, letterSpacing: 0.4)),
              const SizedBox(height: 4),
              Container(
                padding: const EdgeInsets.all(12),
                decoration: const BoxDecoration(
                  color: _primary,
                  borderRadius: BorderRadius.only(
                    topLeft: Radius.circular(12),
                    topRight: Radius.circular(4),
                    bottomLeft: Radius.circular(12),
                    bottomRight: Radius.circular(12),
                  ),
                ),
                child: Text(text, style: GoogleFonts.inter(fontSize: 15, color: _onPrimary, height: 1.5)),
              ),
              const SizedBox(height: 4),
              Text(time, style: GoogleFonts.inter(fontSize: 11, color: _outline)),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildTypingIndicator() {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          width: 32, height: 32,
          decoration: BoxDecoration(
            color: _primaryContainer,
            shape: BoxShape.circle,
          ),
          child: const Icon(Icons.smart_toy, color: _onPrimaryContainer, size: 16),
        ),
        const SizedBox(width: 12),
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
          decoration: BoxDecoration(
            color: _surfaceContainerLow,
            borderRadius: const BorderRadius.only(
              topLeft: Radius.circular(4),
              topRight: Radius.circular(12),
              bottomLeft: Radius.circular(12),
              bottomRight: Radius.circular(12),
            ),
            border: Border.all(color: _outlineVariant, width: 0.5),
          ),
          child: Row(
            children: List.generate(3, (i) => _TypingDot(delay: Duration(milliseconds: i * 200))),
          ),
        ),
      ],
    );
  }

  Widget _buildPulseDots() {
    return Row(
      children: List.generate(3, (i) => _PulseDot(delay: Duration(milliseconds: i * 200))),
    );
  }
}

class _TypingDot extends StatefulWidget {
  final Duration delay;
  const _TypingDot({required this.delay});

  @override
  State<_TypingDot> createState() => _TypingDotState();
}

class _TypingDotState extends State<_TypingDot> with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<double> _animation;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(vsync: this, duration: const Duration(milliseconds: 1400))
      ..repeat();
    _animation = CurvedAnimation(parent: _controller, curve: Curves.easeInOut);
    Future.delayed(widget.delay, () {
      if (mounted) _controller.forward();
    });
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _animation,
      builder: (_, child) => Container(
        width: 6, height: 6,
        margin: const EdgeInsets.symmetric(horizontal: 2),
        decoration: BoxDecoration(
          color: const Color(0xFF0030A0).withValues(alpha: 0.3 + 0.7 * _animation.value),
          shape: BoxShape.circle,
        ),
      ),
    );
  }
}

class _PulseDot extends StatefulWidget {
  final Duration delay;
  const _PulseDot({required this.delay});

  @override
  State<_PulseDot> createState() => _PulseDotState();
}

class _PulseDotState extends State<_PulseDot> with SingleTickerProviderStateMixin {
  late AnimationController _controller;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(vsync: this, duration: const Duration(milliseconds: 1000))..repeat(reverse: true);
    Future.delayed(widget.delay, () {
      if (mounted) _controller.forward();
    });
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      builder: (_, child) => Container(
        width: 6, height: 6,
        margin: const EdgeInsets.only(left: 2),
        decoration: BoxDecoration(
          color: const Color(0xFF0030A0).withValues(alpha: 0.3 + 0.7 * _controller.value),
          shape: BoxShape.circle,
        ),
      ),
    );
  }
}
