import './globals.css';

export const metadata = {
  title: 'Brain Warmup — Khởi động não bộ mỗi ngày',
  description: 'Ứng dụng khởi động não bộ với các mini-game rèn luyện phản xạ, trí nhớ, tập trung và tư duy logic. 3-7 phút mỗi sáng để sẵn sàng cho công việc.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>
        {children}
      </body>
    </html>
  );
}
