
class Prediction {
  final String name; // Scientific Name
  final String displayName; // Thai Name
  final int confidence; // %, 0-100
  final String toxicity; // 'edible', 'poisonous', 'caution'
  final String description;
  final String habitat;

  Prediction({
    required this.name,
    required this.displayName,
    required this.confidence,
    required this.toxicity,
    required this.description,
    required this.habitat,
  });

  factory Prediction.fromJson(Map<String, dynamic> json) {
    return Prediction(
      name: json['name'] ?? '',
      displayName: json['display_name'] ?? '',
      confidence: json['confidence'] ?? 0,
      toxicity: json['toxicity'] ?? 'caution',
      description: json['description'] ?? '',
      habitat: json['habitat'] ?? '',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'name': name,
      'display_name': displayName,
      'confidence': confidence,
      'toxicity': toxicity,
      'description': description,
      'habitat': habitat,
    };
  }
}

class ScanResult {
  final String id;
  final int timestamp;
  final String imagePath; // Local file path or fallback URL
  final List<Prediction> predictions;
  final Prediction primaryMushroom;

  ScanResult({
    required this.id,
    required this.timestamp,
    required this.imagePath,
    required this.predictions,
    required this.primaryMushroom,
  });

  factory ScanResult.fromJson(Map<String, dynamic> json) {
    var rawList = json['predictions'] as List? ?? [];
    List<Prediction> predList = rawList.map((e) => Prediction.fromJson(e)).toList();

    return ScanResult(
      id: json['id'] ?? '',
      timestamp: json['timestamp'] ?? DateTime.now().millisecondsSinceEpoch,
      imagePath: json['image_path'] ?? '',
      predictions: predList,
      primaryMushroom: json['primary_mushroom'] != null 
          ? Prediction.fromJson(json['primary_mushroom']) 
          : predList.first,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'timestamp': timestamp,
      'image_path': imagePath,
      'predictions': predictions.map((e) => e.toJson()).toList(),
      'primary_mushroom': primaryMushroom.toJson(),
    };
  }
}
