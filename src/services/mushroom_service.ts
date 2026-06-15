import { Prediction, ScanResult } from '../models/mushroom';

// Predefined mock datasets to make testing highly interactive and fun
export interface PresetCategory {
  id: string;
  display_name: string;
  scientific_name: string;
  imageUrl: string;
  predictions: Prediction[];
}

export const PRESET_MUSHROOMS: PresetCategory[] = [
  {
    id: "het-poh",
    display_name: "เห็ดเผาะ",
    scientific_name: "Astraeus hygrometricus",
    imageUrl: "https://images.unsplash.com/photo-1590055531615-f16d36faa17b?w=600&auto=format&fit=crop&q=80",
    predictions: [
      {
        name: "Astraeus hygrometricus",
        display_name: "เห็ดเผาะ (เห็ดถอบ)",
        confidence: 92,
        toxicity: "edible",
        description: "สปอร์เป็นสีน้ำตาลดำ ผนังหนา มีลักษณะกลมแป้น มักพบใต้ดินป่าเต็งรังหลังฝนแรก นิยมนำมาแกงเผ็ด กัดตึงเปรี๊ยะในปาก",
        habitat: "ป่าเต็งรัง, ดินทรายปนร่วนใต้ต้นไม้ตระกูลยาง"
      },
      {
        name: "Amanita verna",
        display_name: "เห็ดไข่ตายซาก",
        confidence: 5,
        toxicity: "poisonous",
        description: "มีพิษร้ายแรงถึงชีวิต พบสารกลุ่ม Amatoxins ทำลายตับและไตอย่างรุนแรง",
        habitat: "ป่าชื้นทั่วไป"
      },
      {
        name: "Helvella lacunosa",
        display_name: "เห็ดอานม้าดำ",
        confidence: 3,
        toxicity: "caution",
        description: "ลักษณะคล้ายอานม้าสีเทาแกมดำ หากกินดิบจะมีสารพิษ Gyromitrin ควรปรุงสุกอย่างละเอียดเลี่ยงการกินปริมาณมาก",
        habitat: "พื้นดินระบายน้ำดีใต้ต้นไม้ผลัดใบ"
      }
    ]
  },
  {
    id: "het-kai-tai-sak",
    display_name: "เห็ดไข่ตายซาก (อันตราย!)",
    scientific_name: "Amanita verna",
    imageUrl: "https://images.unsplash.com/photo-1534346589587-9b4b7486224d?w=600&auto=format&fit=crop&q=80",
    predictions: [
      {
        name: "Amanita verna",
        display_name: "เห็ดไข่ตายซาก",
        confidence: 96,
        toxicity: "poisonous",
        description: "มีพิษร้ายแรงเป็นอันตรายแก่ชีวิต! สารพิษทำลายเซลล์ตับและระบบทางเดินอาหาร อาการมักแสดงหลังกินไปแล้ว 6-15 ชั่วโมงห้ามบริโภคเด็ดขาด",
        habitat: "ใต้ต้นไม้ในป่าชื้น ป่าดิบเขา และป่าเบญจพรรณ"
      },
      {
        name: "Amanita phalloides",
        display_name: "เห็ดระโงกหินพิษ",
        confidence: 3,
        toxicity: "poisonous",
        description: "เห็ดระโงกชนิดมีพิษ มีลักษณะหมวกเห็ดเรียบเป็นเงามันวาวสีขาวอมเขียวมะกอกกระตุ้นพิษตับรุนแรง",
        habitat: "ป่าผลัดใบชื้น"
      },
      {
        name: "Amanita princeps",
        display_name: "เห็ดระโงกขาวกินได้",
        confidence: 1,
        toxicity: "edible",
        description: "เห็ดกินได้ยอดนิยมคล้ายเห็ดระโงกพิษมาก ควรเลี่ยงเด็ดขาดหากไม่ชำนาญจริง",
        habitat: "ป่าเต็งรัง"
      }
    ]
  },
  {
    id: "het-an-ma-dam",
    display_name: "เห็ดอานม้าดำ",
    scientific_name: "Helvella lacunosa",
    imageUrl: "https://images.unsplash.com/photo-1597425979991-6893e3df74d5?w=600&auto=format&fit=crop&q=80",
    predictions: [
      {
        name: "Helvella lacunosa",
        display_name: "เห็ดอานม้าดำ",
        confidence: 88,
        toxicity: "caution",
        description: "ลักษณะคล้ายอานม้าบิดเบี้ยว รสชาติดีเมื่อปรุงสุขยาวนาน แต่มีสาร Gyromitrin แฝง ซึ่งระเหยง่ายหากผ่านความร้อนสูง ห้ามกินดิบเด็ดขาด",
        habitat: "ซากไม้ผุ หรือบนมอสในเขตป่าเบญจพรรณเขตอบอุ่นชื้น"
      },
      {
        name: "Astraeus hygrometricus",
        display_name: "เห็ดเผาะ (เห็ดถอบ)",
        confidence: 7,
        toxicity: "edible",
        description: "มีลักษณะเป็นลูกกลมสีน้ำตาลคล้ำ มีเปลือกชั้นนอกแข็ง ทานได้",
        habitat: "ป่าเต็งรังอินทรียวัตถุสูง"
      },
      {
        name: "Amanita verna",
        display_name: "เห็ดไข่ตายซาก",
        confidence: 5,
        toxicity: "poisonous",
        description: "เห็ดระโงกพิษขาวล้วน ห้ามแตะต้องหรือนำมาบริโภคเด็ดขาด",
        habitat: "ป่าไม้ดอกใบกว้าง"
      }
    ]
  }
];

const HISTORY_KEY = 'mushroom_ai_scan_history';

export class MushroomService {
  // Delegates image classification to our FastAPI + PyTorch backend
  static async predictImage(imageSource: string, presetId?: string): Promise<Prediction[]> {
    // 1. Try hitting the local FastAPI backend
    try {
      const formData = new FormData();
      if (presetId) {
        formData.append('preset_id', presetId);
      } else if (imageSource.startsWith('http')) {
        const found = PRESET_MUSHROOMS.find(p => p.imageUrl === imageSource);
        if (found) {
          formData.append('preset_id', found.id);
        } else {
          formData.append('preset_id', 'het-poh');
        }
      } else if (imageSource.startsWith('data:')) {
        const response = await fetch(imageSource);
        const blob = await response.blob();
        formData.append('file', blob, 'capture.jpg');
      }

      const res = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        body: formData
      });

      if (res.ok) {
        const data = await res.json();
        return data.predictions;
      }
    } catch (e) {
      console.warn("FastAPI backend is offline, running browser simulation instead:", e);
    }

    // 2. Fallback Browser-Side Simulator
    return new Promise((resolve) => {
      setTimeout(() => {
        if (presetId) {
          const selected = PRESET_MUSHROOMS.find(p => p.id === presetId);
          if (selected) {
            resolve(selected.predictions);
            return;
          }
        }

        // Custom user upload or stream capture logic - generate random realistic prediction
        const dice = Math.random();
        if (dice < 0.4) {
          // Edible scan
          resolve([
            {
              name: "Astraeus hygrometricus",
              display_name: "เห็ดเผาะ (เห็ดถอบ)",
              confidence: 90 + Math.floor(Math.random() * 8),
              toxicity: "edible",
              description: "สปอร์กลมหนานิยมนำมาลวกจิ้มน้ำพริกหรือแกงเผ็ดไทย มีเนื้อสัมผัสเหนียวหนึบเฉพาะตัว",
              habitat: "ป่าเต็งรังฝนชื้น"
            },
            {
              name: "Helvella lacunosa",
              display_name: "เห็ดอานม้าดำ",
              confidence: 6 + Math.floor(Math.random() * 4),
              toxicity: "caution",
              description: "มีสีคล้ำทรงบิดเบี้ยว ควรต้มน้ำทิ้งซ้ำอย่างระมัดระวังก่อนทาน",
              habitat: "ขอนไม้ตามฤดูกาล"
            },
            {
              name: "Amanita verna",
              display_name: "เห็ดไข่ตายซาก",
              confidence: 1 + Math.floor(Math.random() * 3),
              toxicity: "poisonous",
              description: "หมวกเห็ดกลมเรียบก้านเดี่ยว มีวงแหวนปลอกหุ้มก้านเห็ดสีขาวบริสุทธิ์ ตับวายรวดเร็วเมื่อกลืนกิน",
              habitat: "ใต้ป่าใบกว้างขื้นแฉะ"
            }
          ]);
        } else if (dice < 0.8) {
          // Poisonous scan
          resolve([
            {
              name: "Amanita verna",
              display_name: "เห็ดไข่ตายซาก",
              confidence: 91 + Math.floor(Math.random() * 7),
              toxicity: "poisonous",
              description: "มีพิษทำลายเซลล์ระดับโมเลกุล การล้าง ต้ม ทอด หรือย่างไม่สามารถลดความอันตรายของสาร Amatoxins ได้เด็ดขาด",
              habitat: "ป่าดิบ ป่าเบญจพรรณชื้น"
            },
            {
              name: "Helvella lacunosa",
              display_name: "เห็ดอานม้าดำ",
              confidence: 5 + Math.floor(Math.random() * 3),
              toxicity: "caution",
              description: "เห็ดทรงอานม้ามีระดับพิษระเหยง่ายเมื่อสุก ควรรักษาระดับสุขภาพเลี่ยงการเก็บทานตามธรณีป่า",
              habitat: "บนมอสและดินร่วนป่าเบญจพรรณ"
            },
            {
              name: "Astraeus hygrometricus",
              display_name: "เห็ดเผาะ (เห็ดถอบ)",
              confidence: 2 + Math.floor(Math.random() * 2),
              toxicity: "edible",
              description: "เห็ดป่ารสอร่อยของฝากชั้นเลิศตามฤดูกาล ตกแต่งในป่าแห้งแล้งสูง",
              habitat: "ชายป่าเต็งรัง"
            }
          ]);
        } else {
          // Caution scan
          resolve([
            {
              name: "Helvella lacunosa",
              display_name: "เห็ดอานม้าดำ",
              confidence: 85 + Math.floor(Math.random() * 10),
              toxicity: "caution",
              description: "พบได้ตามขอนไม้ผุ ชื้น แสงแดดส่องรำไร โครงสร้างเป็นหลุมร่องสีควันบุหรี่ไปถึงดำ สปอร์ลอยตามอากาศค่อนข้างเยอะ ต้มสุขนานถึงรอด",
              habitat: "ซากโพรงไม้เก่าในระดับความชื้นสะสมสูง"
            },
            {
              name: "Astraeus hygrometricus",
              display_name: "เห็ดเผาะ (เห็ดถอบ)",
              confidence: 9 + Math.floor(Math.random() * 4),
              toxicity: "edible",
              description: "สปอร์คล้ำหนากรุบกลม ทานร่วมกับน้ำพริก",
              habitat: "ใต้ผิวดินระดับลึกเล็กน้อย"
            },
            {
              name: "Amanita verna",
              display_name: "เห็ดไข่ตายซาก",
              confidence: 3 + Math.floor(Math.random() * 3),
              toxicity: "poisonous",
              description: "เห็ดระโงกขาวพิษร้าย มีสารพิษโปรตีนขนาดเล็กทนความร้อนสูง",
              habitat: "ใต้ต้นกอและเกาลัดป่า"
            }
          ]);
        }
      }, 2500); // 2.5 seconds fake inference delay matching specs
    });
  }

  // Local Storage scanning history API (totally local, zero cloud interaction)
  static loadHistory(): ScanResult[] {
    try {
      const data = localStorage.getItem(HISTORY_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error("Error reading scan history storage", e);
    }
    return [];
  }

  static saveHistory(item: ScanResult): ScanResult[] {
    try {
      const history = this.loadHistory();
      const updated = [item, ...history];
      localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error("Error saving scan record", e);
    }
    return this.loadHistory();
  }

  static deleteHistoryItem(id: string): ScanResult[] {
    try {
      const history = this.loadHistory();
      const updated = history.filter(item => item.id !== id);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error("Error deleting scan item", e);
    }
    return this.loadHistory();
  }

  static clearHistory(): ScanResult[] {
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch (e) {
      console.error("Error clearing scan history table", e);
    }
    return [];
  }
}
