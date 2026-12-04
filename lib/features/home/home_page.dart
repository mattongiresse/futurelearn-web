import 'package:material_ui/material_ui.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../core/theme/app_colors.dart';
import '../../core/theme/app_text_styles.dart';
import '../../core/constants/app_constants.dart';

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    final isMobile = width < 900;

    return Scaffold(
      backgroundColor: AppColors.background,
      body: SingleChildScrollView(
        child: Column(
          children: [
           // _buildHeader(context, isMobile),
            _buildHero(context, isMobile),
            _buildCountries(context, isMobile),
            _buildWhyUs(context, isMobile),
            _buildCta(context, isMobile),
            _buildFooter(context, isMobile),
          ],
        ),
      ),
    );
  }

  // ==================== HEADER ====================
  /*Widget _buildHeader(BuildContext context, bool isMobile) {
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
          Row(
            children: [
              Container(
                width: 36,
                height: 36,
                decoration: BoxDecoration(
                  color: AppColors.accent,
                  borderRadius: BorderRadius.circular(10),
                ),
                child: const Icon(Icons.public, color: AppColors.black, size: 20),
              ),
              const SizedBox(width: 10),
              Text(
                'FUTURELEAN',
                style: AppTextStyles.h4.copyWith(
                  color: Colors.white,
                  fontSize: isMobile ? 15 : 17,
                  letterSpacing: 0.8,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ],
          ),

          const Spacer(),

          // Menu Desktop — boutons en forme de pilule
          if (!isMobile) ...[
            _navPill(context, 'Accueil', '/', isActive: true),
            const SizedBox(width: 8),
            _navPill(context, 'À propos', '/about'),
            const SizedBox(width: 8),
            _navPill(context, 'Services', '/services'),
            const SizedBox(width: 8),
            _navPill(context, 'Processus', '/process'),
            const SizedBox(width: 8),
            _navPill(context, 'Contact', '/contact'),
            const SizedBox(width: 16),
            // Bouton CTA jaune
            ElevatedButton(
              onPressed: () => context.go('/contact'),
              style: ElevatedButton.styleFrom(
                backgroundColor: AppColors.accent,
                foregroundColor: AppColors.black,
                padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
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
          ] else
            IconButton(
              onPressed: () {},
              icon: const Icon(Icons.menu_rounded, color: Colors.white, size: 28),
            ),
        ],
      ),
    );
  }*/

  // Bouton de navigation en forme de pilule
  Widget _navPill(BuildContext context, String title, String route, {bool isActive = false}) {
    return Material(
      color: isActive ? AppColors.accent.withValues(alpha: 0.2) : Colors.transparent,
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
              color: isActive ? AppColors.accent : Colors.white.withValues(alpha: 0.9),
              fontWeight: isActive ? FontWeight.w700 : FontWeight.w500,
              fontSize: 14,
            ),
          ),
        ),
      ),
    );
  }

  // ==================== HERO ====================
  Widget _buildHero(BuildContext context, bool isMobile) {
    return Container(
      width: double.infinity,
      padding: EdgeInsets.symmetric(
        horizontal: isMobile ? 24 : 56,
        vertical: isMobile ? 50 : 90,
      ),
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [
            Color(0xFF0A0A0A),
            Color(0xFF0D47A1),
            Color(0xFF1565C0),
          ],
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Badge jaune
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 7),
            decoration: BoxDecoration(
              color: AppColors.accent.withValues(alpha: 0.15),
              borderRadius: BorderRadius.circular(30),
              border: Border.all(color: AppColors.accent.withValues(alpha: 0.5)),
            ),
            child: Text(
              'Agence d\'immigration de confiance',
              style: TextStyle(
                color: AppColors.accent,
                fontWeight: FontWeight.w600,
                fontSize: 13,
              ),
            ),
          ).animate().fadeIn(duration: 500.ms).slideY(begin: -0.2),

          const SizedBox(height: 28),

          Text(
            'Réalisez votre projet\nd\'immigration en toute\nsérénité',
            style: AppTextStyles.h1.copyWith(
              color: Colors.white,
              fontSize: isMobile ? 30 : 48,
              height: 1.15,
              fontWeight: FontWeight.w800,
            ),
          ).animate().fadeIn(delay: 100.ms, duration: 600.ms).slideY(begin: 0.12),

          const SizedBox(height: 22),

          SizedBox(
            width: isMobile ? double.infinity : 500,
            child: Text(
              'Nous accompagnons étudiants, travailleurs et familles dans toutes leurs démarches d\'immigration avec professionnalisme, transparence et un suivi personnalisé.',
              style: AppTextStyles.bodyLarge.copyWith(
                color: Colors.white.withValues(alpha: 0.85),
                fontSize: isMobile ? 15 : 17,
                height: 1.6,
              ),
            ),
          ).animate().fadeIn(delay: 200.ms, duration: 600.ms),

          const SizedBox(height: 36),

          Wrap(
            spacing: 14,
            runSpacing: 12,
            children: [
              // Bouton principal jaune (forme pilule)
              ElevatedButton(
                onPressed: () => context.go('/contact'),
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppColors.accent,
                  foregroundColor: AppColors.black,
                  padding: EdgeInsets.symmetric(
                    horizontal: isMobile ? 26 : 32,
                    vertical: 16,
                  ),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(30),
                  ),
                  elevation: 0,
                ),
                child: const Text(
                  'Demander une consultation',
                  style: TextStyle(fontWeight: FontWeight.w700, fontSize: 15),
                ),
              ),
              // Bouton secondaire
              OutlinedButton(
                onPressed: () => context.go('/services'),
                style: OutlinedButton.styleFrom(
                  foregroundColor: Colors.white,
                  side: BorderSide(color: Colors.white.withValues(alpha: 0.5), width: 1.5),
                  padding: EdgeInsets.symmetric(
                    horizontal: isMobile ? 26 : 32,
                    vertical: 16,
                  ),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(30),
                  ),
                ),
                child: const Text(
                  'Découvrir nos services',
                  style: TextStyle(fontWeight: FontWeight.w500, fontSize: 15),
                ),
              ),
            ],
          ).animate().fadeIn(delay: 300.ms, duration: 600.ms).slideY(begin: 0.1),
        ],
      ),
    );
  }

    // ==================== SERVICES ====================
  
  // ==================== NOS PAYS ====================
  Widget _buildCountries(BuildContext context, bool isMobile) {
    return Container(
      width: double.infinity,
      decoration: const BoxDecoration(
        image: DecorationImage(
          image: AssetImage('assets/images/voyage_bg.png'),
          fit: BoxFit.cover,
        ),
      ),
      child: Container(
        color: Colors.black.withValues(alpha: 0.55),
        padding: EdgeInsets.symmetric(
          horizontal: isMobile ? 20 : 40,
          vertical: isMobile ? 50 : 80,
        ),
        child: Column(
          children: [
            Text(
              'Nos pays de destination',
              style: AppTextStyles.h2.copyWith(
                fontSize: isMobile ? 26 : 32,
                color: Colors.white,
              ),
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 8),
            Container(
              width: 60,
              height: 4,
              decoration: BoxDecoration(
                color: AppColors.accent,
                borderRadius: BorderRadius.circular(2),
              ),
            ),
            const SizedBox(height: 12),
            Text(
              'Explorez les destinations qui peuvent accueillir votre projet.',
              style: AppTextStyles.bodyLarge.copyWith(
                color: Colors.white.withValues(alpha: 0.9),
              ),
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 35),
            const CountriesMarquee(),
          ],
        ),
      ),
    );
  }

  // ==================== WHY US ====================
  Widget _buildWhyUs(BuildContext context, bool isMobile) {
    final items = [
      {'icon': Icons.verified_rounded, 'title': 'Expertise reconnue', 'desc': 'Une équipe expérimentée dans les procédures d\'immigration.'},
      {'icon': Icons.support_agent_rounded, 'title': 'Suivi personnalisé', 'desc': 'Un accompagnement individuel à chaque étape de votre dossier.'},
      {'icon': Icons.visibility_rounded, 'title': 'Transparence totale', 'desc': 'Des informations claires et des tarifs sans surprise.'},
    ];

    return Container(
      width: double.infinity,
      padding: EdgeInsets.symmetric(
        horizontal: isMobile ? 20 : 40,
        vertical: isMobile ? 50 : 80,
      ),
      color: Colors.white,
      child: Column(
        children: [
          Text(
            'Pourquoi nous choisir ?',
            style: AppTextStyles.h2.copyWith(
              fontSize: isMobile ? 26 : 32,
              color: AppColors.black,
            ),
          ),
          const SizedBox(height: 8),
          Container(
            width: 60,
            height: 4,
            decoration: BoxDecoration(
              color: AppColors.accent,
              borderRadius: BorderRadius.circular(2),
            ),
          ),
          const SizedBox(height: 44),
          isMobile
              ? Column(
                  children: items.map((e) => Padding(
                    padding: const EdgeInsets.only(bottom: 28),
                    child: _whyItem(icon: e['icon'] as IconData, title: e['title'] as String, desc: e['desc'] as String),
                  )).toList(),
                )
              : Row(
                  children: items.map((e) => Expanded(
                    child: Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 12),
                      child: _whyItem(icon: e['icon'] as IconData, title: e['title'] as String, desc: e['desc'] as String),
                    ),
                  )).toList(),
                ),
        ],
      ),
    );
  }

  Widget _whyItem({required IconData icon, required String title, required String desc}) {
    return Column(
      children: [
        Container(
          width: 62,
          height: 62,
          decoration: BoxDecoration(
            color: AppColors.accent.withValues(alpha: 0.15),
            shape: BoxShape.circle,
          ),
          child: Icon(icon, color: AppColors.primary, size: 28),
        ),
        const SizedBox(height: 16),
        Text(title, style: AppTextStyles.h4.copyWith(color: AppColors.black), textAlign: TextAlign.center),
        const SizedBox(height: 8),
        Text(desc, style: AppTextStyles.bodyMedium.copyWith(color: AppColors.textSecondary), textAlign: TextAlign.center),
      ],
    );
  }

  // ==================== CTA ====================
  Widget _buildCta(BuildContext context, bool isMobile) {
    return Container(
      width: double.infinity,
      margin: EdgeInsets.symmetric(horizontal: isMobile ? 20 : 40, vertical: 20),
      padding: EdgeInsets.symmetric(horizontal: isMobile ? 28 : 48, vertical: isMobile ? 36 : 48),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: [Color(0xFF0A0A0A), Color(0xFF0D47A1)],
        ),
        borderRadius: BorderRadius.circular(20),
        boxShadow: [
          BoxShadow(
            color: AppColors.primary.withValues(alpha: 0.25),
            blurRadius: 24,
            offset: const Offset(0, 10),
          ),
        ],
      ),
      child: Column(
        children: [
          Text(
            'Prêt à démarrer votre projet ?',
            style: AppTextStyles.h2.copyWith(color: Colors.white, fontSize: isMobile ? 22 : 28),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 12),
          Text(
            'Contactez-nous dès aujourd\'hui pour une première consultation.',
            style: AppTextStyles.bodyLarge.copyWith(color: Colors.white.withValues(alpha: 0.85)),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 24),
          ElevatedButton(
            onPressed: () => context.go('/contact'),
            style: ElevatedButton.styleFrom(
              backgroundColor: AppColors.accent,
              foregroundColor: AppColors.black,
              padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(30)),
              elevation: 0,
            ),
            child: const Text(
              'Prendre contact',
              style: TextStyle(fontWeight: FontWeight.w700, fontSize: 15),
            ),
          ),
        ],
      ),
    );
  }

  // ==================== FOOTER ====================
  Widget _buildFooter(BuildContext context, bool isMobile) {
    return Container(
      width: double.infinity,
      padding: EdgeInsets.symmetric(horizontal: isMobile ? 24 : 40, vertical: 36),
      color: AppColors.black,
      child: Column(
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Container(
                width: 30,
                height: 30,
                decoration: BoxDecoration(
                  color: AppColors.accent,
                  borderRadius: BorderRadius.circular(8),
                ),
                child: const Icon(Icons.public, color: AppColors.black, size: 16),
              ),
              const SizedBox(width: 10),
              Text(
                AppConstants.appName,
                style: AppTextStyles.h4.copyWith(color: Colors.white, fontSize: 15),
              ),
            ],
          ),
          const SizedBox(height: 10),
          Text(
            AppConstants.tagline,
            style: AppTextStyles.bodyMedium.copyWith(color: Colors.white.withValues(alpha: 0.6)),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 24),
          Divider(color: Colors.white.withValues(alpha: 0.1)),
          const SizedBox(height: 16),
          Text(
            '© ${DateTime.now().year} FUTURELEAN AND SERVICE. Tous droits réservés.',
            style: AppTextStyles.bodySmall.copyWith(color: Colors.white.withValues(alpha: 0.4)),
          ),
        ],
      ),
    );
  }
}


class CountriesMarquee extends StatefulWidget {
  const CountriesMarquee({super.key});

  @override
  State<CountriesMarquee> createState() =>
      _CountriesMarqueeState();
}

class _CountriesMarqueeState extends State<CountriesMarquee>
    with SingleTickerProviderStateMixin {

  late final AnimationController _controller;

  static const double cardWidth = 160;
  static const double gap = 24;

  static const List<Map<String, String>> countries = [
    {'name': 'Canada', 'code': 'ca'},
    {'name': 'Allemagne', 'code': 'de'},
    {'name': 'France', 'code': 'fr'},
    {'name': 'Turquie', 'code': 'tr'},
    {'name': 'Luxembourg', 'code': 'lu'},
    {'name': 'Royaume-Uni', 'code': 'gb'},
    {'name': 'Suisse', 'code': 'ch'},
    {'name': 'Chine', 'code': 'cn'},
  ];

  double get sequenceWidth =>
      countries.length * (cardWidth + gap);

  @override
  void initState() {
    super.initState();

    _controller = AnimationController(
      vsync: this,
      duration: const Duration(seconds: 35),
    )..repeat();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  Widget countryCard(Map<String, String> country) {
    return Container(
      width: cardWidth,
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(18),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.15),
            blurRadius: 15,
            offset: const Offset(0, 6),
          ),
        ],
      ),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          ClipRRect(
            borderRadius: BorderRadius.circular(8),
            child: Image.network(
              'https://flagcdn.com/w320/${country['code']}.png',
              width: 90,
              height: 60,
              fit: BoxFit.cover,
              errorBuilder: (context, error, stackTrace) {
                return const SizedBox(
                  width: 100,
                  height: 65,
                  child: Icon(Icons.flag, size: 35),
                );
              },
            ),
          ),
          const SizedBox(height: 15),
          Text(
            country['name']!,
            textAlign: TextAlign.center,
            style: AppTextStyles.h4.copyWith(
              fontSize: 16,
              color: AppColors.black,
            ),
          ),
        ],
      ),
    );
  }

  
@override
Widget build(BuildContext context) {
  return ClipRect(
    child: SizedBox(
      height: 160,
      width: double.infinity,
      child: LayoutBuilder(
        builder: (context, constraints) {
          return Stack(
            clipBehavior: Clip.hardEdge,
            children: [
              AnimatedBuilder(
                animation: _controller,
                builder: (context, child) {
                  final offset =
                      -sequenceWidth +
                      (_controller.value * sequenceWidth);

                  return Positioned(
                    left: offset,
                    top: 0,
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        for (final country in countries) ...[
                          countryCard(country),
                          const SizedBox(width: gap),
                        ],
                        for (final country in countries) ...[
                          countryCard(country),
                          const SizedBox(width: gap),
                        ],
                      ],
                    ),
                  );
                },
              ),
            ],
          );
        },
      ),
    ),
  );
}
}