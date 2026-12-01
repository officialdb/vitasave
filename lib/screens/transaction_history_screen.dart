import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/transaction_detail_screen.dart';

class TransactionHistoryScreen extends StatefulWidget {
  const TransactionHistoryScreen({super.key});

  @override
  State<TransactionHistoryScreen> createState() => _TransactionHistoryScreenState();
}

class _TransactionHistoryScreenState extends State<TransactionHistoryScreen> {
  String _selectedFilter = 'All';

  // Design System Colors
  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceBright = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _surfaceContainerLow = Color(0xFFF3F3FA);
  static const Color _surfaceContainerHigh = Color(0xFFE8E7EF);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _primaryContainer = Color(0xFF0F45CF);
  static const Color _onPrimaryContainer = Color(0xFFBAC6FF);
  static const Color _secondary = Color(0xFF516600);
  static const Color _secondaryContainer = Color(0xFFC7F32C);
  static const Color _onSecondaryContainer = Color(0xFF576C00);
  static const Color _statusSuccessBg = Color(0xFFE8F5E9);
  static const Color _statusSuccessText = Color(0xFF2E7D32);
  static const Color _statusWarningBg = Color(0xFFFFF8E1);
  static const Color _statusWarningText = Color(0xFFF57F17);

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
          'VitaSave',
          style: GoogleFonts.inter(
            fontSize: 24,
            fontWeight: FontWeight.w700,
            color: _primary,
            letterSpacing: -0.48,
          ),
        ),
        centerTitle: true,
        actions: [
          IconButton(
            icon: const Icon(Icons.search, color: _primary),
            onPressed: () {},
          ),
          IconButton(
            icon: const Icon(Icons.notifications_none, color: _primary),
            onPressed: () {},
          ),
          const SizedBox(width: 8),
        ],
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(0.5),
          child: Container(color: _outlineVariant, height: 0.5),
        ),
      ),
      body: SafeArea(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // ── Page Title ────────────────────────────────────────────────
            Padding(
              padding: const EdgeInsets.fromLTRB(24, 24, 24, 16),
              child: Text('History',
                style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w600, color: _onSurface)),
            ),

            // ── Filter Chips ──────────────────────────────────────────────
            SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 24),
              child: Row(
                children: [
                  _buildFilterChip('All'),
                  const SizedBox(width: 8),
                  _buildFilterChip('Deposits'),
                  const SizedBox(width: 8),
                  _buildFilterChip('Payments'),
                  const SizedBox(width: 8),
                  _buildFilterChip('Refunds'),
                ],
              ),
            ),
            const SizedBox(height: 24),

            // ── Ledger List ───────────────────────────────────────────────
            Expanded(
              child: SingleChildScrollView(
                padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 8),
                child: Column(
                  children: [
                    Container(
                      decoration: BoxDecoration(
                        color: _surface,
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: _outlineVariant, width: 0.5),
                      ),
                      clipBehavior: Clip.antiAlias,
                      child: Column(
                        children: [
                          _buildDateDivider('Today'),
                          _buildTransactionItem(
                            icon: Icons.medical_services_outlined,
                            iconHoverBg: _primaryContainer,
                            iconHoverColor: _onPrimaryContainer,
                            title: 'General Hospital',
                            subtitle: '10:42 AM • Clinical Visit',
                            amount: '-\$125.00',
                            amountColor: _onSurface,
                            badge: 'Success',
                            badgeBg: _statusSuccessBg,
                            badgeColor: _statusSuccessText,
                          ),
                          _buildTransactionItem(
                            icon: Icons.savings_outlined,
                            iconHoverBg: _secondaryContainer,
                            iconHoverColor: _onSecondaryContainer,
                            title: 'Auto-Save',
                            subtitle: '08:00 AM • Weekly Transfer',
                            amount: '+\$50.00',
                            amountColor: _secondary,
                            badge: 'Success',
                            badgeBg: _statusSuccessBg,
                            badgeColor: _statusSuccessText,
                            isLast: true,
                          ),
                          
                          _buildDateDivider('Yesterday'),
                          _buildTransactionItem(
                            icon: Icons.medication_outlined,
                            iconHoverBg: _primaryContainer,
                            iconHoverColor: _onPrimaryContainer,
                            title: 'CVS Pharmacy',
                            subtitle: '04:15 PM • Medication',
                            amount: '-\$32.50',
                            amountColor: _onSurface,
                            badge: 'Pending',
                            badgeBg: _statusWarningBg,
                            badgeColor: _statusWarningText,
                          ),
                          _buildTransactionItem(
                            icon: Icons.currency_exchange,
                            iconHoverBg: _secondaryContainer,
                            iconHoverColor: _onSecondaryContainer,
                            title: 'Dr. Smith Copay Refund',
                            subtitle: '09:30 AM • Adjustment',
                            amount: '+\$15.00',
                            amountColor: _secondary,
                            badge: 'Success',
                            badgeBg: _statusSuccessBg,
                            badgeColor: _statusSuccessText,
                            isLast: true,
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(height: 24),
                    
                    // ── Load More Button ────────────────────────────────────
                    OutlinedButton(
                      onPressed: () {},
                      style: OutlinedButton.styleFrom(
                        foregroundColor: _primary,
                        side: const BorderSide(color: _primary, width: 1.5),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                        padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
                      ),
                      child: Text('View Older Transactions',
                        style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
                    ),
                    const SizedBox(height: 40),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildFilterChip(String label) {
    bool isSelected = _selectedFilter == label;
    return GestureDetector(
      onTap: () => setState(() => _selectedFilter = label),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        decoration: BoxDecoration(
          color: isSelected ? _primary : _surfaceBright,
          borderRadius: BorderRadius.circular(99),
          border: isSelected ? null : Border.all(color: _outlineVariant, width: 0.5),
        ),
        child: Text(
          label,
          style: GoogleFonts.inter(
            fontSize: 14,
            fontWeight: FontWeight.w500,
            color: isSelected ? _onPrimary : _onSurfaceVariant,
          ),
        ),
      ),
    );
  }

  Widget _buildDateDivider(String date) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
      decoration: const BoxDecoration(
        color: _surfaceContainerLow,
        border: Border(bottom: BorderSide(color: _outlineVariant, width: 0.5)),
      ),
      child: Text(
        date.toUpperCase(),
        style: GoogleFonts.inter(
          fontSize: 11,
          fontWeight: FontWeight.w600,
          color: _onSurfaceVariant,
          letterSpacing: 0.88,
        ),
      ),
    );
  }

  Widget _buildTransactionItem({
    required IconData icon,
    required Color iconHoverBg,
    required Color iconHoverColor,
    required String title,
    required String subtitle,
    required String amount,
    required Color amountColor,
    required String badge,
    required Color badgeBg,
    required Color badgeColor,
    bool isLast = false,
  }) {
    return Material(
      color: Colors.transparent,
      child: InkWell(
        onTap: () {
          Navigator.push(
            context,
            MaterialPageRoute(
              builder: (context) => const TransactionDetailScreen(),
            ),
          );
        },
        hoverColor: _surfaceContainerLowest,
        child: Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            border: isLast ? null : const Border(bottom: BorderSide(color: _outlineVariant, width: 0.5)),
          ),
          child: Row(
            children: [
              Container(
                width: 40, height: 40,
                decoration: const BoxDecoration(
                  color: _surfaceContainerHigh,
                  shape: BoxShape.circle,
                ),
                child: Icon(icon, size: 20, color: _onSurfaceVariant),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(title, style: GoogleFonts.inter(fontSize: 15, fontWeight: FontWeight.w600, color: _onSurface)),
                    Text(subtitle, style: GoogleFonts.inter(fontSize: 12, color: _onSurfaceVariant)),
                  ],
                ),
              ),
              Column(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Text(amount, style: GoogleFonts.inter(fontSize: 15, fontWeight: FontWeight.w600, color: amountColor)),
                  const SizedBox(height: 4),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                    decoration: BoxDecoration(
                      color: badgeBg,
                      borderRadius: BorderRadius.circular(99),
                      border: Border.all(color: badgeColor.withValues(alpha: 0.2), width: 0.5),
                    ),
                    child: Text(badge, style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w500, color: badgeColor)),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}
