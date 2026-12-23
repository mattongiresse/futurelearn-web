import 'package:flutter_animate/flutter_animate.dart';
import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';

import '../../core/theme/app_colors.dart';
import '../../core/theme/app_text_styles.dart';
import '../../core/widgets/page_banner.dart';
import '../../core/widgets/site_footer.dart';

class ServicesPage extends StatelessWidget {
  const ServicesPage({super.key});

  @override
  Widget build(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    final isMobile = width < 800;

    final services = [
      {
        'icon': Icons.school_rounded,
        'title': 'Visa Étudiant',
        'description': 'Choix de l\'établissement, constitution du dossier, lettre de motivation, preuves financières et suivi jusqu\'à l\'obtention du visa.',
      },
      {
        'icon': Icons.work_rounded,
        'title': 'Visa Travail',
        'description': 'Accompagnement pour les offres d\'emploi, contrat de travail, autorisations et dépôt du dossier auprès des autorités compétentes.',
      },
      {
        'icon': Icons.family_restroom_rounded,
        'title': 'Regroupement Familial',
        'description': 'Aide complète pour réunir votre famille : constitution du dossier, documents requis, suivi administratif et conseils personnalisés.',
      },
      {
        'icon': Icons.flight_takeoff_rounded,
        'title': 'Immigration Permanente',
        'description': 'Étude de votre profil, choix du programme adapté, préparation rigoureuse du dossier et accompagnement jusqu\'à la décision finale.',
      },
      {
        'icon': Icons.description_rounded,
        'title': 'Assistance Administrative',
        'description': 'Aide à la rédaction de documents officiels, vérification de dossiers, traduction et préparation intensive aux entretiens.',
      },
      {
        'icon': Icons.support_agent_rounded,
        'title': 'Conseil & Orientation',
        'description': 'Séance de conseil personnalisée pour évaluer votre projet et définir la meilleure stratégie d\'immigration.',
      },
      {
        'icon': Icons.workspace_premium_rounded,
        'title': 'Formations',
        'description': 'Programmes d\'apprentissage et préparation linguistique ou professionnelle pour réussir pleinement votre intégration.',
      },
    ];

    return Scaffold(
      backgroundColor: AppColors.background,
      body: SingleChildScrollView(
        child: Column(
          children: [
            const PageBanner(
              badge: 'Nos expertises',
              title: 'Des solutions adaptées à votre projet',
              subtitle: 'Un accompagnement complet, transparent et personnalisé pour chaque type de démarche d\'immigration.',
            ),
            Padding(
              padding: EdgeInsets.symmetric(
                horizontal: isMobile ? 20 : 56,
                vertical: 48,
              ),
              child: LayoutBuilder(
                builder: (context, constraints) {
                  int columns = 1;
                  if (constraints.maxWidth >= 1100) {
                    columns = 3;
                  } else if (constraints.maxWidth >= 700) {
                    columns = 2;
                  }

                  const spacing = 22.0;
                  final cardWidth =
                      (constraints.maxWidth - (spacing * (columns - 1))) /
                      columns;

                  return Wrap(
                    spacing: spacing,
                    runSpacing: spacing,
                    children: List.generate(services.length, (index) {
                      final s = services[index];
                      return SizedBox(
                        width: cardWidth,
                        child:
                            _AnimatedServiceCard(
                                  icon: s['icon'] as IconData,
                                  title: s['title'] as String,
                                  description: s['description'] as String,
                                )
                                .animate()
                                .fadeIn(
                                  delay: (80 * index).ms,
                                  duration: 450.ms,
                                )
                                .slideY(begin: 0.12),
                      );
                    }),
                  );
                },
              ),
            ),
            const SiteFooter(),
          ],
        ),
      ),
    );
  }
}

class _AnimatedServiceCard extends StatefulWidget {
  final IconData icon;
  final String title;
  final String description;

  const _AnimatedServiceCard({
    required this.icon,
    required this.title,
    required this.description,
  });

  @override
  State<_AnimatedServiceCard> createState() => _AnimatedServiceCardState();
}

class _AnimatedServiceCardState extends State<_AnimatedServiceCard> {
  bool _isHovered = false;

  @override
  Widget build(BuildContext context) {
    return MouseRegion(
      onEnter: (_) => setState(() => _isHovered = true),
      onExit: (_) => setState(() => _isHovered = false),
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 220),
        curve: Curves.easeOut,
        transform: Matrix4.translationValues(0, _isHovered ? -6 : 0, 0),
        padding: const EdgeInsets.all(26),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(18),
          border: Border.all(
            color: _isHovered ? AppColors.accent : Colors.grey.shade200,
            width: _isHovered ? 1.6 : 1,
          ),
          boxShadow: [
            BoxShadow(
              color: AppColors.primary.withValues(
                alpha: _isHovered ? 0.14 : 0.05,
              ),
              blurRadius: _isHovered ? 24 : 14,
              offset: Offset(0, _isHovered ? 10 : 5),
            ),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              width: 52,
              height: 52,
              decoration: BoxDecoration(
                color: _isHovered
                    ? AppColors.accent
                    : AppColors.accent.withValues(alpha: 0.18),
                borderRadius: BorderRadius.circular(14),
              ),
              child: Icon(
                widget.icon,
                color: _isHovered ? AppColors.black : AppColors.primary,
                size: 26,
              ),
            ),
            const SizedBox(height: 18),
            Text(
              widget.title,
              style: AppTextStyles.h4.copyWith(
                fontSize: 18,
                color: AppColors.black,
                fontWeight: FontWeight.w700,
              ),
            ),
            const SizedBox(height: 10),
            Text(
              widget.description,
              style: AppTextStyles.bodyMedium.copyWith(
                color: AppColors.textSecondary,
                height: 1.55,
              ),
            ),
            const SizedBox(height: 20),
            InkWell(
              onTap: () => context.go('/contact'),
              borderRadius: BorderRadius.circular(8),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text(
                    'Démarrer ce projet',
                    style: TextStyle(
                      color: AppColors.primary,
                      fontWeight: FontWeight.w700,
                      fontSize: 13.5,
                    ),
                  ),
                  const SizedBox(width: 6),
                  Icon(
                    Icons.arrow_forward_rounded,
                    size: 16,
                    color: AppColors.primary,
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
