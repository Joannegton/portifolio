import { MigrationInterface, QueryRunner } from "typeorm"

const projects = [
  {
    titulo: "Morada — Portaria Encomendas",
    descricao:
      "PWA para portarias: registro de encomendas com leitura de etiqueta, notificação ao morador, retirada com assinatura na tela, histórico de auditoria e backup criptografado, com servidor de sincronização opcional.",
    imagem: "/placeholder.svg?height=200&width=300",
    tecnologias: ["TypeScript", "PWA", "Node.js", "Testes automatizados"],
    github: "https://github.com/Joannegton/Morada",
    demo: "https://github.com/Joannegton/Morada",
    categoria: "Full Stack",
    categorias: ["web", "api"],
    data: "12/2026",
  },
  {
    titulo: "Ecossistema de microsserviços de autenticação",
    descricao:
      "Auth-Hub (IdP em NestJS/DDD), banco PostgreSQL em Docker com acesso externo só via túnel SSH e interface Next.js, interligados como ecossistema de microsserviços.",
    imagem: "/placeholder.svg?height=200&width=300",
    tecnologias: ["NestJS", "TypeScript", "Next.js", "PostgreSQL", "Docker", "DDD"],
    github: "https://github.com/Joannegton/auth",
    demo: "https://github.com/Joannegton/auth",
    categoria: "Backend",
    categorias: ["api", "web"],
    data: "12/2026",
  },
  {
    titulo: "Marketplace Multi-ONG",
    descricao:
      "Marketplace multi-ONG com catálogo, pedidos e gestão para organizações sociais.",
    imagem: "/placeholder.svg?height=200&width=300",
    tecnologias: ["TypeScript", "NestJS", "React", "PostgreSQL"],
    github: "https://github.com/Joannegton/marketplace-multi-ong",
    demo: "https://github.com/Joannegton/marketplace-multi-ong",
    categoria: "Full Stack",
    categorias: ["web", "api"],
    data: "12/2026",
  },
  {
    titulo: "SpeakRooms — Plataforma de conversação",
    descricao:
      "Plataforma de salas de conversação full-stack, com ambiente reproduzível via Docker Compose.",
    imagem: "/placeholder.svg?height=200&width=300",
    tecnologias: ["TypeScript", "React", "Node.js", "Docker Compose"],
    github: "https://github.com/Joannegton/SpeakRooms-FullStack",
    demo: "https://github.com/Joannegton/SpeakRooms-FullStack",
    categoria: "Full Stack",
    categorias: ["web", "api"],
    data: "12/2026",
  },
  {
    titulo: "botFinancaSheet",
    descricao:
      "Bot de finanças pessoais integrado a planilhas, para registrar e acompanhar gastos.",
    imagem: "/placeholder.svg?height=200&width=300",
    tecnologias: ["TypeScript", "Node.js", "APIs REST"],
    github: "https://github.com/Joannegton/botFinancaSheet",
    demo: "https://github.com/Joannegton/botFinancaSheet",
    categoria: "Backend",
    categorias: ["api"],
    data: "12/2026",
  },
  {
    titulo: "Este portfólio (joannegton.com)",
    descricao:
      "Next.js 15 + TypeORM + PostgreSQL + JWT, CMS com admin próprio, deploy em cluster K3s próprio com Traefik, Cloudflare Tunnel e CI/CD no GitHub Actions.",
    imagem: "/placeholder.svg?height=200&width=300",
    tecnologias: ["Next.js", "TypeScript", "PostgreSQL", "Kubernetes", "Docker", "CI/CD"],
    github: "https://github.com/Joannegton/portifolio",
    demo: "https://joannegton.com",
    categoria: "Full Stack",
    categorias: ["web", "api"],
    data: "12/2026",
  },
]

export class SeedProjects1748000000001 implements MigrationInterface {
  name = "SeedProjects1748000000001"

  async up(queryRunner: QueryRunner): Promise<void> {
    for (const p of projects) {
      await queryRunner.query(
        `INSERT INTO projects
          (titulo, descricao, imagem, tecnologias, github, demo, categoria, categorias, data, active, allow_display)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, true, true)
         ON CONFLICT DO NOTHING`,
        [
          p.titulo,
          p.descricao,
          p.imagem,
          p.tecnologias.join(","),
          p.github ?? null,
          p.demo ?? null,
          p.categoria,
          p.categorias.join(","),
          p.data,
        ]
      )
    }
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM projects`)
  }
}
