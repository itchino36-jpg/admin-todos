-- CreateTable
CREATE TABLE "deploye" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR NOT NULL,
    "isAdmin" BOOLEAN NOT NULL DEFAULT true,
    "crateAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "role" TEXT[] DEFAULT ARRAY[]::TEXT[],

    CONSTRAINT "deploye_pkey" PRIMARY KEY ("id")
);
