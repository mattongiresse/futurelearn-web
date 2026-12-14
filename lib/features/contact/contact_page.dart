
import 'dart:convert';
import 'dart:ui_web' as ui_web;

import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:http/http.dart' as http;
import 'package:material_ui/material_ui.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:web/web.dart' as web;

import '../../core/constants/app_constants.dart';
import '../../core/theme/app_colors.dart';
import '../../core/theme/app_text_styles.dart';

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

  static const String _mapViewType = 'futurelean-location-map';
  static bool _isMapRegistered = false;

  final List<String> _services = [
    'Visa Étudiant',
    'Visa Travail',
    'Regroupement Familial',
    'Immigration Permanente',
    'Autre',
  ];

  @override
  void initState() {
    super.initState();
    _registerLocationMap();
  }

  void _registerLocationMap() {
    if (_isMapRegistered) return;
    _isMapRegistered = true;

        final mapEmbedUrl = Uri.https(
      'www.google.com',
      '/maps/embed',
      {
        'pb': '!4v1797077447351!6m8!1m7!1sCAoSHENJQUJJaER5OXVoZnozLU1USVNxRlJ5bUY5ZVk.!2m2!1d3.846021802445005!2d11.4935267274933!3f6.466293626828019!4f-1.0639268522228633!5f1.9587109090973311',
      },
    ).toString();

    ui_web.platformViewRegistry.registerViewFactory(
      _mapViewType,
      (int viewId) => web.HTMLIFrameElement()
        ..src = mapEmbedUrl
        ..style.border = 'none'
        ..style.width = '100%'
        ..style.height = '100%'
        ..allowFullscreen = true,
    );
  }

  @override
  void dispose() {
    _nameController.dispose();
    _emailController.dispose();
    _phoneController.dispose();
    _messageController.dispose();
    super.dispose();
  }

  // ENREGISTREMENT DU CONTACT ET ENVOI DE L'EMAIL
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

      debugPrint('Préparation du contact : ${contactRef.id}');

      await contactRef.set({
        'name': name,
        'email': email,
        'phone': phone,
        'service': service,
        'message': message,
        'createdAt': FieldValue.serverTimestamp(),
        'status': 'unread',
      }).timeout(const Duration(seconds: 15));

      // Envoi de l'email via l'API Brevo (clé injectée via secrets.json)
      const brevoApiKey = String.fromEnvironment('BREVO_API_KEY');

      final response = await http.post(
        Uri.https('api.brevo.com', '/v3/smtp/email'),
        headers: {
          'accept': 'application/json',
          'api-key': brevoApiKey,
          'content-type': 'application/json',
        },
        body: jsonEncode({
          'sender': {
            'name': 'FUTURELEAN Contact',
            'email': 'anto.flory.future@gmail.com',
          },
          'to': [
            {
              'email': 'anto.flory.future@gmail.com',
              'name': 'Équipe FUTURELEAN',
            }
          ],
          'replyTo': {
            'email': email,
            'name': name,
          },
          'subject': 'Nouveau message ($service) - $name',
          'htmlContent': '''
            <h3>Nouveau message depuis le site FUTURELEAN</h3>
            <p><strong>Nom :</strong> $name</p>
            <p><strong>Email :</strong> $email</p>
            <p><strong>Téléphone :</strong> $phone</p>
            <p><strong>Service souhaité :</strong> $service</p>
            <p><strong>Message :</strong><br>$message</p>
          ''',
        }),
      );

      if (response.statusCode != 201) {
        throw Exception(
          'Erreur Brevo (${response.statusCode}) : ${response.body}',
        );
      }

      debugPrint('Contact enregistré avec succès !');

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
      debugPrint('ERREUR ENREGISTREMENT : $e');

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
    final cleanPhone = AppConstants.whatsapp.replaceAll(
      RegExp(r'[^0-9]'),
      '',
    );

    final url = Uri.https(
      'wa.me',
      '/$cleanPhone',
      {
        'text': 'Bonjour FUTURELEAN, je souhaite avoir plus d’informations.',
      },
    );

    try {
      await launchUrl(
        url,
        mode: LaunchMode.platformDefault,
        webOnlyWindowName: '_blank',
      );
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
        child: Padding(
          padding: EdgeInsets.symmetric(
            horizontal: isMobile ? 20 : 48,
            vertical: 40,
          ),
          child: Column(
            children: [
              isMobile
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
              const SizedBox(height: 48),
              _buildLocationMap(),
            ],
          ),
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
              horizontal: 24,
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

  Widget _infoRow(IconData icon, String label, String value) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          width: 40,
          height: 40,
          decoration: BoxDecoration(
            color: AppColors.primary.withValues(alpha: 0.1),
            borderRadius: BorderRadius.circular(10),
          ),
          child: Icon(
            icon,
            color: AppColors.primary,
            size: 20,
          ),
        ),
        const SizedBox(width: 14),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                label,
                style: AppTextStyles.bodySmall.copyWith(
                  color: AppColors.textSecondary,
                  fontWeight: FontWeight.w600,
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
      padding: const EdgeInsets.all(28),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
        boxShadow: [
          BoxShadow(
            color: AppColors.primary.withValues(alpha: 0.08),
            blurRadius: 24,
            offset: const Offset(0, 8),
          ),
        ],
      ),
      child: Form(
        key: _formKey,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              'Envoyez-nous un message',
              style: AppTextStyles.h3.copyWith(
                fontSize: 20,
                color: AppColors.black,
              ),
            ),
            const SizedBox(height: 20),
            TextFormField(
              controller: _nameController,
              decoration: _inputDecoration(
                'Nom complet *',
                Icons.person_outline,
              ),
              validator: (v) =>
                  (v == null || v.trim().isEmpty)
                      ? 'Veuillez entrer votre nom'
                      : null,
            ),
            const SizedBox(height: 16),
            TextFormField(
              controller: _emailController,
              keyboardType: TextInputType.emailAddress,
              decoration: _inputDecoration(
                'Adresse email *',
                Icons.email_outlined,
              ),
              validator: (v) {
                if (v == null || v.trim().isEmpty) {
                  return 'Veuillez entrer votre email';
                }
                if (!v.contains('@')) {
                  return 'Adresse email invalide';
                }
                return null;
              },
            ),
            const SizedBox(height: 16),
            TextFormField(
              controller: _phoneController,
              keyboardType: TextInputType.phone,
              decoration: _inputDecoration(
                'Téléphone (WhatsApp)',
                Icons.phone_outlined,
              ),
            ),
            const SizedBox(height: 16),
            DropdownButtonFormField(
              initialValue: _selectedService,
              decoration: _inputDecoration(
                'Service souhaité',
                Icons.work_outline,
              ),
              items: _services
                  .map(
                    (s) => DropdownMenuItem(
                      value: s,
                      child: Text(s),
                    ),
                  )
                  .toList(),
              onChanged: (val) => setState(() => _selectedService = val),
            ),
            const SizedBox(height: 16),
            TextFormField(
              controller: _messageController,
              maxLines: 4,
              decoration: _inputDecoration(
                'Votre message *',
                Icons.message_outlined,
              ),
              validator: (v) =>
                  (v == null || v.trim().isEmpty)
                      ? 'Veuillez écrire votre message'
                      : null,
            ),
            const SizedBox(height: 24),
            SizedBox(
              height: 50,
              child: ElevatedButton(
                onPressed: _isSending ? null : _submitForm,
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppColors.primary,
                  foregroundColor: Colors.white,
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(14),
                  ),
                  elevation: 0,
                ),
                child: _isSending
                    ? const SizedBox(
                        width: 22,
                        height: 22,
                        child: CircularProgressIndicator(
                          strokeWidth: 2.5,
                          color: Colors.white,
                        ),
                      )
                    : const Text(
                        'Envoyer le message',
                        style: TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  InputDecoration _inputDecoration(String label, IconData icon) {
    return InputDecoration(
      labelText: label,
      prefixIcon: Icon(
        icon,
        color: AppColors.primary,
        size: 20,
      ),
      filled: true,
      fillColor: AppColors.background,
      border: OutlineInputBorder(
        borderRadius: BorderRadius.circular(12),
        borderSide: BorderSide.none,
      ),
      enabledBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(12),
        borderSide: BorderSide(color: Colors.grey.shade200),
      ),
      focusedBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(12),
        borderSide: BorderSide(
          color: AppColors.primary,
          width: 1.5,
        ),
      ),
    );
  }

  // CARTE DE LOCALISATION INTERACTIVE
  Widget _buildLocationMap() {
    return Container(
      height: 360,
      width: double.infinity,
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(18),
        boxShadow: [
          BoxShadow(
            color: AppColors.primary.withValues(alpha: 0.08),
            blurRadius: 20,
            offset: const Offset(0, 8),
          ),
        ],
      ),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(18),
        child: const HtmlElementView(viewType: _mapViewType),
      ),
    );
  }
}