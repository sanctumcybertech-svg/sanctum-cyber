import "server-only";
import bcrypt from "bcryptjs";

const COST = 12;

export function hashPassword(plain: string) {
  return bcrypt.hash(plain, COST);
}

export function verifyPassword(plain: string, hash: string) {
  return bcrypt.compare(plain, hash);
}

let dummyHash: Promise<string> | null = null;
/** Compare against a throwaway hash when the user doesn't exist, so timing doesn't reveal valid emails. */
export function dummyVerify(plain: string) {
  dummyHash ??= bcrypt.hash("sanctum-cyber-timing-guard", COST);
  return dummyHash.then((h) => bcrypt.compare(plain, h)).then(() => false);
}
