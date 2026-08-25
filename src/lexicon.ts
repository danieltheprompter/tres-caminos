import type { Lexeme, Stage } from "./types";

const cl = (ipa: string, extra?: string): Stage => ({
  ipa,
  label: "Classical Latin",
  note:
    extra ??
    "Reconstructed museum Latin: vowel length still counts, and c is always /k/.",
});

export const LEXICON: Lexeme[] = [
  {
    latin: "octō",
    gloss_en: "eight",
    es: {
      modern: "ocho",
      stages: [
        cl("ˈok.toː", "Two clear syllables, a long final ō, and the cluster /kt/."),
        {
          ipa: "ˈɔk.tu",
          label: "Late spoken Latin",
          note: "Length gives way to quality, and the final vowel shortens toward /u/.",
        },
        {
          ipa: "ˈoj.to",
          label: "Yod from /kt/",
          note: "The velar in /kt/ becomes a palatal glide, a Western Romance hallmark.",
        },
        {
          ipa: "ˈo.tʃo",
          label: "Affrication",
          note: "Glide and /t/ fuse into the affricate later spelled ch.",
        },
      ],
    },
    pt: {
      modern: "oito",
      stages: [
        cl("ˈok.toː", "Two clear syllables, a long final ō, and the cluster /kt/."),
        {
          ipa: "ˈɔk.tu",
          label: "Late spoken Latin",
          note: "Length gives way to quality; Iberian speech keeps a final back vowel.",
        },
        {
          ipa: "ˈoj.to",
          label: "Vocalized /kt/",
          note: "Portuguese keeps the glide: /kt/ becomes /jt/, later spelled it.",
        },
        {
          ipa: "ˈoj.tu",
          label: "Galician-Portuguese",
          note: "Final /o/ stays high; modern Lisbon speech often hears it as [u].",
        },
      ],
    },
    fr: {
      modern: "huit",
      stages: [
        cl("ˈok.toː", "Two clear syllables, a long final ō, and the cluster /kt/."),
        {
          ipa: "ˈɔk.tə",
          label: "Gallo-Romance",
          note: "Unstressed endings weaken, but the cluster still invites palatalization.",
        },
        {
          ipa: "ɔjt",
          label: "Old French oit",
          note: "Syncope strips the last syllable; /kt/ has become /jt/.",
        },
        {
          ipa: "ɥit",
          label: "Fronted nucleus",
          note: "The vowel fronts and rounds; spelling later adds a silent h.",
        },
      ],
    },
  },
  {
    latin: "noctem",
    gloss_en: "night",
    es: {
      modern: "noche",
      stages: [
        cl("ˈnok.tem", "Accusative of nox: short ŏ and the same /kt/ cluster as octō."),
        {
          ipa: "ˈnɔk.te",
          label: "Loss of /-m/",
          note: "Final /-m/ fades early; the accusative becomes the spoken form.",
        },
        {
          ipa: "ˈnoj.te",
          label: "Yod from /kt/",
          note: "As in ocho, the velar vocalizes into a palatal glide.",
        },
        {
          ipa: "ˈno.tʃe",
          label: "Castilian affricate",
          note: "/jt/ becomes /tʃ/, spelled ch, with a final /e/ retained.",
        },
      ],
    },
    pt: {
      modern: "noite",
      stages: [
        cl("ˈnok.tem"),
        {
          ipa: "ˈnɔk.te",
          label: "Loss of /-m/",
          note: "The nasal ending drops; the word is already two open-looking syllables.",
        },
        {
          ipa: "ˈnoj.te",
          label: "Vocalized /kt/",
          note: "Portuguese writes the glide as i: noite, not a palatal affricate.",
        },
        {
          ipa: "ˈnoj.tɨ",
          label: "Unstressed final",
          note: "The last vowel centralizes in many modern varieties.",
        },
      ],
    },
    fr: {
      modern: "nuit",
      stages: [
        cl("ˈnok.tem"),
        {
          ipa: "ˈnɔk.tə",
          label: "Gallo-Romance",
          note: "Final /-m/ is gone and the last vowel is already a murmur.",
        },
        {
          ipa: "nɔjt",
          label: "Old French nuit",
          note: "Syncope and /kt/ > /jt/ yield a one-syllable night.",
        },
        {
          ipa: "nɥi",
          label: "Modern nucleus",
          note: "The glide labializes; final written t is silent.",
        },
      ],
    },
  },
  {
    latin: "lactem",
    gloss_en: "milk",
    es: {
      modern: "leche",
      stages: [
        cl("ˈlak.tem", "Accusative of lac, with /kt/ after a low vowel."),
        {
          ipa: "ˈlak.te",
          label: "Loss of /-m/",
          note: "The spoken accusative sheds its nasal and keeps /a/ for a while.",
        },
        {
          ipa: "ˈlaj.te",
          label: "Yod from /kt/",
          note: "The cluster palatalizes; /a/ will later raise before the glide.",
        },
        {
          ipa: "ˈle.tʃe",
          label: "Raising and affrication",
          note: "/ajt/ becomes /etʃ/; Spanish spells the result leche.",
        },
      ],
    },
    pt: {
      modern: "leite",
      stages: [
        cl("ˈlak.tem"),
        {
          ipa: "ˈlak.te",
          label: "Loss of /-m/",
          note: "Iberian speech keeps a full final vowel after the cluster.",
        },
        {
          ipa: "ˈlaj.te",
          label: "Vocalized /kt/",
          note: "The velar becomes i, giving the diphthong that Portuguese still writes.",
        },
        {
          ipa: "ˈlej.tɨ",
          label: "Raised nucleus",
          note: "/a/ raises before the yod; the modern word is leite.",
        },
      ],
    },
    fr: {
      modern: "lait",
      stages: [
        cl("ˈlak.tem"),
        {
          ipa: "ˈlak.tə",
          label: "Gallo-Romance",
          note: "Finals weaken; /kt/ is already unstable.",
        },
        {
          ipa: "lajt",
          label: "Old French lait",
          note: "Syncope leaves a diphthong; the spelling lait freezes that stage.",
        },
        {
          ipa: "lɛ",
          label: "Monophthong",
          note: "The diphthong later simplifies; written t is a fossil.",
        },
      ],
    },
  },
  {
    latin: "factum",
    gloss_en: "done, made",
    es: {
      modern: "hecho",
      stages: [
        cl("ˈfak.tum", "Neuter participle of facere, with initial /f/ and /kt/."),
        {
          ipa: "ˈfak.to",
          label: "Loss of /-m/",
          note: "The ending becomes an ordinary back vowel.",
        },
        {
          ipa: "ˈhaj.to",
          label: "f- > h- and yod",
          note: "Castilian turns initial /f/ into /h/ while /kt/ palatalizes.",
        },
        {
          ipa: "ˈe.tʃo",
          label: "Silent h, affricate",
          note: "/h/ later vanishes in speech; ch remains from the old cluster.",
        },
      ],
    },
    pt: {
      modern: "feito",
      stages: [
        cl("ˈfak.tum"),
        {
          ipa: "ˈfak.to",
          label: "Loss of /-m/",
          note: "Portuguese will keep the initial /f/ that Spanish loses.",
        },
        {
          ipa: "ˈfaj.to",
          label: "Vocalized /kt/",
          note: "/kt/ becomes /jt/, written it, without Castilian affrication.",
        },
        {
          ipa: "ˈfej.tu",
          label: "Raised diphthong",
          note: "/a/ raises before the yod, giving feito.",
        },
      ],
    },
    fr: {
      modern: "fait",
      stages: [
        cl("ˈfak.tum"),
        {
          ipa: "ˈfak.tə",
          label: "Gallo-Romance",
          note: "The participle keeps /f/; the last syllable is already weak.",
        },
        {
          ipa: "fajt",
          label: "Old French fait",
          note: "/kt/ > /jt/ and syncope produce the written form still used today.",
        },
        {
          ipa: "fɛ",
          label: "Monophthong",
          note: "The diphthong later lowers; final t is silent in isolation.",
        },
      ],
    },
  },
  {
    latin: "oculum",
    gloss_en: "eye",
    es: {
      modern: "ojo",
      stages: [
        cl("ˈo.ku.lum", "Three syllables; the /k/ sits between vowels and a liquid."),
        {
          ipa: "ˈɔ.klo",
          label: "Syncope",
          note: "The unstressed middle vowel drops, creating the cluster /kl/.",
        },
        {
          ipa: "ˈo.ʎo",
          label: "Palatal /kl/",
          note: "Latin /kl/ becomes a palatal lateral in early Spanish.",
        },
        {
          ipa: "ˈo.xo",
          label: "Jota",
          note: "That palatal later becomes the velar fricative spelled j.",
        },
      ],
    },
    pt: {
      modern: "olho",
      stages: [
        cl("ˈo.ku.lum"),
        {
          ipa: "ˈɔ.klo",
          label: "Syncope",
          note: "The same middle-vowel loss creates /kl/ in the west as well.",
        },
        {
          ipa: "ˈo.ʎu",
          label: "Palatal lh",
          note: "Portuguese keeps the palatal lateral and writes it lh.",
        },
        {
          ipa: "ˈo.ʎu",
          label: "Modern olho",
          note: "The lateral remains; final /o/ is often realized as [u].",
        },
      ],
    },
    fr: {
      modern: "œil",
      stages: [
        cl("ˈo.ku.lum"),
        {
          ipa: "ˈɔ.klə",
          label: "Gallo-Romance",
          note: "Syncope produces /kl/; the last vowel is already faint.",
        },
        {
          ipa: "ɔeʎ",
          label: "Old French ueil",
          note: "The cluster palatalizes and the nucleus diphthongizes.",
        },
        {
          ipa: "œj",
          label: "Modern œil",
          note: "The diphthong monophthongizes to /œ/; spelling keeps œ.",
        },
      ],
    },
  },
  {
    latin: "filium",
    gloss_en: "son",
    es: {
      modern: "hijo",
      stages: [
        cl("ˈfi.li.um", "A palatalizing /li/ sequence and an initial /f/."),
        {
          ipa: "ˈfi.ljo",
          label: "Yod from /li/",
          note: "The /i/ becomes a glide against /l/, a recipe for palatalization.",
        },
        {
          ipa: "ˈhi.ʎo",
          label: "f- > h- and /ʎ/",
          note: "Castilian aspirates /f/ and turns /lj/ into a palatal lateral.",
        },
        {
          ipa: "ˈi.xo",
          label: "Jota, silent h",
          note: "/ʎ/ later becomes /x/; the h in hijo is only a spelling memory of /f/.",
        },
      ],
    },
    pt: {
      modern: "filho",
      stages: [
        cl("ˈfi.li.um"),
        {
          ipa: "ˈfi.ljo",
          label: "Yod from /li/",
          note: "Portuguese will palatalize this cluster but keep the /f/.",
        },
        {
          ipa: "ˈfi.ʎu",
          label: "Palatal lh",
          note: "/lj/ becomes the lateral spelled lh, as in olho.",
        },
        {
          ipa: "ˈfi.ʎu",
          label: "Modern filho",
          note: "Initial /f/ survives, unlike Castilian hijo.",
        },
      ],
    },
    fr: {
      modern: "fils",
      stages: [
        cl("ˈfi.li.um"),
        {
          ipa: "ˈfi.lə",
          label: "Gallo-Romance",
          note: "The middle vowel weakens; French will take a nominative -s as well.",
        },
        {
          ipa: "fils",
          label: "Old French fils",
          note: "The nominative filius donates its -s to the modern spelling.",
        },
        {
          ipa: "fis",
          label: "Silent l",
          note: "Spoken French drops the l; the written word still shows the old cluster.",
        },
      ],
    },
  },
  {
    latin: "aquam",
    gloss_en: "water",
    es: {
      modern: "agua",
      stages: [
        cl("ˈa.kʷam", "Labiovelar /kʷ/ and a final accusative /-m/."),
        {
          ipa: "ˈa.kwa",
          label: "Loss of /-m/",
          note: "The nasal ending vanishes; the labiovelar remains for a time.",
        },
        {
          ipa: "ˈa.ɣwa",
          label: "Lenition",
          note: "Intervocalic /k/ voices; Spanish will write the stop as g.",
        },
        {
          ipa: "ˈa.ɣwa",
          label: "Modern agua",
          note: "The labial off-glide stays; the word never needed a new root.",
        },
      ],
    },
    pt: {
      modern: "água",
      stages: [
        cl("ˈa.kʷam"),
        {
          ipa: "ˈa.kwa",
          label: "Loss of /-m/",
          note: "Same early loss of the accusative nasal as in Spanish.",
        },
        {
          ipa: "ˈa.ɣwa",
          label: "Lenition",
          note: "The velar voices between vowels; Portuguese later marks the stress with an accent.",
        },
        {
          ipa: "ˈa.ɣwɐ",
          label: "Modern água",
          note: "The stressed /a/ stays open; the final vowel is a central /ɐ/ in many accents.",
        },
      ],
    },
    fr: {
      modern: "eau",
      stages: [
        cl("ˈa.kʷam"),
        {
          ipa: "ˈɛ.gwə",
          label: "Gallo-Romance ewe",
          note: "The labiovelar voices and the first vowel already fronts.",
        },
        {
          ipa: "ewə",
          label: "Old French eve / ewe",
          note: "Medial consonants fade; a diphthong is left behind.",
        },
        {
          ipa: "o",
          label: "Monophthong eau",
          note: "The diphthong later rounds to /o/; the spelling eau is a frozen picture of that path.",
        },
      ],
    },
  },
  {
    latin: "clavem",
    gloss_en: "key",
    es: {
      modern: "llave",
      stages: [
        cl("ˈkla.wem", "Initial /kl/ and the accusative of clāvis."),
        {
          ipa: "ˈkla.we",
          label: "Loss of /-m/",
          note: "The ending drops; the cluster /kl-/ is now word-initial and vulnerable.",
        },
        {
          ipa: "ˈʎa.be",
          label: "Palatal /kl-/ and lenition",
          note: "Castilian turns /kl-/ into /ʎ-/ (ll) and voices /w/ toward /b/.",
        },
        {
          ipa: "ˈʝa.βe",
          label: "Yeísmo",
          note: "Many modern speakers merge ll into /ʝ/; the spelling still reads llave.",
        },
      ],
    },
    pt: {
      modern: "chave",
      stages: [
        cl("ˈkla.wem"),
        {
          ipa: "ˈkla.we",
          label: "Loss of /-m/",
          note: "Western Romance keeps the word but will treat /kl-/ differently from Castilian.",
        },
        {
          ipa: "ˈtʃa.ve",
          label: "Affricate /kl-/",
          note: "In Portuguese, /pl fl kl/ often become a palatal affricate, later /ʃ/.",
        },
        {
          ipa: "ˈʃa.vɨ",
          label: "Modern chave",
          note: "The affricate simplifies to /ʃ/, spelled ch.",
        },
      ],
    },
    fr: {
      modern: "clé",
      stages: [
        cl("ˈkla.wem"),
        {
          ipa: "ˈkla.və",
          label: "Gallo-Romance",
          note: "French generally keeps initial /kl/; /w/ becomes a labiodental.",
        },
        {
          ipa: "klɛf",
          label: "Old French clef",
          note: "The vowel fronts; an alternate spelling clef still exists beside clé.",
        },
        {
          ipa: "kle",
          label: "Modern clé",
          note: "Final /f/ is lost in the usual form; the vowel is close /e/.",
        },
      ],
    },
  },
  {
    latin: "flammam",
    gloss_en: "flame",
    es: {
      modern: "llama",
      stages: [
        cl("ˈflam.mam", "Geminated /mm/ and initial /fl-/."),
        {
          ipa: "ˈflam.ma",
          label: "Loss of /-m/",
          note: "The accusative nasal drops; the geminate is still long.",
        },
        {
          ipa: "ˈʎa.ma",
          label: "Palatal /fl-/",
          note: "Castilian palatalizes /fl-/ just as it does /kl-/ and /pl-.",
        },
        {
          ipa: "ˈʝa.ma",
          label: "Modern llama",
          note: "ll is the inherited spelling; yeísmo may make it /ʝ/.",
        },
      ],
    },
    pt: {
      modern: "chama",
      stages: [
        cl("ˈflam.mam"),
        {
          ipa: "ˈflam.ma",
          label: "Loss of /-m/",
          note: "The geminate later simplifies, but the initial cluster is the main story.",
        },
        {
          ipa: "ˈtʃa.ma",
          label: "Affricate /fl-/",
          note: "Portuguese sends /fl-/ down the same palatal path as /pl-/ and /kl-.",
        },
        {
          ipa: "ˈʃɐ.mɐ",
          label: "Modern chama",
          note: "/tʃ/ becomes /ʃ/; both vowels may centralize in European Portuguese.",
        },
      ],
    },
    fr: {
      modern: "flamme",
      stages: [
        cl("ˈflam.mam"),
        {
          ipa: "ˈflam.mə",
          label: "Gallo-Romance",
          note: "French keeps /fl-/; the last vowel is already a schwa.",
        },
        {
          ipa: "flamə",
          label: "Old French flamme",
          note: "The geminate simplifies but the cluster never palatalizes.",
        },
        {
          ipa: "flam",
          label: "Modern flamme",
          note: "Final schwa is silent in speech; the double m is orthographic.",
        },
      ],
    },
  },
  {
    latin: "pluviam",
    gloss_en: "rain",
    es: {
      modern: "lluvia",
      stages: [
        cl("ˈplu.wi.am", "Initial /pl-/ and a sequence that will yield /vj/."),
        {
          ipa: "ˈplu.vja",
          label: "Yod and loss of /-m/",
          note: "/i/ becomes a glide; the accusative ending is already gone.",
        },
        {
          ipa: "ˈʎu.bja",
          label: "Palatal /pl-/",
          note: "Castilian palatalizes the cluster; /v/ tends toward a bilabial.",
        },
        {
          ipa: "ˈʝu.βja",
          label: "Modern lluvia",
          note: "ll- is inherited; the rest is a regular lenited continuation.",
        },
      ],
    },
    pt: {
      modern: "chuva",
      stages: [
        cl("ˈplu.wi.am"),
        {
          ipa: "ˈplu.vja",
          label: "Yod and loss of /-m/",
          note: "The glide forms in the west as well, but /pl-/ will not become ll.",
        },
        {
          ipa: "ˈtʃu.va",
          label: "Affricate /pl-/",
          note: "Portuguese palatalizes /pl-/ to an affricate, later /ʃ/.",
        },
        {
          ipa: "ˈʃu.vɐ",
          label: "Modern chuva",
          note: "The yod is absorbed; the word is two syllables.",
        },
      ],
    },
    fr: {
      modern: "pluie",
      stages: [
        cl("ˈplu.wi.am"),
        {
          ipa: "ˈply.və",
          label: "Gallo-Romance",
          note: "French keeps /pl-/ and fronts /u/ toward /y/.",
        },
        {
          ipa: "ply.ə",
          label: "Old French pluie",
          note: "The medial consonant fades; a hiatus remains.",
        },
        {
          ipa: "plɥi",
          label: "Modern pluie",
          note: "The hiatus becomes a rising diphthong /ɥi/.",
        },
      ],
    },
  },
  {
    latin: "linguam",
    gloss_en: "tongue, language",
    es: {
      modern: "lengua",
      stages: [
        cl("ˈlin.ɡʷam", "A labiovelar after a nasal, accusative of lingua."),
        {
          ipa: "ˈlen.gwa",
          label: "Vowel lowering",
          note: "Short ĭ becomes /e/; final /-m/ is already gone.",
        },
        {
          ipa: "ˈleŋ.gwa",
          label: "Nasal place",
          note: "The nasal assimilates to the following velar, as in modern lengua.",
        },
        {
          ipa: "ˈleŋ.gwa",
          label: "Modern lengua",
          note: "The labial off-glide of /gʷ/ survives as spelled u.",
        },
      ],
    },
    pt: {
      modern: "língua",
      stages: [
        cl("ˈlin.ɡʷam"),
        {
          ipa: "ˈlen.gwa",
          label: "Vowel lowering",
          note: "ĭ > /e/ here too; Portuguese later marks the stressed vowel with an accent.",
        },
        {
          ipa: "ˈlĩ.gwa",
          label: "Nasal vowel",
          note: "The nasal consonant can melt into the vowel, yielding a nasal nucleus.",
        },
        {
          ipa: "ˈlĩ.ɡwɐ",
          label: "Modern língua",
          note: "Stress is written; the labiovelar remains.",
        },
      ],
    },
    fr: {
      modern: "langue",
      stages: [
        cl("ˈlin.ɡʷam"),
        {
          ipa: "ˈlen.gwə",
          label: "Gallo-Romance",
          note: "ĭ becomes /e/; the last vowel is already weak.",
        },
        {
          ipa: "lɑ̃ŋɡə",
          label: "Old French langue",
          note: "The vowel nasalizes before /n/; spelling keeps the old nasal letter.",
        },
        {
          ipa: "lɑ̃ɡ",
          label: "Modern langue",
          note: "Final schwa is silent; the vowel is a nasal /ɑ̃/.",
        },
      ],
    },
  },
  {
    latin: "stellam",
    gloss_en: "star",
    es: {
      modern: "estrella",
      stages: [
        cl("ˈstel.lam", "Initial /st/ and a geminate /ll/."),
        {
          ipa: "esˈtɛl.la",
          label: "Prothetic e-",
          note: "Iberian Romance inserts /e/ before s + consonant.",
        },
        {
          ipa: "esˈtre.ʎa",
          label: "Palatal ll and r-glide",
          note: "The geminate palatalizes; a brief rhotic on-glide appears in Castilian.",
        },
        {
          ipa: "esˈtre.ʝa",
          label: "Modern estrella",
          note: "Prothesis remains obligatory; ll may be /ʎ/ or /ʝ/.",
        },
      ],
    },
    pt: {
      modern: "estrela",
      stages: [
        cl("ˈstel.lam"),
        {
          ipa: "esˈtɛl.la",
          label: "Prothetic e-",
          note: "Portuguese shares the Iberian vowel before sC.",
        },
        {
          ipa: "esˈtre.la",
          label: "Simplified geminate",
          note: "The long /ll/ simplifies to a single /l/, without Spanish palatalization.",
        },
        {
          ipa: "ɨʃˈtɾɛ.lɐ",
          label: "Modern estrela",
          note: "s before a stop is often [ʃ] in European Portuguese.",
        },
      ],
    },
    fr: {
      modern: "étoile",
      stages: [
        cl("ˈstel.lam"),
        {
          ipa: "esˈtɛ.lə",
          label: "Prothetic e-",
          note: "Gallo-Romance also supports sC with a leading vowel.",
        },
        {
          ipa: "esˈtej.lə",
          label: "Old French estoile",
          note: "The stressed vowel diphthongizes; the geminate is already gone.",
        },
        {
          ipa: "e.twal",
          label: "Modern étoile",
          note: "The diphthong becomes /wa/; the accent on é marks the old prothesis.",
        },
      ],
    },
  },
  {
    latin: "hominem",
    gloss_en: "man, human",
    es: {
      modern: "hombre",
      stages: [
        cl("ˈho.mi.nem", "Three syllables; initial /h/ was already weak in late Latin."),
        {
          ipa: "ˈɔm.ne",
          label: "Syncope",
          note: "The middle vowel drops, creating /mn/.",
        },
        {
          ipa: "ˈom.bre",
          label: "Epenthetic b",
          note: "Spanish inserts /b/ in /mr/~/mn/ clusters and writes it br.",
        },
        {
          ipa: "ˈom.bɾe",
          label: "Modern hombre",
          note: "Initial h is silent; the epenthetic stop is now part of the word.",
        },
      ],
    },
    pt: {
      modern: "homem",
      stages: [
        cl("ˈho.mi.nem"),
        {
          ipa: "ˈɔ.me.ne",
          label: "Weak /h/, full vowels",
          note: "Portuguese does not take the Spanish epenthetic /b/ path.",
        },
        {
          ipa: "ˈɔ.mẽ",
          label: "Nasal final",
          note: "The last syllable nasalizes; the word shortens.",
        },
        {
          ipa: "ˈɔ.mẽj̃",
          label: "Modern homem",
          note: "A nasal diphthong remains; written m marks the nasality.",
        },
      ],
    },
    fr: {
      modern: "homme",
      stages: [
        cl("ˈho.mi.nem"),
        {
          ipa: "ˈɔ.mə.nə",
          label: "Gallo-Romance",
          note: "Initial /h/ is lost; unstressed vowels reduce.",
        },
        {
          ipa: "ɔmə",
          label: "Old French ome",
          note: "Syncope leaves two written syllables and a double m later on.",
        },
        {
          ipa: "ɔm",
          label: "Modern homme",
          note: "The h is etymological and silent; final schwa is silent too.",
        },
      ],
    },
  },
  {
    latin: "aurum",
    gloss_en: "gold",
    es: {
      modern: "oro",
      stages: [
        cl("ˈau.rum", "A falling diphthong /au/ and a final /-m/."),
        {
          ipa: "ˈau.ru",
          label: "Loss of /-m/",
          note: "The nasal ending drops; the diphthong is still intact.",
        },
        {
          ipa: "ˈo.ro",
          label: "Monophthong /au/ > /o/",
          note: "Castilian turns /au/ into /o/, the regular inherited outcome.",
        },
        {
          ipa: "ˈo.ɾo",
          label: "Modern oro",
          note: "A tap /ɾ/ between vowels; no new morphology required.",
        },
      ],
    },
    pt: {
      modern: "ouro",
      stages: [
        cl("ˈau.rum"),
        {
          ipa: "ˈau.ru",
          label: "Loss of /-m/",
          note: "Portuguese will keep a diphthong where Spanish monophthongizes.",
        },
        {
          ipa: "ˈou.ru",
          label: "Kept diphthong",
          note: "/au/ becomes /ou/, still spelled ou.",
        },
        {
          ipa: "ˈow.ɾu",
          label: "Modern ouro",
          note: "The glide remains audible; this is a classic Spanish/Portuguese split.",
        },
      ],
    },
    fr: {
      modern: "or",
      stages: [
        cl("ˈau.rum"),
        {
          ipa: "ˈɔ.rə",
          label: "Gallo-Romance",
          note: "/au/ already tends toward /ɔ/; the last syllable is weak.",
        },
        {
          ipa: "ɔr",
          label: "Old French or",
          note: "The word is already a single heavy syllable.",
        },
        {
          ipa: "ɔʁ",
          label: "Modern or",
          note: "The vowel stays open; r is a uvular in standard French.",
        },
      ],
    },
  },
  {
    latin: "caelum",
    gloss_en: "sky, heaven",
    es: {
      modern: "cielo",
      stages: [
        cl("ˈkai̯.lum", "Diphthong ae and a velar /k/ before a fronting nucleus."),
        {
          ipa: "ˈkɛ.lo",
          label: "ae > /ɛ/",
          note: "The diphthong monophthongizes; /-m/ is gone.",
        },
        {
          ipa: "ˈtsjɛ.lo",
          label: "Palatal c and diphthong",
          note: "/k/ before a front vowel affricates; stressed /ɛ/ diphthongizes to /je/.",
        },
        {
          ipa: "ˈθje.lo",
          label: "Modern cielo",
          note: "Northern-central Spanish later turns the affricate into /θ/; many others have /s/.",
        },
      ],
    },
    pt: {
      modern: "céu",
      stages: [
        cl("ˈkai̯.lum"),
        {
          ipa: "ˈkɛ.lo",
          label: "ae > /ɛ/",
          note: "Same early monophthong; Portuguese will not diphthongize this /ɛ/.",
        },
        {
          ipa: "ˈtsɛ.lo",
          label: "Palatal c",
          note: "/k/ affricates before the front vowel.",
        },
        {
          ipa: "sɛw",
          label: "L-vocalization",
          note: "Final /l/ becomes a glide; the accent in céu marks the open vowel.",
        },
      ],
    },
    fr: {
      modern: "ciel",
      stages: [
        cl("ˈkai̯.lum"),
        {
          ipa: "ˈtsɛ.lə",
          label: "Palatal c",
          note: "Gallo-Romance affricates /k/ before /ɛ/ from ae.",
        },
        {
          ipa: "tsjɛl",
          label: "Old French ciel",
          note: "A palatal on-glide appears; the spelling ciel is already in place.",
        },
        {
          ipa: "sjɛl",
          label: "Modern ciel",
          note: "The affricate simplifies to /s/; the diphthong remains.",
        },
      ],
    },
  },
  {
    latin: "terra",
    gloss_en: "earth, land",
    es: {
      modern: "tierra",
      stages: [
        cl("ˈter.ra", "Short ĕ in a closed syllable and geminate /rr/."),
        {
          ipa: "ˈtɛr.ra",
          label: "Quality over length",
          note: "ĕ is now an open /ɛ/; the geminate trill remains.",
        },
        {
          ipa: "ˈtjɛ.ra",
          label: "Diphthong ie",
          note: "Castilian diphthongizes stressed ĕ to /je/, even here before /r/.",
        },
        {
          ipa: "ˈtje.ra",
          label: "Modern tierra",
          note: "The spelling ie records the diphthong; rr stays a trill.",
        },
      ],
    },
    pt: {
      modern: "terra",
      stages: [
        cl("ˈter.ra"),
        {
          ipa: "ˈtɛr.ra",
          label: "Open /ɛ/",
          note: "Portuguese keeps the open vowel and does not diphthongize it.",
        },
        {
          ipa: "ˈtɛ.ra",
          label: "Geminate simplified",
          note: "The long /rr/ becomes an ordinary rhotic.",
        },
        {
          ipa: "ˈtɛ.ʁɐ",
          label: "Modern terra",
          note: "The open/close contrast in e is still meaningful in Portuguese.",
        },
      ],
    },
    fr: {
      modern: "terre",
      stages: [
        cl("ˈter.ra"),
        {
          ipa: "ˈtɛ.rə",
          label: "Gallo-Romance",
          note: "The geminate simplifies; a final schwa remains in writing.",
        },
        {
          ipa: "tɛrə",
          label: "Old French terre",
          note: "The form is already that of the modern spelling.",
        },
        {
          ipa: "tɛʁ",
          label: "Modern terre",
          note: "Final schwa is silent; the vowel stays open /ɛ/.",
        },
      ],
    },
  },
  {
    latin: "solem",
    gloss_en: "sun",
    es: {
      modern: "sol",
      stages: [
        cl("ˈsoː.lem", "Long ō; accusative of sōl."),
        {
          ipa: "ˈso.le",
          label: "Loss of /-m/",
          note: "The nasal drops; the vowel stays mid and back.",
        },
        {
          ipa: "sol",
          label: "Apocope",
          note: "The final /e/ is lost after a liquid, leaving a one-syllable noun.",
        },
        {
          ipa: "sol",
          label: "Modern sol",
          note: "No diphthong: the Latin vowel was long ō, not short ŏ.",
        },
      ],
    },
    pt: {
      modern: "sol",
      stages: [
        cl("ˈsoː.lem"),
        {
          ipa: "ˈso.le",
          label: "Loss of /-m/",
          note: "Same early loss of the accusative nasal.",
        },
        {
          ipa: "sɔl",
          label: "Open vowel",
          note: "Portuguese often has an open /ɔ/ here; the final vowel is gone.",
        },
        {
          ipa: "sɔl",
          label: "Modern sol",
          note: "A compact inherited noun, parallel to Spanish.",
        },
      ],
    },
    fr: {
      modern: "soleil",
      stages: [
        cl("ˈsoː.lem"),
        {
          ipa: "soˈlɛ.lə",
          label: "Diminutive path",
          note: "French rebuilt the sun on a diminutive *sōliculus rather than bare sōl.",
        },
        {
          ipa: "soˈlej",
          label: "Old French soleil",
          note: "The diminutive suffix palatalizes; the spelling soleil is already there.",
        },
        {
          ipa: "sɔ.lɛj",
          label: "Modern soleil",
          note: "Still the inherited everyday word, even though it took a suffix.",
        },
      ],
    },
  },
  {
    latin: "mare",
    gloss_en: "sea",
    es: {
      modern: "mar",
      stages: [
        cl("ˈma.re", "Neuter mare, two syllables, short vowels."),
        {
          ipa: "ˈma.re",
          label: "Spoken Latin",
          note: "No /-m/ to lose; the word is already close to Iberian form.",
        },
        {
          ipa: "mar",
          label: "Apocope",
          note: "Final /e/ drops after a rhotic.",
        },
        {
          ipa: "maɾ",
          label: "Modern mar",
          note: "A tap in many accents; gender later becomes masculine.",
        },
      ],
    },
    pt: {
      modern: "mar",
      stages: [
        cl("ˈma.re"),
        {
          ipa: "ˈma.re",
          label: "Spoken Latin",
          note: "Portuguese follows the same shortening.",
        },
        {
          ipa: "mar",
          label: "Apocope",
          note: "The final vowel is lost; the noun is one syllable.",
        },
        {
          ipa: "maɾ",
          label: "Modern mar",
          note: "Inherited without palatalization or new roots.",
        },
      ],
    },
    fr: {
      modern: "mer",
      stages: [
        cl("ˈma.re"),
        {
          ipa: "ˈma.rə",
          label: "Gallo-Romance",
          note: "Final /e/ becomes schwa; stressed /a/ will front.",
        },
        {
          ipa: "mɛr",
          label: "Old French mer",
          note: "Tonic /a/ in an open syllable becomes /ɛ/.",
        },
        {
          ipa: "mɛʁ",
          label: "Modern mer",
          note: "The front vowel is the regular French outcome of this /a/.",
        },
      ],
    },
  },
  {
    latin: "manum",
    gloss_en: "hand",
    es: {
      modern: "mano",
      stages: [
        cl("ˈma.num", "Accusative of manus, fourth declension."),
        {
          ipa: "ˈma.no",
          label: "Loss of /-m/",
          note: "The ending becomes /o/; the word stays two syllables.",
        },
        {
          ipa: "ˈma.no",
          label: "Stable vowels",
          note: "No diphthong and no palatal: a quiet inherited noun.",
        },
        {
          ipa: "ˈma.no",
          label: "Modern mano",
          note: "Gender remains feminine, unlike most -o nouns.",
        },
      ],
    },
    pt: {
      modern: "mão",
      stages: [
        cl("ˈma.num"),
        {
          ipa: "ˈma.no",
          label: "Loss of /-m/",
          note: "At this stage Portuguese still looks like Spanish mano.",
        },
        {
          ipa: "ˈmã.o",
          label: "Nasalization",
          note: "The nasal consonant donates nasality to the vowel and then fades.",
        },
        {
          ipa: "mɐ̃w̃",
          label: "Modern mão",
          note: "A nasal diphthong spelled ão, a Portuguese signature.",
        },
      ],
    },
    fr: {
      modern: "main",
      stages: [
        cl("ˈma.num"),
        {
          ipa: "ˈma.nə",
          label: "Gallo-Romance",
          note: "Final /u/ weakens; /a/ will diphthongize in an open syllable.",
        },
        {
          ipa: "mãjn",
          label: "Old French main",
          note: "The nucleus becomes ai; the nasal remains in spelling.",
        },
        {
          ipa: "mɛ̃",
          label: "Modern main",
          note: "ai + n yields the nasal vowel /ɛ̃/; final n is not a separate consonant.",
        },
      ],
    },
  },
  {
    latin: "pedem",
    gloss_en: "foot",
    es: {
      modern: "pie",
      stages: [
        cl("ˈpe.dem", "Short ĕ in an open syllable, accusative of pēs."),
        {
          ipa: "ˈpɛ.de",
          label: "Loss of /-m/",
          note: "Open ĕ is now /ɛ/, a vowel Castilian will diphthongize.",
        },
        {
          ipa: "ˈpje.de",
          label: "Diphthong ie",
          note: "Stressed ĕ > /je/; the last syllable is still there for a while.",
        },
        {
          ipa: "pje",
          label: "Apocope",
          note: "The unstressed remnant drops, leaving pie.",
        },
      ],
    },
    pt: {
      modern: "pé",
      stages: [
        cl("ˈpe.dem"),
        {
          ipa: "ˈpɛ.de",
          label: "Open /ɛ/",
          note: "Portuguese keeps /ɛ/ instead of diphthongizing it.",
        },
        {
          ipa: "pɛ",
          label: "Apocope",
          note: "The last syllable falls away.",
        },
        {
          ipa: "pɛ",
          label: "Modern pé",
          note: "The acute accent marks the open stressed vowel.",
        },
      ],
    },
    fr: {
      modern: "pied",
      stages: [
        cl("ˈpe.dem"),
        {
          ipa: "ˈpɛ.də",
          label: "Gallo-Romance",
          note: "Open ĕ will diphthongize in French as well.",
        },
        {
          ipa: "pjɛt",
          label: "Old French pied",
          note: "A palatal on-glide and a written d from the old /d/.",
        },
        {
          ipa: "pje",
          label: "Modern pied",
          note: "Final d is silent; the diphthong remains.",
        },
      ],
    },
  },
  {
    latin: "dentem",
    gloss_en: "tooth",
    es: {
      modern: "diente",
      stages: [
        cl("ˈden.tem", "Short ĕ before a nasal cluster, accusative of dēns."),
        {
          ipa: "ˈdɛn.te",
          label: "Loss of /-m/",
          note: "The ending is gone; /ɛ/ is ready to diphthongize.",
        },
        {
          ipa: "ˈdjen.te",
          label: "Diphthong ie",
          note: "Castilian ĕ > ie even before /nt/.",
        },
        {
          ipa: "ˈdjen.te",
          label: "Modern diente",
          note: "Three of the four segments of dentem are still visible.",
        },
      ],
    },
    pt: {
      modern: "dente",
      stages: [
        cl("ˈden.tem"),
        {
          ipa: "ˈdɛn.te",
          label: "Open /ɛ/",
          note: "No diphthong; Portuguese keeps a simple vowel.",
        },
        {
          ipa: "ˈdẽ.te",
          label: "Nasal vowel",
          note: "The nasal consonant may melt into the nucleus.",
        },
        {
          ipa: "ˈdẽ.tɨ",
          label: "Modern dente",
          note: "A close cousin of Spanish diente, minus the glide.",
        },
      ],
    },
    fr: {
      modern: "dent",
      stages: [
        cl("ˈden.tem"),
        {
          ipa: "ˈdɛn.tə",
          label: "Gallo-Romance",
          note: "Finals weaken; the nasal will color the vowel.",
        },
        {
          ipa: "dɑ̃nt",
          label: "Old French dent",
          note: "Nasalization is underway; the spelling dent is already modern.",
        },
        {
          ipa: "dɑ̃",
          label: "Modern dent",
          note: "Final consonants are silent; only a nasal vowel remains.",
        },
      ],
    },
  },
  {
    latin: "vocem",
    gloss_en: "voice",
    es: {
      modern: "voz",
      stages: [
        cl("ˈwo.kem", "Classical /w/ and velar /k/ before a front vowel."),
        {
          ipa: "ˈβɔ.ke",
          label: "w > β, loss of /-m/",
          note: "The approximant becomes a fricative; the accusative nasal drops.",
        },
        {
          ipa: "ˈbo.tse",
          label: "Palatal c",
          note: "/k/ before /e/ affricates, the source of later z.",
        },
        {
          ipa: "boθ",
          label: "Apocope",
          note: "The last vowel falls; z is /θ/ or /s/ according to dialect.",
        },
      ],
    },
    pt: {
      modern: "voz",
      stages: [
        cl("ˈwo.kem"),
        {
          ipa: "ˈvɔ.ke",
          label: "w > v",
          note: "Portuguese keeps a labiodental where Spanish has a bilabial.",
        },
        {
          ipa: "ˈvo.tse",
          label: "Palatal c",
          note: "The same affrication of /k/ before /e/.",
        },
        {
          ipa: "vɔʃ",
          label: "Modern voz",
          note: "Final z is [ʃ] or [z] depending on position and variety.",
        },
      ],
    },
    fr: {
      modern: "voix",
      stages: [
        cl("ˈwo.kem"),
        {
          ipa: "ˈvɔ.tse",
          label: "Palatal c",
          note: "/k/ affricates; /w/ has become /v/.",
        },
        {
          ipa: "vɔjts",
          label: "Old French vois",
          note: "A palatal glide appears; x later replaces older s in the spelling.",
        },
        {
          ipa: "vwa",
          label: "Modern voix",
          note: "oi is /wa/; final x is silent.",
        },
      ],
    },
  },
  {
    latin: "lectum",
    gloss_en: "bed",
    es: {
      modern: "lecho",
      stages: [
        cl("ˈlek.tum", "The /kt/ cluster again, this time after /e/."),
        {
          ipa: "ˈlɛk.to",
          label: "Loss of /-m/",
          note: "Same early reduction as factum and noctem.",
        },
        {
          ipa: "ˈlej.to",
          label: "Yod from /kt/",
          note: "The velar vocalizes; Spanish will affricate the result.",
        },
        {
          ipa: "ˈle.tʃo",
          label: "Affrication",
          note: "/jt/ becomes /tʃ/, spelled ch: lecho.",
        },
      ],
    },
    pt: {
      modern: "leito",
      stages: [
        cl("ˈlek.tum"),
        {
          ipa: "ˈlɛk.to",
          label: "Loss of /-m/",
          note: "Portuguese will keep /jt/ instead of an affricate.",
        },
        {
          ipa: "ˈlej.to",
          label: "Vocalized /kt/",
          note: "The cluster becomes the diphthong written ei.",
        },
        {
          ipa: "ˈlej.tu",
          label: "Modern leito",
          note: "Parallel to feito and oito.",
        },
      ],
    },
    fr: {
      modern: "lit",
      stages: [
        cl("ˈlek.tum"),
        {
          ipa: "ˈlɛk.tə",
          label: "Gallo-Romance",
          note: "Finals weaken; /kt/ palatalizes.",
        },
        {
          ipa: "lit",
          label: "Old French lit",
          note: "The yod is absorbed into a front vowel; the word is already lit.",
        },
        {
          ipa: "li",
          label: "Modern lit",
          note: "Final t is silent; the vowel is close /i/.",
        },
      ],
    },
  },
  {
    latin: "pontem",
    gloss_en: "bridge",
    es: {
      modern: "puente",
      stages: [
        cl("ˈpon.tem", "Short ŏ before /nt/, accusative of pōns."),
        {
          ipa: "ˈpɔn.te",
          label: "Loss of /-m/",
          note: "Open ŏ is /ɔ/, which Castilian diphthongizes.",
        },
        {
          ipa: "ˈpwen.te",
          label: "Diphthong ue",
          note: "ŏ > /we/, spelled ue, even in this closed syllable.",
        },
        {
          ipa: "ˈpwen.te",
          label: "Modern puente",
          note: "The nasal cluster is intact.",
        },
      ],
    },
    pt: {
      modern: "ponte",
      stages: [
        cl("ˈpon.tem"),
        {
          ipa: "ˈpɔn.te",
          label: "Open /ɔ/",
          note: "Portuguese does not diphthongize ŏ.",
        },
        {
          ipa: "ˈpõ.te",
          label: "Nasal vowel",
          note: "The nasal may color the nucleus.",
        },
        {
          ipa: "ˈpõ.tɨ",
          label: "Modern ponte",
          note: "The conservative vowel is the whole Iberian contrast with puente.",
        },
      ],
    },
    fr: {
      modern: "pont",
      stages: [
        cl("ˈpon.tem"),
        {
          ipa: "ˈpɔn.tə",
          label: "Gallo-Romance",
          note: "The nasal will define the modern vowel.",
        },
        {
          ipa: "pɔnt",
          label: "Old French pont",
          note: "Syncope has already produced the written form.",
        },
        {
          ipa: "pɔ̃",
          label: "Modern pont",
          note: "A nasal vowel; final letters are silent.",
        },
      ],
    },
  },
  {
    latin: "montem",
    gloss_en: "mountain",
    es: {
      modern: "monte",
      stages: [
        cl("ˈmon.tem", "Short ŏ, parallel to pontem, yet Castilian will not diphthongize it."),
        {
          ipa: "ˈmɔn.te",
          label: "Loss of /-m/",
          note: "The expected input for ue — which this word does not take.",
        },
        {
          ipa: "ˈmon.te",
          label: "No diphthong",
          note: "Monte resists the puente pattern, likely analogical or semi-learned.",
        },
        {
          ipa: "ˈmon.te",
          label: "Modern monte",
          note: "Still inherited, just not the textbook diphthong.",
        },
      ],
    },
    pt: {
      modern: "monte",
      stages: [
        cl("ˈmon.tem"),
        {
          ipa: "ˈmɔn.te",
          label: "Open /ɔ/",
          note: "Regular Portuguese treatment of ŏ.",
        },
        {
          ipa: "ˈmõ.te",
          label: "Nasal vowel",
          note: "As in ponte, the nasal may color the vowel.",
        },
        {
          ipa: "ˈmõ.tɨ",
          label: "Modern monte",
          note: "Matches Spanish in spelling, not because of a shared diphthong.",
        },
      ],
    },
    fr: {
      modern: "mont",
      stages: [
        cl("ˈmon.tem"),
        {
          ipa: "ˈmɔn.tə",
          label: "Gallo-Romance",
          note: "Parallel to pont.",
        },
        {
          ipa: "mɔnt",
          label: "Old French mont",
          note: "The written form is already modern.",
        },
        {
          ipa: "mɔ̃",
          label: "Modern mont",
          note: "A nasal vowel, the everyday inherited word for mount.",
        },
      ],
    },
  },
  {
    latin: "ventum",
    gloss_en: "wind",
    es: {
      modern: "viento",
      stages: [
        cl("ˈwen.tum", "Classical /w/ and short ĕ before /nt/."),
        {
          ipa: "ˈβɛn.to",
          label: "w > β, loss of /-m/",
          note: "The approximant is now a fricative; ĕ is open.",
        },
        {
          ipa: "ˈbjen.to",
          label: "Diphthong ie",
          note: "Stressed ĕ > ie, as in diente and tierra.",
        },
        {
          ipa: "ˈbjen.to",
          label: "Modern viento",
          note: "v is now /b/~/β/; the diphthong is the Castilian signature.",
        },
      ],
    },
    pt: {
      modern: "vento",
      stages: [
        cl("ˈwen.tum"),
        {
          ipa: "ˈvɛn.to",
          label: "w > v",
          note: "Portuguese keeps a labiodental.",
        },
        {
          ipa: "ˈvẽ.to",
          label: "No diphthong",
          note: "ĕ stays a simple vowel; the nasal may color it.",
        },
        {
          ipa: "ˈvẽ.tu",
          label: "Modern vento",
          note: "The conservative counterpart of viento.",
        },
      ],
    },
    fr: {
      modern: "vent",
      stages: [
        cl("ˈwen.tum"),
        {
          ipa: "ˈvɛn.tə",
          label: "Gallo-Romance",
          note: "/w/ has become /v/; the nasal will take over the vowel.",
        },
        {
          ipa: "vɑ̃nt",
          label: "Old French vent",
          note: "Nasalization is established; spelling is already vent.",
        },
        {
          ipa: "vɑ̃",
          label: "Modern vent",
          note: "Only the nasal vowel remains in speech.",
        },
      ],
    },
  },
  {
    latin: "totum",
    gloss_en: "all, whole",
    es: {
      modern: "todo",
      stages: [
        cl("ˈtoː.tum", "Long ō and an intervocalic /t/."),
        {
          ipa: "ˈto.to",
          label: "Loss of /-m/",
          note: "The ending is a back vowel; length is no longer contrastive.",
        },
        {
          ipa: "ˈto.do",
          label: "Lenition",
          note: "Intervocalic /t/ voices to /d/, the regular Western Romance change.",
        },
        {
          ipa: "ˈto.ðo",
          label: "Modern todo",
          note: "The voiced stop is often a fricative between vowels.",
        },
      ],
    },
    pt: {
      modern: "todo",
      stages: [
        cl("ˈtoː.tum"),
        {
          ipa: "ˈto.to",
          label: "Loss of /-m/",
          note: "Same input as Spanish at this stage.",
        },
        {
          ipa: "ˈto.do",
          label: "Lenition",
          note: "Intervocalic /t/ voices in Portuguese as well.",
        },
        {
          ipa: "ˈto.du",
          label: "Modern todo",
          note: "Final /o/ is often [u]; the d may be a tap-like approximant.",
        },
      ],
    },
    fr: {
      modern: "tout",
      stages: [
        cl("ˈtoː.tum"),
        {
          ipa: "ˈto.tə",
          label: "Gallo-Romance",
          note: "French will not voice this /t/ the Iberian way; the last vowel weakens.",
        },
        {
          ipa: "tut",
          label: "Old French tot / tout",
          note: "The vowel raises; a glide spelling ou appears.",
        },
        {
          ipa: "tu",
          label: "Modern tout",
          note: "Final t is silent except in liaison.",
        },
      ],
    },
  },
  {
    latin: "bonus",
    gloss_en: "good",
    es: {
      modern: "bueno",
      stages: [
        cl("ˈbo.nus", "Short ŏ in an open syllable."),
        {
          ipa: "ˈbɔ.no",
          label: "Spoken nominative",
          note: "The /s/ of -us fades in many everyday forms; /ɔ/ remains.",
        },
        {
          ipa: "ˈbwe.no",
          label: "Diphthong ue",
          note: "Castilian ŏ > ue in this stressed open syllable.",
        },
        {
          ipa: "ˈbwe.no",
          label: "Modern bueno",
          note: "The diphthong is the regular inherited adjective.",
        },
      ],
    },
    pt: {
      modern: "bom",
      stages: [
        cl("ˈbo.nus"),
        {
          ipa: "ˈbɔ.no",
          label: "Spoken form",
          note: "Portuguese will nasalize rather than diphthongize.",
        },
        {
          ipa: "bõ",
          label: "Nasalization",
          note: "The nasal consonant is absorbed; the masculine becomes a single syllable.",
        },
        {
          ipa: "bõ",
          label: "Modern bom",
          note: "Written m marks the nasal vowel.",
        },
      ],
    },
    fr: {
      modern: "bon",
      stages: [
        cl("ˈbo.nus"),
        {
          ipa: "ˈbɔ.nə",
          label: "Gallo-Romance",
          note: "The last vowel is schwa; the nasal will color /ɔ/.",
        },
        {
          ipa: "bɔn",
          label: "Old French bon",
          note: "Already the modern spelling.",
        },
        {
          ipa: "bɔ̃",
          label: "Modern bon",
          note: "A nasal vowel; n is not released as a consonant in isolation.",
        },
      ],
    },
  },
  {
    latin: "cantāre",
    gloss_en: "to sing",
    es: {
      modern: "cantar",
      stages: [
        cl("kanˈtaː.re", "First-conjugation infinitive, velar /k/ before /a/."),
        {
          ipa: "kanˈta.re",
          label: "Loss of length",
          note: "The long ā shortens; the velar is still /k/.",
        },
        {
          ipa: "kanˈtar",
          label: "Apocope of -e",
          note: "Iberian infinitives drop the final /e/ of -āre.",
        },
        {
          ipa: "kanˈtaɾ",
          label: "Modern cantar",
          note: "No palatalization of /k/ before /a/ in Spanish.",
        },
      ],
    },
    pt: {
      modern: "cantar",
      stages: [
        cl("kanˈtaː.re"),
        {
          ipa: "kanˈta.re",
          label: "Loss of length",
          note: "Same conservative /k/ as Spanish.",
        },
        {
          ipa: "kɐ̃ˈtar",
          label: "Apocope, nasal",
          note: "The first vowel may nasalize before n.",
        },
        {
          ipa: "kɐ̃ˈtaɾ",
          label: "Modern cantar",
          note: "Still /k/, unlike French chanter.",
        },
      ],
    },
    fr: {
      modern: "chanter",
      stages: [
        cl("kanˈtaː.re"),
        {
          ipa: "kanˈta.rə",
          label: "Gallo-Romance",
          note: "/k/ before /a/ is about to palatalize — a French hallmark.",
        },
        {
          ipa: "tʃanˈter",
          label: "Palatal /k/ before /a/",
          note: "The velar becomes an affricate, later spelled ch.",
        },
        {
          ipa: "ʃɑ̃.te",
          label: "Modern chanter",
          note: "/tʃ/ simplifies to /ʃ/; an is a nasal vowel.",
        },
      ],
    },
  },
  {
    latin: "amāre",
    gloss_en: "to love",
    es: {
      modern: "amar",
      stages: [
        cl("aˈmaː.re", "A bare first-conjugation infinitive with initial /a/."),
        {
          ipa: "aˈma.re",
          label: "Loss of length",
          note: "No cluster to palatalize; the path is mostly about the ending.",
        },
        {
          ipa: "aˈmar",
          label: "Apocope of -e",
          note: "-āre becomes -ar, the Spanish first-conjugation type.",
        },
        {
          ipa: "aˈmaɾ",
          label: "Modern amar",
          note: "Inherited without analogical replacement.",
        },
      ],
    },
    pt: {
      modern: "amar",
      stages: [
        cl("aˈmaː.re"),
        {
          ipa: "aˈma.re",
          label: "Loss of length",
          note: "Portuguese keeps the same skeleton.",
        },
        {
          ipa: "ɐˈmar",
          label: "Apocope",
          note: "Final /e/ drops; unstressed /a/ may centralize.",
        },
        {
          ipa: "ɐˈmaɾ",
          label: "Modern amar",
          note: "Still the regular verb of loving.",
        },
      ],
    },
    fr: {
      modern: "aimer",
      stages: [
        cl("aˈmaː.re"),
        {
          ipa: "aˈma.rə",
          label: "Gallo-Romance",
          note: "Initial /a/ in an open syllable will diphthongize.",
        },
        {
          ipa: "ajˈmer",
          label: "ai from tonic /a/",
          note: "Old French writesaimer / aimer; the glide is from palatal coloring of /a/.",
        },
        {
          ipa: "e.me",
          label: "Modern aimer",
          note: "ai is now /ɛ/ or /e/; the infinitive ending is /e/.",
        },
      ],
    },
  },
  {
    latin: "facere",
    gloss_en: "to do, to make",
    es: {
      modern: "hacer",
      stages: [
        cl("ˈfa.ke.re", "Initial /f/ and velar /k/ before /e/."),
        {
          ipa: "ˈfa.ke.re",
          label: "Spoken Latin",
          note: "Three syllables still; palatalization of /k/ is beginning.",
        },
        {
          ipa: "haˈtse.re",
          label: "f- > h- and palatal c",
          note: "Castilian aspirates /f/; /k/ before /e/ affricates.",
        },
        {
          ipa: "aˈθeɾ",
          label: "Modern hacer",
          note: "h is silent; c/z is /θ/ or /s/; the accent of the infinitive has shifted.",
        },
      ],
    },
    pt: {
      modern: "fazer",
      stages: [
        cl("ˈfa.ke.re"),
        {
          ipa: "ˈfa.ke.re",
          label: "Spoken Latin",
          note: "Portuguese will keep /f/.",
        },
        {
          ipa: "faˈtse.re",
          label: "Palatal c, shifted stress",
          note: "The infinitive stress moves; /k/ affricates.",
        },
        {
          ipa: "fɐˈzeɾ",
          label: "Modern fazer",
          note: "The affricate becomes /z/; /f/ remains.",
        },
      ],
    },
    fr: {
      modern: "faire",
      stages: [
        cl("ˈfa.ke.re"),
        {
          ipa: "ˈfa.kə.rə",
          label: "Gallo-Romance",
          note: "Medial vowels reduce; /k/ palatalizes.",
        },
        {
          ipa: "fajrə",
          label: "Old French faire",
          note: "A yod from the palatal and a spelling that is already modern.",
        },
        {
          ipa: "fɛʁ",
          label: "Modern faire",
          note: "ai is /ɛ/; final e is silent.",
        },
      ],
    },
  },
  {
    latin: "dīcere",
    gloss_en: "to say",
    es: {
      modern: "decir",
      stages: [
        cl("ˈdiː.ke.re", "Long ī and /k/ before /e/."),
        {
          ipa: "ˈdi.ke.re",
          label: "Loss of length",
          note: "The long vowel shortens in quality toward /i/.",
        },
        {
          ipa: "deˈtsi.re",
          label: "Palatal c, shifted stress",
          note: "The infinitive stress moves; /k/ affricates; ī may lower a step.",
        },
        {
          ipa: "deˈθiɾ",
          label: "Modern decir",
          note: "c before i is /θ/ or /s/; the verb is inherited, not replaced.",
        },
      ],
    },
    pt: {
      modern: "dizer",
      stages: [
        cl("ˈdiː.ke.re"),
        {
          ipa: "ˈdi.ke.re",
          label: "Loss of length",
          note: "Portuguese will voice the palatal outcome.",
        },
        {
          ipa: "diˈtse.re",
          label: "Palatal c",
          note: "Affrication plus a shifted infinitive stress.",
        },
        {
          ipa: "diˈzeɾ",
          label: "Modern dizer",
          note: "z is the voiced heir of that affricate.",
        },
      ],
    },
    fr: {
      modern: "dire",
      stages: [
        cl("ˈdiː.ke.re"),
        {
          ipa: "ˈdi.kə.rə",
          label: "Gallo-Romance",
          note: "Medial syllables collapse around a palatalizing /k/.",
        },
        {
          ipa: "dirə",
          label: "Old French dire",
          note: "The palatal is absorbed; the infinitive is already dire.",
        },
        {
          ipa: "diʁ",
          label: "Modern dire",
          note: "A short inherited verb; final e is silent.",
        },
      ],
    },
  },
  {
    latin: "vidēre",
    gloss_en: "to see",
    es: {
      modern: "ver",
      stages: [
        cl("wiˈdeː.re", "Second conjugation, long ē, classical /w/."),
        {
          ipa: "βeˈde.re",
          label: "w > β",
          note: "The approximant becomes a fricative; length is fading.",
        },
        {
          ipa: "veˈer",
          label: "Loss of /d/",
          note: "Intervocalic /d/ drops, leaving a hiatus that will contract.",
        },
        {
          ipa: "beɾ",
          label: "Contraction",
          note: "The hiatus collapses into a one-syllable infinitive ver.",
        },
      ],
    },
    pt: {
      modern: "ver",
      stages: [
        cl("wiˈdeː.re"),
        {
          ipa: "veˈde.re",
          label: "w > v",
          note: "Portuguese keeps a labiodental.",
        },
        {
          ipa: "veˈer",
          label: "Loss of /d/",
          note: "The same Western Romance deletion of intervocalic /d/.",
        },
        {
          ipa: "veɾ",
          label: "Modern ver",
          note: "Contracted, like Spanish, from vidēre rather than a new verb.",
        },
      ],
    },
    fr: {
      modern: "voir",
      stages: [
        cl("wiˈdeː.re"),
        {
          ipa: "veˈde.rə",
          label: "Gallo-Romance",
          note: "/w/ is /v/; the long ē will diphthongize.",
        },
        {
          ipa: "veˈoir",
          label: "Old French veoir",
          note: "A hiatus spelling that later writes voir.",
        },
        {
          ipa: "vwaʁ",
          label: "Modern voir",
          note: "oi is /wa/; the verb is still the inherited seeing-word.",
        },
      ],
    },
  },
  {
    latin: "venīre",
    gloss_en: "to come",
    es: {
      modern: "venir",
      stages: [
        cl("weˈniː.re", "Fourth conjugation, classical /w/, long ī."),
        {
          ipa: "βeˈni.re",
          label: "w > β",
          note: "The onset fricativizes; the long vowel shortens.",
        },
        {
          ipa: "beˈnir",
          label: "Apocope of -e",
          note: "Iberian -īre infinitives become -ir.",
        },
        {
          ipa: "beˈniɾ",
          label: "Modern venir",
          note: "v is /b/~/β/; the n remains, unlike Portuguese vir.",
        },
      ],
    },
    pt: {
      modern: "vir",
      stages: [
        cl("weˈniː.re"),
        {
          ipa: "veˈni.re",
          label: "w > v",
          note: "The medial /n/ is about to disappear between vowels.",
        },
        {
          ipa: "veˈir",
          label: "Loss of /n/",
          note: "Portuguese often drops intervocalic /n/, as also in luna > lua.",
        },
        {
          ipa: "viɾ",
          label: "Contraction",
          note: "The hiatus contracts to vir.",
        },
      ],
    },
    fr: {
      modern: "venir",
      stages: [
        cl("weˈniː.re"),
        {
          ipa: "veˈni.rə",
          label: "Gallo-Romance",
          note: "/w/ is /v/; the infinitive ending weakens.",
        },
        {
          ipa: "vəˈnir",
          label: "Old French venir",
          note: "The spelling is already modern; the first vowel reduces.",
        },
        {
          ipa: "və.niʁ",
          label: "Modern venir",
          note: "A schwa in the first syllable; inherited, not replaced.",
        },
      ],
    },
  },
  {
    latin: "capra",
    gloss_en: "goat",
    es: {
      modern: "cabra",
      stages: [
        cl("ˈka.pra", "Voiceless /p/ after a vowel, before /r/."),
        {
          ipa: "ˈka.pra",
          label: "Spoken Latin",
          note: "No /-m/; the cluster /pr/ is the site of change.",
        },
        {
          ipa: "ˈka.bra",
          label: "Lenition",
          note: "Intervocalic /p/ voices to /b/ in Western Romance.",
        },
        {
          ipa: "ˈka.βɾa",
          label: "Modern cabra",
          note: "The voiced stop is often approximant; /k/ before /a/ stays /k/.",
        },
      ],
    },
    pt: {
      modern: "cabra",
      stages: [
        cl("ˈka.pra"),
        {
          ipa: "ˈka.pra",
          label: "Spoken Latin",
          note: "Same starting point as Spanish.",
        },
        {
          ipa: "ˈka.bra",
          label: "Lenition",
          note: "/p/ voices; Portuguese does not palatalize /k/ before /a/.",
        },
        {
          ipa: "ˈka.βɾɐ",
          label: "Modern cabra",
          note: "A close Iberian match — unlike French chèvre.",
        },
      ],
    },
    fr: {
      modern: "chèvre",
      stages: [
        cl("ˈka.pra"),
        {
          ipa: "ˈka.prə",
          label: "Gallo-Romance",
          note: "/k/ before /a/ will palatalize; the last vowel is schwa.",
        },
        {
          ipa: "tʃjɛ.vrə",
          label: "Palatal and diphthong",
          note: "ch from /k/ before /a/; stressed /a/ becomes a front diphthong.",
        },
        {
          ipa: "ʃɛvʁ",
          label: "Modern chèvre",
          note: "The affricate is now /ʃ/; the accent marks open /ɛ/.",
        },
      ],
    },
  },
  {
    latin: "luna",
    gloss_en: "moon",
    es: {
      modern: "luna",
      stages: [
        cl("ˈluː.na", "Long ū and a simple nasal, nominative already without /-m/."),
        {
          ipa: "ˈlu.na",
          label: "Loss of length",
          note: "The long vowel shortens; nothing else needs to happen.",
        },
        {
          ipa: "ˈlu.na",
          label: "Stable nasal",
          note: "Spanish keeps intervocalic /n/, unlike Portuguese.",
        },
        {
          ipa: "ˈlu.na",
          label: "Modern luna",
          note: "One of the quietest inheritances in the gallery.",
        },
      ],
    },
    pt: {
      modern: "lua",
      stages: [
        cl("ˈluː.na"),
        {
          ipa: "ˈlu.na",
          label: "Loss of length",
          note: "The nasal is still present at this stage.",
        },
        {
          ipa: "ˈlu.a",
          label: "Loss of /n/",
          note: "Portuguese deletes many intervocalic n’s, leaving a hiatus.",
        },
        {
          ipa: "ˈlu.ɐ",
          label: "Modern lua",
          note: "Two vowels where Latin had a consonant — a signature change.",
        },
      ],
    },
    fr: {
      modern: "lune",
      stages: [
        cl("ˈluː.na"),
        {
          ipa: "ˈly.nə",
          label: "Fronted /u/",
          note: "French fronts /u/ to /y/; a final schwa remains in writing.",
        },
        {
          ipa: "ly.nə",
          label: "Old French lune",
          note: "The form is already that of the modern spelling.",
        },
        {
          ipa: "lyn",
          label: "Modern lune",
          note: "Final e is silent; /y/ is the French heir of Latin ū.",
        },
      ],
    },
  },
  {
    latin: "porta",
    gloss_en: "door, gate",
    es: {
      modern: "puerta",
      stages: [
        cl("ˈpor.ta", "Short ŏ in a closed syllable."),
        {
          ipa: "ˈpɔr.ta",
          label: "Open /ɔ/",
          note: "ĕ/ŏ quality is now the contrast that matters.",
        },
        {
          ipa: "ˈpwer.ta",
          label: "Diphthong ue",
          note: "Castilian diphthongizes this ŏ, as in puente and bueno.",
        },
        {
          ipa: "ˈpweɾ.ta",
          label: "Modern puerta",
          note: "The diphthong is the regular inherited outcome.",
        },
      ],
    },
    pt: {
      modern: "porta",
      stages: [
        cl("ˈpor.ta"),
        {
          ipa: "ˈpɔr.ta",
          label: "Open /ɔ/",
          note: "No diphthong in Portuguese.",
        },
        {
          ipa: "ˈpɔr.ta",
          label: "Stable cluster",
          note: "/rt/ stays; the word remains two syllables.",
        },
        {
          ipa: "ˈpɔɾ.tɐ",
          label: "Modern porta",
          note: "Open /ɔ/ is still distinctive.",
        },
      ],
    },
    fr: {
      modern: "porte",
      stages: [
        cl("ˈpor.ta"),
        {
          ipa: "ˈpɔr.tə",
          label: "Gallo-Romance",
          note: "Final /a/ becomes schwa; /ɔ/ stays.",
        },
        {
          ipa: "pɔr.tə",
          label: "Old French porte",
          note: "The spelling is already modern.",
        },
        {
          ipa: "pɔʁt",
          label: "Modern porte",
          note: "Final schwa is silent; t is pronounced.",
        },
      ],
    },
  },
  {
    latin: "nomen",
    gloss_en: "name",
    es: {
      modern: "nombre",
      stages: [
        cl("ˈnoː.men", "Neuter nōmen, long ō, cluster /men/."),
        {
          ipa: "ˈno.mne",
          label: "Syncope",
          note: "The last vowel rearranges; /mn/ comes into contact.",
        },
        {
          ipa: "ˈnom.bre",
          label: "Epenthetic b",
          note: "As in hominem > hombre, Spanish inserts /b/ in this cluster.",
        },
        {
          ipa: "ˈnom.bɾe",
          label: "Modern nombre",
          note: "The b is now part of the inherited noun.",
        },
      ],
    },
    pt: {
      modern: "nome",
      stages: [
        cl("ˈnoː.men"),
        {
          ipa: "ˈno.me",
          label: "Simplified ending",
          note: "Portuguese does not insert a stop; the cluster simplifies.",
        },
        {
          ipa: "ˈno.me",
          label: "Two syllables",
          note: "A quieter path than Spanish nombre.",
        },
        {
          ipa: "ˈno.mɨ",
          label: "Modern nome",
          note: "Final /e/ centralizes in European Portuguese.",
        },
      ],
    },
    fr: {
      modern: "nom",
      stages: [
        cl("ˈnoː.men"),
        {
          ipa: "ˈnɔ.mə",
          label: "Gallo-Romance",
          note: "The last syllable is already a murmur.",
        },
        {
          ipa: "nɔm",
          label: "Old French nom",
          note: "Syncope leaves a one-syllable noun.",
        },
        {
          ipa: "nɔ̃",
          label: "Modern nom",
          note: "A nasal vowel; final m is not a separate consonant.",
        },
      ],
    },
  },
];

export const REQUIRED_LATIN = [
  "octō",
  "noctem",
  "lactem",
  "factum",
  "oculum",
  "filium",
  "aquam",
  "clavem",
  "flammam",
  "pluviam",
  "linguam",
  "stellam",
  "hominem",
  "aurum",
  "caelum",
  "terra",
  "solem",
  "mare",
  "manum",
  "pedem",
  "dentem",
  "vocem",
  "lectum",
  "pontem",
  "montem",
  "ventum",
  "totum",
  "bonus",
  "cantāre",
  "amāre",
  "facere",
  "dīcere",
  "vidēre",
  "venīre",
  "capra",
  "luna",
  "porta",
  "nomen",
] as const;

export const EXAMPLE_CHIPS = [
  "octō",
  "noctem",
  "factum",
  "filium",
  "aquam",
  "clavem",
  "flammam",
  "stellam",
  "aurum",
  "capra",
  "cantāre",
  "luna",
] as const;
