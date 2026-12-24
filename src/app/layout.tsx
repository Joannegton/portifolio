import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { Navigation } from "@/components/Navegacao";
import { FloatingParticles } from "@/components/particulasFlutuantes";
import { Footer } from "@/components/footer";
import { ScrollProgresso } from "@/components/scrollProgresso";
import { ThemeProvider } from "@/components/themeProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Wellington Tavares Galbarini - Desenvolvedor Full-stack TypeScript pleno",
  description:
    "Desenvolvedor Full-stack TypeScript pleno: NestJS, React, Node e Docker. Modernização do Cliqq na VerdeCard e criador do Morada.",
  keywords: [
    "desenvolvedor full-stack",
    "TypeScript",
    "NestJS",
    "React",
    "Node.js",
    "pleno",
    "Joannegton",
    "Guarulhos",
  ],
  authors: [
    {
      name: "Wellington Tavares Galbarini",
      url: "https://github.com/joannegton",
    },
  ],
  creator: "Joannegton",
  publisher: "Joannegton",
  openGraph: {
    title:
      "Wellington Tavares Galbarini - Desenvolvedor Full-stack TypeScript pleno",
    description:
      "Desenvolvedor Full-stack TypeScript pleno: NestJS, React, Node e Docker. Modernização do Cliqq na VerdeCard e criador do Morada.",
    type: "website",
    locale: "pt_BR",
    siteName: "Joannegton - Portfólio",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Wellington Tavares Galbarini - Desenvolvedor Full-stack TypeScript pleno",
    description:
      "Desenvolvedor Full-stack TypeScript pleno: NestJS, React, Node e Docker. Modernização do Cliqq na VerdeCard e criador do Morada.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen bg-background relative">
            <ScrollProgresso />
            <FloatingParticles />
            <Navigation />
            <main className="pt-20">{children}</main>
            <Footer />
            <Toaster />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
