// Configuración de base de datos (preparada para futuro uso)
// Descomenta y configura cuando agregues Prisma u otro ORM

/*
================================
INSTRUCCIONES PARA AGREGAR BASE DE DATOS
================================

1. Instalar Prisma:
   npm install prisma @prisma/client

2. Inicializar Prisma:
   npx prisma init

3. Configurar .env:
   DATABASE_URL="postgresql://usuario:password@localhost:5432/midemo"

4. Crear schema en prisma/schema.prisma:

   model User {
     id        String   @id @default(cuid())
     email     String   @unique
     name      String
     createdAt DateTime @default(now())
     updatedAt DateTime @updatedAt
   }

5. Ejecutar migraciones:
   npx prisma migrate dev --name init

6. Generar cliente:
   npx prisma generate

================================
*/

// Placeholder para conexión de base de datos
export const dbConfig = {
  // Cuando agregues Prisma, exporta el cliente aquí:
  // import { PrismaClient } from '@prisma/client'
  // export const prisma = new PrismaClient()
};

// Configuración de conexión (para referencia futura)
export const DATABASE_CONFIG = {
  provider: "postgresql", // o "mysql", "sqlite", "mongodb"
  url: process.env.DATABASE_URL,
  // Opciones adicionales de Prisma
  options: {
    log: process.env.NODE_ENV === "development" ? ["query"] : [],
  },
};
