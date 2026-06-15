import 'dart:async';
import 'dart:io';
import 'package:flutter/material.dart';

class ProcessingScreen extends StatefulWidget {
  final String imagePath;

  const ProcessingScreen({
    Key? key,
    required this.imagePath,
  }) : super(key: key);

  @override
  State<ProcessingScreen> createState() => _ProcessingScreenState();
}

class _ProcessingScreenState extends State<ProcessingScreen> {
  int _stepIndex = 0;
  late Timer _timer;

  final List<String> _stepMessages = [
    "กำลังแปลงพิกเซลภาพวิเคราะห์...",
    "กำลังประเมินโครงสร้างหมวกสปอร์ (Cap)...",
    "กำลังสำรวจสปีชีส์คู่ขนานคู่เหมือน...",
    "สร้างตารางร้อยละความยืดหยุ่นโมลลัส...",
    "กรองเครือข่ายสรุปผลตระกูลสปีชีส์..."
  ];

  @override
  void initState() {
    super.initState();
    _timer = Timer.periodic(const Duration(milliseconds: 600), (timer) {
      if (mounted) {
        setState(() {
          _stepIndex = (_stepIndex + 1) % _stepMessages.length;
        });
      }
    });
  }

  @override
  void dispose() {
    _timer.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final bool isNetworkUrl = widget.imagePath.startsWith('http');

    return Scaffold(
      backgroundColor: const Color(0xFF0C0A0F),
      body: Stack(
        children: [
          // Ambient blurred background
          Positioned.fill(
            child: Opacity(
              opacity: 0.15,
              child: isNetworkUrl
                  ? Image.network(widget.imagePath, fit: BoxFit.cover)
                  : Image.file(File(widget.imagePath), fit: BoxFit.cover),
            ),
          ),
          
          Center(
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 32),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  // Spinning outer radar circle
                  Stack(
                    alignment: Alignment.center,
                    children: [
                      SizedBox(
                        width: 140,
                        height: 140,
                        child: CircularProgressIndicator(
                          strokeWidth: 2,
                          valueColor: AlwaysStoppedAnimation<Color>(Colors.purple.withOpacity(0.3)),
                        ),
                      ),
                      // Core image container
                      Container(
                        width: 110,
                        height: 110,
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          border: Border.all(color: Colors.purpleAccent, width: 2),
                          boxShadow: [
                            BoxShadow(
                              color: Colors.purpleAccent.withOpacity(0.2),
                              blurRadius: 16,
                            )
                          ],
                        ),
                        child: ClipOval(
                          child: isNetworkUrl
                              ? Image.network(widget.imagePath, fit: BoxFit.cover)
                              : Image.file(File(widget.imagePath), fit: BoxFit.cover),
                        ),
                      ),
                      // Inner core active tracking ring
                      const SizedBox(
                        width: 110,
                        height: 110,
                        child: CircularProgressIndicator(
                          strokeWidth: 2,
                          valueColor: AlwaysStoppedAnimation<Color>(Colors.purpleAccent),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 36),

                  // Header tag
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
                    decoration: BoxDecoration(
                      color: Colors.black45,
                      borderRadius: BorderRadius.circular(20),
                      border: Border.all(color: Colors.white.withOpacity(0.04)),
                    ),
                    child: const Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        SizedBox(
                          width: 12,
                          height: 12,
                          child: CircularProgressIndicator(strokeWidth: 1.5, color: Colors.purpleAccent),
                        ),
                        SizedBox(width: 8),
                        Text(
                          'AI AGENT CLASSIFIER',
                          style: TextStyle(
                            fontSize: 10,
                            fontWeight: FontWeight.bold,
                            letterSpacing: 1.2,
                            color: Colors.white70,
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 16),

                  // Step Ticker Message
                  Text(
                    _stepMessages[_stepIndex],
                    textAlign: TextAlign.center,
                    style: const TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.bold,
                      color: Colors.white,
                    ),
                  ),
                  const SizedBox(height: 8),
                  const Text(
                    'กระบวนการวิเคราะห์ออนดีไวซ์ ปิดกั้นข้อมูลส่วนตัว',
                    style: TextStyle(fontSize: 10, color: Colors.grey),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
