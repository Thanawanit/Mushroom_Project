import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/mushroom_model.dart';

class StorageService {
  static const String _historyKey = 'mushroom_scan_history';

  // Loads list of ScanResult items stored in local device preferences
  Future<List<ScanResult>> loadHistory() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final String? rawData = prefs.getString(_historyKey);
      if (rawData == null) return [];

      final List<dynamic> decoded = jsonDecode(rawData);
      return decoded.map((item) => ScanResult.fromJson(item)).toList();
    } catch (e) {
      print('Failed reading local mushroom history key: $e');
      return [];
    }
  }

  // Inserts a new scan event at the top of the history list
  Future<List<ScanResult>> saveHistory(ScanResult newItem) async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final List<ScanResult> currentHistory = await loadHistory();
      
      // Prepend the new scan
      final List<ScanResult> updated = [newItem, ...currentHistory];
      
      final String encoded = jsonEncode(updated.map((item) => item.toJson()).toList());
      await prefs.setString(_historyKey, encoded);
      return updated;
    } catch (e) {
      print('Failed registering new scan event on disk: $e');
      return await loadHistory();
    }
  }

  // Deletes a single item matching the unique id
  Future<List<ScanResult>> deleteHistoryItem(String id) async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final List<ScanResult> currentHistory = await loadHistory();
      
      final List<ScanResult> updated = currentHistory.where((item) => item.id != id).toList();
      
      final String encoded = jsonEncode(updated.map((item) => item.toJson()).toList());
      await prefs.setString(_historyKey, encoded);
      return updated;
    } catch (e) {
      print('Failed deleting item $id from disk: $e');
      return await loadHistory();
    }
  }

  // Destroys all scanning data caches
  Future<bool> clearHistory() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      return await prefs.remove(_historyKey);
    } catch (e) {
      print('Failed clearing all storage: $e');
      return false;
    }
  }
}
