import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../core/theme/app_colors.dart';
import '../../core/theme/app_text_styles.dart';

class ProcessPage extends StatelessWidget {
  const ProcessPage({super.key});

  @override
  Widget build(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    final isMobile = width < 800;

    final steps = [
      {'number': '01', 'title': 'Consultation initiale', 'description': 'Nous analysons votre situation, vos objectifs et déterminons ensemble le meilleur parcours d\'immigration.'},
      {'number': '02', 'title': 'Étude de faisabilité', 'description': 'Nous évaluons vos chances de succès et vous présentons un plan clair avec les documents nécessaires et les délais.'},
      {'number': '03', 'title': 'Constitution du dossier', 'description': 'Nous vous guidons dans la préparation de tous les documents et vérifions la conformité de votre dossier.'},
      {'number': '04', 'title': 'Dépôt et suivi', 'description': 'Nous déposons le dossier auprès des autorités compétentes et assurons un suivi régulier jusqu\'à la décision.'},
      {'number': '05', 'title': 'Décision & accompagnement final', 'description': 'Une fois la décision obtenue, nous vous accompagnons dans les dernières démarches (voyage, installation, etc.).'},
    ];

    return Scaffold(
      backgroundColor: AppColors.background,
      body: SingleChildScrollView(
        child: Column(
          children: [
            _buildHeader(context, isMobile, 'Notre Processus'),

            Padding(
              padding: EdgeInsets.symmetric(
                horizontal: isMobile ? 20 : 48,
                vertical: 40,
              ),
              child: Column(
                children: [
                  Text(
                    'Comment ça marche ?',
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
                    'Un accompagnement clair et structuré en 5 étapes.',
                    style: AppTextStyles.bodyLarge.copyWith(color: AppColors.textSecondary),
                    textAlign: TextAlign.center,
                  ),
                  const SizedBox(height: 40),

                  ...steps.map((step) => Padding(
                    padding: const EdgeInsets.only(bottom: 18),
                    child: _stepCard(
                      number: step['number'] as String,
                      title: step['title'] as String,
                      description: step['description'] as String,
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

  Widget _stepCard({required String number, required String title, required String description}) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(22),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: Colors.grey.shade100),
        boxShadow: [
          BoxShadow(color: AppColors.primary.withValues(alpha: 0.05), blurRadius: 12, offset: const Offset(0, 4)),
        ],
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 52,
            height: 52,
            decoration: BoxDecoration(
              color: AppColors.accent,
              borderRadius: BorderRadius.circular(14),
            ),
            child: Center(
              child: Text(
                number,
                style: AppTextStyles.h4.copyWith(color: AppColors.black, fontWeight: FontWeight.w800, fontSize: 16),
              ),
            ),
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