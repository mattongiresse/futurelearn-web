import 'package:material_ui/material_ui.dart';
import 'package:go_router/go_router.dart';

import '../theme/app_colors.dart';
import '../theme/app_text_styles.dart';

/// Barre de navigation partagée (identique à celle de la page d'accueil).
/// [currentRoute] indique la page active : '/', '/about', '/services',
/// '/process' ou '/contact'.
class SiteHeader extends StatelessWidget {
  final String currentRoute;
  const SiteHeader({super.key, required this.currentRoute});

  static const List<Map<String, String>> _items = [
    {'title': 'Accueil', 'route': '/'},
    {'title': 'À propos', 'route': '/about'},
    {'title': 'Services', 'route': '/services'},
    {'title': 'Processus', 'route': '/process'},
    {'title': 'Contact', 'route': '/contact'},
  ];

  @override
  Widget build(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    final isMobile = width < 900;

    return Container(
      width: double.infinity,
      padding: EdgeInsets.symmetric(
        horizontal: isMobile ? 16 : 40,
        vertical: 14,
      ),
      decoration: BoxDecoration(
        color: AppColors.black,
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.25),
            blurRadius: 16,
            offset: const Offset(0, 4),
          ),
        ],
      ),
      child: Row(
        children: [
          // Logo
          MouseRegion(
            cursor: SystemMouseCursors.click,
            child: GestureDetector(
              onTap: () => context.go('/'),
              child: Row(
                children: [
                  Container(
                    width: 40,
                    height: 40,
                    padding: const EdgeInsets.all(3),
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: ClipRRect(
                      borderRadius: BorderRadius.circular(7),
                      child: Image.asset(
                        'assets/images/logo.png',
                        fit: BoxFit.contain,
                      ),
                    ),
                  ),
                  const SizedBox(width: 10),
                  Text(
                    'FUTURELEARN',
                    style: AppTextStyles.h4.copyWith(
                      color: Colors.white,
                      fontSize: isMobile ? 15 : 17,
                      letterSpacing: 0.8,
                      fontWeight: FontWeight.w700,
                      decoration: TextDecoration.none,
                    ),
                  ),
                ],
              ),
            ),
          ),

          const Spacer(),

          if (!isMobile) ...[
            for (final item in _items) ...[
              _navPill(
                context,
                item['title']!,
                item['route']!,
                isActive: currentRoute == item['route'],
              ),
              const SizedBox(width: 8),
            ],
            if (currentRoute != '/contact') ...[
              const SizedBox(width: 8),
              ElevatedButton(
                onPressed: () => context.go('/contact'),
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppColors.accent,
                  foregroundColor: AppColors.black,
                  padding: const EdgeInsets.symmetric(
                    horizontal: 20,
                    vertical: 12,
                  ),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(30),
                  ),
                  elevation: 0,
                ),
                child: const Text(
                  'Consultation',
                  style: TextStyle(fontWeight: FontWeight.w700, fontSize: 14),
                ),
              ),
            ],
          ] else
            // Mobile : le menu burger ouvre la liste des pages
            PopupMenuButton<String>(
              icon: const Icon(
                Icons.menu_rounded,
                color: Colors.white,
                size: 28,
              ),
              color: AppColors.black,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(14),
              ),
              onSelected: (route) {
                if (route != currentRoute) context.go(route);
              },
              itemBuilder: (context) => [
                for (final item in _items)
                  PopupMenuItem<String>(
                    value: item['route']!,
                    child: Text(
                      item['title']!,
                      style: TextStyle(
                        color: currentRoute == item['route']
                            ? AppColors.accent
                            : Colors.white.withValues(alpha: 0.9),
                        fontWeight: currentRoute == item['route']
                            ? FontWeight.w700
                            : FontWeight.w500,
                      ),
                    ),
                  ),
              ],
            ),
        ],
      ),
    );
  }

  // Bouton de navigation en forme de pilule (même style que la Home)
  Widget _navPill(
    BuildContext context,
    String title,
    String route, {
    bool isActive = false,
  }) {
    return Material(
      color: isActive
          ? AppColors.accent.withValues(alpha: 0.2)
          : Colors.transparent,
      borderRadius: BorderRadius.circular(30),
      child: InkWell(
        onTap: () => context.go(route),
        borderRadius: BorderRadius.circular(30),
        hoverColor: AppColors.accent.withValues(alpha: 0.15),
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(30),
            border: isActive
                ? Border.all(color: AppColors.accent, width: 1.5)
                : Border.all(color: Colors.transparent),
          ),
          child: Text(
            title,
            style: TextStyle(
              color: isActive
                  ? AppColors.accent
                  : Colors.white.withValues(alpha: 0.9),
              fontWeight: isActive ? FontWeight.w700 : FontWeight.w500,
              fontSize: 14,
            ),
          ),
        ),
      ),
    );
  }
}
