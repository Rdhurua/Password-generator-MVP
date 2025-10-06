import CryptoJS from "crypto-js";

const SECRET = "client_side_key"; // just for encryption, not JWT

export function encryptData(data: any) {
  return CryptoJS.AES.encrypt(JSON.stringify(data), SECRET).toString();
}

export function decryptData(cipher: string) {
  const bytes = CryptoJS.AES.decrypt(cipher, SECRET);
  return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
}
