const db = require("../../lib/prisma-client");
const { ServerGuard } = require("../../lib/server-guard");

const resolver = {
  Query: {
    // Find All Data
    inventaris: async () => {
      const inventaris = await db.inventaris.findMany({
        include: {
          user: true,
        },
        orderBy: {
          updated_at: "desc",
        },
      });

      return inventaris;
    },
  },
  Mutation: {
    createInventaris: async (
      parent,
      { nama_barang, jumlah, lokasi, keterangan, id_user },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const numberJumlah = Number(jumlah);
      const createInventaris = await db.inventaris.create({
        data: {
          nama_barang,
          jumlah: numberJumlah,
          lokasi,
          keterangan,
          id_user,
        },
      });

      return "Success";
    },
    updateInventaris: async (
      parent,
      { id_inventaris, nama_barang, jumlah, lokasi, keterangan, id_user },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const numberIdInventaris = Number(id_inventaris);
      const numberJumlah = Number(jumlah);
      const updateInventaris = await db.inventaris.update({
        where: {
          id_inventaris: numberIdInventaris,
        },
        data: {
          nama_barang,
          jumlah: numberJumlah,
          lokasi,
          keterangan,
          id_user,
        },
      });

      return "Success";
    },
    deleteInventaris: async (parent, { id_inventaris }, contextValue) => {
      ServerGuard(contextValue);

      const numberIdInventaris = Number(id_inventaris);
      const deleteInventaris = await db.inventaris.delete({
        where: {
          id_inventaris: numberIdInventaris,
        },
      });

      return "Success";
    },
  },
};

module.exports = resolver;
