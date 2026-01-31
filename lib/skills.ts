import type { Roadblock, ActiveListeningMistake, Skill } from "./types";

// Basic listening skills
export const basicListeningSkills: Skill[] = [
  {
    name: "Sự thinh lặng",
    description: "Im lặng, tạo không gian cho con",
  },
  {
    name: "Đáp lại bằng sự ghi nhận",
    description: '"Ừ", "À", "Con nói tiếp đi"',
  },
  {
    name: "Cởi mở đón nhận",
    description: "Thể hiện sự quan tâm qua ánh mắt, cử chỉ",
  },
  {
    name: "Khuyến khích trẻ chia sẻ",
    description: '"Con muốn kể thêm không?"',
  },
];

// 12 Communication roadblocks
export const roadblocks: Roadblock[] = [
  {
    id: 1,
    name: "Ra lệnh, chỉ đạo",
    example: '"Con phải...", "Ngừng khóc ngay!"',
  },
  { id: 2, name: "Cảnh báo, đe dọa", example: '"Nếu con còn..., mẹ sẽ..."' },
  { id: 3, name: "Rao giảng", example: '"Con nên biết rằng..."' },
  {
    id: 4,
    name: "Khuyên răn, đưa ra giải pháp",
    example: '"Tại sao con không thử..."',
  },
  { id: 5, name: "Thuyết phục, lý lẽ", example: '"Nhưng mà logic là..."' },
  {
    id: 6,
    name: "Phán xét, chỉ trích, đổ lỗi",
    example: '"Con sai rồi", "Tại con..."',
  },
  {
    id: 7,
    name: "Tán dương, đồng tình",
    example: '"Con giỏi lắm" (khi con đang buồn)',
  },
  { id: 8, name: "Chửi rủa, chế nhạo", example: '"Đồ hư", "Sao con ngốc vậy"' },
  { id: 9, name: "Phân tích, chuẩn đoán", example: '"Vấn đề của con là..."' },
  { id: 10, name: "An ủi", example: '"Không sao đâu", "Rồi sẽ ổn thôi"' },
  { id: 11, name: "Chất vấn", example: '"Tại sao con làm vậy?"' },
  { id: 12, name: "Né tránh", example: '"Thôi không nói chuyện này nữa"' },
];

// Roadblocks that cause fear (4, 5, 6, 7)
export const roadblocksCausingFear = [4, 5, 6, 7];

// Roadblocks that cause loneliness (8, 9, 10)
export const roadblocksCausingLoneliness = [8, 9, 10];

// Active listening mistakes
export const activeListeningMistakes: ActiveListeningMistake[] = [
  { name: "Phóng đại", description: "Làm quá vấn đề của con" },
  { name: "Thêm thắt", description: "Thêm ý kiến/suy đoán của mình vào" },
  { name: "Hối thúc", description: "Vội vàng muốn con nói nhanh" },
  { name: "Phân tích", description: "Cố giải thích nguyên nhân" },
  { name: "Giảm nhẹ", description: '"Có gì đâu mà buồn"' },
  { name: "Lược bỏ", description: "Bỏ qua phần quan trọng con nói" },
  { name: "Chậm chạp", description: "Phản hồi quá chậm, con mất hứng" },
  {
    name: "Lặp lại như vẹt",
    description: "Chỉ nhắc lại y nguyên, không phản ánh cảm xúc",
  },
];

// Emotion vocabulary
export const emotionVocabulary = [
  "an tâm",
  "an toàn",
  "cáu kỉnh",
  "chán nản",
  "hoang mang",
  "hoảng sợ",
  "nhụt chí",
  "phấn chấn",
  "tồi tệ",
  "tổn thương",
];

// I-Message types for self-disclosure
export const iMessageTypes = [
  {
    name: "Tôi tường thuật",
    structure: "1 vế câu",
    example: '"Mẹ thích ăn kem"',
  },
  {
    name: "Tôi tích cực",
    structure: "3 vế câu",
    example:
      '"Mẹ rất vui khi con dọn phòng, vì mẹ thấy con đã tự giác, mẹ cảm thấy tự hào"',
  },
  {
    name: "Tôi ngăn ngừa",
    structure: "2 vế câu",
    example: '"Mẹ cần yên tĩnh, vì mẹ đang làm việc"',
  },
];

// Environment adjustment techniques
export const environmentAdjustments = [
  {
    name: "Thêm vào môi trường",
    description: "Bổ sung thứ mới để hỗ trợ",
    example: "Thêm ghế nhỏ để con tự rửa tay",
  },
  {
    name: "Loại bỏ khỏi môi trường",
    description: "Bỏ đi thứ gây vấn đề",
    example: "Cất đồ dễ vỡ khi con còn nhỏ",
  },
  {
    name: "Thay đổi môi trường",
    description: "Sắp xếp lại cho phù hợp",
    example: "Chuyển góc học tập ra xa TV",
  },
];

// Three types of time to balance
export const timeTypes = [
  {
    name: "Thời gian một mình",
    description: "Con tự chơi, tự khám phá",
    examples: ["Đọc sách", "Vẽ tranh"],
  },
  {
    name: "Thời gian với người khác",
    description: "Tương tác xã hội",
    examples: ["Chơi với bạn", "Chơi với anh chị em"],
  },
  {
    name: "Thời gian hoạt động chung",
    description: "Cha mẹ - con cùng làm",
    examples: ["Nấu ăn cùng", "Đi dạo"],
  },
];
