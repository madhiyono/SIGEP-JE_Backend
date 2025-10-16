const db = require("../../lib/prisma-client");
const randomstring = require("randomstring");
const { ServerGuard } = require("../../lib/server-guard");

const resolver = {
  Query: {
    // Find One Data
    sertifikat: async (parent, { unique_id }, contextValue) => {
      // ServerGuard(contextValue);

      const sertifikat = await db.sertifikat.findFirst({
        where: {
          unique_id,
        },
      });

      return sertifikat;
    },
  },
  Mutation: {
    sertifikatBaptis: async (
      parent,
      { idSertifikat, id_baptis, file, unique_id },
      contextValue
    ) => {
      ServerGuard(contextValue);
      let id_sertifikat;

      if (idSertifikat) {
        id_sertifikat = idSertifikat;
      } else {
        id_sertifikat = randomstring.generate({
          length: 10,
          charset: "alphanumeric",
        });
      }

      const sertifikatBaptis = await db.sertifikat.upsert({
        where: {
          id_sertifikat,
        },
        create: {
          id_sertifikat,
          file,
          unique_id,
          baptis: {
            connect: {
              id_baptis,
            },
          },
        },
        update: {
          file,
          unique_id,
        },
      });

      return "Success";
    },
    sertifikatPenyerahanAnak: async (
      parent,
      { idSertifikat, id_penyerahan_anak, file, unique_id },
      contextValue
    ) => {
      ServerGuard(contextValue);
      let id_sertifikat;

      if (idSertifikat) {
        id_sertifikat = idSertifikat;
      } else {
        id_sertifikat = randomstring.generate({
          length: 10,
          charset: "alphanumeric",
        });
      }

      const sertifikatPenyerahanAnak = await db.sertifikat.upsert({
        where: {
          id_sertifikat,
        },
        create: {
          id_sertifikat,
          file,
          unique_id,
          penyerahan_anak: {
            connect: {
              id_penyerahan_anak,
            },
          },
        },
        update: {
          file,
          unique_id,
        },
      });

      return "Success";
    },
    sertifikatPernikahan: async (
      parent,
      { idSertifikat, id_pernikahan, file, unique_id },
      contextValue
    ) => {
      ServerGuard(contextValue);
      let id_sertifikat;

      if (idSertifikat) {
        id_sertifikat = idSertifikat;
      } else {
        id_sertifikat = randomstring.generate({
          length: 10,
          charset: "alphanumeric",
        });
      }

      const sertifikatPernikahan = await db.sertifikat.upsert({
        where: {
          id_sertifikat,
        },
        create: {
          id_sertifikat,
          file,
          unique_id,
          pernikahan: {
            connect: {
              id_pernikahan,
            },
          },
        },
        update: {
          file,
          unique_id,
        },
      });

      return "Success";
    },
  },
};

module.exports = resolver;
