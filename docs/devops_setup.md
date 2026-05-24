# Hướng Dẫn Cài Đặt & Triển Khai — Brain Warmup App

## Kỹ Sư DevOps (DevOps Engineer)

---

## 1. Yêu Cầu Hệ Thống

| Thành phần | Phiên bản yêu cầu |
|---|---|
| **Node.js** | >= 18.x (khuyến nghị 20.x LTS) |
| **npm** | >= 9.x |
| **Git** | >= 2.x |
| **OS** | Windows 10+, macOS 12+, Ubuntu 20.04+ |
| **RAM** | >= 4GB (khuyến nghị 8GB cho development) |
| **Disk** | >= 500MB trống |

---

## 2. Quy Trình Cài Đặt

### 2.1 Clone Repository

```bash
git clone <repository-url>
cd "1-on-1 Brainout Warmup"
```

### 2.2 Cài Đặt Dependencies

```bash
cd app
npm install
```

### 2.3 Kiểm Tra Cài Đặt

```bash
npm run build
```

Nếu build thành công, bạn sẽ thấy:
```
✓ Compiled successfully
✓ Generating static pages (18/18)
```

---

## 3. Chạy Development Server

```bash
npm run dev
```

Mở trình duyệt tại: **http://localhost:3000**

### Hot Reload
- Thay đổi file `.js` → tự động refresh
- Thay đổi file `.css` → tự động refresh
- Không cần restart server

---

## 4. Cấu Trúc Thư Mục

```
1-on-1 Brainout Warmup/
├── app/                          # Next.js Application
│   ├── src/
│   │   ├── app/                  # Pages (App Router)
│   │   │   ├── page.js           # Dashboard
│   │   │   ├── layout.js         # Root Layout
│   │   │   ├── globals.css       # Design System
│   │   │   ├── mode/[mode]/      # Mode Selection
│   │   │   ├── game/             # 13 Mini-Games
│   │   │   ├── progress/         # Progress Tracking
│   │   │   └── profile/          # User Profile
│   │   └── components/           # Shared Components
│   │       ├── AppProvider.js    # State Management
│   │       ├── AppShell.js       # Layout Wrapper
│   │       └── Sidebar.js       # Navigation
│   ├── package.json
│   └── next.config.mjs
├── docs/                         # Tài liệu dự án (9 files)
├── user-stories.md
├── technical-specs.md
├── test-cases.md
└── CLAUDE.md
```

---

## 5. Biến Môi Trường

Hiện tại app chạy client-side only, chưa cần file `.env`. Khi triển khai backend:

```env
# .env.local
DATABASE_URL=./data/brainwarmup.db
JWT_SECRET=your-secret-key-here
JWT_EXPIRY=24h
NODE_ENV=development
PORT=3001
```

---

## 6. Production Build

```bash
npm run build
npm run start
```

### Deploy lên Vercel (khuyến nghị)

```bash
npx vercel --prod
```

### Deploy bằng Docker (tương lai)

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 7. Monitoring & Logging

- **Build logs**: Kiểm tra output `npm run build`
- **Runtime errors**: Console trình duyệt (F12 → Console)
- **Performance**: Lighthouse audit (F12 → Lighthouse)
- **Bundle size**: `npm run build` hiển thị kích thước mỗi route

---

## 8. Troubleshooting

| Lỗi | Nguyên nhân | Giải pháp |
|---|---|---|
| `Module not found` | Chưa install deps | `npm install` |
| `better-sqlite3 build fail` | Thiếu Visual Studio Build Tools | Dùng localStorage (đã cấu hình) |
| Port 3000 đã dùng | Process khác đang chạy | `npm run dev -- -p 3001` |
| CSS không load | Cache trình duyệt | Hard refresh (Ctrl+Shift+R) |
