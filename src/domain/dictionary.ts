/** Lower-case, accents removed, ligatures expanded and curly apostrophes straightened: the form dictionary words are searched by. */
export function dictionaryNorm(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

/** The words in a French string, without apostrophe elisions: "l’ami" gives "ami", "peut-être" stays whole. */
export function frenchWords(text: string): string[] {
  return text.match(/[\p{L}]+(?:-[\p{L}]+)*/gu) ?? []
}
