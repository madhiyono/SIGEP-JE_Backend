/*
  Warnings:

  - You are about to drop the column `id_relasi_ayah` on the `tb_baptis` table. All the data in the column will be lost.
  - You are about to drop the column `id_relasi_ibu` on the `tb_baptis` table. All the data in the column will be lost.
  - You are about to drop the column `id_relasi_ayah_pria` on the `tb_pernikahan` table. All the data in the column will be lost.
  - You are about to drop the column `id_relasi_ayah_wanita` on the `tb_pernikahan` table. All the data in the column will be lost.
  - You are about to drop the column `id_relasi_ibu_pria` on the `tb_pernikahan` table. All the data in the column will be lost.
  - You are about to drop the column `id_relasi_ibu_wanita` on the `tb_pernikahan` table. All the data in the column will be lost.
  - You are about to drop the `tb_relasi` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "tb_baptis" DROP CONSTRAINT "tb_baptis_id_relasi_ayah_fkey";

-- DropForeignKey
ALTER TABLE "tb_baptis" DROP CONSTRAINT "tb_baptis_id_relasi_ibu_fkey";

-- DropForeignKey
ALTER TABLE "tb_pernikahan" DROP CONSTRAINT "tb_pernikahan_id_relasi_ayah_pria_fkey";

-- DropForeignKey
ALTER TABLE "tb_pernikahan" DROP CONSTRAINT "tb_pernikahan_id_relasi_ayah_wanita_fkey";

-- DropForeignKey
ALTER TABLE "tb_pernikahan" DROP CONSTRAINT "tb_pernikahan_id_relasi_ibu_pria_fkey";

-- DropForeignKey
ALTER TABLE "tb_pernikahan" DROP CONSTRAINT "tb_pernikahan_id_relasi_ibu_wanita_fkey";

-- DropForeignKey
ALTER TABLE "tb_relasi" DROP CONSTRAINT "tb_relasi_id_user_kedua_fkey";

-- DropForeignKey
ALTER TABLE "tb_relasi" DROP CONSTRAINT "tb_relasi_id_user_pertama_fkey";

-- DropIndex
DROP INDEX "tb_baptis_id_relasi_ayah_key";

-- DropIndex
DROP INDEX "tb_baptis_id_relasi_ibu_key";

-- DropIndex
DROP INDEX "tb_pernikahan_id_relasi_ayah_pria_key";

-- DropIndex
DROP INDEX "tb_pernikahan_id_relasi_ayah_wanita_key";

-- DropIndex
DROP INDEX "tb_pernikahan_id_relasi_ibu_pria_key";

-- DropIndex
DROP INDEX "tb_pernikahan_id_relasi_ibu_wanita_key";

-- AlterTable
ALTER TABLE "tb_baptis" DROP COLUMN "id_relasi_ayah",
DROP COLUMN "id_relasi_ibu",
ADD COLUMN     "id_user_ayah" VARCHAR(10) DEFAULT 'Anonymous',
ADD COLUMN     "id_user_ibu" VARCHAR(10) DEFAULT 'Anonymous';

-- AlterTable
ALTER TABLE "tb_pernikahan" DROP COLUMN "id_relasi_ayah_pria",
DROP COLUMN "id_relasi_ayah_wanita",
DROP COLUMN "id_relasi_ibu_pria",
DROP COLUMN "id_relasi_ibu_wanita",
ADD COLUMN     "id_user_ayah_pria" VARCHAR(10) DEFAULT 'Anonymous',
ADD COLUMN     "id_user_ayah_wanita" VARCHAR(10) DEFAULT 'Anonymous',
ADD COLUMN     "id_user_ibu_pria" VARCHAR(10) DEFAULT 'Anonymous',
ADD COLUMN     "id_user_ibu_wanita" VARCHAR(10) DEFAULT 'Anonymous';

-- DropTable
DROP TABLE "tb_relasi";

-- AddForeignKey
ALTER TABLE "tb_baptis" ADD CONSTRAINT "tb_baptis_id_user_ayah_fkey" FOREIGN KEY ("id_user_ayah") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_baptis" ADD CONSTRAINT "tb_baptis_id_user_ibu_fkey" FOREIGN KEY ("id_user_ibu") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_user_ayah_pria_fkey" FOREIGN KEY ("id_user_ayah_pria") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_user_ibu_pria_fkey" FOREIGN KEY ("id_user_ibu_pria") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_user_ayah_wanita_fkey" FOREIGN KEY ("id_user_ayah_wanita") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_user_ibu_wanita_fkey" FOREIGN KEY ("id_user_ibu_wanita") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;
