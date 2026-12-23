import 'dart:convert';
import 'dart:ui_web' as ui_web;

import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:http/http.dart' as http;
import 'package:material_ui/material_ui.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:web/web.dart' as web;

import '../../core/constants/app_constants.dart';
import '../../core/theme/app_colors.dart';
import '../../core/theme/app_text_styles.dart';
import '../../core/widgets/page_banner.dart';
import '../../core/widgets/site_footer.dart';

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
  final _otherServiceController = TextEditingController();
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

    const googleHost =
        'www.'
        'google.com';
    final mapEmbedUrl = Uri.https(googleHost, '/maps/embed', {
      'pb': '!4v1797077447351!6m8!1m7!1sCAoSHENJQUJJaER5OXVoZnozLU1USVNxRlJ5bUY5ZVk.!2m2!1d3.846021802445005!2d11.4935267274933!3f6.466293626828019!4f-1.0639268522228633!5f1.9587109090973311',
    }).toString();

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
    _otherServiceController.dispose();
    _messageController.dispose();
    super.dispose();
  }

  // ENREGISTREMENT DU CONTACT, ENVOI AGENCE + ACCUSE DE RECEPTION CLIENT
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
      final service = _selectedService == 'Autre'
          ? 'Autre : ${_otherServiceController.text.trim()}'
          : (_selectedService ?? 'Non précisé');
      final message = _messageController.text.trim();

      final firestore = FirebaseFirestore.instance;
      final contactRef = firestore.collection('contacts').doc();

      await contactRef
          .set({
            'name': name,
            'email': email,
            'phone': phone,
            'service': service,
            'message': message,
            'createdAt': FieldValue.serverTimestamp(),
            'status': 'unread',
          })
          .timeout(const Duration(seconds: 15));

      const brevoHost =
          'api.'
          'brevo.com';

      const brevoApiKey = String.fromEnvironment('BREVO_API_KEY');
      final brevoHeaders = {
        'accept': 'application/json',
        'api-key': brevoApiKey,
        'content-type': 'application/json',
      };

      // 1. Email de notification vers l'agence FUTURELEARN
      final agencyResponse = await http.post(
        Uri.https(brevoHost, '/v3/smtp/email'),
        headers: brevoHeaders,
        body: jsonEncode({
          'sender': {
            'name': 'FUTURELEARN Contact',
            'email': 'anto.flory.future@gmail.com',
          },
          'to': [
            {
              'email': 'anto.flory.future@gmail.com',
              'name': 'Équipe FUTURELEAN',
            },
          ],
          'replyTo': {'email': email, 'name': name},
          'subject': 'Nouveau message ($service) - $name',
          'htmlContent':
              '''
            <h3>Nouveau message depuis le site FUTURELEARN</h3>
            <p><strong>Nom :</strong> $name</p>
            <p><strong>Email :</strong> $email</p>
            <p><strong>Numéro WhatsApp :</strong> $phone</p>
            <p><strong>Service souhaité :</strong> $service</p>
            <p><strong>Message :</strong><br>$message</p>
          ''',
        }),
      );

      if (agencyResponse.statusCode != 201) {
        throw Exception(
          'Erreur Brevo (${agencyResponse.statusCode}) : ${agencyResponse.body}',
        );
      }

      // 2. Accusé de réception automatique envoyé au visiteur
      final ackResponse = await http.post(
        Uri.https(brevoHost, '/v3/smtp/email'),
        headers: brevoHeaders,
        body: jsonEncode({
          'sender': {
            'name': 'FUTURELEARN AND SERVICES',
            'email': 'anto.flory.future@gmail.com',
          },
          'to': [
            {'email': email, 'name': name},
          ],
          'subject': 'Confirmation de réception de votre message - FUTURELEARN',
          'htmlContent':
              '''
            <div style="font-family: Arial, sans-serif; color: #222; line-height: 1.6;">
              <h2 style="color: #0D47A1;">Bonjour $name,</h2>
              <p>Nous avons bien reçu votre demande concernant : <strong>$service</strong>.</p>
              <p>Notre équipe analyse votre dossier et vous recontactera très rapidement par email ou sur WhatsApp au <strong>$phone</strong>.</p>
              <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
              <p style="font-size: 13px; color: #555;">
                <strong>Récapitulatif de votre message :</strong><br/>
                $message
                <p style="margin-top: 24px;">
                Cordialement,<br/>
                <strong>L'équipe FUTURELEARN AND SERVICES</strong>
              </p>
              <p style="margin-top: 8px;">
                <strong>Nous contacter : (+237) 674 45 92 36</strong>
              </p>

            </div>
          ''',
        }),
      );

      if (ackResponse.statusCode != 201) {
        throw Exception(
          'Erreur accusé de réception (${ackResponse.statusCode}) : ${ackResponse.body}',
        );
      }

      if (!mounted) return;

      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: const Text(
            'Votre message a bien été envoyé. Un accusé de réception vous a été transmis par email.',
          ),
          backgroundColor: AppColors.success,
          behavior: SnackBarBehavior.floating,
        ),
      );

      _formKey.currentState!.reset();
      _nameController.clear();
      _emailController.clear();
      _phoneController.clear();
      _otherServiceController.clear();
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
    final cleanPhone = AppConstants.whatsapp.replaceAll(RegExp(r'[^0-9]'), '');

    final url = Uri.https('wa.me', '/$cleanPhone', {
      'text': 'Bonjour FUTURELEAN, je souhaite avoir plus d’informations.',
    });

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
    final isMobile = width < 850;

    return Scaffold(
      backgroundColor: AppColors.background,
      body: SingleChildScrollView(
        child: Column(
          children: [
            const PageBanner(
              badge: 'Contact & Consultation',
              title: 'Parlons de votre projet',
              subtitle: 'Remplissez le formulaire ci-dessous ou échangez directement avec notre équipe sur WhatsApp.',
            ),
            Padding(
              padding: EdgeInsets.symmetric(
                horizontal: isMobile ? 20 : 56,
                vertical: 48,
              ),
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 1140),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    isMobile
                        ? Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              _buildContactInfo()
                                  .animate()
                                  .fadeIn(duration: 450.ms)
                                  .slideY(begin: 0.1),
                              const SizedBox(height: 36),
                              _buildContactForm()
                                  .animate()
                                  .fadeIn(delay: 120.ms, duration: 450.ms)
                                  .slideY(begin: 0.1),
                            ],
                          )
                        : Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Expanded(
                                flex: 2,
                                child: _buildContactInfo()
                                    .animate()
                                    .fadeIn(duration: 450.ms)
                                    .slideX(begin: -0.06),
                              ),
                              const SizedBox(width: 48),
                              Expanded(
                                flex: 3,
                                child: _buildContactForm()
                                    .animate()
                                    .fadeIn(delay: 120.ms, duration: 450.ms)
                                    .slideX(begin: 0.06),
                              ),
                            ],
                          ),
                    const SizedBox(height: 56),
                    Text(
                      'Nous retrouver à Yaoundé',
                      style: AppTextStyles.h2.copyWith(
                        fontSize: isMobile ? 22 : 26,
                        color: AppColors.black,
                      ),
                    ),
                    const SizedBox(height: 8),
                    Container(
                      width: 55,
                      height: 3.5,
                      decoration: BoxDecoration(
                        color: AppColors.accent,
                        borderRadius: BorderRadius.circular(2),
                      ),
                    ),
                    const SizedBox(height: 20),
                    _buildLocationMap()
                        .animate()
                        .fadeIn(delay: 250.ms, duration: 500.ms)
                        .slideY(begin: 0.08),
                  ],
                ),
              ),
            ),
            const SiteFooter(),
          ],
        ),
      ),
    );
  }

  // INFORMATIONS DE CONTACT
  Widget _buildContactInfo() {
    return Container(
      padding: const EdgeInsets.all(28),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: Colors.grey.shade200),
        boxShadow: [
          BoxShadow(
            color: AppColors.primary.withValues(alpha: 0.06),
            blurRadius: 20,
            offset: const Offset(0, 8),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'Nos coordonnées',
            style: AppTextStyles.h3.copyWith(
              fontSize: 22,
              color: AppColors.black,
              fontWeight: FontWeight.w700,
            ),
          ),
          const SizedBox(height: 8),
          Container(
            width: 45,
            height: 3,
            decoration: BoxDecoration(
              color: AppColors.accent,
              borderRadius: BorderRadius.circular(2),
            ),
          ),
          const SizedBox(height: 16),
          Text(
            'Notre équipe vous répond rapidement par email, téléphone ou WhatsApp.',
            style: AppTextStyles.bodyMedium.copyWith(
              color: AppColors.textSecondary,
              height: 1.5,
            ),
          ),
          const SizedBox(height: 26),
          _infoRow(Icons.email_outlined, 'Email', AppConstants.email),
          const SizedBox(height: 16),
          _infoRow(Icons.phone_outlined, 'Téléphone', AppConstants.phone),
          const SizedBox(height: 16),
          _infoRow(Icons.location_on_outlined, 'Adresse', AppConstants.address),
          const SizedBox(height: 28),
          SizedBox(
            width: double.infinity,
            child: ElevatedButton.icon(
              onPressed: _openWhatsApp,
              icon: const Icon(Icons.chat_rounded, size: 20),
              label: const Text(
                'Discuter sur WhatsApp',
                style: TextStyle(fontWeight: FontWeight.w700),
              ),
              style: ElevatedButton.styleFrom(
                backgroundColor: const Color(0xFF25D366),
                foregroundColor: Colors.white,
                padding: const EdgeInsets.symmetric(
                  horizontal: 24,
                  vertical: 15,
                ),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(30),
                ),
                elevation: 0,
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _infoRow(IconData icon, String label, String value) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          width: 42,
          height: 42,
          decoration: BoxDecoration(
            color: AppColors.accent.withValues(alpha: 0.18),
            borderRadius: BorderRadius.circular(11),
          ),
          child: Icon(icon, color: AppColors.primary, size: 20),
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
                  fontWeight: FontWeight.w600,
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
        border: Border.all(color: Colors.grey.shade200),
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
                fontSize: 22,
                color: AppColors.black,
                fontWeight: FontWeight.w700,
              ),
            ),
            const SizedBox(height: 20),
            TextFormField(
              controller: _nameController,
              decoration: _inputDecoration(
                'Nom complet *',
                Icons.person_outline,
              ),
              validator: (v) => (v == null || v.trim().isEmpty)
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
                'Numéro WhatsApp * (ex: +237 6XX XX XX XX)',
                Icons.phone_outlined,
              ),
              validator: (v) {
                if (v == null || v.trim().isEmpty) {
                  return 'Veuillez entrer votre numéro WhatsApp';
                }
                final cleaned = v.replaceAll(RegExp(r'[\s\-\(\)]'), '');
                if (!RegExp(r'^\+?[0-9]{8,15}$').hasMatch(cleaned)) {
                  return 'Numéro invalide (indiquez l’indicatif pays, ex: +237 6...)';
                }

                return null;
              },
            ),
            const SizedBox(height: 16),
            DropdownButtonFormField(
              initialValue: _selectedService,
              decoration: _inputDecoration(
                'Service souhaité *',
                Icons.work_outline,
              ),
              items: _services
                  .map((s) => DropdownMenuItem(value: s, child: Text(s)))
                  .toList(),
              validator: (v) => (v == null || v.isEmpty)
                  ? 'Veuillez choisir un service'
                  : null,
              onChanged: (val) {
                setState(() {
                  _selectedService = val;
                  if (val != 'Autre') {
                    _otherServiceController.clear();
                  }
                });
              },
            ),
            if (_selectedService == 'Autre') ...[
              const SizedBox(height: 16),
              TextFormField(
                controller: _otherServiceController,
                decoration: _inputDecoration(
                  'Précisez le service souhaité *',
                  Icons.edit_note_outlined,
                ),
                validator: (v) {
                  if (_selectedService == 'Autre' &&
                      (v == null || v.trim().isEmpty)) {
                    return 'Veuillez préciser votre besoin';
                  }
                  return null;
                },
              ),
            ],
            const SizedBox(height: 16),
            TextFormField(
              controller: _messageController,
              maxLines: 4,
              decoration: _inputDecoration(
                'Votre message *',
                Icons.message_outlined,
              ),
              validator: (v) => (v == null || v.trim().isEmpty)
                  ? 'Veuillez écrire votre message'
                  : null,
            ),
            const SizedBox(height: 24),
            SizedBox(
              height: 52,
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
      prefixIcon: Icon(icon, color: AppColors.primary, size: 20),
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
        borderSide: BorderSide(color: AppColors.primary, width: 1.5),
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
        border: Border.all(color: Colors.grey.shade200),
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
