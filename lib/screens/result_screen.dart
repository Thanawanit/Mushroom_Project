import 'dart:io';
import 'package:flutter/material.dart';
import '../models/mushroom_model.dart';
import '../widgets/prediction_card.dart';

class ResultScreen extends StatelessWidget {
  final ScanResult scanResult;
  final VoidCallback onScanAgain;

  const ResultScreen({
    Key? key,
    required this.scanResult,
    required this.onScanAgain,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final primary = scanResult.primaryMushroom;
    final isPoisonous = primary.toxicity == 'poisonous';
    final isCaution = primary.toxicity == 'caution';
    final bool isNetworkUrl = scanResult.imagePath.startsWith('http');

    return SingleChildScrollView(
      physics: const BouncingScrollPhysics(),
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          // Header info
          const Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Row(
                children: [
                  Icon(Icons.auto_awesome_rounded, color: Colors.purpleAccent),
                  SizedBox(width: 8),
                  Text(
                    'ผลวิเคราะห์ AI',
                    style: TextStyle(fontSize: 18, fontWeight: FontWeight.w900, color: Colors.white),
                  ),
                ],
              ),
              Chip(
                backgroundColor: Colors.black26,
                label: Text(
                  'OFFLINE AGENT',
                  style: TextStyle(color: Colors.grey, fontSize: 8, fontWeight: FontWeight.bold),
                ),
              )
            ],
          ),
          const SizedBox(height: 16),

          // Captured image card container
          Card(
            color: const Color(0xFF0C0C0C),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
            child: Padding(
              padding: const EdgeInsets.all(12),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  // Cropped picture
                  ClipRRect(
                    borderRadius: BorderRadius.circular(16),
                    child: AspectRatio(
                      aspectRatio: 16 / 9,
                      child: isNetworkUrl
                          ? Image.network(scanResult.imagePath, fit: BoxFit.cover)
                          : Image.file(File(scanResult.imagePath), fit: BoxFit.cover),
                    ),
                  ),
                  const SizedBox(height: 16),

                  // Species headline stats
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              primary.displayName,
                              style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w900, color: Colors.white),
                            ),
                            const SizedBox(height: 2),
                            Text(
                              primary.name,
                              style: TextStyle(fontSize: 12, fontStyle: FontStyle.italic, color: Colors.grey.shade400, fontFamily: 'monospace'),
                            ),
                          ],
                        ),
                      ),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                        decoration: BoxDecoration(
                          color: Colors.purple.withOpacity(0.12),
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: Text(
                          '${primary.confidence}% MATCH',
                          style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 13, color: Colors.purpleAccent),
                        ),
                      ),
                    ],
                  ),
                  if (primary.habitat.isNotEmpty) ...[
                    const SizedBox(height: 12),
                    const Divider(color: Colors.white10),
                    const SizedBox(height: 6),
                    const Text(
                      'แหล่งที่อยู่อาศัยตามธรรมชาติ',
                      style: TextStyle(fontSize: 10, color: Colors.grey, fontWeight: FontWeight.bold),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      primary.habitat,
                      style: const TextStyle(fontSize: 12, color: Colors.white70),
                    ),
                  ]
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),

          // Dynamic Warning boxes
          if (isPoisonous)
            _buildSafetyAdvisory(
              icon: Icons.dangerous_rounded,
              color: Colors.redAccent,
              bgColor: Colors.red.withOpacity(0.1),
              title: 'คำเตือน: ตรวจพบเห็ดพิษอันตรายสูง!',
              desc: 'เห็ดชนิดนี้จัดอยู่ในกลุ่มมีพิษร้ายแรงถึงชีวิต สารพิษหลักจำพวก Amatoxins เข้มข้น สามารถทำลายเซลล์ตับและเนื้อเยื่อส่วนในไตเร่งด่วน ห้ามหยิบจับใกล้ช่องตา และล้างทำความสะอาดทันที',
            )
          else if (isCaution)
            _buildSafetyAdvisory(
              icon: Icons.warning_amber_sharp,
              color: Colors.amberAccent,
              bgColor: Colors.amber.withOpacity(0.1),
              title: 'ข้อควรระวังพิเศษ',
              desc: 'เห็ดกลุ่มนี้อาจอุ้มสารปนเปื้อนพิษระระเหยง่าย จำเป็นอย่างยิ่งที่จะต้องสัมผัสความร้อนจัด และต้มเดือดหลายครั้ง ห้ามนำมารับประทานสดเด็ดขาด เลี่ยงปริมาณมาก',
            )
          else
            _buildSafetyAdvisory(
              icon: Icons.verified_sharp,
              color: const Color(0xFF10B981),
              bgColor: const Color(0xFF10B981).withOpacity(0.06),
              title: 'สายพันธุ์ที่กินได้ตามธรรมชาติ',
              desc: 'มีแนวโน้มสูงมากร่วมตระกูลเห็ดบริโภคทั่วไป แต่พึงระลึกว่าความสมบูรณ์อาจแปรผันตามแหล่งเก็บเกี่ยว ระวังการเข้าใจสับสนสปีชีส์ตระกูลใกล้เคียง',
            ),
          const SizedBox(height: 16),

          // Platform level exclusion general legal notice
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: Colors.white.withOpacity(0.02),
              borderRadius: BorderRadius.circular(16),
              border: Border.all(color: Colors.white.withOpacity(0.03)),
            ),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Icon(Icons.shield_outlined, color: Colors.grey, size: 18),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    'ข้อสงวนสิทธิ์: แบบจำลองจำแนกสปีชีส์จากภาพขอบเขตออพติคัล จำเป็นที่จะต้องเปรียบเทียบสัณฐานวิทยาอื่นๆ เสมอ เช่น ลักษณะวงรอบ ลายใต้เปลือก คราบน้ำเลี้ยง ไม่ควรกระทำการทดสอบรับประทานโดยไม่ปรึกษาผู้ชำนาญการป่าไม้ท้องที่ครับ',
                    style: TextStyle(fontSize: 10, color: Colors.grey.shade400, height: 1.4),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 24),

          // Top 3 header
          const Text(
            'อันดับชนิดเห็ดที่คล้ายคลึงมากที่สุด (Top 3 Predictions)',
            style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.white54, letterSpacing: 0.5),
          ),
          const SizedBox(height: 12),

          // Stack predicted cards list
          Column(
            children: scanResult.predictions.map((p) => PredictionCard(prediction: p, isFirst: p == primary)).toList(),
          ),
          const SizedBox(height: 16),

          // Re-scan Shutter control
          ElevatedButton.icon(
            onPressed: onScanAgain,
            icon: const Icon(Icons.refresh, size: 18),
            label: const Text('เริ่มต้นสแกนใหม่อีกครั้ง', style: TextStyle(fontWeight: FontWeight.w900)),
            style: ElevatedButton.styleFrom(
              backgroundColor: Colors.purple.shade700,
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(vertical: 16),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
              elevation: 4,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSafetyAdvisory({
    required IconData icon,
    required Color color,
    required Color bgColor,
    required String title,
    required String desc,
  }) {
    return Container(
      decoration: BoxDecoration(
        color: bgColor,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: color.withOpacity(0.2)),
      ),
      padding: const EdgeInsets.all(16),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(icon, color: color, size: 24),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: TextStyle(fontSize: 13, fontWeight: FontWeight.bold, color: color),
                ),
                const SizedBox(height: 4),
                Text(
                  desc,
                  style: const TextStyle(fontSize: 11, color: Color(0xDEFFFFFF), height: 1.4),
                ),
              ],
            ),
          )
        ],
      ),
    );
  }
}

