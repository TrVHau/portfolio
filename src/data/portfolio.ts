export type SkillGroup = {
  title: string;
  summary: string;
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
  category: string;
  description: string;
  image: string;
};

export type DisclosureRow = {
  label: string;
  value: string;
  masked?: string;
};

export type DisclosureTier = {
  index: string;
  badge: string;
  eyebrow: string;
  headline: string;
  description: string;
  theme: "public" | "shielded" | "confidential";
  rows: DisclosureRow[];
};

export const navItems = [
  { label: "Giới thiệu", href: "#about" },
  { label: "Dự án", href: "#projects" },
  { label: "Kỹ năng", href: "#skills" },
  { label: "Thành tựu", href: "#achievements" },
];

export const stackMarquee: string[] = [
  "REACT",
  "TYPESCRIPT",
  "NESTJS",
  "GO",
  "RUST",
  "SOLIDITY",
  "HARDHAT",
  "WAGMI / VIEM",
  "POSTGRESQL",
  "PRISMA",
  "REDIS",
  "GTK4",
  "C / C++",
  "LINUX",
  "DOCKER",
  "MPTCP",
  "NFTABLES",
  "SOCKET.IO",
];

export const disclosureTiers: DisclosureTier[] = [
  {
    index: "01",
    badge: "01 · PUBLIC",
    eyebrow: "01 · PUBLIC · PROFILE",
    headline: "Nền tảng rõ ràng.",
    description:
      "Sinh viên CNTT tại PTIT, định hướng full-stack và product thinking. Ưu tiên kiến trúc mạch lạc, tốc độ phản hồi nhanh và khả năng mang ra demo thật.",
    theme: "public",
    rows: [
      { label: "IDENTITY", value: "Trần Văn Hậu" },
      { label: "INSTITUTION", value: "PTIT · B23DCCN287" },
      { label: "LOCATION", value: "Bắc Ninh / Hà Nội" },
      { label: "EXPERIENCE", value: "3+ năm thực chiến" },
    ],
  },
  {
    index: "02",
    badge: "02 · SHIELDED",
    eyebrow: "02 · SHIELDED · SYSTEMS",
    headline: "Kiến trúc full-stack & hệ thống.",
    description:
      "Từ giao diện React/GTK4 đến backend NestJS/Go, daemon Rust và mạng Linux MPTCP/nftables — mỗi lớp đều được thiết kế chặt chẽ và kiểm soát trạng thái rõ ràng.",
    theme: "shielded",
    rows: [
      { label: "FRONTEND", value: "React · TypeScript · Vite · GTK4" },
      { label: "BACKEND", value: "NestJS · Go · Rust · C/C++" },
      { label: "DATA LAYER", value: "PostgreSQL · Prisma · Redis" },
      { label: "RUNTIME", value: "Linux · Docker · MPTCP · nftables" },
    ],
  },
  {
    index: "03",
    badge: "03 · CONFIDENTIAL",
    eyebrow: "03 · CONFIDENTIAL · ON-CHAIN",
    headline: "Chiều sâu blockchain & thuật toán.",
    description:
      "Thực hành trực tiếp ở tầng giao thức: smart contract ExchangeVault, DeFi lending độ chính xác RAY 1e27, blockchain P2P bằng Rust và tư duy giải thuật ICPC.",
    theme: "confidential",
    rows: [
      {
        label: "SMART CONTRACTS",
        value: "Solidity · Hardhat · wagmi/viem",
        masked: "ON-CHAIN VERIFIED",
      },
      {
        label: "PROTOCOL DESIGN",
        value: "ExchangeVault · RAY 1e27 Lending",
        masked: "ATOMIC SETTLEMENT",
      },
      {
        label: "CORE NETWORK",
        value: "Rust P2P Mesh Blockchain",
        masked: "MEMPOOL · REPL NODE",
      },
      {
        label: "BENCHMARK",
        value: "ICPC 2024 · ICPC 2025 · SuiChin",
        masked: "COMPETITIVE & WEB3",
      },
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Front-end & Giao diện Desktop",
    summary:
      "Xây dựng giao diện web và ứng dụng desktop mượt, chú trọng độ phản hồi và cấu trúc component rõ ràng.",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Vite", "GTK4"],
  },
  {
    title: "Back-end & Lập trình Hệ thống",
    summary:
      "Phát triển API, matching engine, system daemon và TUI đòi hỏi hiệu năng cao và xử lý đồng thời an toàn.",
    items: ["Node.js", "NestJS", "Go", "Rust", "Java", "Spring Boot", "C/C++"],
  },
  {
    title: "Blockchain & Dữ liệu",
    summary:
      "Thiết kế smart contract EVM, tích hợp ví Web3 và vận hành sổ cái/hàng đợi realtime độ chính xác cao.",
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
    summary:
      "Làm chủ môi trường Linux, networking cấp kernel (nftables, MPTCP, D-Bus) và quy trình container hóa.",
    items: ["Linux", "Docker", "Git", "GitHub", "Socket.IO", "D-Bus / nftables"],
  },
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
    accent: "#c4ffff",
    accentRgb: [196, 255, 255],
  },
  {
    name: "MultiWiFi",
    category: "LINUX NETWORKING · RUST + GTK4",
    description:
      "Ứng dụng Linux desktop và system daemon cân bằng tải đa đường Wi-Fi (WRR qua nftables/policy routing) và gộp băng thông qua MPTCP tunnel — kết hợp giao diện C11/GTK4 với core & daemon viết bằng Rust.",
    tags: ["Rust", "C11", "GTK4", "Linux", "Networking", "MPTCP"],
    image: "https://opengraph.githubassets.com/1/TrVHau/multi-wifi",
    href: "https://github.com/TrVHau/multi-wifi",
    accent: "#c1ffd9",
    accentRgb: [193, 255, 217],
  },
  {
    name: "Melors",
    category: "AUDIO TUI · RUST",
    description:
      "Trình phát nhạc terminal keyboard-first viết bằng Rust: quét thư viện đa định dạng, chỉnh tag metadata ngay trong TUI, đồng bộ lời bài hát .lrc, điều khiển MPRIS2 D-Bus và phổ âm thanh FFT thời gian thực.",
    tags: ["Rust", "TUI", "Audio", "Linux"],
    image: "https://opengraph.githubassets.com/1/TrVHau/melors",
    href: "https://github.com/TrVHau/melors",
    accent: "#c4b5fd",
    accentRgb: [196, 181, 253],
  },
  {
    name: "Mini Lending Protocol",
    category: "DEFI PROTOCOL · SOLIDITY",
    description:
      "Giao thức lending DeFi lấy cảm hứng từ Aave: hỗ trợ đa tài sản thế chấp, AToken/VariableDebtToken, tính lãi suất theo độ chính xác RAY (1e27), thanh lý và dashboard React + wagmi/viem kết nối Hardhat.",
    tags: ["Solidity", "DeFi", "Hardhat", "React", "TypeScript"],
    image: "https://opengraph.githubassets.com/1/TrVHau/Mini-lending-protocol",
    href: "https://github.com/TrVHau/Mini-lending-protocol",
    accent: "#4ea5b2",
    accentRgb: [78, 165, 178],
  },
  {
    name: "Mini Blockchain",
    category: "P2P BLOCKCHAIN · RUST",
    description:
      "Blockchain mini viết lại hoàn toàn bằng Rust để đi sâu vào lõi: tạo ví, ký giao dịch, đào block, mempool và đồng bộ chuỗi giữa nhiều node qua mạng P2P mesh kèm giao diện REPL tương tác.",
    tags: ["Rust", "Blockchain", "P2P", "CLI"],
    image: "https://opengraph.githubassets.com/1/TrVHau/mini-blockchain",
    href: "https://github.com/TrVHau/mini-blockchain",
    accent: "#7dd3fc",
    accentRgb: [125, 211, 252],
  },
  {
    name: "SuiChin Hackathon",
    category: "WEB3 HACKATHON · PRODUCT",
    description:
      "Dự án hackathon tập trung vào ý tưởng rõ ràng, flow gọn và cảm giác demo đủ thuyết phục để mang đi pitching.",
    tags: ["Hackathon", "Web3", "Product"],
    image: "https://opengraph.githubassets.com/1/TrVHau/SuiChin-hackathon",
    href: "https://github.com/TrVHau/SuiChin-hackathon",
    accent: "#fde68a",
    accentRgb: [253, 230, 138],
  },
];

export const achievements: Achievement[] = [
  {
    title: "ICPC 2024",
    category: "01 · COMPETITIVE PROGRAMMING",
    description:
      "Dấu mốc rèn tư duy thuật toán và khả năng xử lý vấn đề dưới áp lực.",
    image: `${import.meta.env.BASE_URL}icpc2024.jpg`,
  },
  {
    title: "ICPC 2025",
    category: "02 · ALGORITHMS & SYSTEMS",
    description:
      "Cột mốc tiếp theo trong competitive programming - vẫn đang đi đều tay.",
    image: `${import.meta.env.BASE_URL}icpc2025.jpg`,
  },
  {
    title: "SuiChin Hackathon",
    category: "03 · WEB3 PRODUCT BUILD",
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
