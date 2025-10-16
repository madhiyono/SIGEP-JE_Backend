const db = require("../../lib/prisma-client");
const fs = require("fs");
const randomstring = require("randomstring");
const moment = require("moment");
const { ServerGuard, GenerateToken } = require("../../lib/server-guard");
const sendEmailHTML = require("../../lib/email-client");

require("moment/locale/id");
moment.locale("id");

const resolver = {
  Query: {
    // Find All Data
    baptis: async () => {
      const baptis = await db.baptis.findMany({
        include: {
          user_baptis: true,
          ayah: true,
          ibu: true,
          pendeta: true,
          sertifikat: true,
        },
        orderBy: {
          updated_at: "desc",
        },
      });

      return baptis;
    },

    // Find All Data
    penyerahanAnak: async () => {
      const penyerahanAnak = await db.penyerahanAnak.findMany({
        include: {
          ayah: true,
          ibu: true,
          pendeta: true,
          sertifikat: true,
        },
        orderBy: {
          updated_at: "desc",
        },
      });

      return penyerahanAnak;
    },

    // Find All Data
    pernikahan: async () => {
      const pernikahan = await db.pernikahan.findMany({
        include: {
          pria: true,
          ayah_pria: true,
          ibu_pria: true,
          wanita: true,
          ayah_wanita: true,
          ibu_wanita: true,
          detail_pernikahan: {
            include: {
              pekerjaan_saksi_a: true,
              pekerjaan_saksi_b: true,
            },
          },
          pendeta: true,
          sertifikat: true,
        },
        orderBy: {
          updated_at: "desc",
        },
      });

      return pernikahan;
    },

    // Find All Data
    kematian: async () => {
      const kematian = await db.kematian.findMany({
        include: {
          user: true,
          user_pelapor: true,
          user_pendeta: true,
        },
        orderBy: {
          created_at: "desc",
        },
      });

      return kematian;
    },

    // Find All Data With id_user
    layanan: async (parent, { id_user }, contextValue) => {
      const baptis = await db.baptis.findMany({
        where: {
          user_baptis: {
            id_user,
          },
        },
        include: {
          user_baptis: true,
          ayah: true,
          ibu: true,
          pendeta: true,
          sertifikat: true,
        },
        orderBy: {
          updated_at: "desc",
        },
      });

      const penyerahanAnak = await db.penyerahanAnak.findMany({
        where: {
          OR: [
            {
              id_user_ayah: id_user,
            },
            {
              id_user_ibu: id_user,
            },
          ],
        },
        include: {
          ayah: true,
          ibu: true,
          pendeta: true,
          sertifikat: true,
        },
        orderBy: {
          updated_at: "desc",
        },
      });

      const pernikahan = await db.pernikahan.findMany({
        where: {
          OR: [
            {
              id_user_pria: id_user,
            },
            {
              id_user_wanita: id_user,
            },
          ],
        },
        include: {
          pria: true,
          ayah_pria: true,
          ibu_pria: true,
          wanita: true,
          ayah_wanita: true,
          ibu_wanita: true,
          detail_pernikahan: {
            include: {
              pekerjaan_saksi_a: true,
              pekerjaan_saksi_b: true,
            },
          },
          pendeta: true,
          sertifikat: true,
        },
        orderBy: {
          updated_at: "desc",
        },
      });

      return {
        baptis,
        penyerahanAnak,
        pernikahan,
      };
    },
  },
  Mutation: {
    createBaptis: async (
      parent,
      { id_user, id_user_ayah, id_user_ibu, pas_foto },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const id_baptis = randomstring.generate({
        length: 10,
        charset: "alphanumeric",
      });
      const createBaptis = await db.users.update({
        where: {
          id_user,
        },
        data: {
          baptis: {
            create: {
              id_baptis,
              id_user_ayah,
              id_user_ibu,
              pas_foto,
            },
          },
        },
      });

      const createLog = await db.logUser.create({
        data: {
          event: "Pendaftaran Layanan Baptis",
          id_user,
        },
      });

      const jwt = GenerateToken(createBaptis);

      return {
        token: jwt,
      };
    },
    createPenyerahanAnak: async (
      parent,
      {
        nama_lengkap,
        jenis_kelamin,
        tempat_lahir,
        tanggal_lahir,
        pas_foto_anak,
        akta_kelahiran_anak,
        id_user_ayah,
        id_user_ibu,
      },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const id_penyerahan_anak = randomstring.generate({
        length: 10,
        charset: "alphanumeric",
      });
      const createPenyerahanAnak = await db.penyerahanAnak.create({
        data: {
          id_penyerahan_anak,
          nama_lengkap,
          jenis_kelamin,
          tempat_lahir,
          tanggal_lahir,
          pas_foto_anak,
          akta_kelahiran_anak,
          id_user_ayah,
          id_user_ibu,
        },
      });

      const createLogAyah = await db.logUser.create({
        data: {
          event: "Pendaftaran Layanan Penyerahan Anak",
          id_user: id_user_ayah,
        },
      });

      const createLogIbu = await db.logUser.create({
        data: {
          event: "Pendaftaran Layanan Penyerahan Anak",
          id_user: id_user_ibu,
        },
      });

      return "Success";
    },
    createPernikahan: async (
      parent,
      {
        id_self,
        id_user_pria,
        id_user_wanita,
        id_user_ayah_pria,
        id_user_ibu_pria,
        id_user_ayah_wanita,
        id_user_ibu_wanita,
        nama_saksi_a,
        tempat_lahir_saksi_a,
        tanggal_lahir_saksi_a,
        gereja_saksi_a,
        nama_saksi_b,
        tempat_lahir_saksi_b,
        tanggal_lahir_saksi_b,
        gereja_saksi_b,
        id_pekerjaan_saksi_a,
        id_pekerjaan_saksi_b,
      },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const id_pernikahan = randomstring.generate({
        length: 10,
        charset: "alphanumeric",
      });

      const id_detail_pernikahan = randomstring.generate({
        length: 10,
        charset: "alphanumeric",
      });

      const numberPekerjaanSaksiA = Number(id_pekerjaan_saksi_a);
      const numberPekerjaanSaksiB = Number(id_pekerjaan_saksi_b);
      const createPernikahan = await db.pernikahan.create({
        data: {
          id_pernikahan,
          detail_pernikahan: {
            create: {
              id_detail_pernikahan,
              nama_saksi_a,
              tempat_lahir_saksi_a,
              tanggal_lahir_saksi_a,
              id_pekerjaan_saksi_a: numberPekerjaanSaksiA,
              gereja_saksi_a,
              nama_saksi_b,
              tempat_lahir_saksi_b,
              tanggal_lahir_saksi_b,
              id_pekerjaan_saksi_b: numberPekerjaanSaksiB,
              gereja_saksi_b,
            },
          },
          pria: {
            connect: {
              id_user: id_user_pria,
            },
          },
          wanita: {
            connect: {
              id_user: id_user_wanita,
            },
          },
          ayah_pria: {
            connect: {
              id_user: id_user_ayah_pria,
            },
          },
          ibu_pria: {
            connect: {
              id_user: id_user_ibu_pria,
            },
          },
          ayah_wanita: {
            connect: {
              id_user: id_user_ayah_wanita,
            },
          },
          ibu_wanita: {
            connect: {
              id_user: id_user_ibu_wanita,
            },
          },
        },
      });

      const updateUsersStatus = await db.users.updateMany({
        where: {
          id_user: {
            in: [id_user_pria, id_user_wanita],
          },
        },
        data: {
          pernikahan: true,
        },
      });

      const createLogPria = await db.logUser.create({
        data: {
          event: "Pendaftaran Layanan Pernikahan",
          id_user: id_user_pria,
        },
      });

      const createLogWanita = await db.logUser.create({
        data: {
          event: "Pendaftaran Layanan Pernikahan",
          id_user: id_user_wanita,
        },
      });

      const user = await db.users.findFirst({
        where: {
          id_user: id_self,
        },
      });

      const jwt = GenerateToken(user);

      return {
        token: jwt,
      };
    },
    createKematian: async (
      parent,
      {
        datetime_kematian,
        surat_kematian,
        lokasi_ibadah,
        id_user,
        id_user_pelapor,
        id_user_pendeta,
      },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const id_kematian = randomstring.generate({
        length: 10,
        charset: "alphanumeric",
      });
      const createKematian = await db.kematian.create({
        data: {
          id_kematian,
          datetime_kematian,
          lokasi_ibadah,
          surat_kematian,
          id_user,
          id_user_pelapor,
          id_user_pendeta,
        },
      });

      return "Success";
    },
    updateBaptis: async (
      parent,
      { id_baptis, baptis_tanggal, baptis_tempat, id_user_pendeta, status },
      contextValue
    ) => {
      ServerGuard(contextValue);

      if (id_user_pendeta) {
        await db.baptis.update({
          where: {
            id_baptis,
          },
          data: {
            baptis_tanggal,
            baptis_tempat,
            id_user_pendeta,
            status,
          },
        });
      } else {
        await db.baptis.update({
          where: {
            id_baptis,
          },
          data: {
            baptis_tanggal,
            baptis_tempat,
            status,
          },
        });
      }

      if (status === "Proses") {
        const subject = "Balasan Permintaan Layanan Baptis";

        const htmlContent = fs.readFileSync(
          "src/templates/baptisEmail.html",
          "utf8"
        );

        const baptis = await db.baptis.findFirst({
          where: {
            id_baptis,
          },
          include: {
            user_baptis: true,
            pendeta: true,
          },
        });

        const personalizedHtml = htmlContent
          .replace("{{nama_lengkap}}", baptis.user_baptis.nama_lengkap)
          .replace("{{baptis_tempat}}", baptis.baptis_tempat)
          .replace(
            "{{baptis_tanggal}}",
            moment(baptis.baptis_tanggal).format("LL")
          )
          .replace("{{pendeta}}", baptis.pendeta.nama_lengkap);

        await sendEmailHTML(
          baptis.user_baptis.email_user,
          subject,
          personalizedHtml
        ).catch((error) => {
          console.error("Error sending email:", error);

          throw new GraphQLError("Error Sending Email", {
            extensions: {
              code: "INTERNAL_SERVER_ERROR",
            },
          });
        });
      }

      return "Success";
    },
    updatePenyerahanAnak: async (
      parent,
      {
        id_penyerahan_anak,
        tanggal_pemberkatan,
        tempat_pemberkatan,
        id_user_pendeta,
        status,
      },
      contextValue
    ) => {
      ServerGuard(contextValue);

      if (id_user_pendeta) {
        await db.penyerahanAnak.update({
          where: {
            id_penyerahan_anak,
          },
          data: {
            tanggal_pemberkatan,
            tempat_pemberkatan,
            id_user_pendeta,
            status,
          },
        });
      } else {
        await db.penyerahanAnak.update({
          where: {
            id_penyerahan_anak,
          },
          data: {
            tanggal_pemberkatan,
            tempat_pemberkatan,
            status,
          },
        });
      }

      if (status === "Proses") {
        const subject = "Balasan Permintaan Layanan Penyerahan Anak";

        const htmlContent = fs.readFileSync(
          "src/templates/penyerahanAnakEmail.html",
          "utf8"
        );

        const penyerahanAnak = await db.penyerahanAnak.findFirst({
          where: {
            id_penyerahan_anak,
          },
          include: {
            ayah: true,
            ibu: true,
            pendeta: true,
          },
        });

        const personalizedHtml = htmlContent
          .replace("{{nama_lengkap}}", penyerahanAnak.nama_lengkap)
          .replace("{{tempat_pemberkatan}}", penyerahanAnak.tempat_pemberkatan)
          .replace(
            "{{tanggal_pemberkatan}}",
            moment(penyerahanAnak.tanggal_pemberkatan).format("LL")
          )
          .replace("{{pendeta}}", penyerahanAnak.pendeta.nama_lengkap);

        await sendEmailHTML(
          `${penyerahanAnak.ayah.email_user}, ${penyerahanAnak.ibu.email_user}`,
          subject,
          personalizedHtml
        ).catch((error) => {
          console.error("Error sending email:", error);

          throw new GraphQLError("Error Sending Email", {
            extensions: {
              code: "INTERNAL_SERVER_ERROR",
            },
          });
        });
      }

      return "Success";
    },
    updatePernikahan: async (
      parent,
      {
        id_pernikahan,
        datetime_nikah,
        gereja_nikah,
        petugas_catatan_sipil,
        datetime_catatan_sipil,
        lokasi_catatan_sipil,
        id_user_pendeta,
        status,
      },
      contextValue
    ) => {
      ServerGuard(contextValue);

      if (id_user_pendeta) {
        await db.pernikahan.update({
          where: {
            id_pernikahan,
          },
          data: {
            datetime_nikah,
            gereja_nikah,
            detail_pernikahan: {
              update: {
                petugas_catatan_sipil,
                datetime_catatan_sipil,
                lokasi_catatan_sipil,
              },
            },
            pendeta: {
              connect: {
                id_user: id_user_pendeta,
              },
            },
            status,
          },
        });
      } else {
        await db.pernikahan.update({
          where: {
            id_pernikahan,
          },
          data: {
            datetime_nikah,
            gereja_nikah,
            detail_pernikahan: {
              update: {
                petugas_catatan_sipil,
                datetime_catatan_sipil,
                lokasi_catatan_sipil,
              },
            },
            status,
          },
        });
      }

      if (status === "Proses") {
        const subject = "Balasan Permintaan Layanan Pernikahan";

        const htmlContent = fs.readFileSync(
          "src/templates/pernikahanEmail.html",
          "utf8"
        );

        const pernikahan = await db.pernikahan.findFirst({
          where: {
            id_pernikahan,
          },
          include: {
            pria: true,
            wanita: true,
            pendeta: true,
          },
        });

        const personalizedHtml = htmlContent
          .replace("{{pria}}", pernikahan.pria.nama_lengkap)
          .replace("{{wanita}}", pernikahan.wanita.nama_lengkap)
          .replace("{{gereja_nikah}}", pernikahan.gereja_nikah)
          .replace(
            "{{datetime_nikah}}",
            moment(pernikahan.datetime_nikah).format("LLL")
          )
          .replace("{{pendeta}}", pernikahan.pendeta?.nama_lengkap);

        await sendEmailHTML(
          `${pernikahan.pria.email_user}, ${pernikahan.wanita.email_user}`,
          subject,
          personalizedHtml
        ).catch((error) => {
          console.error("Error sending email:", error);

          throw new GraphQLError("Error Sending Email", {
            extensions: {
              code: "INTERNAL_SERVER_ERROR",
            },
          });
        });
      }

      return "Success";
    },
    deleteBaptis: async (parent, { id_baptis }, contextValue) => {
      ServerGuard(contextValue);

      const deleteBaptis = await db.baptis.delete({
        where: {
          id_baptis,
        },
      });

      const foto = deleteBaptis.pas_foto;
      const fotoArray = foto.split("/");

      const fileUrl = `./public/baptis/${fotoArray[5]}`;

      fs.unlinkSync(fileUrl);

      return "Success";
    },
    deletePenyerahanAnak: async (
      parent,
      { id_penyerahan_anak },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const deletePenyerahanAnak = await db.penyerahanAnak.delete({
        where: {
          id_penyerahan_anak,
        },
      });

      const foto = deletePenyerahanAnak.pas_foto_anak;
      const akta = deletePenyerahanAnak.akta_kelahiran_anak;
      const fotoArray = foto.split("/");
      const aktaArray = akta.split("/");

      const fotoUrl = `./public/penyerahan-anak/${fotoArray[5]}`;
      const aktaUrl = `./public/penyerahan-anak/${aktaArray[5]}`;

      fs.unlinkSync(fotoUrl);
      fs.unlinkSync(aktaUrl);

      return "Success";
    },
    deletePernikahan: async (
      parent,
      { id_detail_pernikahan },
      contextValue
    ) => {
      ServerGuard(contextValue);

      const deletePernikahan = await db.detailPernikahan.delete({
        where: {
          id_detail_pernikahan,
        },
      });

      return "Success";
    },
    deleteKematian: async (parent, { id_kematian }, contextValue) => {
      ServerGuard(contextValue);

      const deleteKematian = await db.kematian.delete({
        where: {
          id_kematian,
        },
      });

      const surat = deleteKematian.surat_kematian;
      const suratArray = surat.split("/");

      const fileUrl = `./public/kematian/${suratArray[5]}`;

      fs.unlinkSync(fileUrl);

      return "Success";
    },
  },
};

module.exports = resolver;
