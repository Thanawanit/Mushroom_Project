import 'package:flutter/material.dart';
import '../models/mushroom_model.dart';

class PredictionCard extends StatelessWidget {
  final Prediction prediction;
  final bool isFirst;

  const PredictionCard({
    Key? key,
    required this.prediction,
    this.isFirst = false,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    Color cardColor;
    Color progressColor;
    Color textColor;
    String toxicityLabel;
    IconData toxicityIcon;

    switch (prediction.toxicity) {
      case 'edible':
        cardColor = const Color(0xFF10B981).withOpacity(0.08); // Emerald Green
        progressColor = const Color(0xFF10B981);
        textColor = const Color(0xFF34D399);
        toxicityLabel = 'กินได้ (Edible)';
        toxicityIcon = Icons.verified_user_sharp;
        break;
      case 'poisonous':
        cardColor = Colors.red.withOpacity(0.08);
        progressColor = Colors.red;
        textColor = Colors.red.shade300;
        toxicityLabel = 'มีพิษร้ายแรง (Deadly Poisonous)';
        toxicityIcon = Icons.dangerous;
        break;
      case 'caution':
      default:
        cardColor = Colors.amber.withOpacity(0.08);
        progressColor = Colors.amber;
        textColor = Colors.amber.shade300;
        toxicityLabel = 'ควรระวัง (Caution)';
        toxicityIcon = Icons.warning_amber_sharp;
        break;
    }

    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      decoration: BoxDecoration(
        color: cardColor,
        border: Border.all(
          color: progressColor.withOpacity(0.2),
          width: isFirst ? 1.5 : 1,
        ),
        borderRadius: BorderRadius.circular(16),
      ),
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      prediction.displayName,
                      style: const TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.bold,
                        color: Colors.white,
                      ),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      prediction.name,
                      style: TextStyle(
                        fontSize: 12,
                        fontStyle: FontStyle.italic,
                        color: Colors.grey.shade400,
                        fontFamily: 'monospace',
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 8),
              Column(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Text(
                    '${prediction.confidence}%',
                    style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.bold,
                      color: textColor,
                    ),
                  ),
                  const Text(
                    'Confidence',
                    style: TextStyle(fontSize: 9, color: Colors.grey),
                  ),
                ],
              ),
            ],
          ),
          const SizedBox(height: 10),
          // Progress bar
          ClipRRect(
            borderRadius: BorderRadius.circular(5),
            child: LinearProgressIndicator(
              value: prediction.confidence / 100,
              backgroundColor: Colors.white10,
              valueColor: AlwaysStoppedAnimation<Color>(progressColor),
              minHeight: 8,
            ),
          ),
          const SizedBox(height: 10),
          // Warning indicator tag
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
            decoration: BoxDecoration(
              color: const Color(0x2E000000),
              borderRadius: BorderRadius.circular(8),
              border: Border.all(color: Colors.white.withOpacity(0.06)),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(toxicityIcon, size: 14, color: textColor),
                const SizedBox(width: 4),
                Text(
                  toxicityLabel,
                  style: TextStyle(
                    fontSize: 10,
                    fontWeight: FontWeight.bold,
                    color: textColor,
                  ),
                ),
              ],
            ),
          ),
          if (prediction.description.isNotEmpty) ...[
            const SizedBox(height: 8),
            Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: Colors.black26,
                borderRadius: BorderRadius.circular(12),
              ),
              width: double.infinity,
              child: Text(
                prediction.description,
                style: const TextStyle(
                  fontSize: 12,
                  color: Colors.white70,
                  height: 1.4,
                ),
              ),
            ),
          ]
        ],
      ),
    );
  }
}
