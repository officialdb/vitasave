import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:vitasave/screens/kyc_status_screen.dart';

class KycTier2Screen extends StatefulWidget {
  const KycTier2Screen({super.key});

  @override
  State<KycTier2Screen> createState() => _KycTier2ScreenState();
}

class _KycTier2ScreenState extends State<KycTier2Screen> {
  final _bvnController = TextEditingController();
  final _dobController = TextEditingController();
  final _addressController = TextEditingController();

  // Document upload state
  String? _selectedDocType;
  String? _uploadedFileName;
  bool _isUploading = false;

  static const List<String> _docTypes = [
    'Utility Bill (Electricity, Water, Gas)',
    'Government-Issued ID (Driver\'s Licence)',
    'National Passport',
    'Bank Statement (3 months)',
    'Tenancy Agreement',
  ];

  @override
  void dispose() {
    _bvnController.dispose();
    _dobController.dispose();
    _addressController.dispose();
    super.dispose();
  }

  void _simulateUpload() async {
    setState(() => _isUploading = true);
    await Future.delayed(const Duration(milliseconds: 1200));
    setState(() {
      _isUploading = false;
      _uploadedFileName = 'document_${DateTime.now().millisecondsSinceEpoch}.pdf';
    });
  }

  @override
  Widget build(BuildContext context) {
    // Design System Colors
    const Color surface = Color(0xFFF9F9FF);
    const Color surfaceContainerLowest = Color(0xFFFFFFFF);
    const Color surfaceVariant = Color(0xFFE2E2E9);
    const Color outlineVariant = Color(0xFFC4C5D7);
    const Color outline = Color(0xFF747686);
    const Color onSurface = Color(0xFF1A1C21);
    const Color onSurfaceVariant = Color(0xFF434655);
    const Color primary = Color(0xFF0030A0);
    const Color primaryContainer = Color(0xFF0F45CF);
    const Color secondaryContainer = Color(0xFFC7F32C);
    const Color onSecondaryContainer = Color(0xFF576C00);
    const Color statusInfoBg = Color(0xFFE6EEFF);
    const Color statusSuccessBg = Color(0xFFE8F5E9);
    const Color statusSuccessText = Color(0xFF2E7D32);
    const Color statusWarningBg = Color(0xFFFFF8E1);
    const Color statusWarningText = Color(0xFFF57F17);

    return Scaffold(
      backgroundColor: surface,
      appBar: AppBar(
        backgroundColor: surface,
        elevation: 0,
        scrolledUnderElevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: onSurfaceVariant),
          onPressed: () => Navigator.of(context).pop(),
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
        child: SingleChildScrollView(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 24.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Tier 2 Badge
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                  decoration: BoxDecoration(
                    color: statusInfoBg,
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: primary.withValues(alpha: 0.2), width: 0.5),
                  ),
                  child: Text(
                    'TIER 2 UPGRADE',
                    style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: primary, letterSpacing: 0.88),
                  ),
                ),
                const SizedBox(height: 8),

                // Title
                Text(
                  'Upgrade your limit',
                  style: GoogleFonts.inter(fontSize: 32, fontWeight: FontWeight.w700, color: onSurface, height: 1.2, letterSpacing: -0.64),
                ),
                const SizedBox(height: 8),
                Text(
                  'Provide your BVN, date of birth, address, and a supporting document to unlock higher limits.',
                  style: GoogleFonts.inter(fontSize: 15, fontWeight: FontWeight.w400, color: onSurfaceVariant, height: 22 / 15),
                ),
                const SizedBox(height: 32),

                // Full BVN
                _buildInputField(
                  label: 'FULL BVN',
                  hint: 'Enter your 11-digit BVN',
                  controller: _bvnController,
                  keyboardType: TextInputType.number,
                  maxLength: 11,
                  surfaceContainerLowest: surfaceContainerLowest,
                  outlineVariant: outlineVariant,
                  primaryContainer: primaryContainer,
                  onSurface: onSurface,
                  outline: outline,
                ),
                const SizedBox(height: 20),

                // Date of Birth
                _buildInputField(
                  label: 'DATE OF BIRTH',
                  hint: 'YYYY-MM-DD',
                  controller: _dobController,
                  keyboardType: TextInputType.datetime,
                  surfaceContainerLowest: surfaceContainerLowest,
                  outlineVariant: outlineVariant,
                  primaryContainer: primaryContainer,
                  onSurface: onSurface,
                  outline: outline,
                ),
                const SizedBox(height: 20),

                // Home Address
                _buildInputField(
                  label: 'HOME ADDRESS',
                  hint: 'Enter your current residential address',
                  controller: _addressController,
                  keyboardType: TextInputType.streetAddress,
                  maxLines: 3,
                  surfaceContainerLowest: surfaceContainerLowest,
                  outlineVariant: outlineVariant,
                  primaryContainer: primaryContainer,
                  onSurface: onSurface,
                  outline: outline,
                ),
                const SizedBox(height: 32),

                // ── Document Upload Section ───────────────────────────────
                Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: surfaceContainerLowest,
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(color: outlineVariant, width: 0.5),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Container(
                            padding: const EdgeInsets.all(8),
                            decoration: BoxDecoration(
                              color: statusInfoBg,
                              shape: BoxShape.circle,
                            ),
                            child: const Icon(Icons.upload_file_outlined, color: primary, size: 20),
                          ),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text('Proof of Address',
                                  style: GoogleFonts.inter(fontSize: 15, fontWeight: FontWeight.w600, color: onSurface)),
                                Text('Upload a document proving your residential address',
                                  style: GoogleFonts.inter(fontSize: 12, color: onSurfaceVariant)),
                              ],
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 16),

                      // Info note
                      Container(
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          color: statusWarningBg,
                          borderRadius: BorderRadius.circular(8),
                          border: Border.all(color: statusWarningText.withValues(alpha: 0.2), width: 0.5),
                        ),
                        child: Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Icon(Icons.info_outline, size: 16, color: statusWarningText),
                            const SizedBox(width: 8),
                            Expanded(
                              child: Text(
                                'Document must show your full name and address. Must be dated within the last 3 months.',
                                style: GoogleFonts.inter(fontSize: 12, color: statusWarningText, height: 1.5),
                              ),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(height: 16),

                      // Document type selector
                      Text('DOCUMENT TYPE', style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: onSurface, letterSpacing: 0.88)),
                      const SizedBox(height: 8),
                      Container(
                        decoration: BoxDecoration(
                          color: surfaceContainerLowest,
                          borderRadius: BorderRadius.circular(8),
                          border: Border.all(
                            color: _selectedDocType != null ? primaryContainer : outlineVariant,
                            width: _selectedDocType != null ? 1.5 : 0.5,
                          ),
                        ),
                        child: DropdownButtonHideUnderline(
                          child: DropdownButton<String>(
                            isExpanded: true,
                            value: _selectedDocType,
                            hint: Padding(
                              padding: const EdgeInsets.symmetric(horizontal: 16),
                              child: Text('Select document type',
                                style: GoogleFonts.inter(fontSize: 15, color: outline.withValues(alpha: 0.7))),
                            ),
                            icon: const Padding(
                              padding: EdgeInsets.only(right: 12),
                              child: Icon(Icons.keyboard_arrow_down, color: onSurfaceVariant),
                            ),
                            borderRadius: BorderRadius.circular(8),
                            items: _docTypes.map((type) => DropdownMenuItem(
                              value: type,
                              child: Padding(
                                padding: const EdgeInsets.symmetric(horizontal: 16),
                                child: Text(type, style: GoogleFonts.inter(fontSize: 14, color: onSurface)),
                              ),
                            )).toList(),
                            onChanged: (val) => setState(() => _selectedDocType = val),
                          ),
                        ),
                      ),
                      const SizedBox(height: 16),

                      // Upload zone
                      if (_uploadedFileName == null)
                        GestureDetector(
                          onTap: _isUploading ? null : _simulateUpload,
                          child: AnimatedContainer(
                            duration: const Duration(milliseconds: 200),
                            width: double.infinity,
                            padding: const EdgeInsets.symmetric(vertical: 28),
                            decoration: BoxDecoration(
                              color: _isUploading ? statusInfoBg : surface,
                              borderRadius: BorderRadius.circular(8),
                              border: Border.all(
                                color: _isUploading ? primary.withValues(alpha: 0.4) : outlineVariant,
                                width: 1,
                                style: BorderStyle.solid,
                              ),
                            ),
                            child: _isUploading
                                ? Column(children: [
                                    SizedBox(
                                      width: 24, height: 24,
                                      child: CircularProgressIndicator(strokeWidth: 2, color: primary),
                                    ),
                                    const SizedBox(height: 12),
                                    Text('Uploading...', style: GoogleFonts.inter(fontSize: 13, color: primary)),
                                  ])
                                : Column(children: [
                                    Container(
                                      padding: const EdgeInsets.all(12),
                                      decoration: BoxDecoration(color: surfaceVariant, shape: BoxShape.circle),
                                      child: const Icon(Icons.cloud_upload_outlined, size: 28, color: onSurfaceVariant),
                                    ),
                                    const SizedBox(height: 12),
                                    Text('Tap to upload document', style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500, color: onSurface)),
                                    const SizedBox(height: 4),
                                    Text('PDF, JPG or PNG · Max 5MB', style: GoogleFonts.inter(fontSize: 12, color: onSurfaceVariant)),
                                  ]),
                          ),
                        )
                      else
                        // Uploaded file chip
                        Container(
                          padding: const EdgeInsets.all(12),
                          decoration: BoxDecoration(
                            color: statusSuccessBg,
                            borderRadius: BorderRadius.circular(8),
                            border: Border.all(color: statusSuccessText.withValues(alpha: 0.2), width: 0.5),
                          ),
                          child: Row(
                            children: [
                              const Icon(Icons.check_circle_outline, color: statusSuccessText, size: 20),
                              const SizedBox(width: 10),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text('Document uploaded', style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w600, color: statusSuccessText)),
                                    Text(_uploadedFileName!, style: GoogleFonts.inter(fontSize: 11, color: statusSuccessText.withValues(alpha: 0.7)), overflow: TextOverflow.ellipsis),
                                  ],
                                ),
                              ),
                              GestureDetector(
                                onTap: () => setState(() => _uploadedFileName = null),
                                child: const Icon(Icons.close, size: 18, color: statusSuccessText),
                              ),
                            ],
                          ),
                        ),
                    ],
                  ),
                ),
                const SizedBox(height: 32),

                // Submit Button
                SizedBox(
                  width: double.infinity,
                  height: 48,
                  child: ElevatedButton(
                    onPressed: () {
                      Navigator.pushReplacement(
                        context,
                        MaterialPageRoute(
                          builder: (context) => const KycStatusScreen(),
                        ),
                      );
                    },
                    style: ElevatedButton.styleFrom(
                      backgroundColor: secondaryContainer,
                      foregroundColor: onSecondaryContainer,
                      elevation: 0,
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                    ),
                    child: Text('Submit for Review',
                      style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w500)),
                  ),
                ),
                const SizedBox(height: 16),

                // Security Footer
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Icon(Icons.lock_outline, size: 14, color: outline),
                    const SizedBox(width: 4),
                    Text('Your information is encrypted securely',
                      style: GoogleFonts.inter(fontSize: 12, color: outline)),
                  ],
                ),
                const SizedBox(height: 24),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildInputField({
    required String label,
    required String hint,
    required TextEditingController controller,
    required TextInputType keyboardType,
    required Color surfaceContainerLowest,
    required Color outlineVariant,
    required Color primaryContainer,
    required Color onSurface,
    required Color outline,
    int maxLines = 1,
    int? maxLength,
  }) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(label,
          style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: onSurface, letterSpacing: 0.88)),
        const SizedBox(height: 8),
        TextFormField(
          controller: controller,
          keyboardType: keyboardType,
          maxLines: maxLines,
          maxLength: maxLength,
          style: GoogleFonts.inter(fontSize: 15, fontWeight: FontWeight.w400, color: onSurface),
          decoration: InputDecoration(
            hintText: hint,
            hintStyle: GoogleFonts.inter(color: outline.withValues(alpha: 0.7)),
            counterText: '',
            filled: true,
            fillColor: surfaceContainerLowest,
            contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
            enabledBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(8),
              borderSide: BorderSide(color: outlineVariant, width: 0.5),
            ),
            focusedBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(8),
              borderSide: BorderSide(color: primaryContainer, width: 1.5),
            ),
          ),
        ),
      ],
    );
  }
}
