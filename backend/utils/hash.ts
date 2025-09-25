import bcrypt from "bcrypt";

export async function hashPin(pin: string) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(pin, salt);
}

export const compareHash = async (plain: string, hash: string) => {
  return bcrypt.compare(plain, hash);
};
