// Kindergarten English Vocabulary Dataset
// Curated for ages 3-7 with Thai translations, phonetic hints, and difficulty levels

window.VOCAB_CATEGORIES = [
  { id: 'all', name: 'ทั้งหมด', nameEn: 'All', icon: '🌟', color: '#8B5CF6' },
  { id: 'fruits', name: 'ผลไม้', nameEn: 'Fruits', icon: '🥭', color: '#F97316' },
  { id: 'animals', name: 'สัตว์น่ารัก', nameEn: 'Animals', icon: '🐶', color: '#10B981' },
  { id: 'colors', name: 'สีสัน', nameEn: 'Colors', icon: '🎨', color: '#EC4899' },
  { id: 'numbers', name: 'ตัวเลข', nameEn: 'Numbers', icon: '🔢', color: '#3B82F6' },
  { id: 'food', name: 'อาหารและขนม', nameEn: 'Food', icon: '🍰', color: '#EF4444' },
  { id: 'nature', name: 'ธรรมชาติ', nameEn: 'Nature', icon: '🌈', color: '#06B6D4' },
  { id: 'vehicles', name: 'ยานพาหนะ', nameEn: 'Vehicles', icon: '🚗', color: '#F59E0B' },
  { id: 'school', name: 'ของใช้รอบตัว', nameEn: 'Things', icon: '✏️', color: '#6366F1' }
];

window.VOCAB_LIST = [
  // Fruits (starts with the exact sequence from the reference video!)
  { word: 'MANGO', thai: 'มะม่วง', phonetic: 'แมง-โก', emoji: '🥭', category: 'fruits', level: 2 },
  { word: 'GRAPE', thai: 'องุ่น', phonetic: 'เกรพ', emoji: '🍇', category: 'fruits', level: 2 },
  { word: 'PEACH', thai: 'ลูกพีช', phonetic: 'พีช', emoji: '🍑', category: 'fruits', level: 2 },
  { word: 'MELON', thai: 'เมล่อน', phonetic: 'เม-ล่อน', emoji: '🍈', category: 'fruits', level: 2 },
  { word: 'APPLE', thai: 'แอปเปิล', phonetic: 'แอพ-เพิล', emoji: '🍎', category: 'fruits', level: 2 },
  { word: 'KIWI', thai: 'กีวี', phonetic: 'คี-วี', emoji: '🥝', category: 'fruits', level: 1 },
  { word: 'PEAR', thai: 'ลูกแพร์', phonetic: 'แพร์', emoji: '🍐', category: 'fruits', level: 1 },
  { word: 'PLUM', thai: 'ลูกพลัม', phonetic: 'พลัม', emoji: '🫐', category: 'fruits', level: 1 },
  { word: 'LEMON', thai: 'เลมอน', phonetic: 'เล-มอน', emoji: '🍋', category: 'fruits', level: 2 },
  { word: 'BANANA', thai: 'กล้วย', phonetic: 'บะ-นา-นะ', emoji: '🍌', category: 'fruits', level: 3 },
  { word: 'ORANGE', thai: 'ส้ม', phonetic: 'ออ-เรนจ์', emoji: '🍊', category: 'fruits', level: 3 },
  { word: 'CHERRY', thai: 'เชอร์รี', phonetic: 'เชอ-รี', emoji: '🍒', category: 'fruits', level: 3 },

  // Animals
  { word: 'CAT', thai: 'แมว', phonetic: 'แคท', emoji: '🐱', category: 'animals', level: 1 },
  { word: 'DOG', thai: 'สุนัข', phonetic: 'ด็อก', emoji: '🐶', category: 'animals', level: 1 },
  { word: 'PIG', thai: 'หมู', phonetic: 'พิก', emoji: '🐷', category: 'animals', level: 1 },
  { word: 'COW', thai: 'วัว', phonetic: 'คาว', emoji: '🐮', category: 'animals', level: 1 },
  { word: 'BEE', thai: 'ผึ้ง', phonetic: 'บี', emoji: '🐝', category: 'animals', level: 1 },
  { word: 'ANT', thai: 'มด', phonetic: 'แอนท์', emoji: '🐜', category: 'animals', level: 1 },
  { word: 'DUCK', thai: 'เป็ด', phonetic: 'ดัค', emoji: '🦆', category: 'animals', level: 1 },
  { word: 'FROG', thai: 'กบ', phonetic: 'ฟร็อก', emoji: '🐸', category: 'animals', level: 1 },
  { word: 'FISH', thai: 'ปลา', phonetic: 'ฟิช', emoji: '🐟', category: 'animals', level: 1 },
  { word: 'BIRD', thai: 'นก', phonetic: 'เบิร์ด', emoji: '🐦', category: 'animals', level: 1 },
  { word: 'BEAR', thai: 'หมี', phonetic: 'แบร์', emoji: '🐻', category: 'animals', level: 1 },
  { word: 'LION', thai: 'สิงโต', phonetic: 'ไล-ออน', emoji: '🦁', category: 'animals', level: 1 },
  { word: 'TIGER', thai: 'เสือ', phonetic: 'ไท-เกอร์', emoji: '🐯', category: 'animals', level: 2 },
  { word: 'PANDA', thai: 'แพนด้า', phonetic: 'แพน-ด้า', emoji: '🐼', category: 'animals', level: 2 },
  { word: 'RABBIT', thai: 'กระต่าย', phonetic: 'แรบ-บิท', emoji: '🐰', category: 'animals', level: 3 },
  { word: 'MONKEY', thai: 'ลิง', phonetic: 'มัง-คี', emoji: '🐵', category: 'animals', level: 3 },

  // Colors
  { word: 'RED', thai: 'สีแดง', phonetic: 'เรด', emoji: '🟥', category: 'colors', level: 1, swatch: '#EF4444' },
  { word: 'BLUE', thai: 'สีน้ำเงิน', phonetic: 'บลู', emoji: '🟦', category: 'colors', level: 1, swatch: '#3B82F6' },
  { word: 'PINK', thai: 'สีชมพู', phonetic: 'พิงค์', emoji: '🩷', category: 'colors', level: 1, swatch: '#EC4899' },
  { word: 'GREEN', thai: 'สีเขียว', phonetic: 'กรีน', emoji: '🟩', category: 'colors', level: 2, swatch: '#22C55E' },
  { word: 'BLACK', thai: 'สีดำ', phonetic: 'แบล็ค', emoji: '⬛', category: 'colors', level: 2, swatch: '#1E293B' },
  { word: 'WHITE', thai: 'สีขาว', phonetic: 'ไวท์', emoji: '⬜', category: 'colors', level: 2, swatch: '#F8FAFC' },
  { word: 'BROWN', thai: 'สีน้ำตาล', phonetic: 'บราวน์', emoji: '🟫', category: 'colors', level: 2, swatch: '#92400E' },
  { word: 'YELLOW', thai: 'สีเหลือง', phonetic: 'เยล-โล', emoji: '🟨', category: 'colors', level: 3, swatch: '#FACC15' },
  { word: 'PURPLE', thai: 'สีม่วง', phonetic: 'เพอ-เพิล', emoji: '🟪', category: 'colors', level: 3, swatch: '#A855F7' },

  // Numbers (1 - 20)
  { word: 'ONE', thai: 'หนึ่ง (1)', phonetic: 'วัน', emoji: '1️⃣', badgeText: '1', badgeColor: '#3B82F6', category: 'numbers', level: 1 },
  { word: 'TWO', thai: 'สอง (2)', phonetic: 'ทู', emoji: '2️⃣', badgeText: '2', badgeColor: '#EC4899', category: 'numbers', level: 1 },
  { word: 'THREE', thai: 'สาม (3)', phonetic: 'ทรี', emoji: '3️⃣', badgeText: '3', badgeColor: '#F97316', category: 'numbers', level: 2 },
  { word: 'FOUR', thai: 'สี่ (4)', phonetic: 'โฟร์', emoji: '4️⃣', badgeText: '4', badgeColor: '#10B981', category: 'numbers', level: 1 },
  { word: 'FIVE', thai: 'ห้า (5)', phonetic: 'ไฟฟ์', emoji: '5️⃣', badgeText: '5', badgeColor: '#8B5CF6', category: 'numbers', level: 1 },
  { word: 'SIX', thai: 'หก (6)', phonetic: 'ซิกส์', emoji: '6️⃣', badgeText: '6', badgeColor: '#EF4444', category: 'numbers', level: 1 },
  { word: 'SEVEN', thai: 'เจ็ด (7)', phonetic: 'เซ-เว่น', emoji: '7️⃣', badgeText: '7', badgeColor: '#06B6D4', category: 'numbers', level: 2 },
  { word: 'EIGHT', thai: 'แปด (8)', phonetic: 'เอท', emoji: '8️⃣', badgeText: '8', badgeColor: '#F59E0B', category: 'numbers', level: 2 },
  { word: 'NINE', thai: 'เก้า (9)', phonetic: 'ไนน์', emoji: '9️⃣', badgeText: '9', badgeColor: '#6366F1', category: 'numbers', level: 1 },
  { word: 'TEN', thai: 'สิบ (10)', phonetic: 'เท็น', emoji: '🔟', badgeText: '10', badgeColor: '#14B8A6', category: 'numbers', level: 1 },
  { word: 'ELEVEN', thai: 'สิบเอ็ด (11)', phonetic: 'อิ-เลฟ-เว่น', emoji: '🔢', badgeText: '11', badgeColor: '#3B82F6', category: 'numbers', level: 3 },
  { word: 'TWELVE', thai: 'สิบสอง (12)', phonetic: 'ทเวลฟ์', emoji: '🔢', badgeText: '12', badgeColor: '#EC4899', category: 'numbers', level: 3 },
  { word: 'THIRTEEN', thai: 'สิบสาม (13)', phonetic: 'เธอร์-ทีน', emoji: '🔢', badgeText: '13', badgeColor: '#F97316', category: 'numbers', level: 3 },
  { word: 'FOURTEEN', thai: 'สิบสี่ (14)', phonetic: 'ฟอร์-ทีน', emoji: '🔢', badgeText: '14', badgeColor: '#10B981', category: 'numbers', level: 3 },
  { word: 'FIFTEEN', thai: 'สิบห้า (15)', phonetic: 'ฟิฟ-ทีน', emoji: '🔢', badgeText: '15', badgeColor: '#8B5CF6', category: 'numbers', level: 3 },
  { word: 'SIXTEEN', thai: 'สิบหก (16)', phonetic: 'ซิกซ์-ทีน', emoji: '🔢', badgeText: '16', badgeColor: '#EF4444', category: 'numbers', level: 3 },
  { word: 'SEVENTEEN', thai: 'สิบเจ็ด (17)', phonetic: 'เซ-เว่น-ทีน', emoji: '🔢', badgeText: '17', badgeColor: '#06B6D4', category: 'numbers', level: 3 },
  { word: 'EIGHTEEN', thai: 'สิบแปด (18)', phonetic: 'เอท-ทีน', emoji: '🔢', badgeText: '18', badgeColor: '#F59E0B', category: 'numbers', level: 3 },
  { word: 'NINETEEN', thai: 'สิบเก้า (19)', phonetic: 'ไนน์-ทีน', emoji: '🔢', badgeText: '19', badgeColor: '#6366F1', category: 'numbers', level: 3 },
  { word: 'TWENTY', thai: 'ยี่สิบ (20)', phonetic: 'ทเวน-ตี้', emoji: '🔢', badgeText: '20', badgeColor: '#14B8A6', category: 'numbers', level: 3 },

  // Food & Snacks
  { word: 'EGG', thai: 'ไข่', phonetic: 'เอ้ก', emoji: '🥚', category: 'food', level: 1 },
  { word: 'CAKE', thai: 'เค้ก', phonetic: 'เค้ก', emoji: '🍰', category: 'food', level: 1 },
  { word: 'MILK', thai: 'นม', phonetic: 'มิลค์', emoji: '🥛', category: 'food', level: 1 },
  { word: 'RICE', thai: 'ข้าว', phonetic: 'ไรซ์', emoji: '🍚', category: 'food', level: 1 },
  { word: 'CORN', thai: 'ข้าวโพด', phonetic: 'คอร์น', emoji: '🌽', category: 'food', level: 1 },
  { word: 'BREAD', thai: 'ขนมปัง', phonetic: 'เบรด', emoji: '🍞', category: 'food', level: 2 },
  { word: 'PIZZA', thai: 'พิซซ่า', phonetic: 'พิซ-ซ่า', emoji: '🍕', category: 'food', level: 2 },
  { word: 'DONUT', thai: 'โดนัท', phonetic: 'โด-นัท', emoji: '🍩', category: 'food', level: 2 },
  { word: 'COOKIE', thai: 'คุกกี้', phonetic: 'คุก-กี้', emoji: '🍪', category: 'food', level: 3 },

  // Nature
  { word: 'SUN', thai: 'พระอาทิตย์', phonetic: 'ซัน', emoji: '☀️', category: 'nature', level: 1 },
  { word: 'MOON', thai: 'พระจันทร์', phonetic: 'มูน', emoji: '🌙', category: 'nature', level: 1 },
  { word: 'STAR', thai: 'ดาว', phonetic: 'สตาร์', emoji: '⭐', category: 'nature', level: 1 },
  { word: 'TREE', thai: 'ต้นไม้', phonetic: 'ทรี', emoji: '🌳', category: 'nature', level: 1 },
  { word: 'RAIN', thai: 'ฝน', phonetic: 'เรน', emoji: '🌧️', category: 'nature', level: 1 },
  { word: 'CLOUD', thai: 'ก้อนเมฆ', phonetic: 'คลาวด์', emoji: '☁️', category: 'nature', level: 2 },
  { word: 'FLOWER', thai: 'ดอกไม้', phonetic: 'ฟลาว-เออร์', emoji: '🌸', category: 'nature', level: 3 },

  // Vehicles
  { word: 'CAR', thai: 'รถยนต์', phonetic: 'คาร์', emoji: '🚗', category: 'vehicles', level: 1 },
  { word: 'BUS', thai: 'รถบัส', phonetic: 'บัส', emoji: '🚌', category: 'vehicles', level: 1 },
  { word: 'VAN', thai: 'รถตู้', phonetic: 'แวน', emoji: '🚐', category: 'vehicles', level: 1 },
  { word: 'BOAT', thai: 'เรือ', phonetic: 'โบ๊ท', emoji: '⛵', category: 'vehicles', level: 1 },
  { word: 'BIKE', thai: 'จักรยาน', phonetic: 'ไบค์', emoji: '🚲', category: 'vehicles', level: 1 },
  { word: 'TRAIN', thai: 'รถไฟ', phonetic: 'เทรน', emoji: '🚂', category: 'vehicles', level: 2 },
  { word: 'PLANE', thai: 'เครื่องบิน', phonetic: 'เพลน', emoji: '✈️', category: 'vehicles', level: 2 },
  { word: 'TRUCK', thai: 'รถบรรทุก', phonetic: 'ทรัค', emoji: '🚚', category: 'vehicles', level: 2 },

  // School & Everyday Things
  { word: 'PEN', thai: 'ปากกา', phonetic: 'เพน', emoji: '🖊️', category: 'school', level: 1 },
  { word: 'BAG', thai: 'กระเป๋า', phonetic: 'แบ็ก', emoji: '🎒', category: 'school', level: 1 },
  { word: 'HAT', thai: 'หมวก', phonetic: 'แฮท', emoji: '👒', category: 'school', level: 1 },
  { word: 'BOOK', thai: 'หนังสือ', phonetic: 'บุ๊ค', emoji: '📖', category: 'school', level: 1 },
  { word: 'BALL', thai: 'ลูกบอล', phonetic: 'บอล', emoji: '⚽', category: 'school', level: 1 },
  { word: 'CLOCK', thai: 'นาฬิกา', phonetic: 'คล็อก', emoji: '⏰', category: 'school', level: 2 },
  { word: 'HOUSE', thai: 'บ้าน', phonetic: 'เฮาส์', emoji: '🏠', category: 'school', level: 2 },
  { word: 'CHAIR', thai: 'เก้าอี้', phonetic: 'แชร์', emoji: '🪑', category: 'school', level: 2 }
];
