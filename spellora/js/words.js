/* ============================================================
   Spellora — Curated Exam & Academic Word Bank (135 words)
   ============================================================ */

const SPELLORA_DECKS = [
  {
    id: 'level-beginner',
    group: 'level',
    level: 'Easy',
    name: 'Beginner',
    glyph: '1',
    color: '#15803D',
    bg: 'rgba(21, 128, 61, 0.12)',
    description: 'Essential everyday & foundational words'
  },
  {
    id: 'level-intermediate',
    group: 'level',
    level: 'Medium',
    name: 'Intermediate',
    glyph: '2',
    color: '#B45309',
    bg: 'rgba(180, 83, 9, 0.12)',
    description: 'Academic & commonly tricky spellings'
  },
  {
    id: 'level-advanced',
    group: 'level',
    level: 'Hard',
    name: 'Advanced',
    glyph: '3',
    color: '#7C3AED',
    bg: 'rgba(124, 58, 237, 0.12)',
    description: 'High-stakes exam & competition words'
  },
  {
    id: 'demons',
    group: 'topic',
    name: 'Common Demons',
    glyph: '!',
    color: '#3B4CCA',
    bg: 'rgba(59, 76, 202, 0.12)',
    description: 'Most frequently misspelled exam words'
  },
  {
    id: 'academic',
    name: 'Academic Core',
    glyph: 'A',
    color: '#0F766E',
    bg: 'rgba(15, 118, 110, 0.12)',
    description: 'IELTS, essay & research vocabulary'
  },
  {
    id: 'silent',
    name: 'Silent Letters',
    glyph: 'S',
    color: '#7C3AED',
    bg: 'rgba(124, 58, 237, 0.12)',
    description: 'Unpronounced consonant traps'
  },
  {
    id: 'doubles',
    name: 'Double Letters',
    glyph: '2×',
    color: '#B45309',
    bg: 'rgba(180, 83, 9, 0.12)',
    description: 'Single vs. double consonant pairs'
  },
  {
    id: 'loanwords',
    name: 'Loanwords',
    glyph: 'L',
    color: '#BE123C',
    bg: 'rgba(190, 18, 60, 0.12)',
    description: 'French, Greek & Latin borrowings'
  },
  {
    id: 'advanced',
    name: 'SAT / GRE Elite',
    glyph: '★',
    color: '#1D4ED8',
    bg: 'rgba(29, 78, 216, 0.12)',
    description: 'High-register spelling bee words'
  }
];

const SPELLORA_WORDS = [
  // ---------- COMMON DEMONS (15) ----------
  {
    id: 'accommodate', deck: 'demons', word: 'accommodate', phonetic: '/əˈkɑː.mə.deɪt/', pos: 'verb', difficulty: 'Hard',
    definition: 'To provide lodging, space, or adapt to someone’s needs.',
    sentence: 'The new lecture hall can _____ over four hundred students.',
    tip: 'Double C and double M — it’s big enough to hold two Cs and two Ms.'
  },
  {
    id: 'occurrence', deck: 'demons', word: 'occurrence', phonetic: '/əˈkɝː.əns/', pos: 'noun', difficulty: 'Hard',
    definition: 'An incident, event, or something that happens.',
    sentence: 'Power outages became a rare _____ after the grid upgrade.',
    tip: 'Double C, double R, and ends in -ence (just like “recurrence”).'
  },
  {
    id: 'maintenance', deck: 'demons', word: 'maintenance', phonetic: '/ˈmeɪn.tən.əns/', pos: 'noun', difficulty: 'Medium',
    definition: 'The process of preserving or keeping something in good condition.',
    sentence: 'Regular _____ keeps laboratory instruments calibrated accurately.',
    tip: 'Notice it changes “maintain” to “main-ten-ance” — no “ai” in the middle.'
  },
  {
    id: 'embarrass', deck: 'demons', word: 'embarrass', phonetic: '/ɪmˈber.əs/', pos: 'verb', difficulty: 'Hard',
    definition: 'To cause someone to feel awkward, self-conscious, or ashamed.',
    sentence: 'He did not intend to _____ his colleague during the debate.',
    tip: 'Double R and double S: “Really Red and Super Shy.”'
  },
  {
    id: 'separate', deck: 'demons', word: 'separate', phonetic: '/ˈsep.ər.ət/', pos: 'adjective', difficulty: 'Medium',
    definition: 'Forming a unit apart; not joined or connected.',
    sentence: 'Store the two chemical samples in _____ sealed containers.',
    tip: 'There is “a rat” hiding in sep-a-rat-e.'
  },
  {
    id: 'definitely', deck: 'demons', word: 'definitely', phonetic: '/ˈdef.ə.nət.li/', pos: 'adverb', difficulty: 'Medium',
    definition: 'Without doubt; clearly and certainly.',
    sentence: 'She will _____ submit the thesis before Friday’s deadline.',
    tip: 'Built from “finite”: de-FINITE-ly (never with an “a”).'
  },
  {
    id: 'receive', deck: 'demons', word: 'receive', phonetic: '/rɪˈsiːv/', pos: 'verb', difficulty: 'Easy',
    definition: 'To be given, presented with, or paid something.',
    sentence: 'Applicants will _____ confirmation by email within three days.',
    tip: 'I before E, except after C — re-C-E-I-ve.'
  },
  {
    id: 'necessary', deck: 'demons', word: 'necessary', phonetic: '/ˈnes.ə.ser.i/', pos: 'adjective', difficulty: 'Medium',
    definition: 'Needed to be done, achieved, or present; essential.',
    sentence: 'Bring all _____ identification documents to the exam center.',
    tip: 'One Collar, two Sleeves: one C and two Ss.'
  },
  {
    id: 'privilege', deck: 'demons', word: 'privilege', phonetic: '/ˈprɪv.ə.lɪdʒ/', pos: 'noun', difficulty: 'Hard',
    definition: 'A special right or advantage granted to a person or group.',
    sentence: 'It was a _____ to study under such a respected historian.',
    tip: 'No D anywhere! Ends in -lege (from Latin “legis”, law).'
  },
  {
    id: 'conscience', deck: 'demons', word: 'conscience', phonetic: '/ˈkɑːn.ʃəns/', pos: 'noun', difficulty: 'Hard',
    definition: 'An inner sense of what is morally right and wrong.',
    sentence: 'His _____ prevented him from signing the misleading report.',
    tip: 'Split it as con + SCIENCE.'
  },
  {
    id: 'millennium', deck: 'demons', word: 'millennium', phonetic: '/mɪˈlen.i.əm/', pos: 'noun', difficulty: 'Hard',
    definition: 'A period of one thousand years.',
    sentence: 'Artifacts from the previous _____ were discovered beneath the courtyard.',
    tip: 'Double L and double N: 1,000 years deserves two Ls and two Ns.'
  },
  {
    id: 'questionnaire', deck: 'demons', word: 'questionnaire', phonetic: '/ˌkwes.tʃəˈner/', pos: 'noun', difficulty: 'Hard',
    definition: 'A set of written questions used for a survey or study.',
    sentence: 'Participants completed an anonymous _____ after the workshop.',
    tip: 'Question + naire: keep the double N before -aire.'
  },
  {
    id: 'harassment', deck: 'demons', word: 'harassment', phonetic: '/həˈræs.mənt/', pos: 'noun', difficulty: 'Hard',
    definition: 'Aggressive pressure, intimidation, or repeated unwanted behavior.',
    sentence: 'The university enforces a strict policy against workplace _____.',
    tip: 'Only ONE R, then double S (unlike “embarrass”).'
  },
  {
    id: 'bureaucracy', deck: 'demons', word: 'bureaucracy', phonetic: '/bjʊˈrɑː.krə.si/', pos: 'noun', difficulty: 'Hard',
    definition: 'A system of administration marked by complex rules and procedures.',
    sentence: 'Endless _____ delayed funding for the community clinic.',
    tip: 'Starts with the French word “bureau” (b-u-r-e-a-u) + cracy.'
  },
  {
    id: 'rhythm', deck: 'demons', word: 'rhythm', phonetic: '/ˈrɪð.əm/', pos: 'noun', difficulty: 'Medium',
    definition: 'A strong, regular repeated pattern of movement or sound.',
    sentence: 'The violinist struggled to maintain a steady _____ during the rapid passage.',
    tip: 'Rhythm Helps Your Two Hips Move! Zero A/E/I/O/U vowels.'
  },

  // ---------- ACADEMIC CORE (15) ----------
  {
    id: 'curriculum', deck: 'academic', word: 'curriculum', phonetic: '/kəˈrɪk.jə.ləm/', pos: 'noun', difficulty: 'Medium',
    definition: 'The subjects comprising a course of study in a school or university.',
    sentence: 'The revised _____ places greater emphasis on data literacy.',
    tip: 'Double R in the middle, single L before -um.'
  },
  {
    id: 'phenomenon', deck: 'academic', word: 'phenomenon', phonetic: '/fəˈnɑː.mə.nɑːn/', pos: 'noun', difficulty: 'Hard',
    definition: 'An observable fact, event, or situation, especially a remarkable one.',
    sentence: 'Bioluminescence is a natural _____ common in deep-sea organisms.',
    tip: 'Singular ends in -on (phenomen-ON); plural is “phenomena”.'
  },
  {
    id: 'hypothesis', deck: 'academic', word: 'hypothesis', phonetic: '/haɪˈpɑː.θə.sɪs/', pos: 'noun', difficulty: 'Medium',
    definition: 'A proposed explanation made as a starting point for investigation.',
    sentence: 'The experiment was designed to test our central _____.',
    tip: 'hypo- (under) + thesis (theory). Plural is “hypotheses”.'
  },
  {
    id: 'bibliography', deck: 'academic', word: 'bibliography', phonetic: '/ˌbɪb.liˈɑː.ɡrə.fi/', pos: 'noun', difficulty: 'Medium',
    definition: 'A list of books and sources referenced in a scholarly work.',
    sentence: 'Every citation in the essay must appear in the final _____.',
    tip: 'biblio- (book) + graphy (writing). Watch the -i-o- order.'
  },
  {
    id: 'methodology', deck: 'academic', word: 'methodology', phonetic: '/ˌmeθ.əˈdɑː.lə.dʒi/', pos: 'noun', difficulty: 'Medium',
    definition: 'A system of methods used in a particular field of study.',
    sentence: 'Reviewers praised the clarity of the team’s research _____.',
    tip: 'method + o + logy — three clean building blocks.'
  },
  {
    id: 'analysis', deck: 'academic', word: 'analysis', phonetic: '/əˈnæl.ə.sɪs/', pos: 'noun', difficulty: 'Easy',
    definition: 'Detailed examination of the elements or structure of something.',
    sentence: 'Statistical _____ revealed a clear link between sleep and recall.',
    tip: 'Ends in -ysis (not -isis); think “analyse / analyze”.'
  },
  {
    id: 'criterion', deck: 'academic', word: 'criterion', phonetic: '/kraɪˈtɪr.i.ən/', pos: 'noun', difficulty: 'Medium',
    definition: 'A principle or standard by which something may be judged.',
    sentence: 'Originality was the most important _____ for the award.',
    tip: 'Singular is crite-R-I-on; plural is “criteria”.'
  },
  {
    id: 'ambiguous', deck: 'academic', word: 'ambiguous', phonetic: '/æmˈbɪɡ.ju.əs/', pos: 'adjective', difficulty: 'Medium',
    definition: 'Open to more than one interpretation; not having one clear meaning.',
    sentence: 'The survey question was _____ and confused several respondents.',
    tip: 'ambi- (both) + guous. Don’t drop the U before -ous.'
  },
  {
    id: 'consensus', deck: 'academic', word: 'consensus', phonetic: '/kənˈsen.səs/', pos: 'noun', difficulty: 'Hard',
    definition: 'General agreement among a group of people.',
    sentence: 'After hours of discussion, the committee reached a _____.',
    tip: 'Ends in -sus (NOT -cus or -ces): con-SEN-sus — no C after N.'
  },
  {
    id: 'empirical', deck: 'academic', word: 'empirical', phonetic: '/ɪmˈpɪr.ɪ.kəl/', pos: 'adjective', difficulty: 'Medium',
    definition: 'Based on observation or experiment rather than pure theory.',
    sentence: 'Their conclusion lacked sufficient _____ evidence.',
    tip: 'Starts with EM- (like “empire”), not IM-.'
  },
  {
    id: 'parliament', deck: 'academic', word: 'parliament', phonetic: '/ˈpɑːr.lə.mənt/', pos: 'noun', difficulty: 'Hard',
    definition: 'A legislative body of government in many countries.',
    sentence: 'Members of _____ debated the climate bill late into the night.',
    tip: 'Notice the silent I: par-LIA-ment (think “liar” inside parliament).'
  },
  {
    id: 'simultaneous', deck: 'academic', word: 'simultaneous', phonetic: '/ˌsaɪ.məlˈteɪ.ni.əs/', pos: 'adjective', difficulty: 'Hard',
    definition: 'Occurring, operating, or done at the exact same time.',
    sentence: 'The conference offered _____ translation in five languages.',
    tip: 'Ends in -aneous: simul-TAN-e-ous.'
  },
  {
    id: 'acquisition', deck: 'academic', word: 'acquisition', phonetic: '/ˌæk.wəˈzɪʃ.ən/', pos: 'noun', difficulty: 'Hard',
    definition: 'The act of gaining or obtaining a skill, asset, or object.',
    sentence: 'Early language _____ shapes how children process grammar.',
    tip: 'Don’t forget the C before Q: ac-QUI-sition.'
  },
  {
    id: 'deteriorate', deck: 'academic', word: 'deteriorate', phonetic: '/dɪˈtɪr.i.ə.reɪt/', pos: 'verb', difficulty: 'Hard',
    definition: 'To become progressively worse over time.',
    sentence: 'Without funding, air quality in the district may _____.',
    tip: 'de-TE-ri-o-rate — count the vowel cluster -i-o- in the middle.'
  },
  {
    id: 'hierarchy', deck: 'academic', word: 'hierarchy', phonetic: '/ˈhaɪ.ə.rɑːr.ki/', pos: 'noun', difficulty: 'Hard',
    definition: 'A system ranking people or things one above another.',
    sentence: 'Flat teams reduce the rigid _____ found in older corporations.',
    tip: 'I before E: h-I-E-r-a-r-c-h-y (think “higher arch”).'
  },

  // ---------- SILENT LETTERS (15) ----------
  {
    id: 'subtle', deck: 'silent', word: 'subtle', phonetic: '/ˈsʌt.əl/', pos: 'adjective', difficulty: 'Easy',
    definition: 'So delicate or precise as to be difficult to notice or describe.',
    sentence: 'There is a _____ difference between the two legal clauses.',
    tip: 'The B is silent — link it to “sub-” as in underlying.'
  },
  {
    id: 'knighthood', deck: 'silent', word: 'knighthood', phonetic: '/ˈnaɪt.hʊd/', pos: 'noun', difficulty: 'Medium',
    definition: 'The rank, title, or dignity of a knight.',
    sentence: 'The scientist received a _____ for decades of public service.',
    tip: 'Silent K and silent GH — “night” wears armor with a K.'
  },
  {
    id: 'psychology', deck: 'silent', word: 'psychology', phonetic: '/saɪˈkɑː.lə.dʒi/', pos: 'noun', difficulty: 'Medium',
    definition: 'The scientific study of the human mind and behavior.',
    sentence: 'Cognitive _____ examines how memory and attention interact.',
    tip: 'Silent P before S: Greek “psyche” (mind) + logy.'
  },
  {
    id: 'mnemonic', deck: 'silent', word: 'mnemonic', phonetic: '/nɪˈmɑː.nɪk/', pos: 'noun', difficulty: 'Hard',
    definition: 'A memory aid such as a pattern of letters, phrase, or association.',
    sentence: 'A short _____ helps students recall the order of the planets.',
    tip: 'Silent M before N — think of “memory” starting with M.'
  },
  {
    id: 'pneumonia', deck: 'silent', word: 'pneumonia', phonetic: '/nuːˈmoʊ.njə/', pos: 'noun', difficulty: 'Hard',
    definition: 'An infection that inflames the air sacs in one or both lungs.',
    sentence: 'Early antibiotics drastically lowered mortality from _____.',
    tip: 'Silent P before N (Greek “pneuma” means breath/lung).'
  },
  {
    id: 'rhetoric', deck: 'silent', word: 'rhetoric', phonetic: '/ˈret.ər.ɪk/', pos: 'noun', difficulty: 'Hard',
    definition: 'The art of effective or persuasive speaking or writing.',
    sentence: 'Classical _____ teaches how ethos, pathos, and logos persuade.',
    tip: 'Silent H right after R: R-H-e-t-o-r-i-c (just like “rhythm”).'
  },
  {
    id: 'resign', deck: 'silent', word: 'resign', phonetic: '/rɪˈzaɪn/', pos: 'verb', difficulty: 'Easy',
    definition: 'To voluntarily leave a job or position.',
    sentence: 'The treasurer chose to _____ after the audit was released.',
    tip: 'Silent G — you “sign” your resignation letter.'
  },
  {
    id: 'autumnal', deck: 'silent', word: 'autumnal', phonetic: '/ɔːˈtʌm.nəl/', pos: 'adjective', difficulty: 'Medium',
    definition: 'Relating to or characteristic of autumn.',
    sentence: 'Crisp _____ air arrived unusually early in September.',
    tip: 'Unlike “autumn”, you actually pronounce the N in “autumnal”!'
  },
  {
    id: 'debtor', deck: 'silent', word: 'debtor', phonetic: '/ˈdet.ər/', pos: 'noun', difficulty: 'Easy',
    definition: 'A person, company, or country that owes money.',
    sentence: 'The agreement allows the _____ to repay the loan over five years.',
    tip: 'Silent B from Latin “debitum” — think of “debit”.'
  },
  {
    id: 'indict', deck: 'silent', word: 'indict', phonetic: '/ɪnˈdaɪt/', pos: 'verb', difficulty: 'Hard',
    definition: 'To formally accuse of or charge with a serious crime.',
    sentence: 'A grand jury voted to _____ three former executives.',
    tip: 'Spelled in-DICT (silent C), pronounced “in-dite”.'
  },
  {
    id: 'pseudonym', deck: 'silent', word: 'pseudonym', phonetic: '/ˈsuː.də.nɪm/', pos: 'noun', difficulty: 'Hard',
    definition: 'A fictitious name, especially one used by an author.',
    sentence: 'Mary Ann Evans published her novels under the _____ George Eliot.',
    tip: 'pseudo- (false, silent P) + nym (name).'
  },
  {
    id: 'colonel', deck: 'silent', word: 'colonel', phonetic: '/ˈkɝː.nəl/', pos: 'noun', difficulty: 'Hard',
    definition: 'A senior military officer ranking above a lieutenant colonel.',
    sentence: 'The retired _____ addressed cadets on leadership ethics.',
    tip: 'Sounded like “kernel”, spelled colo-NEL (single L in the middle).'
  },
  {
    id: 'silhouette', deck: 'silent', word: 'silhouette', phonetic: '/ˌsɪl.uˈet/', pos: 'noun', difficulty: 'Hard',
    definition: 'A dark shape or outline visible against a lighter background.',
    sentence: 'Dusk cast a sharp _____ of the cathedral against the sky.',
    tip: 'Silent H after L, then -ou- and double T before -e.'
  },
  {
    id: 'heirloom', deck: 'silent', word: 'heirloom', phonetic: '/ˈer.luːm/', pos: 'noun', difficulty: 'Medium',
    definition: 'A valuable object handed down within a family for generations.',
    sentence: 'The silver pocket watch is a cherished family _____.',
    tip: 'Silent H in “heir” (pronounced like “air”) + loom.'
  },
  {
    id: 'mortgage', deck: 'silent', word: 'mortgage', phonetic: '/ˈmɔːr.ɡɪdʒ/', pos: 'noun', difficulty: 'Medium',
    definition: 'A legal loan agreement used to buy property.',
    sentence: 'Rising interest rates increased monthly _____ payments.',
    tip: 'Silent T in the middle: mort- (French for death) + gage.'
  },

  // ---------- DOUBLE LETTERS (15) ----------
  {
    id: 'committee', deck: 'doubles', word: 'committee', phonetic: '/kəˈmɪt.i/', pos: 'noun', difficulty: 'Hard',
    definition: 'A group of people appointed for a specific task or function.',
    sentence: 'The ethics _____ approved the clinical trial protocol.',
    tip: 'Three double letters in a row: double M, double T, double E.'
  },
  {
    id: 'millisecond', deck: 'doubles', word: 'millisecond', phonetic: '/ˈmɪl.ə.sek.ənd/', pos: 'noun', difficulty: 'Medium',
    definition: 'One thousandth of a second.',
    sentence: 'High-frequency trading algorithms react in under a _____.',
    tip: 'milli- (double L) + second.'
  },
  {
    id: 'exaggerate', deck: 'doubles', word: 'exaggerate', phonetic: '/ɪɡˈzædʒ.ə.reɪt/', pos: 'verb', difficulty: 'Hard',
    definition: 'To represent something as larger, better, or worse than it is.',
    sentence: 'Try not to _____ the findings beyond what the data supports.',
    tip: 'Double G, single R: ex-a-GG-e-rate.'
  },
  {
    id: 'aggressive', deck: 'doubles', word: 'aggressive', phonetic: '/əˈɡres.ɪv/', pos: 'adjective', difficulty: 'Medium',
    definition: 'Forceful, hostile, or boldly determined in pursuit of a goal.',
    sentence: 'The startup launched an _____ expansion into regional markets.',
    tip: 'Double G AND double S: a-GG-re-SS-ive.'
  },
  {
    id: 'broccoli', deck: 'doubles', word: 'broccoli', phonetic: '/ˈbrɑː.kə.li/', pos: 'noun', difficulty: 'Medium',
    definition: 'A green vegetable with dense flowering heads.',
    sentence: 'Nutritionists recommend leafy greens and _____ for fiber.',
    tip: 'Double C, single L — opposite of what many guess!'
  },
  {
    id: 'inoculate', deck: 'doubles', word: 'inoculate', phonetic: '/ɪˈnɑː.kjə.leɪt/', pos: 'verb', difficulty: 'Hard',
    definition: 'To treat with a vaccine to produce immunity against disease.',
    sentence: 'Health agencies worked rapidly to _____ vulnerable populations.',
    tip: 'Only ONE N and ONE C: in-ocu-late.'
  },
  {
    id: 'recommend', deck: 'doubles', word: 'recommend', phonetic: '/ˌrek.əˈmend/', pos: 'verb', difficulty: 'Medium',
    definition: 'To put forward as suitable or worthy of approval.',
    sentence: 'Two former professors agreed to _____ her for the fellowship.',
    tip: 'One C, two Ms: re + commend.'
  },
  {
    id: 'parallel', deck: 'doubles', word: 'parallel', phonetic: '/ˈper.ə.lel/', pos: 'adjective', difficulty: 'Medium',
    definition: 'Side by side and having the same distance continuously between them.',
    sentence: 'The two railway lines run _____ for nearly twenty miles.',
    tip: 'The double L in the middle looks like two parallel lines!'
  },
  {
    id: 'possession', deck: 'doubles', word: 'possession', phonetic: '/pəˈzeʃ.ən/', pos: 'noun', difficulty: 'Hard',
    definition: 'The state of having, owning, or controlling something.',
    sentence: 'The team maintained _____ of the ball throughout the final quarter.',
    tip: 'TWO pairs of double Ss: po-SS-e-SS-ion.'
  },
  {
    id: 'succession', deck: 'doubles', word: 'succession', phonetic: '/səkˈseʃ.ən/', pos: 'noun', difficulty: 'Medium',
    definition: 'A number of people or things following one after another.',
    sentence: 'A rapid _____ of storms flooded the coastal highway.',
    tip: 'Double C and double S: su-CC-e-SS-ion.'
  },
  {
    id: 'supersede', deck: 'doubles', word: 'supersede', phonetic: '/ˌsuː.pərˈsiːd/', pos: 'verb', difficulty: 'Hard',
    definition: 'To take the place of someone or something previously in use.',
    sentence: 'The updated guideline will _____ all earlier editions.',
    tip: 'The only common English word ending in -SEDE (not -cede).'
  },
  {
    id: 'balloon', deck: 'doubles', word: 'balloon', phonetic: '/bəˈluːn/', pos: 'noun', difficulty: 'Easy',
    definition: 'A flexible bag inflated with air or a lighter-than-air gas.',
    sentence: 'The weather _____ ascended to record atmospheric readings.',
    tip: 'Two double letters side by side: ba-LL-OO-n.'
  },
  {
    id: 'cemetery', deck: 'doubles', word: 'cemetery', phonetic: '/ˈsem.ə.ter.i/', pos: 'noun', difficulty: 'Medium',
    definition: 'A large burial ground, especially one separate from a church.',
    sentence: 'Historians cataloged inscriptions in the nineteenth-century _____.',
    tip: 'All Es, no As! c-E-m-E-t-E-ry.'
  },
  {
    id: 'desiccate', deck: 'doubles', word: 'desiccate', phonetic: '/ˈdes.ɪ.keɪt/', pos: 'verb', difficulty: 'Hard',
    definition: 'To remove the moisture from something; to dry thoroughly.',
    sentence: 'Prolonged drought began to _____ the wetland basin.',
    tip: 'Single S, double C — the exact opposite of “dessert”.'
  },
  {
    id: 'irresistible', deck: 'doubles', word: 'irresistible', phonetic: '/ˌɪr.ɪˈzɪs.tə.bəl/', pos: 'adjective', difficulty: 'Hard',
    definition: 'Too attractive or powerful to be resisted.',
    sentence: 'The evidence in favor of the theory proved _____.',
    tip: 'Double R (ir- + resist) and ends in -ible, not -able.'
  },

  // ---------- LOANWORDS (15) ----------
  {
    id: 'liaison', deck: 'loanwords', word: 'liaison', phonetic: '/liˈeɪ.zɑːn/', pos: 'noun', difficulty: 'Hard',
    definition: 'Communication or a person who acts as a link between groups.',
    sentence: 'She serves as the official _____ between engineering and policy teams.',
    tip: 'French origin — remember both Is: l-I-a-I-son.'
  },
  {
    id: 'entrepreneur', deck: 'loanwords', word: 'entrepreneur', phonetic: '/ˌɑːn.trə.prəˈnɝː/', pos: 'noun', difficulty: 'Hard',
    definition: 'A person who organizes and runs a business, taking on financial risk.',
    sentence: 'The young _____ pitched a low-cost solar water purifier.',
    tip: 'Entre- (between) + pre- + neur (ends in -eur, French style).'
  },
  {
    id: 'bourgeois', deck: 'loanwords', word: 'bourgeois', phonetic: '/bʊrˈʒwɑː/', pos: 'adjective', difficulty: 'Hard',
    definition: 'Relating to the middle class, often implying conventional materialism.',
    sentence: 'Nineteenth-century novels often critiqued _____ social expectations.',
    tip: 'Split it as bour-geois (b-o-u-r-g-e-o-i-s).'
  },
  {
    id: 'renaissance', deck: 'loanwords', word: 'renaissance', phonetic: '/ˈren.ə.sɑːns/', pos: 'noun', difficulty: 'Hard',
    definition: 'A revival of or renewed interest in art, learning, or culture.',
    sentence: 'Independent bookshops are experiencing a quiet _____ in the city.',
    tip: 're- + nais- + sance (single N, double S).'
  },
  {
    id: 'maneuver', deck: 'loanwords', word: 'maneuver', phonetic: '/məˈnuː.vər/', pos: 'noun', difficulty: 'Hard',
    alternates: ['manoeuvre'],
    definition: 'A movement or series of moves requiring skill and care.',
    sentence: 'The pilot executed a precise _____ despite heavy crosswinds.',
    tip: 'US: man-EU-ver · UK: man-OEU-vre (both accepted when variants are enabled).'
  },
  {
    id: 'chandelier', deck: 'loanwords', word: 'chandelier', phonetic: '/ˌʃæn.dəˈlɪr/', pos: 'noun', difficulty: 'Medium',
    definition: 'A decorative hanging light fixture with branches for bulbs or candles.',
    sentence: 'A crystal _____ illuminated the historic concert hall.',
    tip: 'Think “candle” inside chan-DE-lier (CH sounds like “sh”).'
  },
  {
    id: 'pharaoh', deck: 'loanwords', word: 'pharaoh', phonetic: '/ˈfer.oʊ/', pos: 'noun', difficulty: 'Hard',
    definition: 'A ruler in ancient Egypt.',
    sentence: 'Archaeologists excavated a chamber built for a powerful _____.',
    tip: 'Notice -aoh at the end: A before O, ending with silent H.'
  },
  {
    id: 'catastrophe', deck: 'loanwords', word: 'catastrophe', phonetic: '/kəˈtæs.trə.fi/', pos: 'noun', difficulty: 'Medium',
    definition: 'An event causing great and often sudden damage or suffering.',
    sentence: 'Early warning systems prevented the flood from becoming a _____.',
    tip: 'Greek ending -phe (pronounced “fee”), like “apostrophe”.'
  },
  {
    id: 'eccentric', deck: 'loanwords', word: 'eccentric', phonetic: '/ɪkˈsen.trɪk/', pos: 'adjective', difficulty: 'Medium',
    definition: 'Unconventional and slightly strange in behavior or style.',
    sentence: 'The _____ inventor kept three antique clocks in his studio.',
    tip: 'Double C (ec- + centric, literally “off-center”).'
  },
  {
    id: 'miscellaneous', deck: 'loanwords', word: 'miscellaneous', phonetic: '/ˌmɪs.əˈleɪ.ni.əs/', pos: 'adjective', difficulty: 'Hard',
    definition: 'Of various types or from different sources.',
    sentence: 'Pack _____ cables and adapters inside the zippered pouch.',
    tip: 'mis-CELL-aneous: think of a “cell” inside the middle.'
  },
  {
    id: 'lieutenant', deck: 'loanwords', word: 'lieutenant', phonetic: '/luːˈten.ənt/', pos: 'noun', difficulty: 'Hard',
    definition: 'A deputy or substitute acting for a superior; a military rank.',
    sentence: 'The _____ briefed the platoon before dawn.',
    tip: 'French “lieu” (place) + “tenant” (holder) — placeholder!'
  },
  {
    id: 'sovereign', deck: 'loanwords', word: 'sovereign', phonetic: '/ˈsɑːv.rən/', pos: 'adjective', difficulty: 'Hard',
    definition: 'Possessing supreme or ultimate power; independent.',
    sentence: 'Every _____ nation has authority over its own borders.',
    tip: 'Contains “reign” (ruler): sove-REIGN.'
  },
  {
    id: 'chauffeur', deck: 'loanwords', word: 'chauffeur', phonetic: '/ˈʃoʊ.fər/', pos: 'noun', difficulty: 'Hard',
    definition: 'A person employed to drive a private or hired car.',
    sentence: 'A _____ waited outside the terminal with a handwritten sign.',
    tip: 'Double F and ends in -eur: ch-au-FF-eur.'
  },
  {
    id: 'bouquet', deck: 'loanwords', word: 'bouquet', phonetic: '/boʊˈkeɪ/', pos: 'noun', difficulty: 'Medium',
    definition: 'An attractively arranged bunch of flowers.',
    sentence: 'The guest brought a fresh _____ of white lilies.',
    tip: 'French ending -quet (pronounced “kay”, silent T).'
  },
  {
    id: 'epitome', deck: 'loanwords', word: 'epitome', phonetic: '/ɪˈpɪt.ə.mi/', pos: 'noun', difficulty: 'Medium',
    definition: 'A person or thing that is a perfect example of a quality.',
    sentence: 'Her concise essay is the _____ of clarity and restraint.',
    tip: 'Ends in -ome, pronounced with a final “me” syllable (e-PIT-o-me).'
  },

  // ---------- SAT / GRE ELITE (15) ----------
  {
    id: 'ubiquitous', deck: 'advanced', word: 'ubiquitous', phonetic: '/juːˈbɪk.wə.təs/', pos: 'adjective', difficulty: 'Hard',
    definition: 'Present, appearing, or found everywhere.',
    sentence: 'Smartphones have become _____ across modern classrooms.',
    tip: 'u-bi-QUI-tous — from Latin “ubique” (everywhere).'
  },
  {
    id: 'sycophant', deck: 'advanced', word: 'sycophant', phonetic: '/ˈsɪk.ə.fənt/', pos: 'noun', difficulty: 'Hard',
    definition: 'A person who flatters powerful people to gain advantage.',
    sentence: 'The ruler grew wary of advisors who acted like _____.',
    tip: 'Starts with SY- (Greek), then -co-phant (PH makes the F sound).'
  },
  {
    id: 'magnanimous', deck: 'advanced', word: 'magnanimous', phonetic: '/mæɡˈnæn.ə.məs/', pos: 'adjective', difficulty: 'Hard',
    definition: 'Generous or forgiving, especially toward a rival.',
    sentence: 'In a _____ gesture, the champion congratulated her opponent warmly.',
    tip: 'magn- (great) + anim- (spirit) + -ous.'
  },
  {
    id: 'quixotic', deck: 'advanced', word: 'quixotic', phonetic: '/kwɪkˈsɑː.tɪk/', pos: 'adjective', difficulty: 'Hard',
    definition: 'Exceedingly idealistic, unrealistic, and impractical.',
    sentence: 'Critics dismissed the plan as noble yet hopelessly _____.',
    tip: 'Named after Don Quixote — keep the X right after qui-.'
  },
  {
    id: 'recalcitrant', deck: 'advanced', word: 'recalcitrant', phonetic: '/rɪˈkæl.sə.trənt/', pos: 'adjective', difficulty: 'Hard',
    definition: 'Stubbornly resistant to authority or discipline.',
    sentence: 'The _____ witness refused to answer even routine questions.',
    tip: 're- + cal- + ci- + trant (from Latin for “kicking back”).'
  },
  {
    id: 'perspicacious', deck: 'advanced', word: 'perspicacious', phonetic: '/ˌpɝː.spəˈkeɪ.ʃəs/', pos: 'adjective', difficulty: 'Hard',
    definition: 'Having a ready insight into and clear understanding of things.',
    sentence: 'Her _____ critique caught a subtle flaw everyone else missed.',
    tip: 'per- + spic- (look) + -acious (keep the C before I).'
  },
  {
    id: 'ephemeral', deck: 'advanced', word: 'ephemeral', phonetic: '/ɪˈfem.ər.əl/', pos: 'adjective', difficulty: 'Medium',
    definition: 'Lasting for a very short time.',
    sentence: 'Online trends are often intensely popular yet surprisingly _____.',
    tip: 'e-PHE-me-ral (PH = F, Greek “day-long”).'
  },
  {
    id: 'fastidious', deck: 'advanced', word: 'fastidious', phonetic: '/fæˈstɪd.i.əs/', pos: 'adjective', difficulty: 'Medium',
    definition: 'Very attentive to accuracy, detail, and cleanliness.',
    sentence: 'The archivist kept _____ records of every donated manuscript.',
    tip: 'fas-TID-i-ous: don’t drop the second I before -ous.'
  },
  {
    id: 'garrulous', deck: 'advanced', word: 'garrulous', phonetic: '/ˈɡer.ə.ləs/', pos: 'adjective', difficulty: 'Hard',
    definition: 'Excessively talkative, especially on trivial matters.',
    sentence: 'The usually _____ host fell completely silent during the finale.',
    tip: 'Double R in the middle: ga-RR-u-lous.'
  },
  {
    id: 'labyrinth', deck: 'advanced', word: 'labyrinth', phonetic: '/ˈlæb.ə.rɪnθ/', pos: 'noun', difficulty: 'Medium',
    definition: 'A complicated irregular network of passages or paths.',
    sentence: 'Newcomers easily lost their way in the _____ of campus tunnels.',
    tip: 'Y comes first, then I: la-bY-r-I-nth.'
  },
  {
    id: 'onomatopoeia', deck: 'advanced', word: 'onomatopoeia', phonetic: '/ˌɑː.nəˌmæt.əˈpiː.ə/', pos: 'noun', difficulty: 'Hard',
    definition: 'Formation of a word from a sound associated with what it names.',
    sentence: 'Words like “buzz” and “clatter” are classic examples of _____.',
    tip: 'Break into chunks: ono + mato + po + eia (O-E-I-A at the end).'
  },
  {
    id: 'acquiesce', deck: 'advanced', word: 'acquiesce', phonetic: '/ˌæk.wiˈes/', pos: 'verb', difficulty: 'Hard',
    definition: 'To accept something reluctantly but without protest.',
    sentence: 'Unwilling to prolong the stalemate, the board decided to _____.',
    tip: 'Starts with ACQ- and ends with -ESCE (S-C-E).'
  },
  {
    id: 'sacrilegious', deck: 'advanced', word: 'sacrilegious', phonetic: '/ˌsæk.rəˈlɪdʒ.əs/', pos: 'adjective', difficulty: 'Hard',
    definition: 'Involving or committing disrespect toward something sacred.',
    sentence: 'Local historians called the demolition plan deeply _____.',
    tip: 'NOT from “religious”! It’s sacri-LEG-ious (I before E: -eg-).'
  },
  {
    id: 'vicissitude', deck: 'advanced', word: 'vicissitude', phonetic: '/vɪˈsɪs.ə.tuːd/', pos: 'noun', difficulty: 'Hard',
    definition: 'An unwelcome change of circumstances or fortune.',
    sentence: 'The family endured every _____ of the long economic downturn.',
    tip: 'One C, double S: vi-C-i-SS-itude.'
  },
  {
    id: 'connoisseur', deck: 'advanced', word: 'connoisseur', phonetic: '/ˌkɑː.nəˈsɝː/', pos: 'noun', difficulty: 'Hard',
    definition: 'An expert judge in matters of taste, art, or food.',
    sentence: 'A lifelong _____ of jazz curated the festival lineup.',
    tip: 'Double N, double S, and French ending -eur: co-NN-oi-SS-eur.'
  },

  // ---------- BEGINNER LEVEL (15) ----------
  {
    id: 'believe', deck: 'level-beginner', word: 'believe', phonetic: '/bɪˈliːv/', pos: 'verb', difficulty: 'Easy',
    definition: 'To accept something as true, real, or trustworthy.',
    sentence: 'Many researchers _____ the new method saves hours of testing.',
    tip: 'Never be-LIE-ve a lie — spot the word “lie” inside it.'
  },
  {
    id: 'friend', deck: 'level-beginner', word: 'friend', phonetic: '/frend/', pos: 'noun', difficulty: 'Easy',
    definition: 'A person whom one knows well and shares mutual affection with.',
    sentence: 'My closest _____ helped me prepare flashcards for the quiz.',
    tip: 'A friend stays to the “end”: fri-END.'
  },
  {
    id: 'calendar', deck: 'level-beginner', word: 'calendar', phonetic: '/ˈkæl.ən.dər/', pos: 'noun', difficulty: 'Easy',
    definition: 'A chart or system showing days, weeks, and months of the year.',
    sentence: 'Mark every exam date clearly on your wall _____.',
    tip: 'Ends in -AR (not -ER): cal-en-DAR.'
  },
  {
    id: 'library', deck: 'level-beginner', word: 'library', phonetic: '/ˈlaɪ.brer.i/', pos: 'noun', difficulty: 'Easy',
    definition: 'A building or collection holding books and study resources.',
    sentence: 'We studied quietly inside the university _____ until closing.',
    tip: 'Keep the first R: li-BR-ary (don’t say “liberry”).'
  },
  {
    id: 'february', deck: 'level-beginner', word: 'february', phonetic: '/ˈfeb.ru.er.i/', pos: 'noun', difficulty: 'Easy',
    definition: 'The second month of the year, with 28 or 29 days.',
    sentence: 'Winter scholarships are usually announced in early _____.',
    tip: 'Don’t forget the silent/soft first R: Feb-RU-ary.'
  },
  {
    id: 'bicycle', deck: 'level-beginner', word: 'bicycle', phonetic: '/ˈbaɪ.sə.kəl/', pos: 'noun', difficulty: 'Easy',
    definition: 'A two-wheeled vehicle powered by pedals.',
    sentence: 'She rides her _____ across campus every morning.',
    tip: 'bi- (two) + cycle (wheel): I comes first, then Y.'
  },
  {
    id: 'grammar', deck: 'level-beginner', word: 'grammar', phonetic: '/ˈɡræm.ər/', pos: 'noun', difficulty: 'Easy',
    definition: 'The rules governing how words combine into sentences.',
    sentence: 'Clear _____ makes essays easier to read and grade.',
    tip: 'Ends in -AR (just like “calendar”), with double M.'
  },
  {
    id: 'neighbor', deck: 'level-beginner', word: 'neighbor', phonetic: '/ˈneɪ.bər/', pos: 'noun', difficulty: 'Easy',
    alternates: ['neighbour'],
    definition: 'A person living next door or very close by.',
    sentence: 'Our friendly _____ watered the garden while we traveled.',
    tip: 'Starts with “neigh” (like a horse). US: neighbor · UK: neighbour.'
  },
  {
    id: 'weather', deck: 'level-beginner', word: 'weather', phonetic: '/ˈweð.ər/', pos: 'noun', difficulty: 'Easy',
    definition: 'The atmospheric conditions at a place and time, such as rain or sun.',
    sentence: 'Heavy coastal _____ delayed the morning ferry.',
    tip: 'Think “eat” inside w-EAT-her (unlike “whether”).'
  },
  {
    id: 'knowledge', deck: 'level-beginner', word: 'knowledge', phonetic: '/ˈnɑː.lɪdʒ/', pos: 'noun', difficulty: 'Easy',
    definition: 'Facts, information, and skills acquired through learning or experience.',
    sentence: 'Daily practice steadily builds deep _____ of vocabulary.',
    tip: 'Combine “know” + “ledge” (silent K and silent D).'
  },
  {
    id: 'language', deck: 'level-beginner', word: 'language', phonetic: '/ˈlæŋ.ɡwɪdʒ/', pos: 'noun', difficulty: 'Easy',
    definition: 'A structured system of spoken, signed, or written communication.',
    sentence: 'Learning a second _____ strengthens memory and flexibility.',
    tip: 'Remember the U after G: lan-GUA-ge.'
  },
  {
    id: 'promise', deck: 'level-beginner', word: 'promise', phonetic: '/ˈprɑː.mɪs/', pos: 'noun', difficulty: 'Easy',
    definition: 'A declaration or assurance that one will do something.',
    sentence: 'He kept his _____ to finish the chapter before dinner.',
    tip: 'Single M and single S, ending in silent E: pro-MISE.'
  },
  {
    id: 'journey', deck: 'level-beginner', word: 'journey', phonetic: '/ˈdʒɝː.ni/', pos: 'noun', difficulty: 'Easy',
    definition: 'An act of traveling from one place to another.',
    sentence: 'The overnight train _____ crossed three mountain ranges.',
    tip: 'Starts with “jour” (French for day) + ney.'
  },
  {
    id: 'minute', deck: 'level-beginner', word: 'minute', phonetic: '/ˈmɪn.ɪt/', pos: 'noun', difficulty: 'Easy',
    definition: 'A unit of time equal to sixty seconds.',
    sentence: 'Review each misspelled word for at least one _____.',
    tip: 'Watch the U before -te: min-U-te (also means “tiny”).'
  },
  {
    id: 'because', deck: 'level-beginner', word: 'because', phonetic: '/bɪˈkɑːz/', pos: 'conjunction', difficulty: 'Easy',
    definition: 'For the reason that; since.',
    sentence: 'She passed with honors _____ she practiced steadily all term.',
    tip: 'Big Elephants Can Always Understand Small Elephants!'
  },

  // ---------- INTERMEDIATE LEVEL (15) ----------
  {
    id: 'absence', deck: 'level-intermediate', word: 'absence', phonetic: '/ˈæb.səns/', pos: 'noun', difficulty: 'Medium',
    definition: 'The state of being away from a place or person.',
    sentence: 'His sudden _____ left the team short one presenter.',
    tip: 'Remember the C before the final E: ab-SEN-ce (no double S).'
  },
  {
    id: 'achieve', deck: 'level-intermediate', word: 'achieve', phonetic: '/əˈtʃiːv/', pos: 'verb', difficulty: 'Medium',
    definition: 'To successfully reach a goal through effort or skill.',
    sentence: 'Steady habits help students _____ consistent exam scores.',
    tip: 'I before E: a-ch-I-E-ve.'
  },
  {
    id: 'apparent', deck: 'level-intermediate', word: 'apparent', phonetic: '/əˈper.ənt/', pos: 'adjective', difficulty: 'Medium',
    definition: 'Clearly visible or understood; obvious.',
    sentence: 'It soon became _____ that the draft needed tighter citations.',
    tip: 'Double P, then “ar-ent” (think “a parent” is obvious!).'
  },
  {
    id: 'argument', deck: 'level-intermediate', word: 'argument', phonetic: '/ˈɑːrɡ.jə.mənt/', pos: 'noun', difficulty: 'Medium',
    definition: 'A reasoned case or exchange of diverging viewpoints.',
    sentence: 'The essay presented a persuasive _____ backed by survey data.',
    tip: 'Drop the E from “argue” before adding -ment: argu-ment.'
  },
  {
    id: 'category', deck: 'level-intermediate', word: 'category', phonetic: '/ˈkæt.ə.ɡɔːr.i/', pos: 'noun', difficulty: 'Medium',
    definition: 'A class or division of things sharing particular traits.',
    sentence: 'Sort each tricky word into its proper grammar _____.',
    tip: 'Middle vowel is E: cat-E-gory (never “catagory”).'
  },
  {
    id: 'changeable', deck: 'level-intermediate', word: 'changeable', phonetic: '/ˈtʃeɪn.dʒə.bəl/', pos: 'adjective', difficulty: 'Medium',
    definition: 'Likely to shift or vary frequently.',
    sentence: 'Mountain forecasts are notoriously _____ in spring.',
    tip: 'KEEP the E after G to preserve the soft J sound: change-ABLE.'
  },
  {
    id: 'disappear', deck: 'level-intermediate', word: 'disappear', phonetic: '/ˌdɪs.əˈpɪr/', pos: 'verb', difficulty: 'Medium',
    definition: 'To cease to be visible or gradually vanish.',
    sentence: 'Early morning mist tends to _____ once the sun rises.',
    tip: 'dis- (single S) + appear (double P): dis-a-PP-ear.'
  },
  {
    id: 'discipline', deck: 'level-intermediate', word: 'discipline', phonetic: '/ˈdɪs.ə.plɪn/', pos: 'noun', difficulty: 'Medium',
    definition: 'Consistent self-control, or a branch of academic knowledge.',
    sentence: 'Mastering spelling takes patience and daily _____.',
    tip: 'Contains silent C right after S: dis-CI-pline.'
  },
  {
    id: 'environment', deck: 'level-intermediate', word: 'environment', phonetic: '/ɪnˈvaɪ.rən.mənt/', pos: 'noun', difficulty: 'Medium',
    definition: 'The surroundings or natural world in which organisms live.',
    sentence: 'Policy makers must protect the coastal _____.',
    tip: 'Keep the N before M: env-IRON-ment.'
  },
  {
    id: 'foreign', deck: 'level-intermediate', word: 'foreign', phonetic: '/ˈfɔːr.ən/', pos: 'adjective', difficulty: 'Medium',
    definition: 'Of, from, or relating to another country or language.',
    sentence: 'Reading _____ newspapers introduces unusual loanwords.',
    tip: 'Breaks the I-before-E rule: for-E-I-gn (silent G).'
  },
  {
    id: 'government', deck: 'level-intermediate', word: 'government', phonetic: '/ˈɡʌv.ərn.mənt/', pos: 'noun', difficulty: 'Medium',
    definition: 'The governing body of a nation, state, or community.',
    sentence: 'The local _____ funded new public reading rooms.',
    tip: 'Keep the N from “govern”: gover-N-ment.'
  },
  {
    id: 'guarantee', deck: 'level-intermediate', word: 'guarantee', phonetic: '/ˌɡer.ənˈtiː/', pos: 'noun', difficulty: 'Medium',
    definition: 'A formal promise ensuring quality or a specific outcome.',
    sentence: 'No shortcut offers a _____ of effortless mastery.',
    tip: 'Starts with GUA- and ends in double E: guar-an-tEE.'
  },
  {
    id: 'immediately', deck: 'level-intermediate', word: 'immediately', phonetic: '/ɪˈmiː.di.ət.li/', pos: 'adverb', difficulty: 'Medium',
    definition: 'At once; instantly and without delay.',
    sentence: 'Review the letter comparison _____ after a mistake.',
    tip: 'Double M, then “e-di-ate-ly” — keep the E before -ly.'
  },
  {
    id: 'independent', deck: 'level-intermediate', word: 'independent', phonetic: '/ˌɪn.dɪˈpen.dənt/', pos: 'adjective', difficulty: 'Medium',
    definition: 'Free from outside control; self-reliant.',
    sentence: 'Auditors issued an _____ review of the annual budget.',
    tip: 'All Es at the end — never -ant: in-de-pEnd-Ent.'
  },
  {
    id: 'schedule', deck: 'level-intermediate', word: 'schedule', phonetic: '/ˈskedʒ.uːl/', pos: 'noun', difficulty: 'Medium',
    definition: 'A plan for carrying out a process or list of intended events.',
    sentence: 'Stick to a short ten-minute study _____ every evening.',
    tip: 'Starts with SCH-, followed by -edule.'
  },

  // ---------- ADVANCED LEVEL (15) ----------
  {
    id: 'acquaintance', deck: 'level-advanced', word: 'acquaintance', phonetic: '/əˈkweɪn.təns/', pos: 'noun', difficulty: 'Hard',
    definition: 'Someone known slightly, not yet a close friend.',
    sentence: 'She greeted a former _____ across the conference hall.',
    tip: 'Starts with ACQ-, then “uaint” + “ance”.'
  },
  {
    id: 'amateur', deck: 'level-advanced', word: 'amateur', phonetic: '/ˈæm.ə.tʃər/', pos: 'noun', difficulty: 'Hard',
    definition: 'A person pursuing an activity as a hobby rather than a profession.',
    sentence: 'The _____ astronomer photographed the lunar eclipse from her roof.',
    tip: 'French ending -eur (not -ure): ama-tEUR.'
  },
  {
    id: 'camaraderie', deck: 'level-advanced', word: 'camaraderie', phonetic: '/ˌkɑː.məˈrɑː.dər.i/', pos: 'noun', difficulty: 'Hard',
    definition: 'Mutual trust and friendship among people who spend time together.',
    sentence: 'Months of rehearsals built genuine _____ across the orchestra.',
    tip: 'Three As in a row: c-A-m-A-r-A-derie (ends in -ie).'
  },
  {
    id: 'camouflage', deck: 'level-advanced', word: 'camouflage', phonetic: '/ˈkæm.ə.flɑːʒ/', pos: 'noun', difficulty: 'Hard',
    definition: 'Coloring or disguise helping something blend into its surroundings.',
    sentence: 'The owl’s speckled feathers serve as natural _____.',
    tip: 'Watch the middle -ou-: cam-OU-flage.'
  },
  {
    id: 'capricious', deck: 'level-advanced', word: 'capricious', phonetic: '/kəˈprɪʃ.əs/', pos: 'adjective', difficulty: 'Hard',
    definition: 'Given to sudden and unaccountable changes of mood or behavior.',
    sentence: 'Sailors prepared cautiously for _____ autumn winds.',
    tip: 'capri- + cious (C before I makes the “sh” sound).'
  },
  {
    id: 'chrysanthemum', deck: 'level-advanced', word: 'chrysanthemum', phonetic: '/krɪˈsæn.θə.məm/', pos: 'noun', difficulty: 'Hard',
    definition: 'A bright flowering plant of the daisy family, common in autumn.',
    sentence: 'A potted yellow _____ brightened the library desk.',
    tip: 'chrys- (Greek for gold, with Y) + an- + the- + mum.'
  },
  {
    id: 'deleterious', deck: 'level-advanced', word: 'deleterious', phonetic: '/ˌdel.əˈtɪr.i.əs/', pos: 'adjective', difficulty: 'Hard',
    definition: 'Causing harm or damage, often gradually.',
    sentence: 'Chronic sleep deprivation has _____ effects on concentration.',
    tip: 'de-LE-te-rious: remember “delete” at the start.'
  },
  {
    id: 'effervescent', deck: 'level-advanced', word: 'effervescent', phonetic: '/ˌef.ərˈves.ənt/', pos: 'adjective', difficulty: 'Hard',
    definition: 'Giving off bubbles; vivacious and enthusiastic.',
    sentence: 'Her _____ energy lifted the entire seminar room.',
    tip: 'Double F, and -scent at the end: e-FF-erve-SC-ent.'
  },
  {
    id: 'fluorescent', deck: 'level-advanced', word: 'fluorescent', phonetic: '/flʊˈres.ənt/', pos: 'adjective', difficulty: 'Hard',
    definition: 'Emitting bright light when stimulated by radiation or electricity.',
    sentence: 'Cold _____ tubes hummed overhead in the laboratory.',
    tip: 'UO (not OU, NOT flour!): fl-UO-re-SC-ent.'
  },
  {
    id: 'hemorrhage', deck: 'level-advanced', word: 'hemorrhage', phonetic: '/ˈhem.ər.ɪdʒ/', pos: 'noun', difficulty: 'Hard',
    alternates: ['haemorrhage'],
    definition: 'Heavy or uncontrolled bleeding, or a severe sudden loss.',
    sentence: 'Quick intervention stopped the sudden _____ in time.',
    tip: 'Double R followed by silent H: hemo-RRH-age (UK: haemo-).'
  },
  {
    id: 'idiosyncrasy', deck: 'level-advanced', word: 'idiosyncrasy', phonetic: '/ˌɪd.i.oʊˈsɪŋ.krə.si/', pos: 'noun', difficulty: 'Hard',
    definition: 'A distinctive or quirky habit peculiar to an individual.',
    sentence: 'Writing outlines in green ink was her harmless _____.',
    tip: 'Ends in -asy (NOT -acy!): idio-syn-cr-ASY.'
  },
  {
    id: 'insouciant', deck: 'level-advanced', word: 'insouciant', phonetic: '/ɪnˈsuː.si.ənt/', pos: 'adjective', difficulty: 'Hard',
    definition: 'Showing a casual lack of concern; carefree.',
    sentence: 'With an _____ shrug, he moved past the unexpected delay.',
    tip: 'French origin: in- + sou- + ci- + ant.'
  },
  {
    id: 'mischievous', deck: 'level-advanced', word: 'mischievous', phonetic: '/ˈmɪs.tʃə.vəs/', pos: 'adjective', difficulty: 'Hard',
    definition: 'Playfully causing minor trouble or teasing.',
    sentence: 'A _____ grin hinted that she knew the puzzle answer.',
    tip: 'NO I after V! mis-chie-VOUS (only 3 syllables).'
  },
  {
    id: 'surveillance', deck: 'level-advanced', word: 'surveillance', phonetic: '/sərˈveɪ.ləns/', pos: 'noun', difficulty: 'Hard',
    definition: 'Close observation, especially of a suspected person or area.',
    sentence: 'Airport security relies on continuous camera _____.',
    tip: 'sur- + VEIL + double L + ance (I before E in “veil” is reversed: E-I!).'
  },
  {
    id: 'verisimilitude', deck: 'level-advanced', word: 'verisimilitude', phonetic: '/ˌver.ə.səˈmɪl.ə.tuːd/', pos: 'noun', difficulty: 'Hard',
    definition: 'The appearance or quality of being true or real.',
    sentence: 'Historical details gave the novel remarkable _____.',
    tip: 'veri- (truth) + simil- (similar) + itude.'
  }
];
