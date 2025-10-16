const db = require("../../lib/prisma-client");
const randomstring = require("randomstring");
const { ServerGuard } = require("../../lib/server-guard");

const resolver = {
  Query: {
    // Find All Data
    events: async () => {
      const events = await db.events.findMany({
        include: {
          kategori_event: true,
          author: true,
        },
        orderBy: {
          updated_at: "desc",
        },
      });

      return events;
    },

    // Find One Data
    event: async (parent, { id_event }, contextValue) => {
      // ServerGuard(contextValue);
      const event = await db.events.findFirst({
        where: {
          id_event,
        },
        include: {
          kategori_event: true,
          author: true,
        },
      });

      return event;
    },

    // Find All Data
    kategoriEvent: async () => {
      const kategoriEvent = await db.kategoriEvent.findMany({
        orderBy: {
          updated_at: "desc",
        },
      });

      return kategoriEvent;
    },
  },
  Mutation: {
    createKategoriEvent: async (
      parent,
      { kategori_event, keterangan },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const createKategoriEvent = await db.kategoriEvent.create({
        data: {
          kategori_event,
          keterangan,
        },
      });

      return "Success";
    },
    updateKategoriEvent: async (
      parent,
      { id_kategori_event, kategori_event, keterangan },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const numberIdKategori = Number(id_kategori_event);
      const updateKategoriEvent = await db.kategoriEvent.update({
        where: {
          id_kategori_event: numberIdKategori,
        },
        data: {
          kategori_event,
          keterangan,
        },
      });

      return "Success";
    },
    deleteKategoriEvent: async (
      parent,
      { id_kategori_event },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const numberIdKategori = Number(id_kategori_event);
      const deleteKategoriEvent = await db.kategoriEvent.delete({
        where: {
          id_kategori_event: numberIdKategori,
        },
      });

      return "Success";
    },
    createEvent: async (
      parent,
      {
        nama_event,
        jenis_event,
        datetime_mulai,
        datetime_selesai,
        lokasi,
        keterangan,
        id_kategori_event,
        id_user,
      },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const id_event = randomstring.generate({
        length: 20,
        charset: "alphanumeric",
      });

      const numberIdKategori = Number(id_kategori_event);

      const createEvent = await db.events.create({
        data: {
          id_event,
          nama_event,
          jenis_event,
          datetime_mulai,
          datetime_selesai,
          lokasi,
          keterangan,
          id_kategori_event: numberIdKategori,
          id_user,
        },
      });

      return "Success";
    },
    updateEvent: async (
      parent,
      {
        id_event,
        nama_event,
        jenis_event,
        datetime_mulai,
        datetime_selesai,
        lokasi,
        keterangan,
        id_user,
      },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const updateEvent = await db.events.update({
        where: {
          id_event,
        },
        data: {
          nama_event,
          jenis_event,
          datetime_mulai,
          datetime_selesai,
          lokasi,
          keterangan,
          id_user,
        },
      });

      return "Success";
    },
    deleteEvent: async (parent, { id_event }, contextValue) => {
      ServerGuard(contextValue);

      const deleteEvent = await db.events.delete({
        where: {
          id_event,
        },
      });

      return "Success";
    },
  },
};

module.exports = resolver;
