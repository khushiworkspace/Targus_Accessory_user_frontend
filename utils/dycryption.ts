import * as CryptoJS from "crypto-js";

const KEY = process.env.ENCRYPTIONKEY;

export function handleDecryptData(encryptedData: any) {
  if (!KEY) {
    throw new Error("Encryption key is not defined");
  }

  const decryptedBytes: CryptoJS.lib.WordArray = CryptoJS.AES.decrypt(
    encryptedData,
    KEY
  );
  const decryptedData: string = decryptedBytes.toString(CryptoJS.enc.Utf8);

  let decryptedObject: Record<string, any>;
  try {
    decryptedObject = JSON.parse(decryptedData);
  } catch (e) {
    localStorage.clear();
    // Optionally reload after a delay:
    setTimeout(() => window.location.reload(), 1000);
    throw new Error("Failed to parse decrypted data");
  }

  return decryptedObject;
}

export function encryptData(data: any): string | null {
  if (!KEY) {
    throw new Error("Encryption key is not defined");
  }

  try {
    const jsonString: string = JSON.stringify(data);
    const encryptedData: string = CryptoJS.AES.encrypt(
      jsonString,
      KEY
    ).toString();
    return encryptedData;
  } catch (error) {
    localStorage.clear();
    // Optionally reload after a delay:
    setTimeout(() => window.location.reload(), 1000);
    console.error("Encryption error:", error);
    return null;
  }
}

// Function to set encrypted data in localStorage
export function setEncryptedItem(key: string, value: any) {
  const encryptedValue = encryptData(value);
  if (encryptedValue !== null) {
    localStorage.setItem(key, encryptedValue);
  }
}

// Function to get decrypted data from localStorage
export function getDecryptedItem(key: string): any | null {
  const encryptedValue = localStorage.getItem(key);
  if (encryptedValue) {
    return handleDecryptData(encryptedValue);
  }
  return null;
}
