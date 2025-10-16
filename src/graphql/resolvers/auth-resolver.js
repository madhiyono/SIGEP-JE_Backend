const { GraphQLError } = require("graphql");
const db = require("../../lib/prisma-client");
const {
  encryptKey,
  decryptKey,
  GenerateToken,
} = require("../../lib/server-guard");
const randomstring = require("randomstring");
const fs = require("fs");
const sendEmailHTML = require("../../lib/email-client");

const resolver = {
  Mutation: {
    login: async (parent, { email }, contextValue) => {
      const user = await db.users.findFirst({
        where: {
          email_user: email,
        },
      });

      if (user) {
        const token = randomstring.generate({
          length: 6,
          charset: "alphabetic",
          capitalization: "uppercase",
        });
        const edittedToken = token.slice(0, 3) + "-" + token.slice(3);

        const encryptedToken = encryptKey(token);

        const subject = `${edittedToken} Adalah Kode Verifikasi Login Akun GPdI El-Shaddai Bangkam Anda`;

        const htmlContent = fs.readFileSync(
          "src/templates/otpEmail.html",
          "utf8"
        );

        const personalizedHtml = htmlContent
          .replace("{{subject}}", "Login")
          .replace("{{kode_otp}}", edittedToken);

        await sendEmailHTML(email, subject, personalizedHtml).catch((error) => {
          console.error("Error sending email:", error);

          throw new GraphQLError("Error Sending Email", {
            extensions: {
              code: "INTERNAL_SERVER_ERROR",
            },
          });
        });

        return encryptedToken;
      } else {
        throw new GraphQLError("User Not Found", {
          extensions: {
            code: "NOT_FOUND",
          },
        });
      }
    },

    register: async (
      parent,
      { nama_lengkap, email, jenis_kelamin },
      contextValue
    ) => {
      const user = await db.users.findFirst({
        where: {
          email_user: email,
        },
      });

      if (!user) {
        const id_user = randomstring.generate({
          length: 10,
          charset: "alphanumeric",
        });

        const id_detail_user = randomstring.generate({
          length: 10,
          charset: "alphanumeric",
        });

        await db.users.create({
          data: {
            id_user,
            nama_lengkap,
            email_user: email,
            jenis_kelamin,
            detail_user: {
              create: {
                id_detail_user,
              },
            },
          },
        });

        await db.logUser.create({
          data: {
            event: "User Bergabung",
            id_user,
          },
        });

        const token = randomstring.generate({
          length: 6,
          charset: "alphabetic",
          capitalization: "uppercase",
        });
        const edittedToken = token.slice(0, 3) + "-" + token.slice(3);

        const encryptedToken = encryptKey(token);

        const subject = `${edittedToken} Adalah Kode Verifikasi Registrasi Akun GPdI El-Shaddai Bangkam Anda`;

        const htmlContent = fs.readFileSync(
          "src/templates/otpEmail.html",
          "utf8"
        );

        const personalizedHtml = htmlContent
          .replace("{{subject}}", "Registrasi")
          .replace("{{kode_otp}}", edittedToken);

        await sendEmailHTML(email, subject, personalizedHtml).catch((error) => {
          console.error("Error sending email:", error);

          throw new GraphQLError("Error Sending Email", {
            extensions: {
              code: "INTERNAL_SERVER_ERROR",
            },
          });
        });

        return encryptedToken;
      } else {
        throw new GraphQLError("The User Already Exists", {
          extensions: {
            code: "ALREADY_EXIST",
          },
        });
      }
    },

    verifyToken: async (parent, { email, token, param }, contextValue) => {
      const decryptParam = decryptKey(param);
      if (token === decryptParam) {
        const user = await db.users.findFirst({
          where: {
            email_user: email,
          },
        });

        const jwt = GenerateToken(user);

        return {
          token: jwt,
          user: {
            id: user.id_user,
            name: user.nama_lengkap,
            email: user.email_user,
            role: user.role,
            baptis: user.id_baptis ? true : false,
            pernikahan: user.pernikahan,
          },
        };
      } else {
        throw new GraphQLError("Token Invalid", {
          extensions: {
            code: "BAD_USER_INPUT",
          },
        });
      }
    },

    resendToken: async (parent, { email, param }, contextValue) => {
      const decryptParam = decryptKey(param);
      const edittedToken =
        decryptParam.slice(0, 3) + "-" + decryptParam.slice(3);

      const subject = `${edittedToken} Adalah Kode Verifikasi Login Akun GPdI El-Shaddai Bangkam Anda`;

      const htmlContent = fs.readFileSync(
        "src/templates/otpEmail.html",
        "utf8"
      );

      const personalizedHtml = htmlContent
        .replace("{{subject}}", "Login")
        .replace("{{kode_otp}}", edittedToken);

      await sendEmailHTML(email, subject, personalizedHtml).catch((error) => {
        console.error("Error sending email:", error);

        throw new GraphQLError("Error Sending Email", {
          extensions: {
            code: "INTERNAL_SERVER_ERROR",
          },
        });
      });

      return "Success";
    },
  },
};

module.exports = resolver;
