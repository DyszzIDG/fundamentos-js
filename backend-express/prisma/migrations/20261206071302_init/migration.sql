-- CreateTable
CREATE TABLE "Desarrollador" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "rol" TEXT NOT NULL,
    "experiencia" INTEGER NOT NULL,
    "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Desarrollador_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Proyecto" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "tecnologias" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "desarrolladorId" INTEGER NOT NULL,

    CONSTRAINT "Proyecto_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Proyecto" ADD CONSTRAINT "Proyecto_desarrolladorId_fkey" FOREIGN KEY ("desarrolladorId") REFERENCES "Desarrollador"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
