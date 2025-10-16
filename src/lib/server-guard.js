const { GraphQLError } = require("graphql");
const CryptoJS = require("crypto-js");
const jwt = require("jsonwebtoken");

const SecretToken = process.env.JWT_TOKEN || "my_secret_token";
const SecretTokenExpired = process.env.JWT_TOKEN_EXPIRED || "2h";
const CryptoToken = process.env.CRYPTOTOKEN || "my_crypto_token";

const GenerateToken = (user) => {
  const payload = {
    id: user.id_user,
    name: user.nama_lengkap,
    email: user.email_user,
    role: user.role,
    baptis: user.id_baptis ? true : false,
    pernikahan: user.pernikahan,
  };

  return jwt.sign(payload, SecretToken, {
    expiresIn: SecretTokenExpired,
  });
};

const VerifyToken = (token) => {
  try {
    const decoded = jwt.verify(token, SecretToken);
    return decoded;
  } catch (error) {
    return {
      message: "Invalid Token",
    };
  }
};

const encryptKey = (data) => {
  const dataHasBeenEncrypt = CryptoJS.AES.encrypt(data, CryptoToken);

  return dataHasBeenEncrypt
    .toString()
    .replace(/\+/g, "1e6af14")
    .replace(/\//g, "ee2a6")
    .replace(/=/g, "4d8d81");
};

const decryptKey = (encryptedData) => {
  const formatData = encryptedData
    .toString(CryptoJS.enc.Utf8)
    .replace(/1e6af14/g, "+")
    .replace(/ee2a6/g, "/")
    .replace(/4d8d81/g, "=");

  const dataHasBeenDecrypt = CryptoJS.AES.decrypt(formatData, CryptoToken);

  return dataHasBeenDecrypt.toString(CryptoJS.enc.Utf8);
};

const ServerGuard = (contextValue) => {
  if (contextValue.message === "Invalid Token") {
    throw new GraphQLError("Invalid Token", {
      extensions: {
        code: "BAD_REQUEST",
      },
    });
  }
};

module.exports = {
  GenerateToken,
  VerifyToken,
  encryptKey,
  decryptKey,
  ServerGuard,
};
