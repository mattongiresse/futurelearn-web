import 'package:flutter_animate/flutter_animate.dart';
import 'package:material_ui/material_ui.dart';

import '../theme/app_colors.dart';
import '../theme/app_text_styles.dart';

class PageBanner extends StatelessWidget {
  final String badge;
  final String title;
  final String subtitle;

  const PageBanner({
    super.key,
    required this.badge,
    required this.title,
    required this.subtitle,
  });

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).size.width < 800;

    return Container(
      width: double.infinity,
      decoration: const BoxDecoration(
        color: Color(0xFF070D19),
        image: DecorationImage(
          // Remplacez par le nom exact de votre nouvelle image de fond si différent
          image: AssetImage('assets/images/voyage_bg.png'),
          fit: BoxFit.cover,
        ),
      ),
      child: Container(
        padding: EdgeInsets.symmetric(
          horizontal: isMobile ? 24 : 56,
          vertical: isMobile ? 42 : 64,
        ),
        decoration: BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.centerLeft,
            end: Alignment.centerRight,
            colors: [
              const Color(0xFF070D19).withValues(alpha: 0.88),
              const Color(0xFF0D254C).withValues(alpha: 0.65),
            ],
          ),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
              decoration: BoxDecoration(
                color: AppColors.accent.withValues(alpha: 0.15),
                borderRadius: BorderRadius.circular(30),
                border: Border.all(
                  color: AppColors.accent.withValues(alpha: 0.55),
                ),
              ),
              child: Text(
                badge,
                style: TextStyle(
                  color: AppColors.accent,
                  fontWeight: FontWeight.w600,
                  fontSize: 12.5,
                  decoration: TextDecoration.none,
                ),
              ),
            ).animate().fadeIn(duration: 400.ms).slideY(begin: -0.2),
            const SizedBox(height: 16),
            Text(
                  title,
                  style: AppTextStyles.h1.copyWith(
                    color: Colors.white,
                    fontSize: isMobile ? 26 : 38,
                    fontWeight: FontWeight.w800,
                    decoration: TextDecoration.none,
                  ),
                )
                .animate()
                .fadeIn(delay: 100.ms, duration: 500.ms)
                .slideY(begin: 0.12),
            const SizedBox(height: 10),
            SizedBox(
              width: isMobile ? double.infinity : 620,
              child: Text(
                subtitle,
                style: AppTextStyles.bodyLarge.copyWith(
                  color: Colors.white.withValues(alpha: 0.85),
                  fontSize: isMobile ? 14.5 : 16.5,
                  height: 1.5,
                  decoration: TextDecoration.none,
                ),
              ),
            ).animate().fadeIn(delay: 200.ms, duration: 500.ms),
          ],
        ),
      ),
    );
  }
}
