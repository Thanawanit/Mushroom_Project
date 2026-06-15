import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
import '../models/mushroom_model.dart';

class HomeScreen extends StatelessWidget {
  final List<ScanResult> history;
  final VoidCallback onClearHistory;
  final Function(String, {String? presetId}) onProcessImage;
  final Function(ScanResult) onViewDetails;

  const HomeScreen({
    Key? key,
    required this.history,
    required this.onClearHistory,
    required this.onProcessImage,
    required this.onViewDetails,
  }) : super(key: key);

  // Action helper to capture photo using image_picker package
  Future<void> _pickImage(BuildContext context, ImageSource source) async {
    try {
      final picker = ImagePicker();
      final XFile? image = await picker.pickImage(
        source: source,
        maxWidth: 720,
        maxHeight: 720,
        imageQuality: 85,
      );
      if (image != null) {
        onProcessImage(image.path);
      }
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('ไม่สามารถเลือกรูปภาพได้เนื่องจากขัดข้อง: $e')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      physics: const BouncingScrollPhysics(),
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          const SizedBox(height: 16),
          // App brand logo and title
          Center(
            child: Column(
              children: [
                Container(
                  width: 80,
                  height: 80,
                  decoration: BoxDecoration(
                    gradient: const LinearGradient(
                      colors: [Colors.purple, Colors.pink],
                      begin: Alignment.bottomLeft,
                      end: Alignment.topRight,
                    ),
                    borderRadius: BorderRadius.circular(24),
                    boxShadow: [
                      BoxShadow(
                        color: Colors.purple.withOpacity(0.3),
                        blurRadius: 15,
                        offset: const Offset(0, 8),
                      )
                    ],
                  ),
                  child: const Icon(
                    Icons.forest_rounded,
                    size: 44,
                    color: Colors.white,
                  ),
                ),
                const SizedBox(height: 16),
                const Text(
                  'MUSHROOM AI',
                  style: TextStyle(
                    fontSize: 24,
                    fontWeight: FontWeight.w900,
                    letterSpacing: -0.5,
                    color: Colors.white,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  'โมบายล์แอปจำแนกชนิดเห็ดอัจฉริยะ',
                  style: TextStyle(
                    fontSize: 12,
                    color: Colors.grey.shade400,
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 24),

          // Safety warning container (Thailand FDA/Mushroom caution)
          Container(
            decoration: BoxDecoration(
              color: Colors.red.withOpacity(0.1),
              borderRadius: BorderRadius.circular(16),
              border: Border.all(color: Colors.red.withOpacity(0.2)),
            ),
            padding: const EdgeInsets.all(16),
            child: const Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Icon(Icons.gpp_maybe_rounded, color: Colors.redAccent, size: 24),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'ข้อเสนอแนะเพื่อความปลอดภัย',
                        style: TextStyle(
                          fontSize: 13,
                          fontWeight: FontWeight.bold,
                          color: Colors.redAccent,
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        '"AI ใช้เพื่อการจำแนกเบื้องต้น ไม่ควรใช้ยืนยันการบริโภค" เห็ดพิษบางกลุ่มร้ายแรงถึงตับวายและพรากชีวิตได้หากวิเคราะห์พลาด',
                        style: TextStyle(
                          fontSize: 12,
                          color: const Color(0xDEFFFFFF),
                          height: 1.4,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 24),

          // Camera & Gallery Dual Buttons Layout
          Row(
            children: [
              Expanded(
                child: InkWell(
                  onTap: () => _pickImage(context, ImageSource.camera),
                  borderRadius: BorderRadius.circular(20),
                  child: Container(
                    padding: const EdgeInsets.all(20),
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        colors: [Colors.purple.shade900.withOpacity(0.4), const Color(0xFF150020).withOpacity(0.2)],
                        begin: Alignment.topCenter,
                        end: Alignment.bottomCenter,
                      ),
                      borderRadius: BorderRadius.circular(20),
                      border: Border.all(color: Colors.purple.shade800.withOpacity(0.4)),
                    ),
                    child: const Column(
                      children: [
                        Icon(Icons.camera_alt, color: Colors.purpleAccent, size: 32),
                        const SizedBox(height: 10),
                        Text(
                          'เปิดกล้องถ่ายรูป',
                          style: TextStyle(fontWeight: FontWeight.bold, color: Colors.white, fontSize: 14),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: InkWell(
                  onTap: () => _pickImage(context, ImageSource.gallery),
                  borderRadius: BorderRadius.circular(20),
                  child: Container(
                    padding: const EdgeInsets.all(20),
                    decoration: BoxDecoration(
                      color: Colors.white10.withOpacity(0.04),
                      borderRadius: BorderRadius.circular(20),
                      border: Border.all(color: Colors.white.withOpacity(0.06)),
                    ),
                    child: const Column(
                      children: [
                        Icon(Icons.image_search, color: Colors.blueAccent, size: 32),
                        const SizedBox(height: 10),
                        Text(
                          'เลือกรูปภาพ',
                          style: TextStyle(fontWeight: FontWeight.bold, color: Colors.white, fontSize: 14),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 24),

          // Presets list heading
          const Row(
            children: [
              Icon(Icons.collections_bookmark, color: Colors.purpleAccent, size: 18),
              const SizedBox(width: 6),
              Text(
                'presets แนะนำสำหรับทดลองสแกน',
                style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: Colors.white),
              ),
            ],
          ),
          const SizedBox(height: 12),

          // Standard list of testing presets triggers
          _buildPresetButton(
            context: context,
            presetId: 'het-poh',
            displayName: 'เห็ดเผาะ',
            scientificName: 'Astraeus hygrometricus',
            badge: 'กินได้',
            badgeColor: const Color(0xFF10B981),
            imageUrl: 'https://images.unsplash.com/photo-1590055531615-f16d36faa17b?w=200',
          ),
          _buildPresetButton(
            context: context,
            presetId: 'het-kai-tai-sak',
            displayName: 'เห็ดไข่ตายซาก (อันตราย!)',
            scientificName: 'Amanita verna',
            badge: 'มีพิษร้ายแรง',
            badgeColor: Colors.red,
            imageUrl: 'https://images.unsplash.com/photo-1534346589587-9b4b7486224d?w=200',
          ),
          _buildPresetButton(
            context: context,
            presetId: 'het-an-ma-dam',
            displayName: 'เห็ดอานม้าดำ',
            scientificName: 'Helvella lacunosa',
            badge: 'ควรระวัง',
            badgeColor: Colors.amber,
            imageUrl: 'https://images.unsplash.com/photo-1597425979991-6893e3df74d5?w=200',
          ),
          const SizedBox(height: 24),

          // Quick Scan History Header
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              const Row(
                children: [
                  Icon(Icons.history, color: Colors.purpleAccent, size: 18),
                  const SizedBox(width: 6),
                  Text(
                    'ประวัติการสแกนล่าสุด',
                    style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: Colors.white),
                  ),
                ],
              ),
              if (history.isNotEmpty)
                TextButton.icon(
                  onPressed: onClearHistory,
                  icon: const Icon(Icons.delete_outline, size: 14, color: Colors.redAccent),
                  label: const Text('ล้างประวัติ', style: TextStyle(color: Colors.redAccent, fontSize: 12)),
                )
            ],
          ),
          const SizedBox(height: 12),

          if (history.isEmpty)
            Container(
              padding: const EdgeInsets.symmetric(vertical: 36, horizontal: 16),
              decoration: BoxDecoration(
                color: Colors.black26,
                border: Border.all(color: Colors.white10.withOpacity(0.04)),
                borderRadius: BorderRadius.circular(16),
              ),
              child: const Column(
                children: [
                  Icon(Icons.info_outline, color: Colors.grey, size: 36),
                  const SizedBox(height: 8),
                  Text(
                    'ยังไม่มีประวัติการสแกนในเครื่อง',
                    style: TextStyle(color: Colors.grey, fontSize: 13),
                  ),
                ],
              ),
            )
          else
            ...history.take(3).map((item) {
              return Card(
                color: const Color(0xFF0C0C0C),
                margin: const EdgeInsets.only(bottom: 8),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                child: ListTile(
                  contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                  leading: ClipRRect(
                    borderRadius: BorderRadius.circular(8),
                    child: Image.network(
                      item.imagePath,
                      width: 44,
                      height: 44,
                      fit: BoxCoverFit.cover,
                      errorBuilder: (_, __, ___) => Container(
                        width: 44,
                        height: 44,
                        color: Colors.grey.shade900,
                        child: const Icon(Icons.forest_outlined, size: 18, color: Colors.white54),
                      ),
                    ),
                  ),
                  title: Text(
                    item.primaryMushroom.displayName,
                    style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13, color: Colors.white),
                  ),
                  subtitle: Text(
                    item.primaryMushroom.name,
                    style: TextStyle(fontSize: 11, fontStyle: FontStyle.italic, color: Colors.grey.shade400),
                  ),
                  trailing: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Text(
                        '${item.primaryMushroom.confidence}%',
                        style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 13, color: Colors.white),
                      ),
                      const Icon(Icons.chevron_right, size: 16, color: Colors.grey),
                    ],
                  ),
                  onTap: () => onViewDetails(item),
                ),
              );
            }).toList(),
        ],
      ),
    );
  }

  Widget _buildPresetButton({
    required BuildContext context,
    required String presetId,
    required String displayName,
    required String scientificName,
    required String badge,
    required Color badgeColor,
    required String imageUrl,
  }) {
    return Card(
      color: Colors.white10.withOpacity(0.03),
      margin: const EdgeInsets.only(bottom: 8),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(color: Colors.white.withOpacity(0.04)),
      ),
      child: InkWell(
        onTap: () => onProcessImage(imageUrl, presetId: presetId),
        borderRadius: BorderRadius.circular(16),
        child: Padding(
          padding: const EdgeInsets.all(12),
          child: Row(
            children: [
              ClipRRect(
                borderRadius: BorderRadius.circular(10),
                child: Image.network(
                  imageUrl,
                  width: 52,
                  height: 52,
                  fit: BoxCoverFit.cover,
                  errorBuilder: (_, __, ___) => Container(
                    width: 52,
                    height: 52,
                    color: Colors.grey.shade900,
                  ),
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      displayName,
                      style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13, color: Colors.white),
                    ),
                    Text(
                      scientificName,
                      style: TextStyle(fontWeight: FontWeight.w400, fontStyle: FontStyle.italic, color: Colors.grey.shade400, fontSize: 11),
                    ),
                    const SizedBox(height: 4),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                      decoration: BoxDecoration(
                        color: badgeColor.withOpacity(0.12),
                        borderRadius: BorderRadius.circular(6),
                      ),
                      child: Text(
                        badge,
                        style: TextStyle(color: badgeColor, fontWeight: FontWeight.bold, fontSize: 9),
                      ),
                    )
                  ],
                ),
              ),
              const Icon(Icons.arrow_forward_ios, size: 12, color: Colors.grey),
            ],
          ),
        ),
      ),
    );
  }
}

// Simple Layout enum workaround helper to build clean
class BoxCoverFit {
  static const cover = BoxFit.cover;
}
