import 'dart:io';
import 'package:flutter/material.dart';
import '../models/mushroom_model.dart';

class HistoryScreen extends StatelessWidget {
  final List<ScanResult> history;
  final Function(ScanResult) onSelect;
  final Function(String) onDelete;
  final VoidCallback onClearAll;

  const HistoryScreen({
    Key? key,
    required this.history,
    required this.onSelect,
    required this.onDelete,
    required this.onClearAll,
  }) : super(key: key);

  String _formatTimestamp(int ts) {
    try {
      final dateTime = DateTime.fromMillisecondsSinceEpoch(ts);
      final hour = dateTime.hour.toString().padLeft(2, '0');
      final minute = dateTime.minute.toString().padLeft(2, '0');
      final day = dateTime.day;
      final monthThai = [
        'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
        'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
      ][dateTime.month - 1];
      final yearShort = (dateTime.year + 543) % 100;

      return '$day $monthThai $yearShort • $hour:$minute น.';
    } catch (_) {
      return '';
    }
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        // Screen Header action indicators
        Padding(
          padding: const EdgeInsets.all(16),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              const Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'ประวัติการสแกนในเครื่อง',
                    style: TextStyle(fontSize: 18, fontWeight: FontWeight.w900, color: Colors.white),
                  ),
                  SizedBox(height: 2),
                  Text(
                    'ข้อมูลวิเคราะห์บันทึกปลอดภัยเฉพาะกระเป๋าเครื่องนี้',
                    style: TextStyle(fontSize: 9, color: Colors.grey),
                  ),
                ],
              ),
              if (history.isNotEmpty)
                TextButton.icon(
                  onPressed: () {
                    showDialog(
                      context: context,
                      builder: (context) => AlertDialog(
                        backgroundColor: const Color(0xFF0C0C0C),
                        title: const Text('ล้างประวัติทั้งหมด?', style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold)),
                        content: const Text('การเคลียร์ลบรูปถ่ายพร้อมผลวิเคราะห์ทั้งหมด ยืนยันกระบวนการนี้?', style: TextStyle(color: Colors.white70, fontSize: 13)),
                        actions: [
                          TextButton(onPressed: () => Navigator.pop(context), child: const Text('ยกเลิก')),
                          TextButton(
                            onPressed: () {
                              Navigator.pop(context);
                              onClearAll();
                            },
                            child: const Text('ลบทั้งหมด', style: TextStyle(color: Colors.redAccent)),
                          ),
                        ],
                      ),
                    );
                  },
                  icon: const Icon(Icons.delete_sweep, size: 16, color: Colors.redAccent),
                  label: const Text('เคลียร์ป้าย', style: TextStyle(color: Colors.redAccent, fontSize: 11)),
                ),
            ],
          ),
        ),

        // History items viewport
        Expanded(
          child: history.isEmpty
              ? Center(
                  child: Padding(
                    padding: const EdgeInsets.all(24),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Icon(Icons.history_toggle_off, color: Colors.grey.shade800, size: 48),
                        const SizedBox(height: 12),
                        const Text(
                          'ยังไม่มีประวัติการสแกน',
                          style: TextStyle(color: Colors.grey, fontSize: 14, fontWeight: FontWeight.bold),
                        ),
                        const SizedBox(height: 4),
                        const Text(
                          'เริ่มสแกนรูปเห็ดใหม่ หรือแตะตัวช่วยสไลด์ presets หน้าหลักเพื่อบันทึกประวัติการทดลองสปอร์ด่วนครับ',
                          textAlign: TextAlign.center,
                          style: TextStyle(color: Colors.grey, fontSize: 11, height: 1.4),
                        ),
                      ],
                    ),
                  ),
                )
              : ListView.builder(
                  physics: const BouncingScrollPhysics(),
                  padding: const EdgeInsets.symmetric(horizontal: 16),
                  itemCount: history.length,
                  itemBuilder: (context, index) {
                    final item = history[index];
                    final primary = item.primaryMushroom;
                    final isDanger = primary.toxicity == 'poisonous';
                    final isCaution = primary.toxicity == 'caution';

                    Color sideColor = const Color(0xFF10B981);
                    IconData leadIcon = Icons.check_circle_outline;
                    if (isDanger) {
                      sideColor = Colors.red;
                      leadIcon = Icons.dangerous_outlined;
                    } else if (isCaution) {
                      sideColor = Colors.amber;
                      leadIcon = Icons.warning_amber_rounded;
                    }

                    return Card(
                      color: const Color(0xFF0C0C0C),
                      margin: const EdgeInsets.only(bottom: 10),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(16),
                        side: BorderSide(color: sideColor.withOpacity(0.12), width: 1.2),
                      ),
                      child: Padding(
                        padding: const EdgeInsets.all(10),
                        child: Row(
                          children: [
                            // Miniature grid
                            ClipRRect(
                              borderRadius: BorderRadius.circular(10),
                              child: item.imagePath.startsWith('http')
                                  ? Image.network(item.imagePath, width: 50, height: 50, fit: BoxFit.cover, errorBuilder: (_, __, ___) => Container(width: 50, height: 50, color: Colors.grey.shade900))
                                  : Image.file(File(item.imagePath), width: 50, height: 50, fit: BoxFit.cover, errorBuilder: (_, __, ___) => Container(width: 50, height: 50, color: Colors.grey.shade900)),
                            ),
                            const SizedBox(width: 12),

                            // Meta info
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Row(
                                    children: [
                                      Icon(leadIcon, size: 14, color: sideColor),
                                      const SizedBox(width: 4),
                                      Expanded(
                                        child: Text(
                                          primary.displayName,
                                          style: const TextStyle(fontWeight: FontWeight.bold, color: Colors.white, fontSize: 13),
                                          overflow: TextOverflow.ellipsis,
                                        ),
                                      ),
                                    ],
                                  ),
                                  const SizedBox(height: 2),
                                  Text(
                                    primary.name,
                                    style: TextStyle(fontSize: 10, fontStyle: FontStyle.italic, color: Colors.grey.shade400, fontFamily: 'monospace'),
                                    overflow: TextOverflow.ellipsis,
                                  ),
                                  const SizedBox(height: 6),
                                  Row(
                                    children: [
                                      const Icon(Icons.access_time_filled_sharp, size: 11, color: Colors.white12),
                                      const SizedBox(width: 4),
                                      Text(
                                        _formatTimestamp(item.timestamp),
                                        style: const TextStyle(color: Colors.grey, fontSize: 9),
                                      ),
                                    ],
                                  )
                                ],
                              ),
                            ),
                            const SizedBox(width: 8),

                            // Actions
                            Row(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                IconButton(
                                  icon: const Icon(Icons.remove_red_eye_outlined, size: 18, color: Colors.purpleAccent),
                                  padding: EdgeInsets.zero,
                                  constraints: const BoxConstraints(),
                                  onPressed: () => onSelect(item),
                                ),
                                const SizedBox(width: 10),
                                IconButton(
                                  icon: const Icon(Icons.delete_outline_rounded, size: 18, color: Colors.grey),
                                  padding: EdgeInsets.zero,
                                  constraints: const BoxConstraints(),
                                  onPressed: () => onDelete(item.id),
                                ),
                              ],
                            )
                          ],
                        ),
                      ),
                    );
                  },
                ),
        ),
      ],
    );
  }
}

class CardStyle {
  static const flat = CardType.flat;
}
enum CardType { flat }
