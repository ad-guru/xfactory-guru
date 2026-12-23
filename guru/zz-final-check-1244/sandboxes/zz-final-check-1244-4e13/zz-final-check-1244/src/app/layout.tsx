import "./globals.css";
import ThemeToggle from "../components/ThemeToggle";

export const metadata = { title: "Book list" };

const themeInit = `try{document.documentElement.dataset.theme=localStorage.getItem("theme:"+location.pathname.split("/app/")[0])==="dark"?"dark":"light"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInit }} /></head>
      <body>
        <header className="top"><strong>Book list</strong><ThemeToggle /></header>
        {children}
      </body>
    </html>
  );
}
