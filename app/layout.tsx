import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/providers/theme-providers";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider 
          attribute="class" // Dipakai karena kita akan sering menggonta ganti class di body
          defaultTheme="system" // Mengikuti tema system user, baik dark atau light
          enableSystem 
          disableTransitionOnChange // Agar tidak ada transisi saat pergantian tema
        >
          {children}
          <Toaster></Toaster>
        </ThemeProvider>
      </body>
    </html>
  );
}
