const Randomstring = require("randomstring");
const { fakerID_ID: faker } = require("@faker-js/faker");
const { PrismaClient } = require("@prisma/client");

const db = new PrismaClient();

async function main() {
  const jenisPosts = ["Pengumuman", "Renungan"];
  const jenisEvents = ["Acara", "Kegiatan"];
  const jenisKelamin = ["Pria", "Wanita"];
  const jenisPendidikan = ["SMP", "SMA", "SMK", "D1", "D2", "D3", "S1", "S2"];
  const randomPostImage =
    "https://source.unsplash.com/random/1920×1080/?church,bible";
  let fakeUsers = [];
  let fakePosts = [];
  let fakeEvents = [];
  let fakeKategoriEvents = [];

  // Create User Admin
  const adminUserID = Randomstring.generate({
    length: 10,
    charset: "alphanumeric",
  });
  const adminDetailUserID = Randomstring.generate({
    length: 10,
    charset: "alphanumeric",
  });
  const AddAdminUser = await db.detailUser.create({
    data: {
      id_detail_user: adminDetailUserID,
      alamat: "Pontianak",
      asal_gereja: "GPdI El-Shaddai Bangkam",
      pendidikan: "S1",
      kota_kabupaten: "Kota Pontianak",
      provinsi: "Kalimantan Barat",
      User: {
        create: {
          id_user: adminUserID,
          nama_lengkap: "Administrator",
          email_user: "admin@example.com",
          no_telp: "08123456789",
          jenis_kelamin: "Pria",
          role: "Admin",
          verify: true,
        },
      },
    },
  });

  // Create Random Posts
  for (let index = 0; index < 10; index++) {
    const randomJenisPost = Math.floor(Math.random() * jenisPosts.length);

    const post = {
      id_post: Randomstring.generate({
        length: 20,
        charset: "alphanumeric",
      }),
      id_user: adminUserID,
      jenis_post: jenisPosts[randomJenisPost],
      judul_post: faker.lorem.sentence({ min: 3, max: 5 }),
      gambar_post: randomPostImage,
      isi_post: faker.lorem.paragraphs({ min: 2, max: 4 }),
    };

    fakePosts.push(post);
  }

  const addPosts = await db.posts.createMany({
    data: fakePosts,
  });

  // Create Random Users
  for (let index = 0; index < 10; index++) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const randomJenisKelamin = Math.floor(Math.random() * jenisKelamin.length);
    const randomJenisPendidikan = Math.floor(
      Math.random() * jenisPendidikan.length
    );

    const user = {
      id_detail_user: Randomstring.generate({
        length: 10,
        charset: "alphanumeric",
      }),
      alamat: faker.location.streetAddress(),
      asal_gereja: "GPdI El-Shaddai Bangkam",
      pendidikan: jenisPendidikan[randomJenisPendidikan],
      kota_kabupaten: faker.location.city(),
      provinsi: faker.location.state(),
      kode_pos: faker.location.zipCode(),
      User: {
        create: {
          id_user: Randomstring.generate({
            length: 10,
            charset: "alphanumeric",
          }),
          nama_lengkap: `${firstName} ${lastName}`,
          email_user: faker.internet.exampleEmail({ firstName, lastName }),
          no_telp: "08123456789",
          tempat_lahir: faker.location.city(),
          tanggal_lahir: faker.date.birthdate({
            min: 18,
            max: 40,
            mode: "age",
          }),
          jenis_kelamin: jenisKelamin[randomJenisKelamin],
          verify: true,
        },
      },
    };

    fakeUsers.push(user);

    const addUser = await db.detailUser.create({
      data: user,
    });
  }

  // Create Random Kategori Event
  for (let index = 0; index < 3; index++) {
    const kategoriEvent = {
      kategori_event: faker.lorem.word(),
      keterangan: faker.lorem.paragraphs({ min: 2, max: 4 }),
    };

    fakeKategoriEvents.push(kategoriEvent);
  }

  const addKategoriEvent = await db.kategoriEvent.createMany({
    data: fakeKategoriEvents,
  });

  // Create Random Events
  for (let index = 0; index < 10; index++) {
    const randomJenisEvent = Math.floor(Math.random() * jenisEvents.length);
    const randomKategoriEvent = Math.floor(Math.random() * 3);
    const datetimeMulai = faker.date.recent({ days: 10 });

    const event = {
      id_event: Randomstring.generate({
        length: 20,
        charset: "alphanumeric",
      }),
      id_user: adminUserID,
      id_kategori_event: randomKategoriEvent + 1,
      nama_event: faker.lorem.sentence({ min: 3, max: 5 }),
      jenis_event: jenisEvents[randomJenisEvent],
      datetime_mulai: datetimeMulai,
      datetime_selesai: faker.date.soon({ days: 10, refDate: datetimeMulai }),
      lokasi: "GPdI El-Shaddai Bangkam",
      keterangan: faker.lorem.paragraphs({ min: 2, max: 4 }),
    };

    fakeEvents.push(event);
  }

  const addEvent = await db.events.createMany({
    data: fakeEvents,
  });
}

main()
  .then(async () => {
    await db.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
