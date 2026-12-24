import {
  BookOpen,
  Brain,
  Code,
  Rocket,
  Sparkles,
  Users,
  Zap,
  GraduationCap,
  Heart,
  Target,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Github,
} from "lucide-react";

const links = {
  linkedin: "https://linkedin.com/in/wellington-tavares-galbarini-21b915a9",
};

const linksSociais = [
  {
    icone: Github,
    titulo: "GitHub",
    href: "https://github.com/joannegton",
    usuario: "@joannegton",
  },
  {
    icone: Linkedin,
    titulo: "LinkedIn",
    href: "https://linkedin.com/in/wellington-tavares-galbarini-21b915a9",
    usuario: "/in/wellington-tavares-galbarini-21b915a9",
  },
];

const informacoesContato = [
  {
    icone: Mail,
    titulo: "Email Profissional",
    valor: "joannegton@gmail.com",
    href: "mailto:joannegton@gmail.com",
  },
  {
    icone: Phone,
    titulo: "Telefone/WhatsApp",
    valor: "+55 (11) 97017-9936",
    href: "tel:+5511970179936",
  },
  {
    icone: MapPin,
    titulo: "Localização",
    valor: "Guarulhos, SP - Brasil",
    href: "#",
  },
];

// Foco: Full-stack TypeScript. Flutter foi só curso (sem experiência
// profissional), por isso não entra como tecnologia dominada.
const habilidades = [
  // Backend
  "NestJS", "Node.js", "TypeScript", "PostgreSQL", "TypeORM",
  "Kafka", "Redis", "Docker", "Kubernetes", "APIs REST",
  // Frontend
  "React", "Next.js", "Tailwind CSS",
  // Qualidade e arquitetura
  "DDD", "Clean Architecture", "Testes automatizados", "CI/CD",
];

export interface Destaques {
  icon: React.ComponentType<{ className?: string }>;
  titulo: string;
  descricao: string;
  cor: string;
}

const destaques = [
  {
    icon: Code,
    titulo: "Full-stack TypeScript pleno",
    descricao:
      "NestJS, React e Node em produção: modernização do Cliqq (Java legado para NestJS/React) na VerdeCard.",
    cor: "from-purple-500 to-pink-500",
  },
  {
    icon: Rocket,
    titulo: "Backend e arquitetura",
    descricao:
      "APIs REST, DDD, Clean Architecture, PostgreSQL, Kafka, Redis e deploys em Kubernetes.",
    cor: "from-blue-500 to-cyan-500",
  },
  {
    icon: Brain,
    titulo: "Produtos próprios",
    descricao:
      "Morada (PWA para portarias), ecossistema de microsserviços de autenticação e este portfólio em K3s próprio.",
    cor: "from-green-500 to-emerald-500",
  },
  {
    icon: BookOpen,
    titulo: "Base em matemática",
    descricao:
      "Licenciatura e especialização em Matemática Financeira: raciocínio quantitativo aplicado a regras de negócio.",
    cor: "from-orange-500 to-red-500",
  },
];

export type Estatistica = {
  icone: React.ElementType;
  numero: string;
  rotulo: string;
};
const estatisticas: Estatistica[] = [
  { numero: "3+", rotulo: "Anos com TypeScript", icone: Zap },
  { numero: "1", rotulo: "Sistema em produção (Cliqq)", icone: Rocket },
  { numero: "6", rotulo: "Projetos em destaque", icone: Code },
  {
    numero: `${habilidades.length}`,
    rotulo: "Tecnologias no foco full-stack",
    icone: Sparkles,
  },
];

const formacaoAcademica = [
  {
    titulo: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    instituicao: "Centro Universitário Eniac",
    ano: "2023-2025",
    descricao: "Desenvolvimento de software.",
  },
  {
    titulo: "Pós graduação em Matemática Financeira e Estatística",
    instituicao: "Universidade Educamais",
    ano: "2020-2022",
    descricao: "Especialização em matemática aplicada à educação e finanças",
  },
  {
    titulo: "Licenciatura em Matemática",
    instituicao: "Universidade Nove de Julho",
    ano: "2018-2020",
    descricao:
      "Formação pedagógica com ênfase em tecnologias educacionais e metodologias ativas",
  },
];

const experienciaProfissional = [
  {
    cargo: "Desenvolvedor Full-stack TypeScript",
    empresa: "VerdeCard Instituição de Pagamento S.A.",
    periodo: "2024 - Presente",
    descricao:
      "Modernização do sistema de pré-venda Cliqq: migração de funcionalidades legadas em Java para back-end NestJS e front-end React, APIs REST e regras de negócio de pedidos, negociações e modalidades de pagamento, com DDD, Clean Architecture e deploys em Kubernetes (Rancher).",
  },
  {
    cargo: "Professor de Matemática e Programação",
    empresa: "Secretaria de Educação de São Paulo",
    periodo: "2020 - Presente",
    descricao:
      "Ensino de matemática e programação para ensino médio, desenvolvimento de projetos interdisciplinares e lógica de programação",
  },
  {
    cargo: "Desenvolvedor Freelancer",
    empresa: "Projetos Independentes",
    periodo: "2021 - Presente",
    descricao:
      "Desenvolvimento de soluções personalizadas para educação, saúde mental entre outros setores, com foco em acessibilidade e inclusão digital",
  },
];

const valores = [
  {
    icone: Heart,
    titulo: "Impacto Social Positivo",
    descricao:
      "Acredito que a tecnologia deve servir para melhorar a vida das pessoas e criar um mundo mais justo e inclusivo.",
  },
  {
    icone: GraduationCap,
    titulo: "Educação Transformadora",
    descricao:
      "A educação é a ferramenta mais poderosa para transformar vidas e sociedades. Busco sempre inovar no ensino.",
  },
  {
    icone: Target,
    titulo: "Excelência e Qualidade",
    descricao:
      "Comprometo-me com a qualidade técnica e a melhoria contínua em todos os projetos que desenvolvo.",
  },
];

export interface Projeto {
  titulo: string;
  descricao: string;
  imagem: string;
  tecnologias: string[];
  github?: string;
  demo?: string;
  categoria: string;
  categorias: string[];
  data: string; // Formato "MM/AAAA"
}
const projetos: Projeto[] = [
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
];

export {
  projetos,
  informacoesContato,
  linksSociais,
  links,
  habilidades,
  destaques,
  estatisticas,
  formacaoAcademica,
  experienciaProfissional,
  valores,
};
