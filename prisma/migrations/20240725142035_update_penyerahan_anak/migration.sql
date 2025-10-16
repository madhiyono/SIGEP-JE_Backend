/*
  Warnings:

  - Made the column `tanggal_lahir` on table `tb_penyerahan_anak` required. This step will fail if there are existing NULL values in that column.
  - Made the column `tempat_lahir` on table `tb_penyerahan_anak` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "tb_penyerahan_anak" ADD COLUMN     "status" "StatusLayanan" NOT NULL DEFAULT 'Belum Diproses',
ALTER COLUMN "tanggal_lahir" SET NOT NULL,
ALTER COLUMN "tempat_lahir" SET NOT NULL;
