// app/layout.tsx
import "./globals.css";
import { Inter } from "next/font/google";
import { EventsProvider } from "./context/EventsProvider";
import Header from "./components/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Event Manager",
  description: "Mini Event Management System"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <EventsProvider>
          <Header />
          <main className="max-w-4xl mx-auto px-4 py-8">{children}</main>
        </EventsProvider>
      </body>
    </html>
  );
}
