-- DropForeignKey
ALTER TABLE "tb_baptis" DROP CONSTRAINT "tb_baptis_id_user_ayah_fkey";

-- DropForeignKey
ALTER TABLE "tb_baptis" DROP CONSTRAINT "tb_baptis_id_user_ibu_fkey";

-- DropForeignKey
ALTER TABLE "tb_baptis" DROP CONSTRAINT "tb_baptis_id_user_pendeta_fkey";

-- AlterTable
ALTER TABLE "tb_baptis" ALTER COLUMN "id_user_pendeta" DROP DEFAULT,
ALTER COLUMN "id_user_ayah" DROP DEFAULT,
ALTER COLUMN "id_user_ibu" DROP DEFAULT;

-- AddForeignKey
ALTER TABLE "tb_baptis" ADD CONSTRAINT "tb_baptis_id_user_pendeta_fkey" FOREIGN KEY ("id_user_pendeta") REFERENCES "tb_users"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_baptis" ADD CONSTRAINT "tb_baptis_id_user_ayah_fkey" FOREIGN KEY ("id_user_ayah") REFERENCES "tb_users"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_baptis" ADD CONSTRAINT "tb_baptis_id_user_ibu_fkey" FOREIGN KEY ("id_user_ibu") REFERENCES "tb_users"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;
