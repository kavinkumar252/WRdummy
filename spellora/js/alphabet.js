/* ============================================================
   Spellora — English Alphabet (A–Z) Sounds & Examples
   ============================================================ */

const SPELLORA_ALPHABET = [
  {
    letter: 'A', lower: 'a', type: 'vowel', ipa: '/eɪ/', phoneticName: 'ay',
    soundGuide: 'Short /æ/ as in apple · Long /eɪ/ as in acorn',
    spokenText: 'A. As in apple, acorn, and anchor.',
    tip: 'Often doubles in -ar endings or stays silent in vowel teams like “read” and “head”.',
    examples: [
      { word: 'apple', phonetic: '/ˈæp.əl/', sound: 'Short /æ/' },
      { word: 'acorn', phonetic: '/ˈeɪ.kɔːrn/', sound: 'Long /eɪ/' },
      { word: 'academic', phonetic: '/ˌæk.əˈdem.ɪk/', sound: 'Short /æ/' }
    ]
  },
  {
    letter: 'B', lower: 'b', type: 'consonant', ipa: '/biː/', phoneticName: 'bee',
    soundGuide: 'Voiced /b/ as in book · Silent in -mb endings',
    spokenText: 'B. As in book, balloon, and subtle.',
    tip: 'Silent after M at the end of words (climb, thumb) and before T (debt, subtle).',
    examples: [
      { word: 'book', phonetic: '/bʊk/', sound: 'Clear /b/' },
      { word: 'balloon', phonetic: '/bəˈluːn/', sound: 'Clear /b/' },
      { word: 'subtle', phonetic: '/ˈsʌt.əl/', sound: 'Silent B' }
    ]
  },
  {
    letter: 'C', lower: 'c', type: 'consonant', ipa: '/siː/', phoneticName: 'see',
    soundGuide: 'Hard /k/ before a, o, u · Soft /s/ before e, i, y',
    spokenText: 'C. As in calendar, city, and cycle.',
    tip: 'Changes from hard /k/ to soft /s/ right before E, I, or Y (receive, circus, cycle).',
    examples: [
      { word: 'calendar', phonetic: '/ˈkæl.ən.dər/', sound: 'Hard /k/' },
      { word: 'city', phonetic: '/ˈsɪt.i/', sound: 'Soft /s/' },
      { word: 'cycle', phonetic: '/ˈsaɪ.kəl/', sound: 'Both /s/ & /k/' }
    ]
  },
  {
    letter: 'D', lower: 'd', type: 'consonant', ipa: '/diː/', phoneticName: 'dee',
    soundGuide: 'Voiced /d/ as in define · Silent in bridge/wedge',
    spokenText: 'D. As in define, dictionary, and bridge.',
    tip: 'Past-tense -ed sounds like /t/, /d/, or /ɪd/ depending on the final consonant before it.',
    examples: [
      { word: 'define', phonetic: '/dɪˈfaɪn/', sound: 'Clear /d/' },
      { word: 'discipline', phonetic: '/ˈdɪs.ə.plɪn/', sound: 'Clear /d/' },
      { word: 'knowledge', phonetic: '/ˈnɑː.lɪdʒ/', sound: 'Silent D' }
    ]
  },
  {
    letter: 'E', lower: 'e', type: 'vowel', ipa: '/iː/', phoneticName: 'ee',
    soundGuide: 'Short /ɛ/ as in essay · Long /iː/ as in equal',
    spokenText: 'E. As in essay, equal, and silent E in time.',
    tip: 'The most frequent letter in English — a final silent E often makes the earlier vowel long.',
    examples: [
      { word: 'essay', phonetic: '/ˈes.eɪ/', sound: 'Short /ɛ/' },
      { word: 'equal', phonetic: '/ˈiː.kwəl/', sound: 'Long /iː/' },
      { word: 'cemetery', phonetic: '/ˈsem.ə.ter.i/', sound: 'All Es' }
    ]
  },
  {
    letter: 'F', lower: 'f', type: 'consonant', ipa: '/ɛf/', phoneticName: 'ef',
    soundGuide: 'Unvoiced /f/ as in focus · Shares sound with PH',
    spokenText: 'F. As in focus, foreign, and effort.',
    tip: 'Greek-origin words often spell the /f/ sound using PH (phenomenon, philosophy).',
    examples: [
      { word: 'focus', phonetic: '/ˈfoʊ.kəs/', sound: 'Clear /f/' },
      { word: 'foreign', phonetic: '/ˈfɔːr.ən/', sound: 'Clear /f/' },
      { word: 'effort', phonetic: '/ˈef.ərt/', sound: 'Double F' }
    ]
  },
  {
    letter: 'G', lower: 'g', type: 'consonant', ipa: '/dʒiː/', phoneticName: 'jee',
    soundGuide: 'Hard /ɡ/ before a, o, u · Soft /dʒ/ before e, i, y',
    spokenText: 'G. As in grammar, generous, and sign.',
    tip: 'Usually silent before N at the start or end of words (gnome, resign, foreign).',
    examples: [
      { word: 'grammar', phonetic: '/ˈɡræm.ər/', sound: 'Hard /ɡ/' },
      { word: 'generous', phonetic: '/ˈdʒen.ər.əs/', sound: 'Soft /dʒ/' },
      { word: 'resign', phonetic: '/rɪˈzaɪn/', sound: 'Silent G' }
    ]
  },
  {
    letter: 'H', lower: 'h', type: 'consonant', ipa: '/eɪtʃ/', phoneticName: 'aitch',
    soundGuide: 'Breathy /h/ as in habit · Silent in hour & honor',
    spokenText: 'H. As in habit, hierarchy, and heirloom.',
    tip: 'Silent in several French-origin words (hour, honest, heir) and right after R in “rhythm”.',
    examples: [
      { word: 'habit', phonetic: '/ˈhæb.ɪt/', sound: 'Clear /h/' },
      { word: 'hierarchy', phonetic: '/ˈhaɪ.ə.rɑːr.ki/', sound: 'Clear /h/' },
      { word: 'heirloom', phonetic: '/ˈer.luːm/', sound: 'Silent H' }
    ]
  },
  {
    letter: 'I', lower: 'i', type: 'vowel', ipa: '/aɪ/', phoneticName: 'eye',
    soundGuide: 'Short /ɪ/ as in index · Long /aɪ/ as in idea',
    spokenText: 'I. As in index, idea, and receive.',
    tip: 'Remember “I before E, except after C” — though exceptions like “foreign” and “weird” exist.',
    examples: [
      { word: 'index', phonetic: '/ˈɪn.deks/', sound: 'Short /ɪ/' },
      { word: 'idea', phonetic: '/aɪˈdɪə/', sound: 'Long /aɪ/' },
      { word: 'achieve', phonetic: '/əˈtʃiːv/', sound: 'I before E' }
    ]
  },
  {
    letter: 'J', lower: 'j', type: 'consonant', ipa: '/dʒeɪ/', phoneticName: 'jay',
    soundGuide: 'Voiced /dʒ/ as in journey and journal',
    spokenText: 'J. As in journey, journal, and judge.',
    tip: 'Native English words almost never end in J — they use -ge or -dge instead (edge, badge).',
    examples: [
      { word: 'journey', phonetic: '/ˈdʒɝː.ni/', sound: 'Clear /dʒ/' },
      { word: 'journal', phonetic: '/ˈdʒɝː.nəl/', sound: 'Clear /dʒ/' },
      { word: 'judgment', phonetic: '/ˈdʒʌdʒ.mənt/', sound: 'Clear /dʒ/' }
    ]
  },
  {
    letter: 'K', lower: 'k', type: 'consonant', ipa: '/keɪ/', phoneticName: 'kay',
    soundGuide: 'Unvoiced /k/ as in key · Silent before N',
    spokenText: 'K. As in key, kernel, and knowledge.',
    tip: 'Always silent before N at the start of English words (knee, knife, knight, knowledge).',
    examples: [
      { word: 'kernel', phonetic: '/ˈkɝː.nəl/', sound: 'Clear /k/' },
      { word: 'keynote', phonetic: '/ˈkiː.noʊt/', sound: 'Clear /k/' },
      { word: 'knight', phonetic: '/naɪt/', sound: 'Silent K' }
    ]
  },
  {
    letter: 'L', lower: 'l', type: 'consonant', ipa: '/ɛl/', phoneticName: 'el',
    soundGuide: 'Liquid /l/ as in library · Often silent in -lk/-lm',
    spokenText: 'L. As in library, language, and calm.',
    tip: 'Often silent before K, M, or D in common words (walk, talk, calm, would, could).',
    examples: [
      { word: 'library', phonetic: '/ˈlaɪ.brer.i/', sound: 'Clear /l/' },
      { word: 'language', phonetic: '/ˈlæŋ.ɡwɪdʒ/', sound: 'Clear /l/' },
      { word: 'parallel', phonetic: '/ˈper.ə.lel/', sound: 'Double L' }
    ]
  },
  {
    letter: 'M', lower: 'm', type: 'consonant', ipa: '/ɛm/', phoneticName: 'em',
    soundGuide: 'Nasal /m/ as in method · Silent before N in mnemonic',
    spokenText: 'M. As in method, memory, and mnemonic.',
    tip: 'Very rarely silent — the famous exam word “mnemonic” hides a silent M before N.',
    examples: [
      { word: 'method', phonetic: '/ˈmeθ.əd/', sound: 'Clear /m/' },
      { word: 'memory', phonetic: '/ˈmem.ər.i/', sound: 'Clear /m/' },
      { word: 'mnemonic', phonetic: '/nɪˈmɑː.nɪk/', sound: 'Silent M' }
    ]
  },
  {
    letter: 'N', lower: 'n', type: 'consonant', ipa: '/ɛn/', phoneticName: 'en',
    soundGuide: 'Nasal /n/ as in notebook · Silent after M in autumn',
    spokenText: 'N. As in notebook, neighbor, and autumn.',
    tip: 'Silent after M at the end of “autumn” and “column”, yet pronounced in “autumnal”.',
    examples: [
      { word: 'notebook', phonetic: '/ˈnoʊt.bʊk/', sound: 'Clear /n/' },
      { word: 'neighbor', phonetic: '/ˈneɪ.bər/', sound: 'Clear /n/' },
      { word: 'autumn', phonetic: '/ˈɔː.təm/', sound: 'Silent N' }
    ]
  },
  {
    letter: 'O', lower: 'o', type: 'vowel', ipa: '/oʊ/', phoneticName: 'oh',
    soundGuide: 'Short /ɑː/ as in object · Long /oʊ/ as in ocean',
    spokenText: 'O. As in object, ocean, and opinion.',
    tip: 'In unstressed syllables, O often relaxes to a soft schwa /ə/ — listen with Slow 0.6× mode.',
    examples: [
      { word: 'object', phonetic: '/ˈɑːb.dʒekt/', sound: 'Short /ɑː/' },
      { word: 'ocean', phonetic: '/ˈoʊ.ʃən/', sound: 'Long /oʊ/' },
      { word: 'opinion', phonetic: '/əˈpɪn.jən/', sound: 'Soft /ə/' }
    ]
  },
  {
    letter: 'P', lower: 'p', type: 'consonant', ipa: '/piː/', phoneticName: 'pee',
    soundGuide: 'Plosive /p/ as in promise · Silent before S, N, T',
    spokenText: 'P. As in promise, parallel, and psychology.',
    tip: 'Silent in Greek clusters ps-, pn-, and pt- (psychology, pneumonia, receipt).',
    examples: [
      { word: 'promise', phonetic: '/ˈprɑː.mɪs/', sound: 'Clear /p/' },
      { word: 'pharaoh', phonetic: '/ˈfer.oʊ/', sound: 'PH as /f/' },
      { word: 'psychology', phonetic: '/saɪˈkɑː.lə.dʒi/', sound: 'Silent P' }
    ]
  },
  {
    letter: 'Q', lower: 'q', type: 'consonant', ipa: '/kjuː/', phoneticName: 'cue',
    soundGuide: 'Combined /kw/ in QU as in quiz and question',
    spokenText: 'Q. As in quiz, question, and bouquet.',
    tip: 'Almost always paired with U in English; French loanwords like “bouquet” pronounce QU as /k/.',
    examples: [
      { word: 'quiz', phonetic: '/kwɪz/', sound: 'QU as /kw/' },
      { word: 'question', phonetic: '/ˈkwes.tʃən/', sound: 'QU as /kw/' },
      { word: 'bouquet', phonetic: '/boʊˈkeɪ/', sound: 'QU as /k/' }
    ]
  },
  {
    letter: 'R', lower: 'r', type: 'consonant', ipa: '/ɑːr/', phoneticName: 'ar',
    soundGuide: 'Liquid /r/ as in recall · Colors vowels in -er/-ar/-or',
    spokenText: 'R. As in recall, rhetoric, and curriculum.',
    tip: 'Pay close attention to -ar vs -er vs -or endings (calendar, grammar, debtor) since they sound alike.',
    examples: [
      { word: 'recall', phonetic: '/rɪˈkɔːl/', sound: 'Clear /r/' },
      { word: 'rhetoric', phonetic: '/ˈret.ər.ɪk/', sound: 'RH cluster' },
      { word: 'curriculum', phonetic: '/kəˈrɪk.jə.ləm/', sound: 'Double R' }
    ]
  },
  {
    letter: 'S', lower: 's', type: 'consonant', ipa: '/ɛs/', phoneticName: 'es',
    soundGuide: 'Unvoiced /s/ as in study · Voiced /z/ in reason',
    spokenText: 'S. As in study, reason, and island.',
    tip: 'Double S is a frequent exam trap — remember “necessary” (1 C, 2 Ss) and “possession” (two SS pairs).',
    examples: [
      { word: 'study', phonetic: '/ˈstʌd.i/', sound: 'Unvoiced /s/' },
      { word: 'reason', phonetic: '/ˈriː.zən/', sound: 'Voiced /z/' },
      { word: 'island', phonetic: '/ˈaɪ.lənd/', sound: 'Silent S' }
    ]
  },
  {
    letter: 'T', lower: 't', type: 'consonant', ipa: '/tiː/', phoneticName: 'tee',
    soundGuide: 'Plosive /t/ as in thesis · Silent in mortgage & listen',
    spokenText: 'T. As in thesis, subtle, and mortgage.',
    tip: 'Often silent in -sten, -stle, and French endings (listen, castle, ballet, bouquet).',
    examples: [
      { word: 'thesis', phonetic: '/ˈθiː.sɪs/', sound: 'TH as /θ/' },
      { word: 'listen', phonetic: '/ˈlɪs.ən/', sound: 'Silent T' },
      { word: 'mortgage', phonetic: '/ˈmɔːr.ɡɪdʒ/', sound: 'Silent T' }
    ]
  },
  {
    letter: 'U', lower: 'u', type: 'vowel', ipa: '/juː/', phoneticName: 'you',
    soundGuide: 'Short /ʌ/ as in under · Long /juː/ as in unit',
    spokenText: 'U. As in under, unit, and ubiquitous.',
    tip: 'Often sits silently after G to keep it hard before E or I (guide, guest, guarantee).',
    examples: [
      { word: 'under', phonetic: '/ˈʌn.dər/', sound: 'Short /ʌ/' },
      { word: 'unit', phonetic: '/ˈjuː.nɪt/', sound: 'Long /juː/' },
      { word: 'guarantee', phonetic: '/ˌɡer.ənˈtiː/', sound: 'GU helper' }
    ]
  },
  {
    letter: 'V', lower: 'v', type: 'consonant', ipa: '/viː/', phoneticName: 'vee',
    soundGuide: 'Voiced /v/ as in verb and vocabulary',
    spokenText: 'V. As in verb, vocabulary, and vivid.',
    tip: 'English words rarely end with a bare V — add a silent E (give, live, achieve, receive).',
    examples: [
      { word: 'verb', phonetic: '/vɝːb/', sound: 'Clear /v/' },
      { word: 'vivid', phonetic: '/ˈvɪv.ɪd/', sound: 'Clear /v/' },
      { word: 'achieve', phonetic: '/əˈtʃiːv/', sound: 'Ends in -ve' }
    ]
  },
  {
    letter: 'W', lower: 'w', type: 'consonant', ipa: '/ˈdʌb.əl.juː/', phoneticName: 'double-u',
    soundGuide: 'Glide /w/ as in weather · Silent before R',
    spokenText: 'W. As in weather, wisdom, and write.',
    tip: 'Always silent before R at the beginning of a word (write, wrong, wrist, wrap).',
    examples: [
      { word: 'weather', phonetic: '/ˈweð.ər/', sound: 'Clear /w/' },
      { word: 'wisdom', phonetic: '/ˈwɪz.dəm/', sound: 'Clear /w/' },
      { word: 'write', phonetic: '/raɪt/', sound: 'Silent W' }
    ]
  },
  {
    letter: 'X', lower: 'x', type: 'consonant', ipa: '/ɛks/', phoneticName: 'eks',
    soundGuide: 'Usually /ks/ as in exam or /z/ at the start',
    spokenText: 'X. As in exact, syntax, and xylophone.',
    tip: 'Pronounced /ks/ in “text”, /ɡz/ in “example”, and like /z/ at the start of Greek words (xylophone).',
    examples: [
      { word: 'syntax', phonetic: '/ˈsɪn.tæks/', sound: 'Sound /ks/' },
      { word: 'example', phonetic: '/ɪɡˈzæm.pəl/', sound: 'Sound /ɡz/' },
      { word: 'quixotic', phonetic: '/kwɪkˈsɑː.tɪk/', sound: 'Sound /ks/' }
    ]
  },
  {
    letter: 'Y', lower: 'y', type: 'consonant', ipa: '/waɪ/', phoneticName: 'why',
    soundGuide: 'Consonant /j/ in year · Vowel /ɪ/ or /aɪ/ in rhythm & try',
    spokenText: 'Y. As in year, rhythm, and labyrinth.',
    tip: 'Acts as a vowel whenever no A, E, I, O, U is present — as in “rhythm”, “myth”, and “try”.',
    examples: [
      { word: 'year', phonetic: '/jɪr/', sound: 'Consonant /j/' },
      { word: 'rhythm', phonetic: '/ˈrɪð.əm/', sound: 'Vowel /ɪ/' },
      { word: 'labyrinth', phonetic: '/ˈlæb.ə.rɪnθ/', sound: 'Vowel /ɪ/' }
    ]
  },
  {
    letter: 'Z', lower: 'z', type: 'consonant', ipa: '/ziː/', phoneticName: 'zee / zed',
    soundGuide: 'Buzzed /z/ as in zenith, zero, and puzzle',
    spokenText: 'Z. As in zero, zenith, and analyze.',
    tip: 'US English uses “zee” and prefers -ize endings (analyze), while UK uses “zed” and -ise (analyse).',
    examples: [
      { word: 'zero', phonetic: '/ˈzɪr.oʊ/', sound: 'Clear /z/' },
      { word: 'zenith', phonetic: '/ˈziː.nɪθ/', sound: 'Clear /z/' },
      { word: 'puzzle', phonetic: '/ˈpʌz.əl/', sound: 'Double Z' }
    ]
  }
];
