import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../core/theme/app_colors.dart';
import '../../core/theme/app_text_styles.dart';

class ServicesPage extends StatelessWidget {
  const ServicesPage({super.key});

  @override
  Widget build(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    final isMobile = width < 800;

    final services = [
      {'icon': Icons.school_rounded, 'title': 'Visa Étudiant', 'description': 'Nous vous accompagnons dans toutes les étapes : choix de l\'établissement, constitution du dossier, lettre de motivation, preuves financières et suivi jusqu\'à l\'obtention du visa.'},
      {'icon': Icons.work_rounded, 'title': 'Visa Travail / Passeport Talent', 'description': 'Accompagnement pour les offres d\'emploi, le contrat de travail, les autorisations et le dépôt du dossier auprès des autorités compétentes.'},
      {'icon': Icons.family_restroom_rounded, 'title': 'Regroupement Familial', 'description': 'Aide complète pour réunir votre famille : constitution du dossier, documents requis, suivi administratif et conseils personnalisés.'},
      {'icon': Icons.flight_takeoff_rounded, 'title': 'Immigration Permanente', 'description': 'Étude de votre profil, choix du programme adapté, préparation du dossier et accompagnement jusqu\'à la décision finale.'},
      {'icon': Icons.description_rounded, 'title': 'Assistance Administrative', 'description': 'Aide à la rédaction de documents, vérification de dossiers, traduction et préparation aux entretiens.'},
      {'icon': Icons.support_agent_rounded, 'title': 'Conseil & Orientation', 'description': 'Séance de conseil personnalisée pour évaluer votre projet et définir la meilleure stratégie d\'immigration.'},
    ];

    return Scaffold(
      backgroundColor: AppColors.background,
      body: SingleChildScrollView(
        child: Column(
          children: [
            _buildHeader(context, isMobile, 'Nos Services'),

            Padding(
              padding: EdgeInsets.symmetric(
                horizontal: isMobile ? 20 : 48,
                vertical: 40,
              ),
              child: Column(
                children: [
                  Text(
                    'Des solutions adaptées à votre projet',
                    style: AppTextStyles.h2.copyWith(fontSize: isMobile ? 24 : 30, color: AppColors.black),
                    textAlign: TextAlign.center,
                  ),
                  const SizedBox(height: 8),
                  Container(
                    width: 50,
                    height: 3,
                    decoration: BoxDecoration(color: AppColors.accent, borderRadius: BorderRadius.circular(2)),
                  ),
                  const SizedBox(height: 12),
                  Text(
                    'Un accompagnement complet et personnalisé pour chaque type de démarche.',
                    style: AppTextStyles.bodyLarge.copyWith(color: AppColors.textSecondary),
                    textAlign: TextAlign.center,
                  ),
                  const SizedBox(height: 36),

                  ...services.map((s) => Padding(
                    padding: const EdgeInsets.only(bottom: 16),
                    child: _serviceCard(
                      icon: s['icon'] as IconData,
                      title: s['title'] as String,
                      description: s['description'] as String,
                    ),
                  )),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildHeader(BuildContext context, bool isMobile, String title) {
    return Container(
      width: double.infinity,
      padding: EdgeInsets.symmetric(horizontal: isMobile ? 12 : 32, vertical: 12),
      color: AppColors.black,
      child: Row(
        children: [
          IconButton(
            onPressed: () => context.go('/'),
            icon: const Icon(Icons.arrow_back_rounded, color: Colors.white),
          ),
          const SizedBox(width: 4),
          Text(title, style: AppTextStyles.h4.copyWith(color: Colors.white, fontSize: 16)),
        ],
      ),
    );
  }

  Widget _serviceCard({required IconData icon, required String title, required String description}) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(22),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        boxShadow: [
          BoxShadow(color: AppColors.primary.withValues(alpha: 0.06), blurRadius: 16, offset: const Offset(0, 6)),
        ],
        border: Border.all(color: Colors.grey.shade100),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 48,
            height: 48,
            decoration: BoxDecoration(
              color: AppColors.accent.withValues(alpha: 0.15),
              borderRadius: BorderRadius.circular(12),
            ),
            child: Icon(icon, color: AppColors.primary, size: 24),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: AppTextStyles.h4.copyWith(fontSize: 16, color: AppColors.black)),
                const SizedBox(height: 6),
                Text(description, style: AppTextStyles.bodyMedium.copyWith(color: AppColors.textSecondary, height: 1.5)),
              ],
            ),
          ),
        ],
      ),
    );
  }
}