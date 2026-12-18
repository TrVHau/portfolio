export type SkillGroup = {
  title: string;
  items: string[];
};

export type Project = {
  name: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  href: string;
  accent: string;
  accentRgb: [number, number, number];
};

export type Achievement = {
  title: string;
  description: string;
  image: string;
};

export const navItems = [
  { label: "Trang chủ", href: "#home" },
  { label: "Giới thiệu", href: "#about" },
  { label: "Dự án", href: "#projects" },
  { label: "Kỹ năng", href: "#skills" },
  { label: "Thành tựu", href: "#achievements" },
  { label: "Liên hệ", href: "#contact" },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Front-end",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Vite", "GTK4"],
  },
  {
    title: "Back-end & Systems",
    items: ["Node.js", "NestJS", "Go", "Rust", "Java", "Spring Boot", "C/C++"],
  },
  {
    title: "Blockchain & Data",
    items: [
      "Solidity",
      "Smart Contract",
      "Hardhat",
      "wagmi / viem",
      "PostgreSQL",
      "Prisma",
      "Redis",
    ],
  },
  {
    title: "Hệ thống & Công cụ",
    items: ["Linux", "Docker", "Git", "GitHub", "Socket.IO", "D-Bus / nftables"],
  },
];

export const marqueeRows: [string[], string[]] = [
  [
    "React",
    "TypeScript",
    "Vite",
    "NestJS",
    "Node.js",
    "Go",
    "Rust",
    "C/C++",
    "GTK4",
    "Java",
    "Spring Boot",
    "HTML",
    "CSS",
  ],
  [
    "Solidity",
    "Hardhat",
    "wagmi / viem",
    "Smart Contract",
    "PostgreSQL",
    "Prisma",
    "Redis",
    "Socket.IO",
    "Linux",
    "Docker",
    "D-Bus / nftables",
    "Git",
    "GitHub",
  ],
];

export const projects: Project[] = [
  {
    name: "Hau CEX",
    category: "CRYPTO EXCHANGE · FULL-STACK",
    description:
      "Sàn giao dịch tiền mã hóa spot mô phỏng end-to-end: NestJS API/Worker, matching engine viết bằng Go dùng số thập phân cố định, sổ cái kép PostgreSQL + Prisma, Redis Streams/Socket.IO realtime và smart contract ExchangeVault bằng Solidity.",
    tags: ["NestJS", "Go", "PostgreSQL", "Redis", "Solidity", "React"],
    image: "https://opengraph.githubassets.com/1/TrVHau/hau-cex",
    href: "https://github.com/TrVHau/hau-cex",
    accent: "#3b82f6",
    accentRgb: [59, 130, 246],
  },
  {
    name: "MultiWiFi",
    category: "LINUX NETWORKING · RUST + GTK4",
    description:
      "Ứng dụng Linux desktop và system daemon cân bằng tải đa đường Wi-Fi (WRR qua nftables/policy routing) và gộp băng thông qua MPTCP tunnel — kết hợp giao diện C11/GTK4 với core & daemon viết bằng Rust.",
    tags: ["Rust", "C11", "GTK4", "Linux", "Networking", "MPTCP"],
    image: "https://opengraph.githubassets.com/1/TrVHau/multi-wifi",
    href: "https://github.com/TrVHau/multi-wifi",
    accent: "#f59e0b",
    accentRgb: [245, 158, 11],
  },
  {
    name: "Melors",
    category: "AUDIO TUI · RUST",
    description:
      "Trình phát nhạc terminal keyboard-first viết bằng Rust: quét thư viện đa định dạng, chỉnh tag metadata ngay trong TUI, đồng bộ lời bài hát .lrc, điều khiển MPRIS2 D-Bus và phổ âm thanh FFT thời gian thực.",
    tags: ["Rust", "TUI", "Audio", "Linux"],
    image: "https://opengraph.githubassets.com/1/TrVHau/melors",
    href: "https://github.com/TrVHau/melors",
    accent: "#a855f7",
    accentRgb: [168, 85, 247],
  },
  {
    name: "Mini Lending Protocol",
    category: "DEFI PROTOCOL · SOLIDITY",
    description:
      "Giao thức lending DeFi lấy cảm hứng từ Aave: hỗ trợ đa tài sản thế chấp, AToken/VariableDebtToken, tính lãi suất theo độ chính xác RAY (1e27), thanh lý và dashboard React + wagmi/viem kết nối Hardhat.",
    tags: ["Solidity", "DeFi", "Hardhat", "React", "TypeScript"],
    image: "https://opengraph.githubassets.com/1/TrVHau/Mini-lending-protocol",
    href: "https://github.com/TrVHau/Mini-lending-protocol",
    accent: "#10b981",
    accentRgb: [16, 185, 129],
  },
  {
    name: "Mini Blockchain",
    category: "P2P BLOCKCHAIN · RUST",
    description:
      "Blockchain mini viết lại hoàn toàn bằng Rust để đi sâu vào lõi: tạo ví, ký giao dịch, đào block, mempool và đồng bộ chuỗi giữa nhiều node qua mạng P2P mesh kèm giao diện REPL tương tác.",
    tags: ["Rust", "Blockchain", "P2P", "CLI"],
    image: "https://opengraph.githubassets.com/1/TrVHau/mini-blockchain",
    href: "https://github.com/TrVHau/mini-blockchain",
    accent: "#06b6d4",
    accentRgb: [6, 182, 212],
  },
  {
    name: "SuiChin Hackathon",
    category: "WEB3 HACKATHON · PRODUCT",
    description:
      "Dự án hackathon tập trung vào ý tưởng rõ ràng, flow gọn và cảm giác demo đủ thuyết phục để mang đi pitching.",
    tags: ["Hackathon", "Web3", "Product"],
    image: "https://opengraph.githubassets.com/1/TrVHau/SuiChin-hackathon",
    href: "https://github.com/TrVHau/SuiChin-hackathon",
    accent: "#ec4899",
    accentRgb: [236, 72, 153],
  },
];

export const achievements: Achievement[] = [
  {
    title: "ICPC 2024",
    description:
      "Dấu mốc rèn tư duy thuật toán và khả năng xử lý vấn đề dưới áp lực.",
    image: `${import.meta.env.BASE_URL}icpc2024.jpg`,
  },
  {
    title: "ICPC 2025",
    description:
      "Cột mốc tiếp theo trong competitive programming - vẫn đang đi đều tay.",
    image: `${import.meta.env.BASE_URL}icpc2025.jpg`,
  },
  {
    title: "SuiChin Hackathon",
    description:
      "Hackathon Web3 - ý tưởng rõ ràng, flow gọn, pitch được trên sân khấu thật.",
    image: `${import.meta.env.BASE_URL}sui-hackathon.jpg`,
  },
];

export const highlights = [
  "Web developer định hướng full-stack",
  "Quan tâm blockchain và product thinking",
  "Sinh viên PTIT - B23DCCN287",
];
