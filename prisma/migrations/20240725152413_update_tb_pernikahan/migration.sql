-- DropForeignKey
ALTER TABLE "tb_pernikahan" DROP CONSTRAINT "tb_pernikahan_id_user_ayah_pria_fkey";

-- DropForeignKey
ALTER TABLE "tb_pernikahan" DROP CONSTRAINT "tb_pernikahan_id_user_ayah_wanita_fkey";

-- DropForeignKey
ALTER TABLE "tb_pernikahan" DROP CONSTRAINT "tb_pernikahan_id_user_ibu_pria_fkey";

-- DropForeignKey
ALTER TABLE "tb_pernikahan" DROP CONSTRAINT "tb_pernikahan_id_user_ibu_wanita_fkey";

-- DropForeignKey
ALTER TABLE "tb_pernikahan" DROP CONSTRAINT "tb_pernikahan_id_user_pendeta_fkey";

-- DropForeignKey
ALTER TABLE "tb_pernikahan" DROP CONSTRAINT "tb_pernikahan_id_user_pria_fkey";

-- DropForeignKey
ALTER TABLE "tb_pernikahan" DROP CONSTRAINT "tb_pernikahan_id_user_wanita_fkey";

-- AlterTable
ALTER TABLE "tb_pernikahan" ADD COLUMN     "status" "StatusLayanan" NOT NULL DEFAULT 'Belum Diproses',
ALTER COLUMN "id_user_pendeta" DROP DEFAULT,
ALTER COLUMN "id_user_pria" DROP NOT NULL,
ALTER COLUMN "id_user_pria" DROP DEFAULT,
ALTER COLUMN "id_user_wanita" DROP NOT NULL,
ALTER COLUMN "id_user_wanita" DROP DEFAULT,
ALTER COLUMN "id_user_ayah_pria" DROP DEFAULT,
ALTER COLUMN "id_user_ayah_wanita" DROP DEFAULT,
ALTER COLUMN "id_user_ibu_pria" DROP DEFAULT,
ALTER COLUMN "id_user_ibu_wanita" DROP DEFAULT;

-- AlterTable
ALTER TABLE "tb_users" ADD COLUMN     "pernikahan" BOOLEAN NOT NULL DEFAULT false;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_user_pendeta_fkey" FOREIGN KEY ("id_user_pendeta") REFERENCES "tb_users"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_user_pria_fkey" FOREIGN KEY ("id_user_pria") REFERENCES "tb_users"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_user_wanita_fkey" FOREIGN KEY ("id_user_wanita") REFERENCES "tb_users"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_user_ayah_pria_fkey" FOREIGN KEY ("id_user_ayah_pria") REFERENCES "tb_users"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_user_ibu_pria_fkey" FOREIGN KEY ("id_user_ibu_pria") REFERENCES "tb_users"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_user_ayah_wanita_fkey" FOREIGN KEY ("id_user_ayah_wanita") REFERENCES "tb_users"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_user_ibu_wanita_fkey" FOREIGN KEY ("id_user_ibu_wanita") REFERENCES "tb_users"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;
