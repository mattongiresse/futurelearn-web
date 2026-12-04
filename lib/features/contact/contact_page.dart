
import 'package:material_ui/material_ui.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:cloud_firestore/cloud_firestore.dart';

import '../../core/theme/app_colors.dart';
import '../../core/theme/app_text_styles.dart';
import '../../core/constants/app_constants.dart';

class ContactPage extends StatefulWidget {
  const ContactPage({super.key});

  @override
  State<ContactPage> createState() => _ContactPageState();
}

class _ContactPageState extends State<ContactPage> {
  final _formKey = GlobalKey<FormState>();

  final _nameController = TextEditingController();
  final _emailController = TextEditingController();
  final _phoneController = TextEditingController();
  final _messageController = TextEditingController();

  String? _selectedService;
  bool _isSending = false;

  final List<String> _services = [
    'Visa Étudiant',
    'Visa Travail',
    'Regroupement Familial',
    'Immigration Permanente',
    'Autre',
  ];

  @override
  void dispose() {
    _nameController.dispose();
    _emailController.dispose();
    _phoneController.dispose();
    _messageController.dispose();
    super.dispose();
  }

  // ENREGISTREMENT DU CONTACT ET PREPARATION DE L'EMAIL
  
Future<void> _submitForm() async {
  if (_isSending) return;

  if (!_formKey.currentState!.validate()) return;

  setState(() {
    _isSending = true;
  });

  try {
    final name = _nameController.text.trim();
    final email = _emailController.text.trim();
    final phone = _phoneController.text.trim();
    final service = _selectedService ?? 'Non précisé';
    final message = _messageController.text.trim();

    final firestore = FirebaseFirestore.instance;

    final contactRef = firestore.collection('contacts').doc();

    print('Préparation du contact : ${contactRef.id}');

    await contactRef.set({
      'name': name,
      'email': email,
      'phone': phone,
      'service': service,
      'message': message,
      'createdAt': FieldValue.serverTimestamp(),
      'status': 'unread',
    }).timeout(const Duration(seconds: 15));

    print('Contact enregistré avec succès !');

    if (!mounted) return;

    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: const Text(
          'Votre message a bien été enregistré. Nous vous contacterons bientôt.',
        ),
        backgroundColor: AppColors.success,
        behavior: SnackBarBehavior.floating,
      ),
    );

    _formKey.currentState!.reset();
    _nameController.clear();
    _emailController.clear();
    _phoneController.clear();
    _messageController.clear();

    setState(() {
      _selectedService = null;
    });

  } catch (e) {
    print('ERREUR ENREGISTREMENT : $e');

    if (!mounted) return;

    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text('Échec de l’enregistrement : $e'),
        backgroundColor: Colors.red,
      ),
    );

  } finally {
    if (mounted) {
      setState(() {
        _isSending = false;
      });
    }
  }
}


  // OUVERTURE DE WHATSAPP
  Future<void> _openWhatsApp() async {
    final url = Uri.parse(
      'https://wa.me/${AppConstants.whatsapp}',
    );

    try {
      if (await canLaunchUrl(url)) {
        await launchUrl(
          url,
          mode: LaunchMode.externalApplication,
        );
      }
    } catch (e) {
      if (!mounted) return;

      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Impossible d’ouvrir WhatsApp.'),
          backgroundColor: Colors.red,
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    final isMobile = width < 800;

    return Scaffold(
      backgroundColor: AppColors.background,
      body: SingleChildScrollView(
        child: Column(
          children: [
            Padding(
              padding: EdgeInsets.symmetric(
                horizontal: isMobile ? 20 : 48,
                vertical: 40,
              ),
              child: isMobile
                  ? Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        _buildContactInfo(),
                        const SizedBox(height: 36),
                        _buildContactForm(),
                      ],
                    )
                  : Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Expanded(
                          flex: 2,
                          child: _buildContactInfo(),
                        ),
                        const SizedBox(width: 48),
                        Expanded(
                          flex: 3,
                          child: _buildContactForm(),
                        ),
                      ],
                    ),
            ),
          ],
        ),
      ),
    );
  }

  // INFORMATIONS DE CONTACT
  Widget _buildContactInfo() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Parlons de votre projet',
          style: AppTextStyles.h2.copyWith(
            fontSize: 26,
            color: AppColors.black,
          ),
        ),
        const SizedBox(height: 8),
        Container(
          width: 50,
          height: 3,
          decoration: BoxDecoration(
            color: AppColors.accent,
            borderRadius: BorderRadius.circular(2),
          ),
        ),
        const SizedBox(height: 16),
        Text(
          'Remplissez le formulaire ou contactez-nous directement. '
          'Notre équipe vous répondra rapidement.',
          style: AppTextStyles.bodyLarge.copyWith(
            color: AppColors.textSecondary,
            height: 1.5,
          ),
        ),
        const SizedBox(height: 28),
        _infoRow(
          Icons.email_outlined,
          'Email',
          AppConstants.email,
        ),
        const SizedBox(height: 14),
        _infoRow(
          Icons.phone_outlined,
          'Téléphone',
          AppConstants.phone,
        ),
        const SizedBox(height: 14),
        _infoRow(
          Icons.location_on_outlined,
          'Adresse',
          AppConstants.address,
        ),
        const SizedBox(height: 28),
        ElevatedButton.icon(
          onPressed: _openWhatsApp,
          icon: const Icon(Icons.chat_rounded, size: 20),
          label: const Text('Discuter sur WhatsApp'),
          style: ElevatedButton.styleFrom(
            backgroundColor: const Color(0xFF25D366),
            foregroundColor: Colors.white,
            padding: const EdgeInsets.symmetric(
              horizontal: 22,
              vertical: 14,
            ),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(30),
            ),
            elevation: 0,
          ),
        ),
      ],
    );
  }

  // LIGNE D'INFORMATION
  Widget _infoRow(
    IconData icon,
    String label,
    String value,
  ) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Icon(
          icon,
          color: AppColors.primary,
          size: 20,
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                label,
                style: AppTextStyles.bodySmall.copyWith(
                  color: AppColors.textLight,
                ),
              ),
              const SizedBox(height: 2),
              Text(
                value,
                style: AppTextStyles.bodyMedium.copyWith(
                  color: AppColors.black,
                  fontWeight: FontWeight.w500,
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }

  // FORMULAIRE DE CONTACT
  Widget _buildContactForm() {
    return Container(
      padding: const EdgeInsets.all(26),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(18),
        boxShadow: [
          BoxShadow(
            color: AppColors.primary.withValues(alpha: 0.06),
            blurRadius: 20,
            offset: const Offset(0, 8),
          ),
        ],
      ),
      child: Form(
        key: _formKey,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Envoyez-nous un message',
              style: AppTextStyles.h3.copyWith(
                color: AppColors.black,
              ),
            ),
            const SizedBox(height: 22),

            // NOM COMPLET
            TextFormField(
              controller: _nameController,
              enabled: !_isSending,
              decoration: _inputDecoration(
                'Nom complet *',
                Icons.person_outline,
              ),
              validator: (v) {
                if (v == null || v.trim().isEmpty) {
                  return 'Veuillez entrer votre nom';
                }
                return null;
              },
            ),
            const SizedBox(height: 14),

            // EMAIL
            TextFormField(
              controller: _emailController,
              enabled: !_isSending,
              keyboardType: TextInputType.emailAddress,
              decoration: _inputDecoration(
                'Email *',
                Icons.email_outlined,
              ),
              validator: (v) {
                if (v == null || v.trim().isEmpty) {
                  return 'Veuillez entrer votre email';
                }

                final emailRegex = RegExp(
                  r'^[^@\s]+@[^@\s]+\.[^@\s]+$',
                );

                if (!emailRegex.hasMatch(v.trim())) {
                  return 'Adresse email invalide';
                }

                return null;
              },
            ),
            const SizedBox(height: 14),

            // TELEPHONE
            TextFormField(
              controller: _phoneController,
              enabled: !_isSending,
              keyboardType: TextInputType.phone,
              decoration: _inputDecoration(
                'Téléphone',
                Icons.phone_outlined,
              ),
            ),
            const SizedBox(height: 14),

            // SERVICE
            DropdownButtonFormField<String>(
              initialValue: _selectedService,
              decoration: _inputDecoration(
                'Service souhaité',
                Icons.miscellaneous_services_outlined,
              ),
              items: _services.map((s) {
                return DropdownMenuItem<String>(
                  value: s,
                  child: Text(s),
                );
              }).toList(),
              onChanged: _isSending
                  ? null
                  : (v) {
                      setState(() {
                        _selectedService = v;
                      });
                    },
            ),
            const SizedBox(height: 14),

            // MESSAGE
            TextFormField(
              controller: _messageController,
              enabled: !_isSending,
              maxLines: 5,
              decoration: _inputDecoration(
                'Votre message *',
                null,
              ).copyWith(
                alignLabelWithHint: true,
              ),
              validator: (v) {
                if (v == null || v.trim().isEmpty) {
                  return 'Veuillez écrire un message';
                }
                return null;
              },
            ),
            const SizedBox(height: 24),

            // BOUTON D'ENVOI
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: _isSending ? null : _submitForm,
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppColors.accent,
                  foregroundColor: AppColors.black,
                  padding: const EdgeInsets.symmetric(
                    vertical: 16,
                  ),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(30),
                  ),
                  elevation: 0,
                ),
                child: _isSending
                    ? const SizedBox(
                        height: 22,
                        width: 22,
                        child: CircularProgressIndicator(
                          strokeWidth: 2,
                          color: Colors.black,
                        ),
                      )
                    : const Text(
                        'Envoyer le message',
                        style: TextStyle(
                          fontWeight: FontWeight.w700,
                          fontSize: 15,
                        ),
                      ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  // STYLE DES CHAMPS
  InputDecoration _inputDecoration(
    String label,
    IconData? icon,
  ) {
    return InputDecoration(
      labelText: label,
      prefixIcon: icon != null
          ? Icon(
              icon,
              color: AppColors.primary,
              size: 20,
            )
          : null,
      border: OutlineInputBorder(
        borderRadius: BorderRadius.circular(12),
      ),
      enabledBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(12),
        borderSide: BorderSide(
          color: Colors.grey.shade300,
        ),
      ),
      focusedBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(12),
        borderSide: const BorderSide(
          color: AppColors.primary,
          width: 1.5,
        ),
      ),
      filled: true,
      fillColor: AppColors.background,
    );
  }
}
