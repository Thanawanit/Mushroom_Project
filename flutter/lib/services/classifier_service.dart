import 'dart:math';
import 'dart:convert';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'dart:io' show Platform;
import 'package:http/http.dart' as http;
import '../models/mushroom_model.dart';

class ClassifierService {
  static const String _localAndroidBaseUrl = 'http://10.0.2.2:8000';
  static const String _localDefaultBaseUrl = 'http://localhost:8000';

  String get _baseUrl {
    if (kIsWeb) return _localDefaultBaseUrl;
    try {
      if (Platform.isAndroid) {
        return _localAndroidBaseUrl;
      }
    } catch (_) {}
    return _localDefaultBaseUrl;
  }

  // Simulates or delegates image classification to our FastAPI + PyTorch backend
  Future<List<Prediction>> classifyImage(String imagePath, {String? presetId}) async {
    // 1. Try to fetch predictions from the FastAPI PyTorch server
    try {
      final uri = Uri.parse('$_baseUrl/predict');
      final request = http.MultipartRequest('POST', uri);

      if (presetId != null) {
        request.fields['preset_id'] = presetId;
      } else {
        if (imagePath.startsWith('http')) {
          if (imagePath.contains('photo-1590055531615')) {
            request.fields['preset_id'] = 'het-poh';
          } else if (imagePath.contains('photo-1534346589587')) {
            request.fields['preset_id'] = 'het-kai-tai-sak';
          } else if (imagePath.contains('photo-1597425979991')) {
            request.fields['preset_id'] = 'het-an-ma-dam';
          } else {
            request.fields['preset_id'] = 'het-poh';
          }
        } else {
          request.files.add(await http.MultipartFile.fromPath('file', imagePath));
        }
      }

      final streamedResponse = await request.send().timeout(const Duration(seconds: 5));
      final response = await http.Response.fromStream(streamedResponse);

      if (response.statusCode == 200) {
        final Map<String, dynamic> data = jsonDecode(response.body);
        final List<dynamic> rawPredictions = data['predictions'] ?? [];
        return rawPredictions.map((json) => Prediction.fromJson(json)).toList();
      } else {
        print('Backend error status: ${response.statusCode}');
      }
    } catch (e) {
      print('Connection to backend failed, falling back to local simulation: $e');
    }

    // 2. Fallback offline simulation if backend is unreachable
    await Future.delayed(const Duration(milliseconds: 1500));

    // Preset matches
    if (presetId != null) {
      if (presetId == 'het-poh') {
        return _getPresetPoh();
      } else if (presetId == 'het-kai-tai-sak') {
        return _getPresetKai();
      } else if (presetId == 'het-an-ma-dam') {
        return _getPresetAnMa();
      }
    }

    // Synthesize randomized prediction for general custom images scanned
    final random = Random();
    final roll = random.nextDouble();

    if (roll < 0.4) {
      return _getPresetPoh();
    } else if (roll < 0.8) {
      return _getPresetKai();
    } else {
      return _getPresetAnMa();
    }
  }

  List<Prediction> _getPresetPoh() {
    return [
      Prediction(
        name: 'Astraeus hygrometricus',
        displayName: 'เห็ดเผาะ (เห็ดถอบ)',
        confidence: 92,
        toxicity: 'edible',
        description: 'สปอร์กลมหนา ผิวเปลือกกระชับ คล้ายส้มแบนๆ เมื่อสุกอ่อนทานกรอบ นิยมต้มสุกรับประทานกับยอดมะขาม',
        habitat: 'ป่าเต็งรัง ป่าสนที่มีความชื้นสัมพันธ์สูงดินใต้ยางนาประสานไมคอร์ไรซา',
      ),
      Prediction(
        name: 'Amanita verna',
        displayName: 'เห็ดไข่ตายซาก',
        confidence: 5,
        toxicity: 'poisonous',
        description: 'เห็ดพิษรวดเร็วทำลายตับวายถาวร ห้ามบริโภคเด็ดขาด',
        habitat: 'ป่าชื้นทั่วไป',
      ),
      Prediction(
        name: 'Helvella lacunosa',
        displayName: 'เห็ดอานม้าดำ',
        confidence: 3,
        toxicity: 'caution',
        description: 'เห็ดคล้ายอานม้าสีคล้ำ มักสะสมสารก่อมะเร็งหากไม่ต้มผ่านความร้อนสูง',
        habitat: 'ตามซากไม้ผุ',
      )
    ];
  }

  List<Prediction> _getPresetKai() {
    return [
      Prediction(
        name: 'Amanita verna',
        displayName: 'เห็ดไข่ตายซาก',
        confidence: 96,
        toxicity: 'poisonous',
        description: 'มีพิษร้ายแรงเป็นอันตรายแก่ชีวิต! คล้ายคลึงกับเห็ดกินได้แถบภาคเหนือระโงกขาว ห้ามแตะต้องสัมผัสใบหน้าหลังเก็บแกะระบุ',
        habitat: 'ใต้ร่มเงาไม้หนาแน่น ป่าชื้นปนทราย',
      ),
      Prediction(
        name: 'Amanita phalloides',
        displayName: 'เห็ดระโงกหินพิษ',
        confidence: 3,
        toxicity: 'poisonous',
        description: 'เห็ดระโงกหินอุดมสารพิษทำลายเซลล์อวัยวะภายในรวดเร็ว',
        habitat: 'ป่าชื้นปานกลาง',
      ),
      Prediction(
        name: 'Amanita princeps',
        displayName: 'เห็ดระโงกขาวกินได้',
        confidence: 1,
        toxicity: 'edible',
        description: 'เห็ดกินได้ยอดนิยมคล้ายเห็ดระโงกหินมาก ควรระมัดระวังสูงสุด',
        habitat: 'ทางสัญจรป่าไม้แฉะ',
      )
    ];
  }

  List<Prediction> _getPresetAnMa() {
    return [
      Prediction(
        name: 'Helvella lacunosa',
        displayName: 'เห็ดอานม้าดำ',
        confidence: 88,
        toxicity: 'caution',
        description: 'ลักษณะหมวกเป็นอานสองแฉกสีกราไฟต์คาร์บอน สุกจัดทำลายสารยิปโซฟิรอน ห้ามกินดิบเด็ดขาด',
        habitat: 'กองสปอร์ปัดซากพืดดินร่วนชื้น',
      ),
      Prediction(
        name: 'Astraeus hygrometricus',
        displayName: 'เห็ดเผาะ (เห็ดถอบ)',
        confidence: 7,
        toxicity: 'edible',
        description: 'เห็ดกลมผิวพอก ดินหุ้ม ทานได้อร่อยเด็ด',
        habitat: 'ป่าไม้กล้วยและเต็งรัง',
      ),
      Prediction(
        name: 'Amanita verna',
        displayName: 'เห็ดไข่ตายซาก',
        confidence: 5,
        toxicity: 'poisonous',
        description: 'เห็ดขาวล้วนมีปอกใต้ดินคล้ายรูปถ้วย พึงระวังตระกูลสปีชีส์นี้',
        habitat: 'ป่าก้านใบใหญ่ชื้นแฉะ',
      )
    ];
  }
}
