import type { Metadata } from "next";
import { StageBackdrop } from "@/components/StageBackdrop";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kiki veut des millions",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>
        <StageBackdrop />
        {children}
      </body>
    </html>
  );
}
