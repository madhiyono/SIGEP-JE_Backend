const db = require("../../lib/prisma-client");
const fs = require("fs");
const randomstring = require("randomstring");
const { ServerGuard } = require("../../lib/server-guard");

const resolver = {
  Query: {
    // Find All Data With jenis_post
    allPosts: async () => {
      const posts = await db.posts.findMany({
        include: {
          author: true,
        },
        orderBy: {
          updated_at: "desc",
        },
      });

      return posts;
    },

    // Find All Data With jenis_post
    posts: async (parent, { jenis_post }, contextValue) => {
      const posts = await db.posts.findMany({
        where: {
          jenis_post,
        },
        include: {
          author: true,
        },
        orderBy: {
          updated_at: "desc",
        },
      });

      return posts;
    },

    // Find One Data
    post: async (parent, { id_post }, contextValue) => {
      // ServerGuard(contextValue);

      const post = await db.posts.findFirst({
        where: {
          id_post,
        },
        include: {
          author: true,
        },
      });

      return post;
    },
  },
  Mutation: {
    createPost: async (
      parent,
      { judul_post, jenis_post, gambar_post, isi_post, id_user },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const id_post = randomstring.generate({
        length: 20,
        charset: "alphanumeric",
      });
      const createPost = await db.posts.create({
        data: {
          id_post,
          jenis_post,
          judul_post,
          gambar_post,
          isi_post,
          id_user,
        },
      });

      return "Success";
    },
    updatePost: async (
      parent,
      { id_post, judul_post, gambar_post, isi_post, id_user },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const updatePost = await db.posts.update({
        where: {
          id_post,
        },
        data: {
          judul_post,
          gambar_post,
          isi_post,
          id_user,
        },
      });

      return "Success";
    },
    deletePost: async (parent, { id_post }, contextValue) => {
      ServerGuard(contextValue);

      const deletePost = await db.posts.delete({
        where: {
          id_post,
        },
      });

      const gambar = deletePost.gambar_post;
      const gambarArray = gambar.split("/");
      let fileUrl;

      if (gambarArray[4] === "pengumuman") {
        fileUrl = `./public/pengumuman/${gambarArray[5]}`;
      } else {
        fileUrl = `./public/renungan/${gambarArray[5]}`;
      }

      fs.unlinkSync(fileUrl);

      return "Success";
    },
  },
};

module.exports = resolver;
