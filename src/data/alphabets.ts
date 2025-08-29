export interface AlphabetLetter {
  character: string;
  name: string;
  ipa: string;
  sound?: string; // For audio file path
  transliteration: string;
  examples?: {
    word: string;
    meaning: string;
    ipa: string;
  }[];
}

export type AlphabetScript = 'cyrillic' | 'arabic' | 'ottoman' | 'old-turkic';

export interface AlphabetData {
  name: string;
  script: AlphabetScript;
  direction: 'ltr' | 'rtl';
  letters: AlphabetLetter[];
}

// Cyrillic Alphabet (Russian)
export const cyrillicAlphabet: AlphabetData = {
  name: 'Cyrillic',
  script: 'cyrillic',
  direction: 'ltr',
  letters: [
    {
      character: 'А',
      name: 'A',
      ipa: '/a/',
      transliteration: 'a',
      examples: [{ word: 'арбуз', meaning: 'watermelon', ipa: '/arˈbus/' }]
    },
    {
      character: 'Б',
      name: 'Be',
      ipa: '/b/',
      transliteration: 'b',
      examples: [{ word: 'банан', meaning: 'banana', ipa: '/baˈnan/' }]
    },
    {
      character: 'В',
      name: 'Ve',
      ipa: '/v/',
      transliteration: 'v',
      examples: [{ word: 'вода', meaning: 'water', ipa: '/vaˈda/' }]
    },
    {
      character: 'Г',
      name: 'Ge',
      ipa: '/ɡ/',
      transliteration: 'g',
      examples: [{ word: 'город', meaning: 'city', ipa: '/ˈɡorət/' }]
    },
    {
      character: 'Д',
      name: 'De',
      ipa: '/d/',
      transliteration: 'd',
      examples: [{ word: 'дом', meaning: 'house', ipa: '/dom/' }]
    },
    {
      character: 'Е',
      name: 'Ye',
      ipa: '/je/',
      transliteration: 'ye',
      examples: [{ word: 'есть', meaning: 'to eat', ipa: '/jesʲtʲ/' }]
    },
    {
      character: 'Ё',
      name: 'Yo',
      ipa: '/jo/',
      transliteration: 'yo',
      examples: [{ word: 'ёлка', meaning: 'fir tree', ipa: '/ˈjolkə/' }]
    },
    {
      character: 'Ж',
      name: 'Zhe',
      ipa: '/ʐ/',
      transliteration: 'zh',
      examples: [{ word: 'жизнь', meaning: 'life', ipa: '/ʐɨznʲ/' }]
    },
    {
      character: 'З',
      name: 'Ze',
      ipa: '/z/',
      transliteration: 'z',
      examples: [{ word: 'земля', meaning: 'earth', ipa: '/zʲɪmˈlʲa/' }]
    },
    {
      character: 'И',
      name: 'I',
      ipa: '/i/',
      transliteration: 'i',
      examples: [{ word: 'имя', meaning: 'name', ipa: '/ˈimʲə/' }]
    },
    {
      character: 'Й',
      name: 'I kratkoye',
      ipa: '/j/',
      transliteration: 'y',
      examples: [{ word: 'май', meaning: 'May', ipa: '/maj/' }]
    },
    {
      character: 'К',
      name: 'Ka',
      ipa: '/k/',
      transliteration: 'k',
      examples: [{ word: 'кот', meaning: 'cat', ipa: '/kot/' }]
    },
    {
      character: 'Л',
      name: 'El',
      ipa: '/l/',
      transliteration: 'l',
      examples: [{ word: 'лес', meaning: 'forest', ipa: '/lʲes/' }]
    },
    {
      character: 'М',
      name: 'Em',
      ipa: '/m/',
      transliteration: 'm',
      examples: [{ word: 'мама', meaning: 'mother', ipa: '/ˈmamə/' }]
    },
    {
      character: 'Н',
      name: 'En',
      ipa: '/n/',
      transliteration: 'n',
      examples: [{ word: 'небо', meaning: 'sky', ipa: '/ˈnʲebə/' }]
    },
    {
      character: 'О',
      name: 'O',
      ipa: '/o/',
      transliteration: 'o',
      examples: [{ word: 'окно', meaning: 'window', ipa: '/ɐkˈno/' }]
    },
    {
      character: 'П',
      name: 'Pe',
      ipa: '/p/',
      transliteration: 'p',
      examples: [{ word: 'папа', meaning: 'father', ipa: '/ˈpapə/' }]
    },
    {
      character: 'Р',
      name: 'Er',
      ipa: '/r/',
      transliteration: 'r',
      examples: [{ word: 'рука', meaning: 'hand', ipa: '/ruˈka/' }]
    },
    {
      character: 'С',
      name: 'Es',
      ipa: '/s/',
      transliteration: 's',
      examples: [{ word: 'стол', meaning: 'table', ipa: '/stol/' }]
    },
    {
      character: 'Т',
      name: 'Te',
      ipa: '/t/',
      transliteration: 't',
      examples: [{ word: 'тело', meaning: 'body', ipa: '/ˈtʲelə/' }]
    },
    {
      character: 'У',
      name: 'U',
      ipa: '/u/',
      transliteration: 'u',
      examples: [{ word: 'утро', meaning: 'morning', ipa: '/ˈutrə/' }]
    },
    {
      character: 'Ф',
      name: 'Ef',
      ipa: '/f/',
      transliteration: 'f',
      examples: [{ word: 'фото', meaning: 'photo', ipa: '/ˈfotə/' }]
    },
    {
      character: 'Х',
      name: 'Kha',
      ipa: '/x/',
      transliteration: 'kh',
      examples: [{ word: 'хлеб', meaning: 'bread', ipa: '/xlʲep/' }]
    },
    {
      character: 'Ц',
      name: 'Tse',
      ipa: '/ts/',
      transliteration: 'ts',
      examples: [{ word: 'цвет', meaning: 'color', ipa: '/tsvʲet/' }]
    },
    {
      character: 'Ч',
      name: 'Che',
      ipa: '/tʃ/',
      transliteration: 'ch',
      examples: [{ word: 'час', meaning: 'hour', ipa: '/tʃas/' }]
    },
    {
      character: 'Ш',
      name: 'Sha',
      ipa: '/ʃ/',
      transliteration: 'sh',
      examples: [{ word: 'школа', meaning: 'school', ipa: '/ˈʃkolə/' }]
    },
    {
      character: 'Щ',
      name: 'Shcha',
      ipa: '/ʃʃ/',
      transliteration: 'shch',
      examples: [{ word: 'щука', meaning: 'pike', ipa: '/ˈʃʃukə/' }]
    },
    {
      character: 'Ъ',
      name: 'Hard sign',
      ipa: '/ʔ/',
      transliteration: '',
      examples: [{ word: 'объект', meaning: 'object', ipa: '/ɐbˈjekt/' }]
    },
    {
      character: 'Ы',
      name: 'Yery',
      ipa: '/ɨ/',
      transliteration: 'y',
      examples: [{ word: 'мы', meaning: 'we', ipa: '/mɨ/' }]
    },
    {
      character: 'Ь',
      name: 'Soft sign',
      ipa: '/ʲ/',
      transliteration: '',
      examples: [{ word: 'день', meaning: 'day', ipa: '/dʲenʲ/' }]
    },
    {
      character: 'Э',
      name: 'E',
      ipa: '/e/',
      transliteration: 'e',
      examples: [{ word: 'это', meaning: 'this', ipa: '/ˈetə/' }]
    },
    {
      character: 'Ю',
      name: 'Yu',
      ipa: '/ju/',
      transliteration: 'yu',
      examples: [{ word: 'юг', meaning: 'south', ipa: '/juk/' }]
    },
    {
      character: 'Я',
      name: 'Ya',
      ipa: '/ja/',
      transliteration: 'ya',
      examples: [{ word: 'язык', meaning: 'language', ipa: '/jɪˈzɨk/' }]
    }
  ]
};

// Arabic Alphabet
export const arabicAlphabet: AlphabetData = {
  name: 'Arabic',
  script: 'arabic',
  direction: 'rtl',
  letters: [
    {
      character: 'ا',
      name: 'Alif',
      ipa: '/aː/',
      transliteration: 'a',
      examples: [{ word: 'أب', meaning: 'father', ipa: '/ʔab/' }]
    },
    {
      character: 'ب',
      name: 'Ba',
      ipa: '/b/',
      transliteration: 'b',
      examples: [{ word: 'بيت', meaning: 'house', ipa: '/bajt/' }]
    },
    {
      character: 'ت',
      name: 'Ta',
      ipa: '/t/',
      transliteration: 't',
      examples: [{ word: 'تفاح', meaning: 'apple', ipa: '/tuffaːħ/' }]
    },
    {
      character: 'ث',
      name: 'Tha',
      ipa: '/θ/',
      transliteration: 'th',
      examples: [{ word: 'ثلج', meaning: 'snow', ipa: '/θaldʒ/' }]
    },
    {
      character: 'ج',
      name: 'Jeem',
      ipa: '/dʒ/',
      transliteration: 'j',
      examples: [{ word: 'جبل', meaning: 'mountain', ipa: '/dʒabal/' }]
    },
    {
      character: 'ح',
      name: 'Ha',
      ipa: '/ħ/',
      transliteration: 'h',
      examples: [{ word: 'حب', meaning: 'love', ipa: '/ħubb/' }]
    },
    {
      character: 'خ',
      name: 'Kha',
      ipa: '/x/',
      transliteration: 'kh',
      examples: [{ word: 'خبز', meaning: 'bread', ipa: '/xubz/' }]
    },
    {
      character: 'د',
      name: 'Dal',
      ipa: '/d/',
      transliteration: 'd',
      examples: [{ word: 'دار', meaning: 'house', ipa: '/daːr/' }]
    },
    {
      character: 'ذ',
      name: 'Thal',
      ipa: '/ð/',
      transliteration: 'dh',
      examples: [{ word: 'ذهب', meaning: 'gold', ipa: '/ðahab/' }]
    },
    {
      character: 'ر',
      name: 'Ra',
      ipa: '/r/',
      transliteration: 'r',
      examples: [{ word: 'رأس', meaning: 'head', ipa: '/raʔs/' }]
    },
    {
      character: 'ز',
      name: 'Zay',
      ipa: '/z/',
      transliteration: 'z',
      examples: [{ word: 'زهرة', meaning: 'flower', ipa: '/zahra/' }]
    },
    {
      character: 'س',
      name: 'Seen',
      ipa: '/s/',
      transliteration: 's',
      examples: [{ word: 'سمك', meaning: 'fish', ipa: '/samak/' }]
    },
    {
      character: 'ش',
      name: 'Sheen',
      ipa: '/ʃ/',
      transliteration: 'sh',
      examples: [{ word: 'شمس', meaning: 'sun', ipa: '/ʃams/' }]
    },
    {
      character: 'ص',
      name: 'Sad',
      ipa: '/sˤ/',
      transliteration: 's',
      examples: [{ word: 'صوت', meaning: 'voice', ipa: '/sˤawt/' }]
    },
    {
      character: 'ض',
      name: 'Dad',
      ipa: '/dˤ/',
      transliteration: 'd',
      examples: [{ word: 'ضوء', meaning: 'light', ipa: '/dˤawʔ/' }]
    },
    {
      character: 'ط',
      name: 'Ta',
      ipa: '/tˤ/',
      transliteration: 't',
      examples: [{ word: 'طعام', meaning: 'food', ipa: '/tˤaʕaːm/' }]
    },
    {
      character: 'ظ',
      name: 'Zha',
      ipa: '/ðˤ/',
      transliteration: 'zh',
      examples: [{ word: 'ظهر', meaning: 'back', ipa: '/ðˤahr/' }]
    },
    {
      character: 'ع',
      name: 'Ayn',
      ipa: '/ʕ/',
      transliteration: '',
      examples: [{ word: 'عين', meaning: 'eye', ipa: '/ʕajn/' }]
    },
    {
      character: 'غ',
      name: 'Ghayn',
      ipa: '/ɣ/',
      transliteration: 'gh',
      examples: [{ word: 'غابة', meaning: 'forest', ipa: '/ɣaːba/' }]
    },
    {
      character: 'ف',
      name: 'Fa',
      ipa: '/f/',
      transliteration: 'f',
      examples: [{ word: 'فم', meaning: 'mouth', ipa: '/fam/' }]
    },
    {
      character: 'ق',
      name: 'Qaf',
      ipa: '/q/',
      transliteration: 'q',
      examples: [{ word: 'قلب', meaning: 'heart', ipa: '/qalb/' }]
    },
    {
      character: 'ك',
      name: 'Kaf',
      ipa: '/k/',
      transliteration: 'k',
      examples: [{ word: 'كتاب', meaning: 'book', ipa: '/kitaːb/' }]
    },
    {
      character: 'ل',
      name: 'Lam',
      ipa: '/l/',
      transliteration: 'l',
      examples: [{ word: 'لبن', meaning: 'milk', ipa: '/laban/' }]
    },
    {
      character: 'م',
      name: 'Meem',
      ipa: '/m/',
      transliteration: 'm',
      examples: [{ word: 'ماء', meaning: 'water', ipa: '/maːʔ/' }]
    },
    {
      character: 'ن',
      name: 'Noon',
      ipa: '/n/',
      transliteration: 'n',
      examples: [{ word: 'نار', meaning: 'fire', ipa: '/naːr/' }]
    },
    {
      character: 'ه',
      name: 'Ha',
      ipa: '/h/',
      transliteration: 'h',
      examples: [{ word: 'هواء', meaning: 'air', ipa: '/hawaːʔ/' }]
    },
    {
      character: 'و',
      name: 'Waw',
      ipa: '/w/',
      transliteration: 'w',
      examples: [{ word: 'ورد', meaning: 'rose', ipa: '/ward/' }]
    },
    {
      character: 'ي',
      name: 'Ya',
      ipa: '/j/',
      transliteration: 'y',
      examples: [{ word: 'يد', meaning: 'hand', ipa: '/jad/' }]
    }
  ]
};

// Ottoman Turkish Alphabet
export const ottomanAlphabet: AlphabetData = {
  name: 'Ottoman Turkish',
  script: 'ottoman',
  direction: 'rtl',
  letters: [
    {
      character: 'ا',
      name: 'Elif',
      ipa: '/a/',
      transliteration: 'a',
      examples: [{ word: 'اب', meaning: 'father', ipa: '/ab/' }]
    },
    {
      character: 'ب',
      name: 'Be',
      ipa: '/b/',
      transliteration: 'b',
      examples: [{ word: 'باب', meaning: 'door', ipa: '/bab/' }]
    },
    {
      character: 'پ',
      name: 'Pe',
      ipa: '/p/',
      transliteration: 'p',
      examples: [{ word: 'پاشا', meaning: 'pasha', ipa: '/paʃa/' }]
    },
    {
      character: 'ت',
      name: 'Te',
      ipa: '/t/',
      transliteration: 't',
      examples: [{ word: 'توپ', meaning: 'cannon', ipa: '/top/' }]
    },
    {
      character: 'ث',
      name: 'Se',
      ipa: '/s/',
      transliteration: 's',
      examples: [{ word: 'ثلث', meaning: 'third', ipa: '/süls/' }]
    },
    {
      character: 'ج',
      name: 'Cim',
      ipa: '/dʒ/',
      transliteration: 'c',
      examples: [{ word: 'جام', meaning: 'glass', ipa: '/dʒam/' }]
    },
    {
      character: 'چ',
      name: 'Çim',
      ipa: '/tʃ/',
      transliteration: 'ç',
      examples: [{ word: 'چاي', meaning: 'tea', ipa: '/tʃaj/' }]
    },
    {
      character: 'ح',
      name: 'Ha',
      ipa: '/h/',
      transliteration: 'h',
      examples: [{ word: 'حال', meaning: 'condition', ipa: '/hal/' }]
    },
    {
      character: 'خ',
      name: 'Hı',
      ipa: '/x/',
      transliteration: 'h',
      examples: [{ word: 'خان', meaning: 'khan', ipa: '/xan/' }]
    },
    {
      character: 'د',
      name: 'Dal',
      ipa: '/d/',
      transliteration: 'd',
      examples: [{ word: 'دار', meaning: 'house', ipa: '/dar/' }]
    },
    {
      character: 'ذ',
      name: 'Zel',
      ipa: '/z/',
      transliteration: 'z',
      examples: [{ word: 'ذهب', meaning: 'gold', ipa: '/zeheb/' }]
    },
    {
      character: 'ر',
      name: 'Re',
      ipa: '/r/',
      transliteration: 'r',
      examples: [{ word: 'راه', meaning: 'road', ipa: '/rah/' }]
    },
    {
      character: 'ز',
      name: 'Ze',
      ipa: '/z/',
      transliteration: 'z',
      examples: [{ word: 'زمان', meaning: 'time', ipa: '/zaman/' }]
    },
    {
      character: 'ژ',
      name: 'Že',
      ipa: '/ʒ/',
      transliteration: 'j',
      examples: [{ word: 'ژاندارما', meaning: 'gendarme', ipa: '/ʒandarma/' }]
    },
    {
      character: 'س',
      name: 'Sin',
      ipa: '/s/',
      transliteration: 's',
      examples: [{ word: 'ساعت', meaning: 'hour', ipa: '/saat/' }]
    },
    {
      character: 'ش',
      name: 'Şin',
      ipa: '/ʃ/',
      transliteration: 'ş',
      examples: [{ word: 'شهر', meaning: 'city', ipa: '/ʃehr/' }]
    },
    {
      character: 'ص',
      name: 'Sad',
      ipa: '/s/',
      transliteration: 's',
      examples: [{ word: 'صو', meaning: 'water', ipa: '/su/' }]
    },
    {
      character: 'ض',
      name: 'Dad',
      ipa: '/d/',
      transliteration: 'd',
      examples: [{ word: 'ضرب', meaning: 'strike', ipa: '/darb/' }]
    },
    {
      character: 'ط',
      name: 'Tı',
      ipa: '/t/',
      transliteration: 't',
      examples: [{ word: 'طاش', meaning: 'stone', ipa: '/taʃ/' }]
    },
    {
      character: 'ظ',
      name: 'Zı',
      ipa: '/z/',
      transliteration: 'z',
      examples: [{ word: 'ظلم', meaning: 'darkness', ipa: '/zulum/' }]
    },
    {
      character: 'ع',
      name: 'Ayın',
      ipa: '/ʕ/',
      transliteration: '',
      examples: [{ word: 'عسكر', meaning: 'soldier', ipa: '/asker/' }]
    },
    {
      character: 'غ',
      name: 'Gayın',
      ipa: '/ɣ/',
      transliteration: 'g',
      examples: [{ word: 'غازي', meaning: 'veteran', ipa: '/ɣazi/' }]
    },
    {
      character: 'ف',
      name: 'Fe',
      ipa: '/f/',
      transliteration: 'f',
      examples: [{ word: 'فيل', meaning: 'elephant', ipa: '/fil/' }]
    },
    {
      character: 'ق',
      name: 'Kaf',
      ipa: '/k/',
      transliteration: 'k',
      examples: [{ word: 'قار', meaning: 'snow', ipa: '/kar/' }]
    },
    {
      character: 'ک',
      name: 'Kef',
      ipa: '/k/',
      transliteration: 'k',
      examples: [{ word: 'کتاب', meaning: 'book', ipa: '/kitab/' }]
    },
    {
      character: 'گ',
      name: 'Gef',
      ipa: '/ɡ/',
      transliteration: 'g',
      examples: [{ word: 'گل', meaning: 'flower', ipa: '/gül/' }]
    },
    {
      character: 'نگ',
      name: 'Nef-Gef',
      ipa: '/ŋ/',
      transliteration: 'ng',
      examples: [{ word: 'رنگ', meaning: 'color', ipa: '/reŋk/' }]
    },
    {
      character: 'ل',
      name: 'Lam',
      ipa: '/l/',
      transliteration: 'l',
      examples: [{ word: 'لاله', meaning: 'tulip', ipa: '/lale/' }]
    },
    {
      character: 'م',
      name: 'Mim',
      ipa: '/m/',
      transliteration: 'm',
      examples: [{ word: 'ماه', meaning: 'month', ipa: '/mah/' }]
    },
    {
      character: 'ن',
      name: 'Nun',
      ipa: '/n/',
      transliteration: 'n',
      examples: [{ word: 'نان', meaning: 'bread', ipa: '/nan/' }]
    },
    {
      character: 'و',
      name: 'Vav',
      ipa: '/v/',
      transliteration: 'v',
      examples: [{ word: 'وقت', meaning: 'time', ipa: '/vakit/' }]
    },
    {
      character: 'ه',
      name: 'He',
      ipa: '/h/',
      transliteration: 'h',
      examples: [{ word: 'هوا', meaning: 'air', ipa: '/hava/' }]
    },
    {
      character: 'لا',
      name: 'Lamelif',
      ipa: '/la/',
      transliteration: 'la',
      examples: [{ word: 'لازم', meaning: 'necessary', ipa: '/lazım/' }]
    },
    {
      character: 'ي',
      name: 'Ye',
      ipa: '/j/',
      transliteration: 'y',
      examples: [{ word: 'يز', meaning: 'summer', ipa: '/jaz/' }]
    }
  ]
};

// Old Turkic (Göktürkçe) Alphabet
export const oldTurkicAlphabet: AlphabetData = {
  name: 'Old Turkic',
  script: 'old-turkic',
  direction: 'rtl',
  letters: [
    {
      character: '𐰀',
      name: 'A',
      ipa: '/a/',
      transliteration: 'a',
      examples: [{ word: '𐰀𐰯', meaning: 'water', ipa: '/ap/' }]
    },
    {
      character: '𐰁',
      name: 'Aε',
      ipa: '/æ/',
      transliteration: 'ä',
      examples: [{ word: '𐰁𐰼', meaning: 'man', ipa: '/ær/' }]
    },
    {
      character: '𐰂',
      name: 'B',
      ipa: '/b/',
      transliteration: 'b',
      examples: [{ word: '𐰂𐰃𐰠𐰏', meaning: 'knowledge', ipa: '/bilig/' }]
    },
    {
      character: '𐰃',
      name: 'I',
      ipa: '/i/',
      transliteration: 'i',
      examples: [{ word: '𐰃𐰠', meaning: 'country', ipa: '/il/' }]
    },
    {
      character: '𐰄',
      name: 'Iε',
      ipa: '/ɨ/',
      transliteration: 'ï',
      examples: [{ word: '𐰄𐰡', meaning: 'river', ipa: '/ɨδ/' }]
    },
    {
      character: '𐰅',
      name: 'O',
      ipa: '/o/',
      transliteration: 'o',
      examples: [{ word: '𐰅𐰍', meaning: 'arrow', ipa: '/oq/' }]
    },
    {
      character: '𐰆',
      name: 'U',
      ipa: '/u/',
      transliteration: 'u',
      examples: [{ word: '𐰆𐰞', meaning: 'son', ipa: '/ul/' }]
    },
    {
      character: '𐰇',
      name: 'Öε',
      ipa: '/ø/',
      transliteration: 'ö',
      examples: [{ word: '𐰇𐰔', meaning: 'self', ipa: '/øz/' }]
    },
    {
      character: '𐰈',
      name: 'Üε',
      ipa: '/y/',
      transliteration: 'ü',
      examples: [{ word: '𐰈𐰲', meaning: 'three', ipa: '/yʧ/' }]
    },
    {
      character: '𐰉',
      name: 'Bε',
      ipa: '/b/',
      transliteration: 'b',
      examples: [{ word: '𐰉𐰏', meaning: 'lord', ipa: '/bæg/' }]
    },
    {
      character: '𐰊',
      name: 'T',
      ipa: '/t/',
      transliteration: 't',
      examples: [{ word: '𐰊𐰭𐰼𐰃', meaning: 'god', ipa: '/tæŋri/' }]
    },
    {
      character: '𐰋',
      name: 'Tε',
      ipa: '/t/',
      transliteration: 't',
      examples: [{ word: '𐰋𐰤', meaning: 'night', ipa: '/tyn/' }]
    },
    {
      character: '𐰌',
      name: 'D',
      ipa: '/d/',
      transliteration: 'd',
      examples: [{ word: '𐰌𐰀', meaning: 'mountain', ipa: '/da/' }]
    },
    {
      character: '𐰍',
      name: 'Q',
      ipa: '/q/',
      transliteration: 'q',
      examples: [{ word: '𐰍𐰆𐰞', meaning: 'servant', ipa: '/qul/' }]
    },
    {
      character: '𐰎',
      name: 'Qε',
      ipa: '/q/',
      transliteration: 'q',
      examples: [{ word: '𐰎𐰃𐰤', meaning: 'day', ipa: '/kyn/' }]
    },
    {
      character: '𐰏',
      name: 'G',
      ipa: '/ɡ/',
      transliteration: 'g',
      examples: [{ word: '𐰏𐰇𐰚', meaning: 'sky', ipa: '/gøk/' }]
    },
    {
      character: '𐰐',
      name: 'Gε',
      ipa: '/ɡ/',
      transliteration: 'g',
      examples: [{ word: '𐰐𐰇𐰤', meaning: 'sun', ipa: '/gyn/' }]
    },
    {
      character: '𐰑',
      name: 'L',
      ipa: '/l/',
      transliteration: 'l',
      examples: [{ word: '𐰑𐰅𐰤', meaning: 'people', ipa: '/lun/' }]
    },
    {
      character: '𐰒',
      name: 'K',
      ipa: '/k/',
      transliteration: 'k',
      examples: [{ word: '𐰒𐰃𐰾𐰃', meaning: 'person', ipa: '/kisi/' }]
    },
    {
      character: '𐰓',
      name: 'Kε',
      ipa: '/k/',
      transliteration: 'k',
      examples: [{ word: '𐰓𐰇𐰤', meaning: 'power', ipa: '/kyn/' }]
    },
    {
      character: '𐰔',
      name: 'Z',
      ipa: '/z/',
      transliteration: 'z',
      examples: [{ word: '𐰔𐰃', meaning: 'earth', ipa: '/jer/' }]
    },
    {
      character: '𐰕',
      name: 'M',
      ipa: '/m/',
      transliteration: 'm',
      examples: [{ word: '𐰕𐰤', meaning: 'I', ipa: '/mæn/' }]
    },
    {
      character: '𐰖',
      name: 'N',
      ipa: '/n/',
      transliteration: 'n',
      examples: [{ word: '𐰖𐰀', meaning: 'what', ipa: '/næ/' }]
    },
    {
      character: '𐰗',
      name: 'Nε',
      ipa: '/n/',
      transliteration: 'n',
      examples: [{ word: '𐰗𐰃', meaning: 'how', ipa: '/nε/' }]
    },
    {
      character: '𐰘',
      name: 'Y',
      ipa: '/j/',
      transliteration: 'y',
      examples: [{ word: '𐰘𐰃𐰠', meaning: 'year', ipa: '/jil/' }]
    },
    {
      character: '𐰙',
      name: 'Yε',
      ipa: '/j/',
      transliteration: 'y',
      examples: [{ word: '𐰙𐰃𐰤', meaning: 'new', ipa: '/jεŋi/' }]
    },
    {
      character: '𐰚',
      name: 'R',
      ipa: '/r/',
      transliteration: 'r',
      examples: [{ word: '𐰚𐰃𐰤', meaning: 'gold', ipa: '/altun/' }]
    },
    {
      character: '𐰛',
      name: 'Rε',
      ipa: '/r/',
      transliteration: 'r',
      examples: [{ word: '𐰛𐰃', meaning: 'free', ipa: '/iri/' }]
    },
    {
      character: '𐰜',
      name: 'S',
      ipa: '/s/',
      transliteration: 's',
      examples: [{ word: '𐰜𐰆', meaning: 'water', ipa: '/sub/' }]
    },
    {
      character: '𐰝',
      name: 'Sε',
      ipa: '/s/',
      transliteration: 's',
      examples: [{ word: '𐰝𐰤', meaning: 'you', ipa: '/sæn/' }]
    },
    {
      character: '𐰞',
      name: 'Š',
      ipa: '/ʃ/',
      transliteration: 'š',
      examples: [{ word: '𐰞𐰑', meaning: 'fame', ipa: '/ʃad/' }]
    },
    {
      character: '𐰟',
      name: 'Šε',
      ipa: '/ʃ/',
      transliteration: 'š',
      examples: [{ word: '𐰟𐰤', meaning: 'city', ipa: '/ʃææhir/' }]
    },
    {
      character: '𐰠',
      name: 'P',
      ipa: '/p/',
      transliteration: 'p',
      examples: [{ word: '𐰠𐰃', meaning: 'this', ipa: '/bu/' }]
    },
    {
      character: '𐰡',
      name: 'Č',
      ipa: '/ʧ/',
      transliteration: 'č',
      examples: [{ word: '𐰡𐰆𐰞', meaning: 'desert', ipa: '/ʧøl/' }]
    },
    {
      character: '𐰢',
      name: 'Čε',
      ipa: '/ʧ/',
      transliteration: 'č',
      examples: [{ word: '𐰢𐰃𐰤', meaning: 'true', ipa: '/ʧin/' }]
    },
    {
      character: '𐰣',
      name: 'Nγ',
      ipa: '/ŋ/',
      transliteration: 'ng',
      examples: [{ word: '𐰣𐰃', meaning: 'sound', ipa: '/jaŋ/' }]
    },
    {
      character: '𐰤',
      name: 'Nt',
      ipa: '/nt/',
      transliteration: 'nt',
      examples: [{ word: '𐰃𐰤𐰤', meaning: 'belief', ipa: '/inanʧ/' }]
    },
    {
      character: '𐰥',
      name: 'Ny',
      ipa: '/nj/',
      transliteration: 'ny',
      examples: [{ word: '𐰥𐰀', meaning: 'grandmother', ipa: '/aba/' }]
    },
    {
      character: '𐰦',
      name: 'Lt',
      ipa: '/lt/',
      transliteration: 'lt',
      examples: [{ word: '𐰦𐰆𐰣', meaning: 'gold', ipa: '/altun/' }]
    }
  ]
};

// Export all alphabets
export const allAlphabets = {
  cyrillic: cyrillicAlphabet,
  arabic: arabicAlphabet,
  ottoman: ottomanAlphabet,
  'old-turkic': oldTurkicAlphabet
};

// Type definition for alphabet scripts
export const alphabetScripts = ['cyrillic', 'arabic', 'ottoman', 'old-turkic'] as const;
export type AlphabetScript = typeof alphabetScripts[number];