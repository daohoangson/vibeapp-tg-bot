## 🛠️ Tech Stack

| Layer         | Technology                          |
| ------------- | ----------------------------------- |
| **Framework** | Next.js 16 (App Router)             |
| **Hosting**   | Vercel                              |
| **Styling**   | Tailwind CSS                        |
| **AI**        | Vercel AI SDK                       |
| **Database**  | Không cần cho MVP (state in-memory) |

### Lưu ý:

- Chat history chỉ lưu trong session (refresh = mất)
- Không cần authentication cho MVP
- Deploy trực tiếp lên Vercel

---

## 📋 Cấu trúc App:

### 1. **Màn hình chính - 4 Cửa Sổ Hành Vi**

- Hiển thị dạng **1 cột, 4 hàng** (vertical stack)
- Ở giữa có **đường biên chấp nhận** (Line of Acceptance)
- 2 thẻ trên đường biên: hành vi chấp nhận được
- 2 thẻ dưới đường biên: hành vi không chấp nhận được

#### Layout Visual:

```
┌─────────────────────────────────┐
│  👂 Con có vấn đề               │  ← Active
│     Khi con gặp khó khăn...     │
├─────────────────────────────────┤
│  💚 Không có vấn đề             │  ← Active
│     Thời gian bình thường       │
╠═════════════════════════════════╣  ← ĐƯỜNG BIÊN CHẤP NHẬN
│  🗣️ Tôi có vấn đề              │  ← Disabled
│     Coming soon...              │
├─────────────────────────────────┤
│  🤝 Xung đột                    │  ← Disabled
│     Coming soon...              │
└─────────────────────────────────┘
```

#### UI Config:

```typescript
const windows = [
  { id: "other-problem", title: "Con có vấn đề", color: "blue", icon: "👂" },
  { id: "no-problem", title: "Không có vấn đề", color: "green", icon: "💚" },
  // --- Đường biên chấp nhận ---
  {
    id: "my-problem",
    title: "Tôi có vấn đề",
    color: "orange",
    icon: "🗣️",
    disabled: true,
  },
  {
    id: "both-problem",
    title: "Xung đột",
    color: "purple",
    icon: "🤝",
    disabled: true,
  },
];
```

### 2. **Màn hình Chat** (khi chọn 1 cửa sổ)

#### Layout Visual:

```
┌─────────────────────────────────────────┐
│  ← Quay lại    Con có vấn đề      👂    │  ← Header (fixed top)
├─────────────────────────────────────────┤
│  ┌─────────────────────────────────┐    │
│  │ Kỹ năng: [Lắng nghe] [Phản hồi] │    │  ← Skills (collapsible)
│  │                                  │    │
│  │ ✅ Nên: Thinh lặng, ghi nhận    │    │
│  │ ❌ Tránh: 12 rào cản            │    │
│  │                        [Thu gọn] │    │
│  └─────────────────────────────────┘    │
├─────────────────────────────────────────┤
│                                         │
│  ┌─────────────────────────────────┐    │
│  │ 🧑 Con tôi nói: "Con ghét em!"  │    │  ← User message
│  └─────────────────────────────────┘    │
│                                         │
│  ┌─────────────────────────────────┐    │
│  │ 🤖 Phân tích:                   │    │  ← AI response
│  │ Con đang thể hiện cảm xúc...    │    │
│  │                                  │    │
│  │ 💡 Gợi ý:                       │    │
│  │ "Con đang cảm thấy khó chịu..." │    │
│  └─────────────────────────────────┘    │
│                                         │  ← Chat area (scrollable)
├─────────────────────────────────────────┤
│  ┌─────────────────────────────────┐  [Gửi] │  ← Input (fixed bottom)
│  │ Nhập tình huống hoặc câu nói    │        │
│  └─────────────────────────────────┘        │
└─────────────────────────────────────────────┘
```

#### Chi tiết các phần:

| Phần               | Behavior                            | Vị trí       |
| ------------------ | ----------------------------------- | ------------ |
| **Header**         | Tiêu đề + icon cửa sổ, nút quay lại | Fixed top    |
| **Skills Summary** | Collapsible, mặc định mở            | Dưới header  |
| **Chat Area**      | Scrollable, tin nhắn mới ở dưới     | Giữa         |
| **Input**          | Textarea + nút Gửi                  | Fixed bottom |

#### Responsive:

| Breakpoint | Behavior                             |
| ---------- | ------------------------------------ |
| Mobile     | Full width, skills swipe để xem thêm |
| Desktop    | Max-width 600px, centered            |

#### Nội dung Skills Summary theo cửa sổ:

| Cửa sổ          | Tags                        | Nên                              | Tránh            |
| --------------- | --------------------------- | -------------------------------- | ---------------- |
| `other-problem` | Lắng nghe, Phản hồi cảm xúc | Thinh lặng, ghi nhận, phản ánh   | 12 rào cản       |
| `no-problem`    | Tự bộc lộ, Phòng ngừa       | I-Message, Điều chỉnh môi trường | Khen chung chung |

---

## 📚 3 Nhóm Kỹ Năng P.E.T.

_(Áp dụng cho cả `other-problem` và `no-problem`)_

### 1. Kỹ năng trợ giúp

Sử dụng khi con cần hỗ trợ, chia sẻ.

**Lắng nghe cơ bản:**

| Kỹ năng                  | Mô tả                                    |
| ------------------------ | ---------------------------------------- |
| Sự thinh lặng            | Im lặng, tạo không gian cho con          |
| Đáp lại bằng sự ghi nhận | "Ừ", "À", "Con nói tiếp đi"              |
| Cởi mở đón nhận          | Thể hiện sự quan tâm qua ánh mắt, cử chỉ |
| Khuyến khích trẻ chia sẻ | "Con muốn kể thêm không?"                |

**Lắng nghe chủ động:** Phản hồi lại cảm xúc của con

**Lỗi hay gặp khi Lắng nghe chủ động:**

| Lỗi             | Mô tả                                         |
| --------------- | --------------------------------------------- |
| Phóng đại       | Làm quá vấn đề của con                        |
| Thêm thắt       | Thêm ý kiến/suy đoán của mình vào             |
| Hối thúc        | Vội vàng muốn con nói nhanh                   |
| Phân tích       | Cố giải thích nguyên nhân                     |
| Giảm nhẹ        | "Có gì đâu mà buồn"                           |
| Lược bỏ         | Bỏ qua phần quan trọng con nói                |
| Chậm chạp       | Phản hồi quá chậm, con mất hứng               |
| Lặp lại như vẹt | Chỉ nhắc lại y nguyên, không phản ánh cảm xúc |

**12 Rào cản giao tiếp (KHÔNG NÊN):**

| #   | Rào cản                              | Ví dụ                              |
| --- | ------------------------------------ | ---------------------------------- |
| 1   | Ra lệnh, chỉ đạo                     | "Con phải...", "Ngừng khóc ngay!"  |
| 2   | Cảnh báo, đe dọa                     | "Nếu con còn..., mẹ sẽ..."         |
| 3   | Rao giảng                            | "Con nên biết rằng..."             |
| 4   | Khuyên răn, đưa ra giải pháp         | "Tại sao con không thử..."         |
| 5   | Thuyết phục, lý lẽ                   | "Nhưng mà logic là..."             |
| 6   | Phán xét, chỉ trích, đổ lỗi          | "Con sai rồi", "Tại con..."        |
| 7   | Tán dương, đồng tình                 | "Con giỏi lắm" (khi con đang buồn) |
|     | **→ 4, 5, 6, 7: Gây cảm giác lo sợ** |                                    |
| 8   | Chửi rủa, chế nhạo                   | "Đồ hư", "Sao con ngốc vậy"        |
| 9   | Phân tích, chuẩn đoán                | "Vấn đề của con là..."             |
| 10  | An ủi                                | "Không sao đâu", "Rồi sẽ ổn thôi"  |
|     | **→ 8, 9, 10: Gây cảm giác cô độc**  |                                    |
| 11  | Chất vấn                             | "Tại sao con làm vậy?"             |
| 12  | Né tránh                             | "Thôi không nói chuyện này nữa"    |

**Từ vựng cảm xúc mẫu:**

`an tâm` `an toàn` `cáu kỉnh` `chán nản` `hoang mang` `hoảng sợ` `nhụt chí` `phấn chấn` `tồi tệ` `tổn thương`

---

### 2. Kỹ năng tự bộc lộ

Chia sẻ về bản thân để con hiểu bạn hơn, xây dựng gần gũi, làm gương bày tỏ cảm xúc.

| Loại            | Cấu trúc | Ví dụ                                                                         |
| --------------- | -------- | ----------------------------------------------------------------------------- |
| Tôi tường thuật | 1 vế câu | "Mẹ thích ăn kem"                                                             |
| Tôi tích cực    | 3 vế câu | "Mẹ rất vui khi con dọn phòng, vì mẹ thấy con đã tự giác, mẹ cảm thấy tự hào" |

---

### 3. Kỹ năng phòng ngừa

Chủ động tạo môi trường và thói quen tốt để giảm xung đột.

| Kỹ năng                   | Mô tả                     | Ví dụ                                  |
| ------------------------- | ------------------------- | -------------------------------------- |
| Tôi ngăn ngừa             | Thông điệp Tôi 2 vế       | "Mẹ cần yên tĩnh, vì mẹ đang làm việc" |
| Điều chỉnh môi trường     | Thêm / Loại bỏ / Thay đổi | Cất đồ dễ vỡ, thêm ghế nhỏ             |
| Cân bằng 3 loại thời gian | Phân bổ hợp lý            | Xem bảng bên dưới                      |

**3 loại thời gian cần cân bằng:**

| Loại                      | Mô tả                    | Ví dụ                    |
| ------------------------- | ------------------------ | ------------------------ |
| Thời gian một mình        | Con tự chơi, tự khám phá | Đọc sách, vẽ tranh       |
| Thời gian với người khác  | Tương tác xã hội         | Chơi với bạn, anh chị em |
| Thời gian hoạt động chung | Cha mẹ - con cùng làm    | Nấu ăn cùng, đi dạo      |

---

## 🎯 Áp dụng kỹ năng theo cửa sổ

| Cửa sổ          | Kỹ năng chính                     | Ghi chú                              |
| --------------- | --------------------------------- | ------------------------------------ |
| `other-problem` | **Trợ giúp** (Lắng nghe chủ động) | Tập trung phản hồi cảm xúc           |
| `no-problem`    | **Tự bộc lộ** + **Phòng ngừa**    | Xây dựng quan hệ, tạo môi trường tốt |

**c) Khu vực Chat**

- Khung hiển thị tin nhắn
- Ô nhập liệu
- Nút gửi

## 🎯 Chức năng chính:

1. **Phân loại tình huống** - 4 cửa sổ giúp xác định loại vấn đề
2. **Hướng dẫn kỹ năng** - Hiển thị lý thuyết P.E.T. phù hợp
3. **Chat AI phân tích**:
   - Nhận input từ người dùng (tình huống hoặc câu nói)
   - Phân tích điểm yếu (You-Message, roadblocks, v.v.)
   - Gợi ý cách nói đúng theo Gordon
   - Giải thích tại sao cách mới hiệu quả hơn

Về cơ bản đây là một **coaching tool tương tác** giúp cha mẹ thực hành giao tiếp hiệu quả với con theo phương pháp P.E.T.

---

## 📁 Cấu trúc Project

```
gordon-app/
├── app/
│   ├── layout.tsx          # Root layout với Tailwind
│   ├── page.tsx             # Màn hình chính (4 cửa sổ)
│   ├── chat/
│   │   └── [windowId]/
│   │       └── page.tsx     # Màn hình chat động
│   └── api/
│       └── chat/
│           └── route.ts     # API endpoint cho Vercel AI SDK
├── components/
│   ├── WindowCard.tsx       # Component thẻ cửa sổ
│   ├── ChatMessage.tsx      # Component tin nhắn
│   ├── ChatInput.tsx        # Component nhập tin nhắn
│   └── SkillsSummary.tsx    # Component tóm tắt kỹ năng
├── lib/
│   ├── windows.ts           # Data 4 cửa sổ hành vi
│   └── prompts.ts           # System prompts cho AI
├── docs/
│   └── feat/
│       └── mvp.md
├── tailwind.config.ts
├── next.config.ts
└── package.json
```
