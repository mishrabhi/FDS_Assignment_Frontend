import "../globals.css";
import { ReactNode } from "react";
import { AuthProvider } from "../context/AuthContext";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "MiniNotes",
  description: "Mini Notes App",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-sky-50">
            <Navbar />
            <main className="max-w-4xl mx-auto px-4 py-10">{children}</main>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
