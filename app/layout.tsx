import "./globals.css";

export const metadata = {
  title: "GNAORE Chris Evan Amoa — Développeur Full-Stack & Fondateur de Chrismaney",
  description:
    "Portfolio de GNAORE Chris Evan Amoa, développeur full-stack et fondateur de Chrismaney, le logiciel de gestion tout-en-un pour les églises.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
