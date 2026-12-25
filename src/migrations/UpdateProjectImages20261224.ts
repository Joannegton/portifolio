import { MigrationInterface, QueryRunner } from "typeorm"

// Capas padronizadas dos projetos (public/projects/*.svg): atualiza os
// registros ja existentes no banco, que nasceram com placeholder.
const capas: Array<[string, string]> = [
  ["Morada — Portaria Encomendas", "/projects/morada.svg"],
  ["Ecossistema de microsserviços de autenticação", "/projects/auth-ecosystem.svg"],
  ["Marketplace Multi-ONG", "/projects/marketplace-multi-ong.svg"],
  ["SpeakRooms — Plataforma de conversação", "/projects/speakrooms.svg"],
  ["botFinancaSheet", "/projects/botfinancasheet.svg"],
  ["Este portfólio (joannegton.com)", "/projects/portifolio.svg"],
]

export class UpdateProjectImages202612241800000000003 implements MigrationInterface {
  name = "UpdateProjectImages202612241800000000003"

  async up(queryRunner: QueryRunner): Promise<void> {
    for (const [titulo, imagem] of capas) {
      await queryRunner.query(
        `UPDATE projects SET imagem = $1 WHERE titulo = $2`,
        [imagem, titulo]
      )
    }
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `UPDATE projects SET imagem = '/placeholder.svg?height=200&width=300' WHERE titulo = ANY($1)`,
      [capas.map(([titulo]) => titulo)]
    )
  }
}
