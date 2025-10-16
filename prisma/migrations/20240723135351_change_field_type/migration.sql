/*
  Warnings:

  - Changed the type of `jumlah` on the `tb_inventaris` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `nilai` on the `tb_keuangan` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "tb_inventaris" DROP COLUMN "jumlah",
ADD COLUMN     "jumlah" SMALLINT NOT NULL;

-- AlterTable
ALTER TABLE "tb_keuangan" DROP COLUMN "nilai",
ADD COLUMN     "nilai" INTEGER NOT NULL;
