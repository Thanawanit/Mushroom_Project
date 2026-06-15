import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';

class ScanScreen extends StatelessWidget {
  final VoidCallback onCancel;
  final Function(String) onImageCaptured;

  const ScanScreen({
    Key? key,
    required this.onCancel,
    required this.onImageCaptured,
  }) : super(key: key);

  Future<void> _openCamera(BuildContext context) async {
    try {
      final picker = ImagePicker();
      final XFile? photo = await picker.pickImage(
        source: ImageSource.camera,
        maxWidth: 720,
        maxHeight: 720,
      );
      if (photo != null) {
        onImageCaptured(photo.path);
      }
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('เปิดกล้องล้มเหลว: $e')),
      );
    }
  }

  Future<void> _openGallery(BuildContext context) async {
    try {
      final picker = ImagePicker();
      final XFile? file = await picker.pickImage(source: ImageSource.gallery);
      if (file != null) {
        onImageCaptured(file.path);
      }
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('เปิดแกลเลอรีล้มเหลว: $e')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.black,
      body: SafeArea(
        child: Column(
          children: [
            // Header control bar
            Padding(
              padding: const EdgeInsets.all(16),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  IconButton(
                    onPressed: onCancel,
                    icon: const Icon(Icons.arrow_back, color: Colors.white),
                  ),
                  const Column(
                    children: [
                      Text(
                        'CAMERA VIEW',
                        style: TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.bold,
                          color: Colors.purpleAccent,
                          letterSpacing: 1.5,
                        ),
                      ),
                      Text(
                        'จัดวางวัตถุไว้กลางเฟรม',
                        style: TextStyle(fontSize: 9, color: Colors.white60),
                      ),
                    ],
                  ),
                  const SizedBox(width: 48), // Spacer
                ],
              ),
            ),

            // Shutter Viewfinder grid
            Expanded(
              child: Center(
                child: Container(
                  width: 300,
                  height: 300,
                  decoration: BoxDecoration(
                    color: Colors.white10.withOpacity(0.02),
                    borderRadius: BorderRadius.circular(24),
                    border: Border.all(color: Colors.purple.withOpacity(0.2)),
                  ),
                  child: Stack(
                    alignment: Alignment.center,
                    children: [
                      // Focal scanning tracker line
                      Container(
                        width: 260,
                        height: 1.5,
                        color: Colors.purpleAccent.withOpacity(0.4),
                      ),
                      // Square corners
                      Positioned(
                        top: 20,
                        left: 20,
                        child: Container(
                          width: 24,
                          height: 24,
                          decoration: const BoxDecoration(
                            border: Border(
                              top: BorderSide(color: Colors.purpleAccent, width: 2),
                              left: BorderSide(color: Colors.purpleAccent, width: 2),
                            ),
                          ),
                        ),
                      ),
                      Positioned(
                        top: 20,
                        right: 20,
                        child: Container(
                          width: 24,
                          height: 24,
                          decoration: const BoxDecoration(
                            border: Border(
                              top: BorderSide(color: Colors.purpleAccent, width: 2),
                              right: BorderSide(color: Colors.purpleAccent, width: 2),
                            ),
                          ),
                        ),
                      ),
                      Positioned(
                        bottom: 20,
                        left: 20,
                        child: Container(
                          width: 24,
                          height: 24,
                          decoration: const BoxDecoration(
                            border: Border(
                              bottom: BorderSide(color: Colors.purpleAccent, width: 2),
                              left: BorderSide(color: Colors.purpleAccent, width: 2),
                            ),
                          ),
                        ),
                      ),
                      Positioned(
                        bottom: 20,
                        right: 20,
                        child: Container(
                          width: 24,
                          height: 24,
                          decoration: const BoxDecoration(
                            border: Border(
                              bottom: BorderSide(color: Colors.purpleAccent, width: 2),
                              right: BorderSide(color: Colors.purpleAccent, width: 2),
                            ),
                          ),
                        ),
                      ),
                      const Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Icon(Icons.center_focus_strong_outlined, color: Colors.white30, size: 44),
                          SizedBox(height: 10),
                          Text(
                            'แท็บด้านล่างเพื่อถ่ายภาพเห็ด',
                            style: TextStyle(color: Colors.white24, fontSize: 11),
                          ),
                        ],
                      )
                    ],
                  ),
                ),
              ),
            ),

            // Interaction Bar
            Container(
              color: const Color(0xFF0C0C0C),
              padding: const EdgeInsets.symmetric(vertical: 24, horizontal: 36),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceAround,
                children: [
                  InkWell(
                    onTap: () => _openGallery(context),
                    child: const Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(Icons.photo_library, color: Colors.grey, size: 24),
                        SizedBox(height: 4),
                        Text('แกลเลอรี', style: TextStyle(color: Colors.grey, fontSize: 10)),
                      ],
                    ),
                  ),

                  // Capture Shutter
                  GestureDetector(
                    onTap: () => _openCamera(context),
                    child: Container(
                      width: 72,
                      height: 72,
                      decoration: BoxDecoration(
                        shape: BoxShape.circle,
                        border: Border.all(color: Colors.purpleAccent, width: 4),
                      ),
                      padding: const EdgeInsets.all(6),
                      child: Container(
                        decoration: const BoxDecoration(
                          shape: BoxShape.circle,
                          color: Colors.white,
                        ),
                      ),
                    ),
                  ),

                  InkWell(
                    onTap: onCancel,
                    child: const Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(Icons.close, color: Colors.grey, size: 24),
                        SizedBox(height: 4),
                        Text('ยกเลิก', style: TextStyle(color: Colors.grey, fontSize: 10)),
                      ],
                    ),
                  )
                ],
              ),
            )
          ],
        ),
      ),
    );
  }
}
