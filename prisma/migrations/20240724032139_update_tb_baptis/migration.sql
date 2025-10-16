/*
  Warnings:

  - Added the required column `pas_foto` to the `tb_baptis` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "StatusLayanan" AS ENUM ('Belum Diproses', 'Proses', 'Selesai', 'Ditolak');

-- AlterTable
ALTER TABLE "tb_baptis" ADD COLUMN     "pas_foto" VARCHAR(150) NOT NULL,
ADD COLUMN     "status" "StatusLayanan" NOT NULL DEFAULT 'Belum Diproses';
