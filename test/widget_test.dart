import 'package:flutter_test/flutter_test.dart';

import 'package:vitasave/main.dart';

void main() {
  testWidgets('VitaSave app smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const VitaSaveApp());

    expect(find.text('VitaSave'), findsOneWidget);
  });
}
