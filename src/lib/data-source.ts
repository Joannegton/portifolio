import { DataSource } from "typeorm"
import { ProjectSchema } from "@/entities/Project.entity"
import { AccessRequestSchema } from "@/entities/AccessRequest.entity"
import { InitialSchema1748000000000 } from "@/migrations/InitialSchema"
import { SeedProjects1748000000001 } from "@/migrations/SeedProjects"
import { UpdateProjects202612241748000000002 } from "@/migrations/UpdateProjects20261224"
import { UpdateProjectImages202612241800000000003 } from "@/migrations/UpdateProjectImages20261224"

export const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  entities: [ProjectSchema, AccessRequestSchema],
  migrations: [
    InitialSchema1748000000000,
    SeedProjects1748000000001,
    UpdateProjects202612241748000000002,
    UpdateProjectImages202612241800000000003,
  ],
  migrationsTableName: "typeorm_migrations",
  ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : false,
})
