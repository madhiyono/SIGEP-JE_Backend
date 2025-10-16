const db = require("../../lib/prisma-client");
const fs = require("fs");
const { ServerGuard } = require("../../lib/server-guard");

const resolver = {
  Query: {
    // Find All Data
    keuangan: async () => {
      const keuangan = await db.keuangan.findMany({
        include: {
          user: true,
        },
        orderBy: {
          created_at: "desc",
        },
      });

      return keuangan;
    },
  },
  Mutation: {
    createKeuangan: async (
      parent,
      { jenis, sumber, keterangan, nilai, bukti, id_user },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const numberNilai = Number(nilai);
      const createKeuangan = await db.keuangan.create({
        data: {
          jenis,
          sumber,
          keterangan,
          nilai: numberNilai,
          bukti,
          id_user,
        },
      });

      return "Success";
    },
    updateKeuangan: async (
      parent,
      { id_keuangan, jenis, sumber, keterangan, nilai, bukti, id_user },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const numberIdKeuangan = Number(id_keuangan);
      const numberNilai = Number(nilai);
      const updateKeuangan = await db.keuangan.update({
        where: {
          id_keuangan: numberIdKeuangan,
        },
        data: {
          jenis,
          sumber,
          keterangan,
          nilai: numberNilai,
          bukti,
          id_user,
        },
      });

      return "Success";
    },
    deleteKeuangan: async (parent, { id_keuangan }, contextValue) => {
      ServerGuard(contextValue);

      const numberIdKeuangan = Number(id_keuangan);
      const deleteKeuangan = await db.keuangan.delete({
        where: {
          id_keuangan: numberIdKeuangan,
        },
      });

      const bukti = deleteKeuangan.bukti;
      const buktiArray = bukti.split("/");
      const fileUrl = `./public/keuangan/${buktiArray[5]}`;

      fs.unlinkSync(fileUrl);

      return "Success";
    },
  },
};

module.exports = resolver;
