import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
    title: 'Cổng thông tin Đăng ký Suất ăn',
    description: 'Hệ thống đăng ký suất ăn nội bộ',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="vi" suppressHydrationWarning>
            <body className={`${inter.variable} min-h-screen bg-background font-sans antialiased`}>
                {children}
            </body>
        </html>
    );
}
