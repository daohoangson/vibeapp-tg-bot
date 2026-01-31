import type { Window, WindowSkills } from "./types";

export const windows: Window[] = [
  {
    id: "other-problem",
    title: "Con có vấn đề",
    description: "Khi con gặp khó khăn, buồn, tức giận...",
    icon: "👂",
    color: "blue",
    disabled: false,
  },
  {
    id: "no-problem",
    title: "Không có vấn đề",
    description: "Thời gian bình thường, vui vẻ",
    icon: "💚",
    color: "green",
    disabled: false,
  },
  {
    id: "my-problem",
    title: "Tôi có vấn đề",
    description: "Khi hành vi của con ảnh hưởng đến bạn",
    icon: "🗣️",
    color: "orange",
    disabled: true,
  },
  {
    id: "both-problem",
    title: "Xung đột",
    description: "Cả hai đều có nhu cầu mâu thuẫn",
    icon: "🤝",
    color: "purple",
    disabled: true,
  },
];

export const windowSkills: Record<string, WindowSkills> = {
  "other-problem": {
    tags: ["Lắng nghe", "Phản hồi cảm xúc"],
    shouldDo: ["Thinh lặng", "Ghi nhận", "Phản ánh cảm xúc"],
    shouldAvoid: ["12 rào cản giao tiếp"],
  },
  "no-problem": {
    tags: ["Tự bộc lộ", "Phòng ngừa"],
    shouldDo: ["Thông điệp Tôi", "Điều chỉnh môi trường"],
    shouldAvoid: ["Khen chung chung", "So sánh"],
  },
};

export function getWindowById(id: string): Window | undefined {
  return windows.find((w) => w.id === id);
}

export function getWindowSkills(id: string): WindowSkills | undefined {
  return windowSkills[id];
}
