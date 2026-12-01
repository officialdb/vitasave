import 'package:flutter/material.dart';
import 'package:vitasave/screens/splash_screen.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const ProviderScope(child: VitaSaveApp()));
}

class VitaSaveApp extends StatelessWidget {
  const VitaSaveApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      title: 'VitaSave',
      debugShowCheckedModeBanner: false,
      home: SplashScreen(),
    );
  }
}
