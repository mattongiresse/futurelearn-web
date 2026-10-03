import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../core/theme/app_colors.dart';
import '../../core/theme/app_text_styles.dart';

class AboutPage extends StatelessWidget {
  const AboutPage({super.key});

  @override
  Widget build(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    final isMobile = width < 800;

    return Scaffold(
      backgroundColor: AppColors.background,
      body: SingleChildScrollView(
        child: Column(
          children: [
            // Header
            _buildHeader(context, isMobile, 'À propos de nous'),

            // Hero
            Container(
              width: double.infinity,
              padding: EdgeInsets.symmetric(
                horizontal: isMobile ? 24 : 56,
                vertical: isMobile ? 40 : 60,
              ),
              decoration: const BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: [Color(0xFF0A0A0A), Color(0xFF0D47A1)],
                ),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'FUTURELEAN AND SERVICE',
                    style: AppTextStyles.h1.copyWith(
                      color: Colors.white,
                      fontSize: isMobile ? 24 : 34,
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                  const SizedBox(height: 10),
                  Text(
                    'Votre partenaire de confiance pour l\'immigration',
                    style: AppTextStyles.bodyLarge.copyWith(
                      color: AppColors.accent,
                      fontWeight: FontWeight.w500,
                    ),
                  ),
                ],
              ),
            ),

            // Contenu
            Padding(
              padding: EdgeInsets.symmetric(
                horizontal: isMobile ? 20 : 56,
                vertical: 48,
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  _sectionTitle('Qui sommes-nous ?'),
                  const SizedBox(height: 14),
                  Text(
                    'FUTURELEAN AND SERVICE est une agence d\'immigration dédiée à accompagner les personnes dans la réalisation de leurs projets d\'études, de travail ou d\'installation à l\'étranger.\n\n'
                    'Nous mettons un point d\'honneur à offrir un service transparent, professionnel et personnalisé. Chaque dossier est traité avec rigueur et un suivi attentif.',
                    style: AppTextStyles.bodyLarge.copyWith(height: 1.65, color: AppColors.textSecondary),
                  ),
                  const SizedBox(height: 40),

                  _sectionTitle('Notre mission'),
                  const SizedBox(height: 14),
                  Text(
                    'Faciliter les démarches d\'immigration en apportant expertise, clarté et accompagnement humain à chaque étape du parcours.',
                    style: AppTextStyles.bodyLarge.copyWith(height: 1.65, color: AppColors.textSecondary),
                  ),
                  const SizedBox(height: 40),

                  _sectionTitle('Nos valeurs'),
                  const SizedBox(height: 24),
                  _valueItem(Icons.verified_rounded, 'Professionnalisme', 'Une expertise solide et un travail soigné sur chaque dossier.'),
                  const SizedBox(height: 18),
                  _valueItem(Icons.visibility_rounded, 'Transparence', 'Des informations claires et des tarifs sans surprise.'),
                  const SizedBox(height: 18),
                  _valueItem(Icons.favorite_rounded, 'Accompagnement humain', 'Un suivi personnalisé et une écoute attentive de vos besoins.'),
                  const SizedBox(height: 18),
                  _valueItem(Icons.trending_up_rounded, 'Engagement', 'Nous nous investissons pleinement pour la réussite de votre projet.'),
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

  Widget _sectionTitle(String text) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(text, style: AppTextStyles.h2.copyWith(fontSize: 24, color: AppColors.black)),
        const SizedBox(height: 6),
        Container(
          width: 50,
          height: 3,
          decoration: BoxDecoration(
            color: AppColors.accent,
            borderRadius: BorderRadius.circular(2),
          ),
        ),
      ],
    );
  }

  Widget _valueItem(IconData icon, String title, String description) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          width: 44,
          height: 44,
          decoration: BoxDecoration(
            color: AppColors.accent.withValues(alpha: 0.15),
            borderRadius: BorderRadius.circular(12),
          ),
          child: Icon(icon, color: AppColors.primary, size: 22),
        ),
        const SizedBox(width: 14),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(title, style: AppTextStyles.h4.copyWith(fontSize: 16, color: AppColors.black)),
              const SizedBox(height: 4),
              Text(description, style: AppTextStyles.bodyMedium.copyWith(color: AppColors.textSecondary)),
            ],
          ),
        ),
      ],
    );
  }
}