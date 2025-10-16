const multer = require("multer");
const fs = require("fs");
const randomstring = require("randomstring");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./temp/");
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

const upload = multer({
  storage: storage,
});

const handleUpload = (req, res, jenis_file) => {
  const originalFileName = req.file.originalname;
  const fileExtension = originalFileName.split(".").pop();
  const newFileName = `${randomstring.generate({
    length: 10,
    charset: "alphanumeric",
  })}.${fileExtension}`;
  const tempFilePath = req.file.path;
  let targetDir;
  let targetFilePath;

  if (jenis_file === "Pengumuman") {
    targetDir = "./public/pengumuman/";
    targetFilePath = `${targetDir}${newFileName}`;
  } else if (jenis_file === "Renungan") {
    targetDir = "./public/renungan/";
    targetFilePath = `${targetDir}${newFileName}`;
  } else if (jenis_file === "Keuangan") {
    targetDir = "./public/keuangan/";
    targetFilePath = `${targetDir}${newFileName}`;
  } else if (jenis_file === "Baptis-PasFoto") {
    targetDir = "./public/baptis/";
    targetFilePath = `${targetDir}${newFileName}`;
  } else if (
    jenis_file === "PenyerahanAnak-PasFoto" ||
    jenis_file === "PenyerahanAnak-AktaLahir"
  ) {
    targetDir = "./public/penyerahan-anak/";
    targetFilePath = `${targetDir}${newFileName}`;
  } else if (jenis_file === "Sertifikat") {
    targetDir = "./public/sertifikat/";
    targetFilePath = `${targetDir}${newFileName}`;
  } else if (jenis_file === "Kematian") {
    targetDir = "./public/kematian/";
    targetFilePath = `${targetDir}${newFileName}`;
  }

  fs.renameSync(tempFilePath, targetFilePath);

  res.header("Access-Control-Allow-Origin", "*");
  res.json({ fileName: newFileName });
};

module.exports = { upload, handleUpload };
