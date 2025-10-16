/*
  Warnings:

  - You are about to drop the column `id_penyerahan_anak` on the `tb_users` table. All the data in the column will be lost.
  - Added the required column `jenis_kelamin` to the `tb_penyerahan_anak` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nama_lengkap` to the `tb_penyerahan_anak` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pas_foto_anak` to the `tb_penyerahan_anak` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "tb_penyerahan_anak" DROP CONSTRAINT "tb_penyerahan_anak_id_user_ayah_fkey";

-- DropForeignKey
ALTER TABLE "tb_penyerahan_anak" DROP CONSTRAINT "tb_penyerahan_anak_id_user_ibu_fkey";

-- DropForeignKey
ALTER TABLE "tb_penyerahan_anak" DROP CONSTRAINT "tb_penyerahan_anak_id_user_pendeta_fkey";

-- DropForeignKey
ALTER TABLE "tb_users" DROP CONSTRAINT "tb_users_id_penyerahan_anak_fkey";

-- DropIndex
DROP INDEX "tb_users_id_penyerahan_anak_key";

-- AlterTable
ALTER TABLE "tb_penyerahan_anak" ADD COLUMN     "jenis_kelamin" "JenisKelamin" NOT NULL,
ADD COLUMN     "nama_lengkap" VARCHAR(100) NOT NULL,
ADD COLUMN     "pas_foto_anak" VARCHAR(150) NOT NULL,
ADD COLUMN     "tanggal_lahir" DATE,
ADD COLUMN     "tempat_lahir" VARCHAR(50),
ALTER COLUMN "akta_kelahiran_anak" SET DATA TYPE VARCHAR(150),
ALTER COLUMN "id_user_pendeta" DROP DEFAULT,
ALTER COLUMN "id_user_ayah" DROP NOT NULL,
ALTER COLUMN "id_user_ayah" DROP DEFAULT,
ALTER COLUMN "id_user_ibu" DROP NOT NULL,
ALTER COLUMN "id_user_ibu" DROP DEFAULT;

-- AlterTable
ALTER TABLE "tb_users" DROP COLUMN "id_penyerahan_anak";

-- AddForeignKey
ALTER TABLE "tb_penyerahan_anak" ADD CONSTRAINT "tb_penyerahan_anak_id_user_pendeta_fkey" FOREIGN KEY ("id_user_pendeta") REFERENCES "tb_users"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_penyerahan_anak" ADD CONSTRAINT "tb_penyerahan_anak_id_user_ayah_fkey" FOREIGN KEY ("id_user_ayah") REFERENCES "tb_users"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_penyerahan_anak" ADD CONSTRAINT "tb_penyerahan_anak_id_user_ibu_fkey" FOREIGN KEY ("id_user_ibu") REFERENCES "tb_users"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;
