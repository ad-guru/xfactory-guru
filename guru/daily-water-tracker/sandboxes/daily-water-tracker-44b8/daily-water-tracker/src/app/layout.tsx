import ThemeToggle from "../components/ThemeToggle";
import "./globals.css";

export const metadata = { title: "Hydration Tracker" };

const themeInit = `try{document.documentElement.dataset.theme=localStorage.getItem("theme:"+location.pathname.split("/app/")[0])==="dark"?"dark":"light"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInit }} /></head>
      <body>
        <header className="topbar"><div><h1>Water Today</h1><p className="subtitle">Aim for 10 glasses a day</p></div><ThemeToggle /></header>
        <main className="content">{children}</main>
      </body>
    </html>
  );
}
