import type { Metadata } from "next";
import { Icon } from "../components/Icon";
import "./globals.css";

export const metadata: Metadata = { title: "Daily Water Tracker", description: "Log your water intake and see your daily totals over the last 30 days." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light">
      <body>
        <header className="topbar">
          <div className="shell brand"><span className="brand-icon"><Icon name="drop" /></span>Daily Water Tracker</div>
        </header>
        {children}
      </body>
    </html>
  );
}
