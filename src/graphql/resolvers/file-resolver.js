const db = require("../../lib/prisma-client");
const fs = require("fs");
const { ServerGuard } = require("../../lib/server-guard");

const resolver = {
  Query: {
    // Find All Data With jenis_post
    adminDashboardData: async () => {
      const totalJemaat = await db.users.count({
        where: {
          role: "User",
        },
      });

      const totalPendeta = await db.users.count({
        where: {
          role: "Pendeta",
        },
      });

      let totalKeuangan = 0;
      const keuangan = await db.keuangan.findMany();
      keuangan.map((k) => {
        if (k.jenis === "Pemasukkan") {
          totalKeuangan += k.nilai;
        } else {
          totalKeuangan -= k.nilai;
        }
      });

      const totalInventaris = await db.inventaris.count();
      const totalBaptis = await db.baptis.count();
      const totalPenyerahanAnak = await db.penyerahanAnak.count();
      const totalPernikahan = await db.pernikahan.count();
      const totalKematian = await db.kematian.count();

      return {
        totalJemaat,
        totalPendeta,
        totalKeuangan,
        totalInventaris,
        totalBaptis,
        totalPenyerahanAnak,
        totalPernikahan,
        totalKematian,
      };
    },
  },
  Mutation: {
    deleteFile: async (parent, { jenis_file, nama_file }, contextValue) => {
      ServerGuard(contextValue);

      let targetDir;
      let targetFilePath;

      if (jenis_file === "Pengumuman") {
        targetDir = "./public/pengumuman/";
        const fileArray = nama_file.split("/");
        targetFilePath = `${targetDir}${fileArray[5]}`;
      } else if (jenis_file === "Renungan") {
        targetDir = "./public/renungan/";
        const fileArray = nama_file.split("/");
        targetFilePath = `${targetDir}${fileArray[5]}`;
      } else if (jenis_file === "Keuangan") {
        targetDir = "./public/keuangan/";
        const fileArray = nama_file.split("/");
        targetFilePath = `${targetDir}${fileArray[5]}`;
      } else if (jenis_file === "Sertifikat") {
        targetDir = "./public/sertifikat/";
        const fileArray = nama_file.split("/");
        targetFilePath = `${targetDir}${fileArray[5]}`;
      }

      fs.unlinkSync(targetFilePath);

      return "Success";
    },
  },
};

module.exports = resolver;
