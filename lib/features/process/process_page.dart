import 'package:flutter_animate/flutter_animate.dart';
import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';

import '../../core/theme/app_colors.dart';
import '../../core/theme/app_text_styles.dart';
import '../../core/widgets/page_banner.dart';
import '../../core/widgets/site_footer.dart';

class ProcessPage extends StatelessWidget {
  const ProcessPage({super.key});

  @override
  Widget build(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    final isMobile = width < 800;

    final steps = [
      {
        'number': '01',
        'icon': Icons.chat_bubble_outline_rounded,
        'title': 'Consultation initiale',
        'description': 'Nous analysons votre situation, vos objectifs et déterminons ensemble le meilleur parcours d\'immigration.',
      },
      {
        'number': '02',
        'icon': Icons.fact_check_outlined,
        'title': 'Étude de faisabilité',
        'description': 'Nous évaluons vos chances de succès et vous présentons un plan clair avec les documents nécessaires et les délais.',
      },
      {
        'number': '03',
        'icon': Icons.folder_special_outlined,
        'title': 'Constitution du dossier',
        'description': 'Nous vous guidons dans la préparation de tous les documents et vérifions rigoureusement la conformité de votre dossier.',
      },
      {
        'number': '04',
        'icon': Icons.send_and_archive_outlined,
        'title': 'Dépôt et suivi',
        'description': 'Nous déposons le dossier auprès des autorités compétentes et assurons un suivi régulier jusqu\'à la décision.',
      },
      {
        'number': '05',
        'icon': Icons.flight_takeoff_rounded,
        'title': 'Décision & accompagnement final',
        'description': 'Une fois la décision obtenue, nous vous accompagnons dans les dernières démarches (voyage, installation, etc.).',
      },
    ];

    return Scaffold(
      backgroundColor: AppColors.background,
      body: SingleChildScrollView(
        child: Column(
          children: [
            const PageBanner(
              badge: 'Notre méthodologie',
              title: 'Comment ça marche ?',
              subtitle: 'Un accompagnement clair, transparent et structuré en 5 étapes pour sécuriser votre projet.',
            ),
            Padding(
              padding: EdgeInsets.symmetric(
                horizontal: isMobile ? 20 : 56,
                vertical: 48,
              ),
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 880),
                child: Column(
                  children: [
                    for (int i = 0; i < steps.length; i++)
                      _TimelineStepItem(
                            number: steps[i]['number'] as String,
                            icon: steps[i]['icon'] as IconData,
                            title: steps[i]['title'] as String,
                            description: steps[i]['description'] as String,
                            isLast: i == steps.length - 1,
                            isMobile: isMobile,
                          )
                          .animate()
                          .fadeIn(delay: (100 * i).ms, duration: 450.ms)
                          .slideX(begin: -0.06),
                    const SizedBox(height: 24),
                    // Encart d'action en fin de parcours
                    Container(
                      width: double.infinity,
                      padding: EdgeInsets.all(isMobile ? 24 : 32),
                      decoration: BoxDecoration(
                        gradient: const LinearGradient(
                          colors: [Color(0xFF070D19), Color(0xFF0D47A1)],
                        ),
                        borderRadius: BorderRadius.circular(20),
                        boxShadow: [
                          BoxShadow(
                            color: AppColors.primary.withValues(alpha: 0.2),
                            blurRadius: 20,
                            offset: const Offset(0, 8),
                          ),
                        ],
                      ),
                      child: Wrap(
                        alignment: WrapAlignment.spaceBetween,
                        crossAxisAlignment: WrapCrossAlignment.center,
                        spacing: 20,
                        runSpacing: 16,
                        children: [
                          Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                'Prêt pour l’étape 01 ?',
                                style: AppTextStyles.h3.copyWith(
                                  color: Colors.white,
                                  fontSize: 20,
                                  fontWeight: FontWeight.w700,
                                ),
                              ),
                              const SizedBox(height: 4),
                              Text(
                                'Planifiez votre consultation initiale avec notre équipe.',
                                style: AppTextStyles.bodyMedium.copyWith(
                                  color: Colors.white.withValues(alpha: 0.85),
                                ),
                              ),
                            ],
                          ),
                          ElevatedButton.icon(
                            onPressed: () => context.go('/contact'),
                            icon: const Icon(
                              Icons.arrow_forward_rounded,
                              size: 18,
                            ),
                            label: const Text(
                              'Commencer maintenant',
                              style: TextStyle(fontWeight: FontWeight.w700),
                            ),
                            style: ElevatedButton.styleFrom(
                              backgroundColor: AppColors.accent,
                              foregroundColor: AppColors.black,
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
                      ),
                    ).animate().fadeIn(delay: 500.ms, duration: 500.ms),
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
}

class _TimelineStepItem extends StatefulWidget {
  final String number;
  final IconData icon;
  final String title;
  final String description;
  final bool isLast;
  final bool isMobile;

  const _TimelineStepItem({
    required this.number,
    required this.icon,
    required this.title,
    required this.description,
    required this.isLast,
    required this.isMobile,
  });

  @override
  State<_TimelineStepItem> createState() => _TimelineStepItemState();
}

class _TimelineStepItemState extends State<_TimelineStepItem> {
  bool _isHovered = false;

  @override
  Widget build(BuildContext context) {
    return MouseRegion(
      onEnter: (_) => setState(() => _isHovered = true),
      onExit: (_) => setState(() => _isHovered = false),
      child: IntrinsicHeight(
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Colonne gauche : badge numéroté + ligne verticale dorée
            Column(
              children: [
                AnimatedContainer(
                  duration: const Duration(milliseconds: 220),
                  width: 52,
                  height: 52,
                  decoration: BoxDecoration(
                    color: _isHovered ? AppColors.primary : AppColors.accent,
                    borderRadius: BorderRadius.circular(15),
                    boxShadow: [
                      BoxShadow(
                        color: AppColors.accent.withValues(
                          alpha: _isHovered ? 0.45 : 0.25,
                        ),
                        blurRadius: 12,
                        offset: const Offset(0, 4),
                      ),
                    ],
                  ),
                  child: Center(
                    child: Text(
                      widget.number,
                      style: AppTextStyles.h4.copyWith(
                        color: _isHovered ? Colors.white : AppColors.black,
                        fontWeight: FontWeight.w800,
                        fontSize: 16,
                      ),
                    ),
                  ),
                ),
                if (!widget.isLast)
                  Expanded(
                    child: Container(
                      width: 3,
                      margin: const EdgeInsets.symmetric(vertical: 6),
                      decoration: BoxDecoration(
                        gradient: LinearGradient(
                          begin: Alignment.topCenter,
                          end: Alignment.bottomCenter,
                          colors: [
                            AppColors.accent,
                            AppColors.accent.withValues(alpha: 0.2),
                          ],
                        ),
                        borderRadius: BorderRadius.circular(2),
                      ),
                    ),
                  ),
              ],
            ),
            SizedBox(width: widget.isMobile ? 14 : 22),
            // Carte de contenu à droite
            Expanded(
              child: AnimatedContainer(
                duration: const Duration(milliseconds: 220),
                curve: Curves.easeOut,
                transform: Matrix4.translationValues(_isHovered ? 6 : 0, 0, 0),
                margin: EdgeInsets.only(bottom: widget.isLast ? 0 : 20),
                padding: EdgeInsets.all(widget.isMobile ? 18 : 24),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(18),
                  border: Border.all(
                    color: _isHovered ? AppColors.accent : Colors.grey.shade200,
                    width: _isHovered ? 1.5 : 1,
                  ),
                  boxShadow: [
                    BoxShadow(
                      color: AppColors.primary.withValues(
                        alpha: _isHovered ? 0.12 : 0.05,
                      ),
                      blurRadius: _isHovered ? 20 : 12,
                      offset: const Offset(0, 6),
                    ),
                  ],
                ),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            widget.title,
                            style: AppTextStyles.h4.copyWith(
                              fontSize: 17,
                              color: AppColors.black,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                          const SizedBox(height: 8),
                          Text(
                            widget.description,
                            style: AppTextStyles.bodyMedium.copyWith(
                              color: AppColors.textSecondary,
                              height: 1.55,
                            ),
                          ),
                        ],
                      ),
                    ),
                    if (!widget.isMobile) ...[
                      const SizedBox(width: 16),
                      Container(
                        padding: const EdgeInsets.all(10),
                        decoration: BoxDecoration(
                          color: AppColors.primary.withValues(alpha: 0.07),
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: Icon(
                          widget.icon,
                          color: AppColors.primary,
                          size: 22,
                        ),
                      ),
                    ],
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
