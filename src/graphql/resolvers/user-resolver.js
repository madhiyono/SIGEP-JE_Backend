const db = require("../../lib/prisma-client");
const { ServerGuard, GenerateToken } = require("../../lib/server-guard");

const resolver = {
  Query: {
    // Find All Data
    pekerjaan: async () => {
      const pekerjaan = await db.pekerjaan.findMany({
        orderBy: {
          updated_at: "desc",
        },
      });

      return pekerjaan;
    },

    // Find All Data
    users: async () => {
      const users = await db.users.findMany({
        include: {
          detail_user: {
            include: {
              pekerjaan: true,
            },
          },
        },
        orderBy: {
          nama_lengkap: "asc",
        },
      });

      return users;
    },

    // Find One Data
    user: async (parent, { id_user }, contextValue) => {
      const user = await db.users.findFirst({
        where: {
          id_user,
        },
        include: {
          detail_user: {
            include: {
              pekerjaan: true,
            },
          },
        },
      });

      return user;
    },

    // Find All Data
    logs: async (parent, { id_user }, contextValue) => {
      const logs = await db.logUser.findMany({
        where: {
          id_user,
        },
        orderBy: {
          created_at: "asc",
        },
      });

      return logs;
    },
  },
  Mutation: {
    createPekerjaan: async (parent, { nama_pekerjaan }, contextValue) => {
      ServerGuard(contextValue);

      const createPekerjaan = await db.pekerjaan.create({
        data: {
          nama_pekerjaan,
        },
      });

      return "Success";
    },
    updatePekerjaan: async (
      parent,
      { id_pekerjaan, nama_pekerjaan },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const numberIdPekerjaan = Number(id_pekerjaan);
      const updatePekerjaan = await db.pekerjaan.update({
        where: {
          id_pekerjaan: numberIdPekerjaan,
        },
        data: {
          nama_pekerjaan,
        },
      });

      return "Success";
    },
    deletePekerjaan: async (parent, { id_pekerjaan }, contextValue) => {
      ServerGuard(contextValue);

      const numberIdPekerjaan = Number(id_pekerjaan);
      const deletePekerjaan = await db.pekerjaan.delete({
        where: {
          id_pekerjaan: numberIdPekerjaan,
        },
      });

      return "Success";
    },
    updateUserRole: async (parent, { id_user, role }, contextValue) => {
      ServerGuard(contextValue);

      const updateUserRole = await db.users.update({
        where: {
          id_user,
        },
        data: {
          role,
        },
      });

      return "Success";
    },
    deleteUser: async (parent, { id_detail_user }, contextValue) => {
      ServerGuard(contextValue);

      const deleteUser = await db.detailUser.delete({
        where: {
          id_detail_user,
        },
      });

      return "Success";
    },
    updateKredensialProfile: async (
      parent,
      {
        id_user,
        nama_lengkap,
        no_telp,
        tempat_lahir,
        tanggal_lahir,
        jenis_kelamin,
      },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const updateKredensialProfile = await db.users.update({
        where: {
          id_user,
        },
        data: {
          nama_lengkap,
          no_telp,
          tempat_lahir,
          tanggal_lahir,
          jenis_kelamin,
        },
      });

      await db.logUser.create({
        data: {
          event: "User Memperbaharui Data Kredensial Akun",
          id_user,
        },
      });

      const user = await db.users.findFirst({
        where: {
          id_user,
        },
      });

      const jwt = GenerateToken(user);

      return {
        token: jwt,
      };
    },
    updateDetailProfile: async (
      parent,
      {
        id_user,
        alamat,
        rt_rw,
        kelurahan,
        kecamatan,
        kota_kabupaten,
        provinsi,
        kode_pos,
        status_pernikahan,
        asal_gereja,
        pendidikan,
        id_pekerjaan,
      },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const numberIdPekerjaan = Number(id_pekerjaan);
      const updateDetailProfile = await db.users.update({
        where: {
          id_user,
        },
        data: {
          detail_user: {
            update: {
              alamat,
              rt_rw,
              kelurahan,
              kecamatan,
              kota_kabupaten,
              provinsi,
              kode_pos,
              status_pernikahan,
              asal_gereja,
              pendidikan,
              id_pekerjaan: numberIdPekerjaan,
            },
          },
        },
      });

      await db.logUser.create({
        data: {
          event: "User Memperbaharui Detail Data Akun",
          id_user,
        },
      });

      return "Success";
    },
  },
};

module.exports = resolver;
