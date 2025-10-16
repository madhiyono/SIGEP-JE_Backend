/*
  Warnings:

  - You are about to drop the column `nama_sertifikat` on the `tb_sertifikat` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "tb_sertifikat" DROP COLUMN "nama_sertifikat",
ALTER COLUMN "file" SET DATA TYPE VARCHAR(150);
