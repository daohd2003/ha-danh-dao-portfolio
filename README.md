# 🚀 Hardcore Developer Portfolio

Portfolio phong cách "Hardcore Developer" với giao diện mô phỏng các công cụ lập trình viên: Terminal, Code Editor, Swagger UI, và GitHub.

## ✨ Tính năng

- **TerminalHero**: Giao diện Terminal với hiệu ứng typewriter
- **CodeBlockAboutMe**: Class C# với syntax highlighting chuẩn VS Code
- **SwaggerExperience**: API Documentation style cho Experience & Projects
- **GitHubHeatmap**: Biểu đồ contribution thực từ GitHub
- **Easter Egg**: Thông điệp ẩn trong Console (F12)
- **Dark Mode**: Giao diện tối mặc định giống IDE
- **No Icons**: Hoàn toàn không sử dụng icons/emojis
- **Smooth Animations**: Framer Motion cho hiệu ứng mượt mà
- **Responsive**: Tối ưu cho mọi thiết bị

## 🛠️ Tech Stack

- React 18.2
- Vite 5.0
- Tailwind CSS 3.4
- Framer Motion 11.x
- React GitHub Calendar 5.x
- Context API

## 🚀 Bắt đầu

### Cài đặt

```bash
npm install
```

### Development

```bash
npm run dev
```

Mở http://localhost:5173 và nhấn F12 để xem Easter Egg!

### Build Production

```bash
npm run build
```

### Preview Production

```bash
npm run preview
```

## 📂 Cấu trúc Component

```
src/
├── components/
│   ├── TerminalHero.jsx          # Terminal với typewriter effect
│   ├── CodeBlockAboutMe.jsx      # C# code với syntax highlighting
│   ├── SwaggerExperience.jsx     # Swagger UI cho Experience & Projects
│   ├── GitHubHeatmap.jsx         # GitHub contribution graph
│   ├── Navbar.jsx                # Navigation bar (dark theme)
│   └── Footer.jsx                # Footer (terminal style)
├── contexts/
│   └── AppContext.jsx            # Language state management
├── data/
│   └── content.js                # Bilingual content
├── App.jsx                       # Main app với Easter Egg
└── index.css                     # Global styles (dark theme)
```

## 🎨 Tùy chỉnh

### 1. Thay đổi thông tin Terminal

**File:** `src/components/TerminalHero.jsx`

```jsx
const lines = [
  '> whoami',
  'Loading profile...',
  'Name: Tên của bạn',
  'Role: Vị trí của bạn',
  'Status: Trạng thái của bạn'
];
```

### 2. Cập nhật C# Code

**File:** `src/components/CodeBlockAboutMe.jsx`

```jsx
const codeLines = [
  { num: 8, code: '        public string Name { get; } = "Tên bạn";', indent: 2, highlight: 'property' },
  { num: 9, code: '        public string Role { get; } = "Vị trí bạn";', indent: 2, highlight: 'property' },
  // Thêm hoặc sửa các dòng code
];
```

### 3. Thay đổi GitHub Username

**File:** `src/components/GitHubHeatmap.jsx`

```jsx
<GitHubCalendar username="your-github-username" />
```

### 4. Thêm Projects mới

**File:** `src/components/SwaggerExperience.jsx`

```jsx
const projectsData = [
  // ... projects hiện tại
  {
    endpoint: '/api/v1/projects/new-project',
    method: 'POST',
    response: {
      id: 4,
      name: 'Tên dự án mới',
      description: 'Mô tả dự án',
      technologies: ['Tech1', 'Tech2'],
      // ... thông tin khác
    }
  }
];
```

### 5. Tùy chỉnh Easter Egg

**File:** `src/App.jsx`

```jsx
useEffect(() => {
  const easterEgg = `
╔═══════════════════════════════════════╗
║   Thông điệp của bạn ở đây           ║
╚═══════════════════════════════════════╝
  `;
  console.log('%c' + easterEgg, 'color: #39d353; font-family: monospace;');
}, []);
```

## 🎨 Color Palette

### Terminal Theme
- Background: `bg-gray-900` (#111827)
- Text: `text-green-400` (#4ade80)
- Border: `border-gray-700` (#374151)

### Code Editor Theme
- Background: `bg-[#1e1e1e]`
- Keywords: `text-blue-400` (#60a5fa)
- Strings: `text-orange-400` (#fb923c)
- Methods: `text-yellow-400` (#facc15)
- Classes: `text-green-400` (#4ade80)
- Interfaces: `text-cyan-400` (#22d3ee)

### Swagger Theme
- GET: `bg-blue-600`
- POST: `bg-green-600`
- PUT: `bg-yellow-600`
- DELETE: `bg-red-600`

## 🎯 Animations

### Typewriter Effect
```jsx
// Tốc độ gõ chữ (ms)
const typingInterval = setInterval(() => {
  // ...
}, 50); // Giảm để gõ nhanh hơn
```

### Cursor Blink
```jsx
// Tốc độ nhấp nháy (ms)
const cursorInterval = setInterval(() => {
  setShowCursor(prev => !prev);
}, 530);
```

### Scroll Reveal
```jsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
  Nội dung
</motion.div>
```

## 📱 Responsive Breakpoints

- Mobile: `< 640px`
- Tablet: `640px - 1024px`
- Desktop: `> 1024px`

Tailwind classes:
- `sm:` - từ 640px
- `md:` - từ 768px
- `lg:` - từ 1024px
- `xl:` - từ 1280px

## 🐛 Troubleshooting

### GitHub Calendar không hiển thị
- Kiểm tra username GitHub có đúng không
- Kiểm tra kết nối internet
- GitHub API có thể bị rate limit, đợi vài phút

### Animations không mượt
- Kiểm tra performance của browser
- Tắt các extension browser không cần thiết
- Đảm bảo framer-motion đã được cài đặt

### Build failed
```bash
# Xóa node_modules và cài lại
rm -rf node_modules
npm install

# Build lại
npm run build
```

## 🚀 Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload thư mục dist/
```

### GitHub Pages
```bash
npm run build
# Push thư mục dist/ lên branch gh-pages
```

## ✅ Checklist trước khi Deploy

- [ ] Đã thay đổi thông tin cá nhân trong tất cả components
- [ ] Đã cập nhật GitHub username trong GitHubHeatmap
- [ ] Đã test trên mobile và desktop
- [ ] Đã kiểm tra Easter Egg trong Console (F12)
- [ ] Đã build thành công (`npm run build`)
- [ ] Đã test production build (`npm run preview`)
- [ ] Đã cập nhật thông tin liên hệ trong Footer
- [ ] Đã kiểm tra tất cả links hoạt động

## 🎓 Kỹ thuật sử dụng

### React Hooks
- useState, useEffect, useRef
- Custom hooks (useInView from Framer Motion)

### Framer Motion
- motion components
- AnimatePresence
- Viewport detection
- Stagger animations

### Tailwind CSS
- Utility classes
- Custom colors
- Responsive design
- Dark theme

### Advanced JavaScript
- Regex for syntax highlighting
- Interval timers
- String manipulation
- Array methods

## 📝 Tính năng nổi bật

### 1. TerminalHero
- Mô phỏng cửa sổ Terminal (PowerShell/Bash)
- Thanh tiêu đề với nút đóng/phóng to/thu nhỏ
- Hiệu ứng gõ chữ từng dòng
- Cursor nhấp nháy liên tục

### 2. CodeBlockAboutMe
- Hiển thị thông tin dưới dạng class C#
- Giao diện giống Visual Studio Code
- Line numbers ở bên trái
- Syntax highlighting đầy đủ
- Animation reveal từng dòng code

### 3. SwaggerExperience
- Giao diện Swagger UI chuẩn
- Method colors (GET/POST/PUT/DELETE)
- Expandable/collapsible sections
- JSON response formatting
- Experience và Projects dưới dạng API endpoints

### 4. GitHubHeatmap
- Tích hợp react-github-calendar
- Dữ liệu thực từ GitHub API
- Custom dark theme
- Statistics cards (Repos, Language, Active Since)

### 5. Easter Egg
- Tự động chạy khi load trang
- ASCII art trong Console
- Styled console.log với màu sắc
- Thông tin liên hệ đầy đủ

## 🎨 Design Philosophy

- **No Icons/Emojis**: Pure text-based interface
- **Dark Mode First**: IDE-like experience
- **Developer Tools**: Terminal, Code Editor, Swagger, Git
- **Monospace Typography**: JetBrains Mono for code
- **Syntax Highlighting**: Accurate C# color scheme
- **Smooth Animations**: Framer Motion powered

## 📞 Liên hệ

- Email: daoha20102003@gmail.com
- Phone: +84 347 350 184
- GitHub: github.com/daohd2003
- Portfolio: https://ha-danh-dao-portfolio.vercel.app/

## 📄 License

MIT

---

**Built with ❤️ using React + Vite + Tailwind CSS + Framer Motion**

**Status: READY TO DEPLOY 🚀**
