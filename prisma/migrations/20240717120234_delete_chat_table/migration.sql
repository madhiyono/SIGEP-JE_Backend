/*
  Warnings:

  - You are about to drop the `tb_chat` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "tb_chat" DROP CONSTRAINT "tb_chat_id_user_fkey";

-- DropTable
DROP TABLE "tb_chat";
