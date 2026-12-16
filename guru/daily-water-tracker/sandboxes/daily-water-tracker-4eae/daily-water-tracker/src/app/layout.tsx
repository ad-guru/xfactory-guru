import ThemeToggle from "../components/ThemeToggle";
import "./globals.css";

export const metadata = { title: "Daily Water Tracker" };

const themeInit = `try{document.documentElement.dataset.theme=localStorage.getItem("theme:"+location.pathname.split("/app/")[0])==="dark"?"dark":"light"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInit }} /></head>
      <body>
        <header className="topbar"><h1>Daily Water Tracker</h1><ThemeToggle /></header>
        <main className="content">{children}</main>
      </body>
    </html>
  );
}
