import 'package:flutter/material.dart';
import 'models/mushroom_model.dart';
import 'services/classifier_service.dart';
import 'services/storage_service.dart';
import 'screens/home_screen.dart';
import 'screens/scan_screen.dart';
import 'screens/processing_screen.dart';
import 'screens/result_screen.dart';
import 'screens/history_screen.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const MushroomAIApp());
}

class MushroomAIApp extends StatelessWidget {
  const MushroomAIApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Mushroom AI',
      debugShowCheckedModeBanner: false,
      themeMode: ThemeMode.dark, // Default to Dark Theme as requested
      darkTheme: ThemeData(
        brightness: Brightness.dark,
        primarySwatch: Colors.purple,
        scaffoldBackgroundColor: const Color(0xFF070509),
        useMaterial3: true, // Uses Material 3 guidelines
        fontFamily: 'sans-serif',
      ),
      home: const MainTabContainer(),
    );
  }
}

class MainTabContainer extends StatefulWidget {
  const MainTabContainer({Key? key}) : super(key: key);

  @override
  State<MainTabContainer> createState() => _MainTabContainerState();
}

class _MainTabContainerState extends State<MainTabContainer> {
  int _currentIndex = 0;
  String _scanningStage = 'idle'; // 'idle', 'camera', 'processing', 'result', 'history-detail'
  
  String _activeCapturedImage = '';
  ScanResult? _activeScanResult;
  List<ScanResult> _history = [];

  final ClassifierService _classifier = ClassifierService();
  final StorageService _storage = StorageService();

  @override
  void initState() {
    super.initState();
    _loadHistoryDisk();
  }

  // Load history records from SharedPreferences
  Future<void> _loadHistoryDisk() async {
    final list = await _storage.loadHistory();
    setState(() {
      _history = list;
    });
  }

  // Handle active camera scanning and processing sequences
  Future<void> _handleProcessMushroom(String path, {String? presetId}) async {
    setState(() {
      _activeCapturedImage = path;
      _scanningStage = 'processing';
    });

    try {
      final predictions = await _classifier.classifyImage(path, presetId: presetId);
      final primary = predictions.first;

      final result = ScanResult(
        id: 'scan_${DateTime.now().millisecondsSinceEpoch}_${path.hashCode}',
        timestamp: DateTime.now().millisecondsSinceEpoch,
        imagePath: path,
        predictions: predictions,
        primaryMushroom: primary,
      );

      final updated = await _storage.saveHistory(result);
      setState(() {
        _history = updated;
        _activeScanResult = result;
        _scanningStage = 'result';
      });
    } catch (e) {
      print('Inference fault: $e');
      setState(() {
        _scanningStage = 'idle';
      });
    }
  }

  // Delete matching history log
  Future<void> _handleDeleteItem(String id) async {
    final updated = await _storage.deleteHistoryItem(id);
    setState(() {
      _history = updated;
      if (_activeScanResult?.id == id) {
        _activeScanResult = null;
        _scanningStage = 'idle';
      }
    });
  }

  // Destroy all records from preferences
  Future<void> _handleClearAll() async {
    await _storage.clearHistory();
    setState(() {
      _history = [];
      _activeScanResult = null;
      _scanningStage = 'idle';
    });
  }

  // Re-run scanner
  void _handleResetClassification() {
    setState(() {
      _currentIndex = 1; // Direct redirection to scan screen index
      _scanningStage = 'camera';
    });
  }

  // History detail viewer portal
  void _handleViewHistoryDetail(ScanResult item) {
    setState(() {
      _activeScanResult = item;
      _scanningStage = 'history-detail';
    });
  }

  // Select tab navigation
  void _onTabTapped(int index) {
    setState(() {
      _currentIndex = index;
      if (index == 0) {
        _scanningStage = 'idle';
      } else if (index == 1) {
        _scanningStage = 'camera';
      } else if (index == 2) {
        _scanningStage = 'idle';
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    // Scaffold UI structure
    Widget getBody() {
      // 1. If currently in camera mode
      if (_currentIndex == 1 && _scanningStage == 'camera') {
        return ScanScreen(
          onCancel: () {
            setState(() {
              _currentIndex = 0;
              _scanningStage = 'idle';
            });
          },
          onImageCaptured: (path) => _handleProcessMushroom(path),
        );
      }

      // 2. If processing image loader active
      if (_scanningStage == 'processing') {
        return ProcessingScreen(imagePath: _activeCapturedImage);
      }

      // 3. Show details page
      if ((_scanningStage == 'result' || _scanningStage == 'history-detail') && _activeScanResult != null) {
        return ResultScreen(
          scanResult: _activeScanResult!,
          onScanAgain: _handleResetClassification,
        );
      }

      // 4. Fallback default Tab views
      switch (_currentIndex) {
        case 2:
          return HistoryScreen(
            history: _history,
            onSelect: _handleViewHistoryDetail,
            onDelete: _handleDeleteItem,
            onClearAll: _handleClearAll,
          );
        case 0:
        default:
          return HomeScreen(
            history: _history,
            onClearHistory: _handleClearAll,
            onProcessImage: _handleProcessMushroom,
            onViewDetails: _handleViewHistoryDetail,
          );
      }
    }

    // Determine bottom navigation visibility
    final bool shouldShowBottomNav = _scanningStage != 'camera' && _scanningStage != 'processing';

    return Scaffold(
      body: SafeArea(
        child: getBody(),
      ),
      bottomNavigationBar: shouldShowBottomNav
          ? NavigationBar(
              selectedIndex: _currentIndex,
              backgroundColor: const Color(0xFF0F0D13),
              onDestinationSelected: _onTabTapped,
              destinations: const [
                NavigationDestination(icon: Icon(Icons.home), label: 'หน้าแรก'),
                NavigationDestination(icon: Icon(Icons.camera), label: 'สแกนเห็ด'),
                NavigationDestination(icon: Icon(Icons.history), label: 'ประวัติ'),
              ],
            )
          : null,
    );
  }
}
