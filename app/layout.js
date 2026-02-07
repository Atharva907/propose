import "./globals.css";
import { Great_Vibes, Quicksand } from "next/font/google";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display"
});

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body"
});

export const metadata = {
  title: "For Pachuuu",
  description: "A special question"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${greatVibes.variable} ${quicksand.variable}`}>
        {children}
      </body>
    </html>
  );
}
