-- CreateEnum
CREATE TYPE "JenisPost" AS ENUM ('Pengumuman', 'Renungan');

-- CreateEnum
CREATE TYPE "JenisEvent" AS ENUM ('Acara', 'Kegiatan');

-- CreateEnum
CREATE TYPE "JenisKelamin" AS ENUM ('Pria', 'Wanita');

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('User', 'Admin');

-- CreateEnum
CREATE TYPE "StatusHidup" AS ENUM ('Hidup', 'Meninggal');

-- CreateEnum
CREATE TYPE "StatusPernikahan" AS ENUM ('Belum Menikah', 'Menikah', 'Cerai Mati');

-- CreateEnum
CREATE TYPE "Pendidikan" AS ENUM ('Tidak Sekolah', 'SD', 'SMP / SLTP', 'SMA / SLTA', 'SMK', 'D1', 'D2', 'D3', 'S1', 'S2', 'S3');

-- CreateEnum
CREATE TYPE "JenisKeuangan" AS ENUM ('Pemasukkan', 'Pengeluaran');

-- CreateTable
CREATE TABLE "tb_posts" (
    "id_post" VARCHAR(20) NOT NULL,
    "jenis_post" "JenisPost" NOT NULL,
    "judul_post" VARCHAR(100) NOT NULL,
    "gambar_post" VARCHAR(100) NOT NULL,
    "isi_post" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id_user" VARCHAR(10) NOT NULL DEFAULT 'Anonymous',

    CONSTRAINT "tb_posts_pkey" PRIMARY KEY ("id_post")
);

-- CreateTable
CREATE TABLE "tb_events" (
    "id_event" VARCHAR(20) NOT NULL,
    "nama_event" VARCHAR(100) NOT NULL,
    "jenis_event" "JenisEvent" NOT NULL,
    "datetime_mulai" TIMESTAMP(3) NOT NULL,
    "datetime_selesai" TIMESTAMP(3) NOT NULL,
    "lokasi" VARCHAR(50) NOT NULL,
    "keterangan" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id_kategori_event" INTEGER NOT NULL,
    "id_user" VARCHAR(10) NOT NULL DEFAULT 'Anonymous',

    CONSTRAINT "tb_events_pkey" PRIMARY KEY ("id_event")
);

-- CreateTable
CREATE TABLE "tb_kategori_event" (
    "id_kategori_event" SERIAL NOT NULL,
    "kategori_event" VARCHAR(20) NOT NULL,
    "keterangan" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tb_kategori_event_pkey" PRIMARY KEY ("id_kategori_event")
);

-- CreateTable
CREATE TABLE "tb_users" (
    "id_user" VARCHAR(10) NOT NULL,
    "nama_lengkap" VARCHAR(100) NOT NULL,
    "email_user" VARCHAR(100) NOT NULL,
    "no_telp" VARCHAR(13),
    "tempat_lahir" VARCHAR(50),
    "tanggal_lahir" DATE,
    "jenis_kelamin" "JenisKelamin" NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'User',
    "verify" BOOLEAN NOT NULL DEFAULT false,
    "id_detail_user" VARCHAR(10) NOT NULL,
    "id_baptis" VARCHAR(10),
    "id_penyerahan_anak" VARCHAR(10),

    CONSTRAINT "tb_users_pkey" PRIMARY KEY ("id_user")
);

-- CreateTable
CREATE TABLE "tb_detail_user" (
    "id_detail_user" VARCHAR(10) NOT NULL,
    "alamat" TEXT,
    "rt_rw" VARCHAR(5),
    "kelurahan" VARCHAR(30),
    "kecamatan" VARCHAR(30),
    "kota_kabupaten" VARCHAR(30),
    "provinsi" VARCHAR(30),
    "kode_pos" VARCHAR(5),
    "status_hidup" "StatusHidup" NOT NULL DEFAULT 'Hidup',
    "status_pernikahan" "StatusPernikahan" NOT NULL DEFAULT 'Belum Menikah',
    "asal_gereja" VARCHAR(50),
    "pendidikan" "Pendidikan",
    "id_pekerjaan" INTEGER,

    CONSTRAINT "tb_detail_user_pkey" PRIMARY KEY ("id_detail_user")
);

-- CreateTable
CREATE TABLE "tb_pekerjaan" (
    "id_pekerjaan" SERIAL NOT NULL,
    "nama_pekerjaan" VARCHAR(30) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tb_pekerjaan_pkey" PRIMARY KEY ("id_pekerjaan")
);

-- CreateTable
CREATE TABLE "tb_sertifikat" (
    "id_sertifikat" VARCHAR(10) NOT NULL,
    "nama_sertifikat" VARCHAR(50) NOT NULL,
    "file" VARCHAR(25) NOT NULL,
    "unique_id" VARCHAR(20) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tb_sertifikat_pkey" PRIMARY KEY ("id_sertifikat")
);

-- CreateTable
CREATE TABLE "tb_relasi" (
    "id_relasi" SERIAL NOT NULL,
    "hubungan" VARCHAR(5) NOT NULL,
    "id_user_pertama" VARCHAR(10) NOT NULL,
    "id_user_kedua" VARCHAR(10) NOT NULL,

    CONSTRAINT "tb_relasi_pkey" PRIMARY KEY ("id_relasi")
);

-- CreateTable
CREATE TABLE "tb_baptis" (
    "id_baptis" VARCHAR(10) NOT NULL,
    "baptis_tanggal" DATE,
    "baptis_tempat" VARCHAR(30),
    "id_sertifikat" VARCHAR(10),
    "id_user_pendeta" VARCHAR(10) DEFAULT 'Anonymous',
    "id_relasi_ayah" INTEGER,
    "id_relasi_ibu" INTEGER,

    CONSTRAINT "tb_baptis_pkey" PRIMARY KEY ("id_baptis")
);

-- CreateTable
CREATE TABLE "tb_penyerahan_anak" (
    "id_penyerahan_anak" VARCHAR(10) NOT NULL,
    "akta_kelahiran_anak" VARCHAR(25) NOT NULL,
    "tempat_pemberkatan" VARCHAR(30),
    "tanggal_pemberkatan" DATE,
    "id_sertifikat" VARCHAR(10),
    "id_user_pendeta" VARCHAR(10) DEFAULT 'Anonymous',
    "id_user_ayah" VARCHAR(10) NOT NULL DEFAULT 'Anonymous',
    "id_user_ibu" VARCHAR(10) NOT NULL DEFAULT 'Anonymous',

    CONSTRAINT "tb_penyerahan_anak_pkey" PRIMARY KEY ("id_penyerahan_anak")
);

-- CreateTable
CREATE TABLE "tb_pernikahan" (
    "id_pernikahan" VARCHAR(10) NOT NULL,
    "datetime_nikah" TIMESTAMP(3),
    "gereja_nikah" VARCHAR(30),
    "id_detail_pernikahan" VARCHAR(10) NOT NULL,
    "id_sertifikat" VARCHAR(10),
    "id_user_pendeta" VARCHAR(10) DEFAULT 'Anonymous',
    "id_user_pria" VARCHAR(10) NOT NULL DEFAULT 'Anonymous',
    "id_user_wanita" VARCHAR(10) NOT NULL DEFAULT 'Anonymous',
    "id_relasi_ayah_pria" INTEGER,
    "id_relasi_ibu_pria" INTEGER,
    "id_relasi_ayah_wanita" INTEGER,
    "id_relasi_ibu_wanita" INTEGER,

    CONSTRAINT "tb_pernikahan_pkey" PRIMARY KEY ("id_pernikahan")
);

-- CreateTable
CREATE TABLE "tb_detail_pernikahan" (
    "id_detail_pernikahan" VARCHAR(10) NOT NULL,
    "nama_saksi_a" VARCHAR(100) NOT NULL,
    "tempat_lahir_saksi_a" VARCHAR(50) NOT NULL,
    "tanggal_lahir_saksi_a" DATE NOT NULL,
    "gereja_saksi_a" VARCHAR(50) NOT NULL,
    "nama_saksi_b" VARCHAR(100) NOT NULL,
    "tempat_lahir_saksi_b" VARCHAR(50) NOT NULL,
    "tanggal_lahir_saksi_b" DATE NOT NULL,
    "gereja_saksi_b" VARCHAR(50) NOT NULL,
    "petugas_catatan_sipil" VARCHAR(100),
    "datetime_catatan_sipil" TIMESTAMP(3),
    "lokasi_catatan_sipil" VARCHAR(50),
    "id_pekerjaan_saksi_a" INTEGER,
    "id_pekerjaan_saksi_b" INTEGER,

    CONSTRAINT "tb_detail_pernikahan_pkey" PRIMARY KEY ("id_detail_pernikahan")
);

-- CreateTable
CREATE TABLE "tb_kematian" (
    "id_kematian" VARCHAR(10) NOT NULL,
    "datetime_kematian" TIMESTAMP(3),
    "surat_kematian" VARCHAR(25),
    "lokasi_ibadah" VARCHAR(30),
    "id_user" VARCHAR(10) NOT NULL,
    "id_user_pelapor" VARCHAR(10) NOT NULL DEFAULT 'Anonymous',
    "id_user_pendeta" VARCHAR(10) DEFAULT 'Anonymous',

    CONSTRAINT "tb_kematian_pkey" PRIMARY KEY ("id_kematian")
);

-- CreateTable
CREATE TABLE "tb_faq" (
    "id_faq" SERIAL NOT NULL,
    "pertanyaan" TEXT NOT NULL,
    "Jawaban" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id_user" VARCHAR(10) NOT NULL DEFAULT 'Anonymous',
    "id_group_faq" INTEGER NOT NULL,

    CONSTRAINT "tb_faq_pkey" PRIMARY KEY ("id_faq")
);

-- CreateTable
CREATE TABLE "tb_group_faq" (
    "id_group_faq" SERIAL NOT NULL,
    "nama_group" VARCHAR(50) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tb_group_faq_pkey" PRIMARY KEY ("id_group_faq")
);

-- CreateTable
CREATE TABLE "tb_keuangan" (
    "id_keuangan" SERIAL NOT NULL,
    "jenis" "JenisKeuangan" NOT NULL,
    "sumber" VARCHAR(100) NOT NULL,
    "keterangan" TEXT NOT NULL,
    "nilai" VARCHAR(10) NOT NULL,
    "bukti" VARCHAR(25) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "id_user" VARCHAR(10) NOT NULL DEFAULT 'Anonymous',

    CONSTRAINT "tb_keuangan_pkey" PRIMARY KEY ("id_keuangan")
);

-- CreateTable
CREATE TABLE "tb_chat" (
    "id_chat" VARCHAR(10) NOT NULL,
    "isi" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "id_user" VARCHAR(10) NOT NULL DEFAULT 'Anonymous',

    CONSTRAINT "tb_chat_pkey" PRIMARY KEY ("id_chat")
);

-- CreateTable
CREATE TABLE "log_users" (
    "id_log" SERIAL NOT NULL,
    "event" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "id_user" VARCHAR(10) NOT NULL DEFAULT 'Anonymous',

    CONSTRAINT "log_users_pkey" PRIMARY KEY ("id_log")
);

-- CreateTable
CREATE TABLE "tb_inventaris" (
    "id_inventaris" SERIAL NOT NULL,
    "nama_barang" VARCHAR(100) NOT NULL,
    "jumlah" VARCHAR(4) NOT NULL,
    "lokasi" VARCHAR(30) NOT NULL,
    "keterangan" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id_user" VARCHAR(10) NOT NULL DEFAULT 'Anonymous',

    CONSTRAINT "tb_inventaris_pkey" PRIMARY KEY ("id_inventaris")
);

-- CreateIndex
CREATE UNIQUE INDEX "tb_users_email_user_key" ON "tb_users"("email_user");

-- CreateIndex
CREATE UNIQUE INDEX "tb_users_id_detail_user_key" ON "tb_users"("id_detail_user");

-- CreateIndex
CREATE UNIQUE INDEX "tb_users_id_baptis_key" ON "tb_users"("id_baptis");

-- CreateIndex
CREATE UNIQUE INDEX "tb_users_id_penyerahan_anak_key" ON "tb_users"("id_penyerahan_anak");

-- CreateIndex
CREATE UNIQUE INDEX "tb_baptis_id_sertifikat_key" ON "tb_baptis"("id_sertifikat");

-- CreateIndex
CREATE UNIQUE INDEX "tb_baptis_id_relasi_ayah_key" ON "tb_baptis"("id_relasi_ayah");

-- CreateIndex
CREATE UNIQUE INDEX "tb_baptis_id_relasi_ibu_key" ON "tb_baptis"("id_relasi_ibu");

-- CreateIndex
CREATE UNIQUE INDEX "tb_penyerahan_anak_id_sertifikat_key" ON "tb_penyerahan_anak"("id_sertifikat");

-- CreateIndex
CREATE UNIQUE INDEX "tb_pernikahan_id_detail_pernikahan_key" ON "tb_pernikahan"("id_detail_pernikahan");

-- CreateIndex
CREATE UNIQUE INDEX "tb_pernikahan_id_sertifikat_key" ON "tb_pernikahan"("id_sertifikat");

-- CreateIndex
CREATE UNIQUE INDEX "tb_pernikahan_id_relasi_ayah_pria_key" ON "tb_pernikahan"("id_relasi_ayah_pria");

-- CreateIndex
CREATE UNIQUE INDEX "tb_pernikahan_id_relasi_ibu_pria_key" ON "tb_pernikahan"("id_relasi_ibu_pria");

-- CreateIndex
CREATE UNIQUE INDEX "tb_pernikahan_id_relasi_ayah_wanita_key" ON "tb_pernikahan"("id_relasi_ayah_wanita");

-- CreateIndex
CREATE UNIQUE INDEX "tb_pernikahan_id_relasi_ibu_wanita_key" ON "tb_pernikahan"("id_relasi_ibu_wanita");

-- CreateIndex
CREATE UNIQUE INDEX "tb_kematian_id_user_key" ON "tb_kematian"("id_user");

-- AddForeignKey
ALTER TABLE "tb_posts" ADD CONSTRAINT "tb_posts_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_events" ADD CONSTRAINT "tb_events_id_kategori_event_fkey" FOREIGN KEY ("id_kategori_event") REFERENCES "tb_kategori_event"("id_kategori_event") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_events" ADD CONSTRAINT "tb_events_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_users" ADD CONSTRAINT "tb_users_id_detail_user_fkey" FOREIGN KEY ("id_detail_user") REFERENCES "tb_detail_user"("id_detail_user") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_users" ADD CONSTRAINT "tb_users_id_baptis_fkey" FOREIGN KEY ("id_baptis") REFERENCES "tb_baptis"("id_baptis") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_users" ADD CONSTRAINT "tb_users_id_penyerahan_anak_fkey" FOREIGN KEY ("id_penyerahan_anak") REFERENCES "tb_penyerahan_anak"("id_penyerahan_anak") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_detail_user" ADD CONSTRAINT "tb_detail_user_id_pekerjaan_fkey" FOREIGN KEY ("id_pekerjaan") REFERENCES "tb_pekerjaan"("id_pekerjaan") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_relasi" ADD CONSTRAINT "tb_relasi_id_user_pertama_fkey" FOREIGN KEY ("id_user_pertama") REFERENCES "tb_users"("id_user") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_relasi" ADD CONSTRAINT "tb_relasi_id_user_kedua_fkey" FOREIGN KEY ("id_user_kedua") REFERENCES "tb_users"("id_user") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_baptis" ADD CONSTRAINT "tb_baptis_id_sertifikat_fkey" FOREIGN KEY ("id_sertifikat") REFERENCES "tb_sertifikat"("id_sertifikat") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_baptis" ADD CONSTRAINT "tb_baptis_id_user_pendeta_fkey" FOREIGN KEY ("id_user_pendeta") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_baptis" ADD CONSTRAINT "tb_baptis_id_relasi_ayah_fkey" FOREIGN KEY ("id_relasi_ayah") REFERENCES "tb_relasi"("id_relasi") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_baptis" ADD CONSTRAINT "tb_baptis_id_relasi_ibu_fkey" FOREIGN KEY ("id_relasi_ibu") REFERENCES "tb_relasi"("id_relasi") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_penyerahan_anak" ADD CONSTRAINT "tb_penyerahan_anak_id_sertifikat_fkey" FOREIGN KEY ("id_sertifikat") REFERENCES "tb_sertifikat"("id_sertifikat") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_penyerahan_anak" ADD CONSTRAINT "tb_penyerahan_anak_id_user_pendeta_fkey" FOREIGN KEY ("id_user_pendeta") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_penyerahan_anak" ADD CONSTRAINT "tb_penyerahan_anak_id_user_ayah_fkey" FOREIGN KEY ("id_user_ayah") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_penyerahan_anak" ADD CONSTRAINT "tb_penyerahan_anak_id_user_ibu_fkey" FOREIGN KEY ("id_user_ibu") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_detail_pernikahan_fkey" FOREIGN KEY ("id_detail_pernikahan") REFERENCES "tb_detail_pernikahan"("id_detail_pernikahan") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_sertifikat_fkey" FOREIGN KEY ("id_sertifikat") REFERENCES "tb_sertifikat"("id_sertifikat") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_user_pendeta_fkey" FOREIGN KEY ("id_user_pendeta") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_user_pria_fkey" FOREIGN KEY ("id_user_pria") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_user_wanita_fkey" FOREIGN KEY ("id_user_wanita") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_relasi_ayah_pria_fkey" FOREIGN KEY ("id_relasi_ayah_pria") REFERENCES "tb_relasi"("id_relasi") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_relasi_ibu_pria_fkey" FOREIGN KEY ("id_relasi_ibu_pria") REFERENCES "tb_relasi"("id_relasi") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_relasi_ayah_wanita_fkey" FOREIGN KEY ("id_relasi_ayah_wanita") REFERENCES "tb_relasi"("id_relasi") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_pernikahan" ADD CONSTRAINT "tb_pernikahan_id_relasi_ibu_wanita_fkey" FOREIGN KEY ("id_relasi_ibu_wanita") REFERENCES "tb_relasi"("id_relasi") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_detail_pernikahan" ADD CONSTRAINT "tb_detail_pernikahan_id_pekerjaan_saksi_a_fkey" FOREIGN KEY ("id_pekerjaan_saksi_a") REFERENCES "tb_pekerjaan"("id_pekerjaan") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_detail_pernikahan" ADD CONSTRAINT "tb_detail_pernikahan_id_pekerjaan_saksi_b_fkey" FOREIGN KEY ("id_pekerjaan_saksi_b") REFERENCES "tb_pekerjaan"("id_pekerjaan") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_kematian" ADD CONSTRAINT "tb_kematian_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "tb_users"("id_user") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_kematian" ADD CONSTRAINT "tb_kematian_id_user_pelapor_fkey" FOREIGN KEY ("id_user_pelapor") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_kematian" ADD CONSTRAINT "tb_kematian_id_user_pendeta_fkey" FOREIGN KEY ("id_user_pendeta") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_faq" ADD CONSTRAINT "tb_faq_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_faq" ADD CONSTRAINT "tb_faq_id_group_faq_fkey" FOREIGN KEY ("id_group_faq") REFERENCES "tb_group_faq"("id_group_faq") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_keuangan" ADD CONSTRAINT "tb_keuangan_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_chat" ADD CONSTRAINT "tb_chat_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "log_users" ADD CONSTRAINT "log_users_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_inventaris" ADD CONSTRAINT "tb_inventaris_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "tb_users"("id_user") ON DELETE SET DEFAULT ON UPDATE CASCADE;
