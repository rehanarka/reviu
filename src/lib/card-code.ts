import { randomInt } from "node:crypto";

const CODE_PREFIX = "CARD";
const CODE_PADDING = 6;

// Ambiguous characters (0/O, 1/I/L) are excluded so activation tokens can be
// read and typed from the physical card without mistakes.
const TOKEN_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export function formatCardCode(sequence: number): string {
  return `${CODE_PREFIX}-${String(sequence).padStart(CODE_PADDING, "0")}`;
}

export function generateActivationToken(length = 12): string {
  let token = "";
  for (let index = 0; index < length; index += 1) {
    token += TOKEN_ALPHABET[randomInt(TOKEN_ALPHABET.length)];
  }
  return token;
}
