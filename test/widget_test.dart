import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

// Remplace 'futurelean_and_service' par le nom exact indiqué à la ligne 1 de ton pubspec.yaml si différent
import 'package:futurelean_and_service/core/widgets/site_footer.dart';
import 'package:futurelean_and_service/features/about/about_page.dart';
import 'package:futurelean_and_service/features/process/process_page.dart';
import 'package:futurelean_and_service/features/services/services_page.dart';

void main() {
  testWidgets('Le footer global affiche le nom de l agence', (tester) async {
    await tester.pumpWidget(
      const MaterialApp(
        home: Scaffold(body: SiteFooter()),
      ),
    );

    expect(find.text('FUTURELEARN AND SERVICES'), findsOneWidget);
  });

  testWidgets('La page Services affiche les offres et le footer', (tester) async {
    await tester.pumpWidget(
      const MaterialApp(
        home: ServicesPage(),
      ),
    );
    await tester.pumpAndSettle();

    expect(find.text('Visa Étudiant'), findsOneWidget);
    expect(find.text('Visa Travail'), findsOneWidget);
    expect(find.byType(SiteFooter), findsOneWidget);
  });

  testWidgets('La page Processus affiche les 5 etapes', (tester) async {
    await tester.pumpWidget(
      const MaterialApp(
        home: ProcessPage(),
      ),
    );
    await tester.pumpAndSettle();

    expect(find.text('01'), findsOneWidget);
    expect(find.text('Consultation initiale'), findsOneWidget);
    expect(find.text('05'), findsOneWidget);
  });

  testWidgets('La page A propos affiche les valeurs', (tester) async {
    await tester.pumpWidget(
      const MaterialApp(
        home: AboutPage(),
      ),
    );
    await tester.pumpAndSettle();

    expect(find.text('Professionnalisme'), findsOneWidget);
    expect(find.text('Transparence'), findsOneWidget);
  });
}
