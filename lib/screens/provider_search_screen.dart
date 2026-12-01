import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/provider_detail_screen.dart';

class ProviderSearchScreen extends StatefulWidget {
  const ProviderSearchScreen({super.key});

  @override
  State<ProviderSearchScreen> createState() => _ProviderSearchScreenState();
}

class _ProviderSearchScreenState extends State<ProviderSearchScreen> {
  static const Color _surface = Color(0xFFF9F9FF);
  static const Color _surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color _surfaceContainerLow = Color(0xFFF3F3FA);
  static const Color _outlineVariant = Color(0xFFC4C5D7);
  static const Color _onSurface = Color(0xFF1A1C21);
  static const Color _onSurfaceVariant = Color(0xFF434655);
  static const Color _primary = Color(0xFF0030A0);
  static const Color _primaryContainer = Color(0xFF0F45CF);
  static const Color _onPrimary = Color(0xFFFFFFFF);
  static const Color _statusInfoBg = Color(0xFFE6EEFF);
  static const Color _statusSuccessBg = Color(0xFFE8F5E9);
  static const Color _statusWarningBg = Color(0xFFFFF8E1);

  final TextEditingController _searchController = TextEditingController();
  String _selectedFilter = 'All';

  final List<_ProviderItem> _providers = const [
    _ProviderItem(
      category: 'Hospitals',
      title: 'General Hospital Lagos',
      subtitle: 'Victoria Island, Lagos',
      distance: '1.3 km',
      rating: '4.8',
      badge: 'Verified',
      icon: Icons.local_hospital_outlined,
      accent: _primary,
      bg: _statusInfoBg,
    ),
    _ProviderItem(
      category: 'Labs',
      title: 'Synlab Diagnostics',
      subtitle: 'Ikoyi, Lagos',
      distance: '2.9 km',
      rating: '4.7',
      badge: 'Open Now',
      icon: Icons.science_outlined,
      accent: Color(0xFF2E7D32),
      bg: _statusSuccessBg,
    ),
    _ProviderItem(
      category: 'Pharmacies',
      title: 'HealthPlus Pharmacy',
      subtitle: 'Lekki Phase 1, Lagos',
      distance: '3.8 km',
      rating: '4.9',
      badge: '24/7',
      icon: Icons.medication_outlined,
      accent: Color(0xFFF57F17),
      bg: _statusWarningBg,
    ),
    _ProviderItem(
      category: 'Specialists',
      title: 'Dr. Adeyemi Cardiology',
      subtitle: 'Yaba, Lagos',
      distance: '5.1 km',
      rating: '4.9',
      badge: 'Top Rated',
      icon: Icons.favorite_outline,
      accent: _primary,
      bg: _statusInfoBg,
    ),
  ];

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final providers = _providers.where((provider) {
      final matchesFilter = _selectedFilter == 'All' || provider.category == _selectedFilter;
      final query = _searchController.text.trim().toLowerCase();
      final matchesQuery = query.isEmpty ||
          provider.title.toLowerCase().contains(query) ||
          provider.subtitle.toLowerCase().contains(query);
      return matchesFilter && matchesQuery;
    }).toList();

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
        title: Text('Provider Search', style: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700, color: _primary)),
        centerTitle: true,
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(0.5),
          child: Container(color: _outlineVariant, height: 0.5),
        ),
      ),
      body: SafeArea(
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(24, 20, 24, 12),
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                decoration: BoxDecoration(
                  color: _surfaceContainerLowest,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: _outlineVariant, width: 0.5),
                ),
                child: Row(
                  children: [
                    const Icon(Icons.search, color: _onSurfaceVariant, size: 20),
                    const SizedBox(width: 8),
                    Expanded(
                      child: TextField(
                        controller: _searchController,
                        onChanged: (_) => setState(() {}),
                        decoration: InputDecoration(
                          border: InputBorder.none,
                          isDense: true,
                          hintText: 'Search providers...',
                          hintStyle: GoogleFonts.inter(fontSize: 14, color: _onSurfaceVariant),
                        ),
                        style: GoogleFonts.inter(fontSize: 14, color: _onSurface),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Container(
                      width: 32,
                      height: 32,
                      decoration: BoxDecoration(
                        color: _surfaceContainerLow,
                        borderRadius: BorderRadius.circular(8),
                        border: Border.all(color: _outlineVariant, width: 0.5),
                      ),
                      child: const Icon(Icons.tune, size: 18, color: _onSurfaceVariant),
                    ),
                  ],
                ),
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(24, 0, 24, 12),
              child: SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                child: Row(
                  children: [
                    _FilterChip(
                      label: 'All',
                      selected: _selectedFilter == 'All',
                      onTap: () => setState(() => _selectedFilter = 'All'),
                    ),
                    const SizedBox(width: 8),
                    _FilterChip(
                      label: 'Hospitals',
                      selected: _selectedFilter == 'Hospitals',
                      onTap: () => setState(() => _selectedFilter = 'Hospitals'),
                    ),
                    const SizedBox(width: 8),
                    _FilterChip(
                      label: 'Labs',
                      selected: _selectedFilter == 'Labs',
                      onTap: () => setState(() => _selectedFilter = 'Labs'),
                    ),
                    const SizedBox(width: 8),
                    _FilterChip(
                      label: 'Pharmacies',
                      selected: _selectedFilter == 'Pharmacies',
                      onTap: () => setState(() => _selectedFilter = 'Pharmacies'),
                    ),
                    const SizedBox(width: 8),
                    _FilterChip(
                      label: 'Specialists',
                      selected: _selectedFilter == 'Specialists',
                      onTap: () => setState(() => _selectedFilter = 'Specialists'),
                    ),
                  ],
                ),
              ),
            ),
            Expanded(
              child: ListView.separated(
                padding: const EdgeInsets.fromLTRB(24, 8, 24, 24),
                itemCount: providers.length,
                separatorBuilder: (context, _) => const SizedBox(height: 12),
                itemBuilder: (context, index) {
                  final provider = providers[index];
                  return _ProviderCard(
                    item: provider,
                    onTap: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(
                          builder: (_) => ProviderDetailScreen(providerName: provider.title),
                        ),
                      );
                    },
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _ProviderItem {
  final String category;
  final String title;
  final String subtitle;
  final String distance;
  final String rating;
  final String badge;
  final IconData icon;
  final Color accent;
  final Color bg;

  const _ProviderItem({
    required this.category,
    required this.title,
    required this.subtitle,
    required this.distance,
    required this.rating,
    required this.badge,
    required this.icon,
    required this.accent,
    required this.bg,
  });
}

class _FilterChip extends StatelessWidget {
  final String label;
  final bool selected;
  final VoidCallback onTap;

  const _FilterChip({required this.label, required this.selected, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return ChoiceChip(
      label: Text(
        label,
        style: GoogleFonts.inter(
          fontSize: 13,
          fontWeight: FontWeight.w600,
          color: selected ? _ProviderSearchScreenState._onPrimary : _ProviderSearchScreenState._onSurfaceVariant,
        ),
      ),
      selected: selected,
      onSelected: (_) => onTap(),
      selectedColor: _ProviderSearchScreenState._primaryContainer,
      backgroundColor: _ProviderSearchScreenState._surfaceContainerLowest,
      side: BorderSide(color: selected ? _ProviderSearchScreenState._primary : _ProviderSearchScreenState._outlineVariant, width: 0.5),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(999)),
      labelPadding: const EdgeInsets.symmetric(horizontal: 12),
    );
  }
}

class _ProviderCard extends StatelessWidget {
  final _ProviderItem item;
  final VoidCallback onTap;

  const _ProviderCard({required this.item, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(16),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: _ProviderSearchScreenState._surfaceContainerLowest,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: _ProviderSearchScreenState._outlineVariant, width: 0.5),
        ),
        child: Row(
          children: [
            Container(
              width: 52,
              height: 52,
              decoration: BoxDecoration(color: item.bg, shape: BoxShape.circle),
              child: Icon(item.icon, color: item.accent, size: 26),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Expanded(
                        child: Text(item.title, style: GoogleFonts.inter(fontSize: 16, fontWeight: FontWeight.w700, color: _ProviderSearchScreenState._onSurface)),
                      ),
                      const SizedBox(width: 8),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                        decoration: BoxDecoration(
                          color: item.bg,
                          borderRadius: BorderRadius.circular(999),
                        ),
                        child: Text(item.badge, style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: item.accent)),
                      ),
                    ],
                  ),
                  const SizedBox(height: 4),
                  Text(item.subtitle, style: GoogleFonts.inter(fontSize: 13, color: _ProviderSearchScreenState._onSurfaceVariant)),
                  const SizedBox(height: 8),
                  Row(
                    children: [
                      const Icon(Icons.location_on_outlined, size: 14, color: _ProviderSearchScreenState._onSurfaceVariant),
                      const SizedBox(width: 4),
                      Text(item.distance, style: GoogleFonts.inter(fontSize: 12, color: _ProviderSearchScreenState._onSurfaceVariant)),
                      const SizedBox(width: 12),
                      const Icon(Icons.star, size: 14, color: Color(0xFFF57F17)),
                      const SizedBox(width: 4),
                      Text(item.rating, style: GoogleFonts.inter(fontSize: 12, fontWeight: FontWeight.w600, color: _ProviderSearchScreenState._onSurface)),
                    ],
                  ),
                ],
              ),
            ),
            const SizedBox(width: 8),
            const Icon(Icons.chevron_right, color: _ProviderSearchScreenState._outlineVariant),
          ],
        ),
      ),
    );
  }
}
