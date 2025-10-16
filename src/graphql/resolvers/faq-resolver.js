const db = require("../../lib/prisma-client");
const { ServerGuard } = require("../../lib/server-guard");

const resolver = {
  Query: {
    // Find All Data
    groupFaq: async () => {
      const groupFaq = await db.groupFAQ.findMany({
        include: {
          faq: {
            include: {
              user: true,
            },
          },
        },
        orderBy: {
          updated_at: "desc",
        },
      });

      return groupFaq;
    },

    // Find All Data
    faq: async () => {
      const faq = await db.fAQ.findMany({
        include: {
          user: true,
          group_faq: true,
        },
        orderBy: {
          updated_at: "desc",
        },
      });

      return faq;
    },
  },
  Mutation: {
    createGroupFaq: async (parent, { nama_group }, contextValue) => {
      ServerGuard(contextValue);

      const createGroupFaq = await db.groupFAQ.create({
        data: {
          nama_group,
        },
      });

      return "Success";
    },
    updateGroupFaq: async (
      parent,
      { id_group_faq, nama_group },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const numberIdGroupFaq = Number(id_group_faq);
      const updateGroupFaq = await db.groupFAQ.update({
        where: {
          id_group_faq: numberIdGroupFaq,
        },
        data: {
          nama_group,
        },
      });

      return "Success";
    },
    deleteGroupFaq: async (parent, { id_group_faq }, contextValue) => {
      ServerGuard(contextValue);

      const numberIdGroupFaq = Number(id_group_faq);
      const deleteGroupFaq = await db.groupFAQ.delete({
        where: {
          id_group_faq: numberIdGroupFaq,
        },
      });

      return "Success";
    },
    createFaq: async (
      parent,
      { pertanyaan, Jawaban, id_user, id_group_faq },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const numberIdGroupFaq = Number(id_group_faq);

      const createFaq = await db.fAQ.create({
        data: {
          pertanyaan,
          Jawaban,
          id_user,
          id_group_faq: numberIdGroupFaq,
        },
      });

      return "Success";
    },
    updateFaq: async (
      parent,
      { id_faq, pertanyaan, Jawaban, id_user },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const numberIdFaq = Number(id_faq);
      const updateFaq = await db.fAQ.update({
        where: {
          id_faq: numberIdFaq,
        },
        data: {
          pertanyaan,
          Jawaban,
          id_user,
        },
      });

      return "Success";
    },
    deleteFaq: async (parent, { id_faq }, contextValue) => {
      ServerGuard(contextValue);

      const numberIdFaq = Number(id_faq);
      const deleteFaq = await db.fAQ.delete({
        where: {
          id_faq: numberIdFaq,
        },
      });

      return "Success";
    },
  },
};

module.exports = resolver;
