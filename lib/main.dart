
import 'package:material_ui/material_ui.dart';
import 'package:firebase_core/firebase_core.dart';
import 'package:firebase_app_check/firebase_app_check.dart';

import 'core/theme/app_theme.dart';
import 'routing/app_router.dart';
import 'firebase_options.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await Firebase.initializeApp(
    options: DefaultFirebaseOptions.currentPlatform,
  );

  await FirebaseAppCheck.instance.activate(
    providerWeb: ReCaptchaEnterpriseProvider(
      '6LdlHz0uAAAAAMmqcDxlsAlka7ezGOSNy9x-ppvUX',
    ),
  );

  runApp(const FutureleanApp());
}

class FutureleanApp extends StatelessWidget {
  const FutureleanApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp.router(
      title: 'FUTURELEARN AND SERVICE',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,

      locale: const Locale('fr'),

      localizationsDelegates:
          GlobalMaterialLocalizations.delegates,

      supportedLocales: const [
        Locale('fr'),
        Locale('en'),
      ],

      builder: (context, child) {
        return MaterialUiCompatibilityBridge(
          child: child!,
        );
      },

      routerConfig: AppRouter.router,
    );
  }
}
