// MODE: MODERN — Latin → Aksara Bali
// Prinsip: OUTPUT = APA YANG USER KETIK

const consonants = {
  ny: "ᬜ",
  ng: "ᬗ",
  k: "ᬓ",
  g: "ᬕ",
  c: "ᬘ",
  j: "ᬚ",
  t: "ᬢ",
  d: "ᬤ",
  n: "ᬦ",
  p: "ᬧ",
  b: "ᬩ",
  m: "ᬫ",
  y: "ᬬ",
  r: "ᬭ",
  l: "ᬮ",
  w: "ᬯ",
  s: "ᬲ",
  h: "ᬳ", // ha biasa
}

const vowels = {
  a: "",
  i: "ᬶ",
  u: "ᬸ",
  e: "ᬾ",
  o: "ᭀ",
}

const independentVowels = {
  a: "ᬳ",
  i: "ᬳᬶ",
  u: "ᬳᬸ",
  e: "ᬳᬾ",
  o: "ᬳᭀ",
}

// pangangge
const pangkon = "᭄"
const cecek = "ᬂ"
const wisarga = "ᬄ"

// tanda baca (carik)
const punctuation = {
  ".": "᭟",
  ",": "᭞",
  ":": "᭚",
}

function isWordStart(i, text) {
  return i === 0 || text[i - 1] === " "
}

function isWordEnd(next) {
  return (
    next === undefined ||
    next === " " ||
    punctuation[next] !== undefined
  )
}

function getConsonant(text, i) {
  const two = text.substr(i, 2)
  if (consonants[two]) return [two, consonants[two], 2]
  if (consonants[text[i]]) return [text[i], consonants[text[i]], 1]
  return [null, null, 0]
}

export function latinToBali(text) {
  text = text.toLowerCase()
  let result = ""
  let i = 0

  while (i < text.length) {
    const char = text[i]

    // tanda baca
    if (punctuation[char]) {
      result += punctuation[char]
      i++
      continue
    }

    // spasi
    if (char === " ") {
      result += " "
      i++
      continue
    }

    // vokal awal kata
    if (isWordStart(i, text) && vowels[char] !== undefined) {
      result += independentVowels[char]
      i++
      continue
    }

    const [raw, cons, len] = getConsonant(text, i)

    if (cons) {
      const next = text[i + len]

      // NG akhir → cecek
      if (raw === "ng" && isWordEnd(next)) {
        result += cecek
        i += len
        continue
      }

      // H akhir → WISARGA
      if (raw === "h" && isWordEnd(next)) {
        result += wisarga
        i += len
        continue
      }

      // konsonan + vokal
      if (vowels[next] !== undefined) {
        result += cons + vowels[next]
        i += len + 1
        continue
      }

      // konsonan mati
      result += cons + pangkon
      i += len
      continue
    }

    // karakter lain
    result += char
    i++
  }

  return result
}