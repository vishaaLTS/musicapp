/* ═══════════════════════════════════════════════════════════════
   SwaraSadhana — Curriculum Data
   All 6 modules with lessons, exercises, quizzes, notation
   ═══════════════════════════════════════════════════════════════ */

window.CURRICULUM = [
  // ────────────────────────────────────────────────────────────
  // MODULE 0: Foundation — Sarali Varisai
  // ────────────────────────────────────────────────────────────
  {
    id: 'module-0',
    title: 'Foundation',
    titleTamil: 'அடிப்படை',
    subtitle: 'Sarali Varisai & Basic Swaras',
    icon: '🌱',
    accentFrom: '#FF6B00',
    accentTo: '#FF8C3B',
    duration: '~2 months',
    description: 'Begin your Carnatic journey by mastering the seven basic swaras, sarali varisai exercises, and Adi tala. Build a solid foundation of pitch and rhythm.',
    skills: ['7 Swaras (Sa Ri Ga Ma Pa Da Ni)', 'Sarali Varisai (14 exercises)', 'Janta Varisai (9 exercises)', 'Dattu Varisai', 'Adi Tala basics', 'Shruti & Pitch'],
    lessons: [
      {
        id: 'l0-0',
        title: 'The Seven Swaras',
        titleTamil: 'ஏழு சுரங்கள்',
        type: 'theory',
        duration: '15 min',
        xp: 30,
        content: {
          intro: 'Carnatic music is built on seven fundamental notes called <strong>Saptaswaras</strong> (ஏழு சுரங்கள்). These are the building blocks of all ragas and compositions.',
          sections: [
            {
              heading: 'The Seven Swaras',
              body: 'The seven swaras are: <strong>Sa, Ri, Ga, Ma, Pa, Da, Ni</strong> — short for Shadja, Rishabha, Gandhara, Madhyama, Panchama, Dhaivata, Nishada. Together they form the sapta swara scale.',
              visual: 'swaras_table'
            },
            {
              heading: 'Shruti (Pitch)',
              body: 'Shruti refers to the fundamental pitch or tonic note. In Carnatic music, the <strong>Sa</strong> (Shadja) is fixed for each performer based on their voice range. The most common shrutis for voice are C, C#, D, D#, E, F.',
            },
            {
              heading: 'Octaves (Sthayi)',
              body: 'Notes exist in three octaves: <strong>Mandra sthayi</strong> (lower, marked with a dot below), <strong>Madhya sthayi</strong> (middle, no mark), and <strong>Tara sthayi</strong> (upper, marked with a dot above).',
            },
          ],
          notation: {
            label: 'Sa Ri Ga Ma Pa Da Ni Ṡ',
            swaras: ['S','R','G','M','P','D','N','Ṡ'],
            lyrics: ['Sa','Ri','Ga','Ma','Pa','Da','Ni','Sa'],
          },
          quiz: [
            { q: 'How many fundamental swaras are there in Carnatic music?', opts: ['5','6','7','8'], ans: 2, explanation: 'There are 7 swaras: Sa, Ri, Ga, Ma, Pa, Da, Ni' },
            { q: 'What is the meaning of "Shruti" in Carnatic music?', opts: ['Rhythm','Pitch / Tonic note','Speed','Composition'], ans: 1, explanation: 'Shruti refers to the fundamental pitch or tonic (Sa) chosen by the performer.' },
            { q: 'What is the "Tara sthayi"?', opts: ['Lower octave','Middle octave','Upper octave','A type of raga'], ans: 2, explanation: 'Tara sthayi is the upper octave, marked with a dot above the note.' },
          ]
        }
      },
      {
        id: 'l0-1',
        title: 'Sarali Varisai — Set 1',
        titleTamil: 'சரளி வரிசை',
        type: 'practice',
        duration: '20 min',
        xp: 40,
        content: {
          intro: 'Sarali Varisai are the first systematic exercises in Carnatic music. They develop pitch accuracy, voice control, and familiarity with the scale. Practice each pattern slowly, then at medium tempo.',
          sections: [
            {
              heading: 'Exercise 1 — Ascending Scale',
              body: 'Sing the basic ascending scale from Sa to Ni and back. Focus on each note being pure and clear.',
            },
            {
              heading: 'Three Speeds (Kala)',
              body: 'Each exercise is practiced at <strong>Vilamba kalam</strong> (slow), <strong>Madhya kalam</strong> (medium), and <strong>Durita kalam</strong> (fast). Begin with slow pace and only advance when each note is accurate.',
            },
          ],
          notation: {
            label: 'Sarali Varisai 1 — Ascending',
            swaras: ['S','R','G','M','P','D','N','Ṡ','Ṡ','N','D','P','M','G','R','S'],
            lyrics: ['1','2','3','4','5','6','7','8','8','7','6','5','4','3','2','1'],
          },
          notation2: {
            label: 'Sarali Varisai 2',
            swaras: ['S','S','R','R','G','G','M','M','P','P','D','D','N','N','Ṡ','Ṡ'],
            lyrics: ['1','1','2','2','3','3','4','4','5','5','6','6','7','7','8','8'],
          },
          practiceNote: 'Use the Pitch Trainer to check your accuracy while singing these exercises.',
          quiz: [
            { q: 'What does "Vilamba kalam" mean?', opts: ['Fast speed','Medium speed','Slow speed','Very fast'], ans: 2, explanation: 'Vilamba kalam means slow speed — the first of three speeds in Carnatic practice.' },
            { q: 'How many sets of Sarali Varisai are there in traditional curriculum?', opts: ['7','14','9','21'], ans: 1, explanation: 'Traditional Carnatic curriculum includes 14 Sarali Varisai exercises.' },
            { q: 'Which note is "Madhyama" in solfège?', opts: ['Sa (1)','Ri (2)','Ma (4)','Pa (5)'], ans: 2, explanation: 'Ma is the fourth note (Madhyama).' },
          ]
        }
      },
      {
        id: 'l0-2',
        title: 'Janta Varisai',
        titleTamil: 'ஜந்த வரிசை',
        type: 'practice',
        duration: '20 min',
        xp: 40,
        content: {
          intro: 'Janta Varisai (literally "pair exercises") involve singing each note twice in succession. These develop control and evenness of tone across the scale.',
          sections: [
            { heading: 'Double Notes', body: 'Each swara is sung twice: SS RR GG MM PP DD NN ṠṠ. This builds muscle memory and tone consistency.' },
            { heading: 'Voice Control', body: 'Keep both repetitions of each note at exactly the same pitch. The challenge is to not slide between notes.' },
          ],
          notation: {
            label: 'Janta Varisai 1',
            swaras: ['S','S','R','R','G','G','M','M','P','P','D','D','N','N','Ṡ','Ṡ'],
            lyrics: ['Jñ','a','na','mu','le','na','ra','ga','da','ya','ra','du','ta','ga','na','da'],
          },
          practiceNote: 'Use a tanpura drone in the pitch trainer while practicing.',
          quiz: [
            { q: 'What is special about Janta Varisai?', opts: ['Each note sung once','Each note sung twice','Skipping notes','Fast tempo only'], ans: 1, explanation: 'In Janta Varisai, each swara is sung twice in succession.' },
            { q: 'What does "Janta" mean in Telugu?', opts: ['One','Pair/Two','Three','Speed'], ans: 1, explanation: 'Janta means pair — each note appears in pairs.' },
          ]
        }
      },
      {
        id: 'l0-3',
        title: 'Dattu Varisai — Leaping Notes',
        titleTamil: 'தட்டு வரிசை',
        type: 'practice',
        duration: '25 min',
        xp: 50,
        content: {
          intro: 'Dattu Varisai involves leaping over notes — skipping alternating notes. This develops intervallic awareness and agility.',
          sections: [
            { heading: 'Skipping Pattern', body: 'Pattern: S G R M G P M D P N D Ṡ — notice we skip every alternate note going up.' },
            { heading: 'Descending', body: 'Come back down: Ṡ N D P M G R S — descending in stepwise motion.' },
          ],
          notation: {
            label: 'Dattu Varisai 1',
            swaras: ['S','G','R','M','G','P','M','D','P','N','D','Ṡ'],
            lyrics: ['1','3','2','4','3','5','4','6','5','7','6','8'],
          },
          quiz: [
            { q: 'In Dattu Varisai, notes are sung in what pattern?', opts: ['Sequential','Skipping every alternate','Random','Descending only'], ans: 1, explanation: 'Dattu (leap) varisai skips alternate notes, creating intervals.' },
          ]
        }
      },
      {
        id: 'l0-4',
        title: 'Adi Tala — Rhythm Foundation',
        titleTamil: 'ஆதி தாளம்',
        type: 'theory',
        duration: '20 min',
        xp: 35,
        content: {
          intro: 'Tala is the rhythmic framework of Carnatic music. <strong>Adi Tala</strong> is the most common tala with 8 beats, divided as 4+2+2.',
          sections: [
            { heading: 'Adi Tala Pattern', body: 'Adi tala has 8 aksharas (beats): <strong>Clap-1-2-3 | Wave | Clap-1 | Wave | Clap-1</strong> (laghu-4 + drutam + drutam). The first beat (Sam) is always a clap.' },
            { heading: 'Angas (Sections)', body: 'The tala is divided into angas: Laghu (4 beats: 1 clap + 3 finger counts), and two Drutams (2 beats each: 1 clap + 1 wave).' },
            { heading: 'Keeping Tala', body: 'Practice keeping Adi tala while listening to music. The clap marks Sam. Use the Tala Trainer in the app.' },
          ],
          talaPattern: { name: 'Adi Tala', beats: 8, pattern: [
            { type: 'sam', label: '1', beat: 1 },
            { type: 'normal', label: '2', beat: 2 },
            { type: 'normal', label: '3', beat: 3 },
            { type: 'normal', label: '4', beat: 4 },
            { type: 'wave', label: 'W', beat: 5 },
            { type: 'normal', label: '6', beat: 6 },
            { type: 'wave', label: 'W', beat: 7 },
            { type: 'normal', label: '8', beat: 8 },
          ]},
          quiz: [
            { q: 'How many beats does Adi Tala have?', opts: ['6','7','8','10'], ans: 2, explanation: 'Adi tala has 8 aksharas (beats).' },
            { q: 'What is the "Sam" in tala?', opts: ['Last beat','First beat','Middle beat','Any beat'], ans: 1, explanation: 'Sam (marked with X) is the first beat, always marked by a clap.' },
            { q: 'Adi Tala is divided as:', opts: ['4+4','2+2+2+2','4+2+2','3+3+2'], ans: 2, explanation: 'Adi Tala = Chatusra Laghu (4) + Drutam (2) + Drutam (2) = 8 beats.' },
          ]
        }
      },
      {
        id: 'l0-5',
        title: 'Module 1 Assessment',
        titleTamil: 'மதிப்பீடு',
        type: 'assessment',
        duration: '30 min',
        xp: 100,
        content: {
          intro: 'Test your foundation knowledge! This assessment covers swaras, sarali varisai, and Adi tala. You need 70% to pass and advance to Module 2.',
          quiz: [
            { q: 'Name the 7 swaras in order.', opts: ['Sa Ri Ga Ma Pa Da Ni','Sa Ri Ga Ma Pa Ni Da','Sa Ga Ri Ma Pa Da Ni','Sa Ri Ma Ga Pa Da Ni'], ans: 0, explanation: 'The correct order is Sa Ri Ga Ma Pa Da Ni.' },
            { q: 'What is "Tara Sthayi"?', opts: ['Low octave','Middle octave','High octave','A tala type'], ans: 2 },
            { q: 'Adi tala has how many aksharas?', opts: ['6','8','10','12'], ans: 1 },
            { q: 'In Janta Varisai, each note is sung:', opts: ['Once','Twice','Thrice','Four times'], ans: 1 },
            { q: 'Dattu Varisai involves:', opts: ['Singing in sequence','Skipping alternate notes','Singing backward','Singing fast only'], ans: 1 },
            { q: 'Which beat is "Sam"?', opts: ['Last','Middle','First','Variable'], ans: 2 },
            { q: 'Mandra Sthayi is:', opts: ['Upper octave','Middle octave','Lower octave','Same as Tara'], ans: 2 },
          ],
          passMark: 70,
        }
      }
    ]
  },

  // ────────────────────────────────────────────────────────────
  // MODULE 1: Geethams & Gitams
  // ────────────────────────────────────────────────────────────
  {
    id: 'module-1',
    title: 'Geethams & Gitams',
    titleTamil: 'கீதங்கள்',
    subtitle: 'First Compositions & Alankarams',
    icon: '🎶',
    accentFrom: '#7C3AED',
    accentTo: '#A855F7',
    duration: '~2–3 months',
    description: 'Learn your first complete compositions — Geethams and simple Gitams. Understand raga structure and practice basic Alankarams in multiple talas.',
    skills: ['Geethams (3 songs)','Simple Alankarams','Rupaka Tala','Misra Chapu','Raga introduction','Swaralipi reading'],
    lessons: [
      {
        id: 'l1-0',
        title: 'Introduction to Ragas',
        titleTamil: 'ராகம் அறிமுகம்',
        type: 'theory',
        duration: '20 min',
        xp: 35,
        content: {
          intro: 'A <strong>Raga</strong> (ராகம்) is a melodic framework — not just a scale, but a set of rules about which notes to use, how to move between them, gamakas to apply, and the emotional quality (bhava) it conveys.',
          sections: [
            { heading: 'Arohana & Avarohana', body: 'Every raga has an <strong>Arohana</strong> (ascending scale) and <strong>Avarohana</strong> (descending scale). These define which notes are used going up and down.' },
            { heading: 'Vadi & Samvadi', body: 'The most important note in a raga is called <strong>Vadi</strong>. The second most important is <strong>Samvadi</strong>. These are featured prominently in compositions.' },
            { heading: 'Mayamalavagowla — The First Raga', body: 'Mayamalavagowla is traditionally the first raga taught. It uses: S R₁ G₃ M₁ P D₁ N₃ Ṡ (ascending). Its pure, serene quality makes it ideal for beginners.' },
          ],
          quiz: [
            { q: 'What is "Arohana"?', opts: ['Descending scale','Ascending scale','A composition type','A tala'], ans: 1 },
            { q: 'What is the traditional first raga taught in Carnatic music?', opts: ['Shankarabharanam','Kalyani','Mayamalavagowla','Bhairavi'], ans: 2 },
            { q: 'The most important note in a raga is called:', opts: ['Samvadi','Graha','Vadi','Nyasa'], ans: 2 },
          ]
        }
      },
      {
        id: 'l1-1',
        title: 'Sri Gananatha — First Geetham',
        titleTamil: 'ஸ்ரீ கணநாத கீதம்',
        type: 'practice',
        duration: '25 min',
        xp: 60,
        content: {
          intro: '"Sri Gananatha" is typically the very first complete Geetham learned. Set in Malahari raga (a sub-scale of Mayamalavagowla) and Adi tala. It is a prayer to Lord Ganesha.',
          sections: [
            { heading: 'Raga: Malahari', body: 'Malahari: Arohana: S R₁ M₁ P D₁ Ṡ | Avarohana: Ṡ N₃ D₁ P M₁ G₃ R₁ S. A serene, early morning raga.' },
            { heading: 'Structure', body: 'A Geetham has a Pallavi (main refrain), Anupallavi (second section), and Charanam (verses). Sri Gananatha has Pallavi + 2 Charanams.' },
            { heading: 'Lyrics', body: 'Pallavi: "Śrī gaṇanātha śubhakara deva mahāgaṇapate" — a salutation to Ganesha, the remover of obstacles.' },
          ],
          notation: {
            label: 'Sri Gananatha — Pallavi',
            swaras: ['S','R','M','P','D','P','M','G','R','S','N','D','P','M','P','D'],
            lyrics: ['Śrī','ga','ṇa','nā','tha','śu','bha','ka','ra','de','va','ma','hā','ga','ṇa','pa'],
          },
          quiz: [
            { q: 'Sri Gananatha is set in which raga?', opts: ['Mayamalavagowla','Malahari','Kalyani','Bhairavi'], ans: 1 },
            { q: 'What is a "Pallavi" in a Geetham?', opts: ['A verse','The main refrain','The intro','A tala'], ans: 1 },
            { q: 'Sri Gananatha is a prayer to:', opts: ['Saraswati','Shiva','Ganesha','Murugan'], ans: 2 },
          ]
        }
      },
      {
        id: 'l1-2',
        title: 'Rupaka Tala',
        titleTamil: 'ரூபக தாளம்',
        type: 'theory',
        duration: '15 min',
        xp: 30,
        content: {
          intro: '<strong>Rupaka Tala</strong> has 6 beats, divided as 2+4 (drutam + chatusra laghu). It is one of the sapta talas and very common in Carnatic compositions.',
          sections: [
            { heading: 'Pattern', body: 'Beat 1: Wave (khali/drutam), Beat 2: Clap (Sam of laghu), Beats 3-5: finger counts. Wave marks the drutam, then 4-beat laghu follows.' },
            { heading: 'Feeling of Rupaka', body: 'Rupaka tala has a waltz-like flowing quality. Many geethams and devotional songs use Rupaka.' },
          ],
          talaPattern: { name: 'Rupaka Tala', beats: 6, pattern: [
            { type: 'wave', label: 'W', beat: 1 },
            { type: 'sam', label: '1', beat: 2 },
            { type: 'normal', label: '2', beat: 3 },
            { type: 'normal', label: '3', beat: 4 },
            { type: 'normal', label: '4', beat: 5 },
          ]},
          quiz: [
            { q: 'How many beats does Rupaka Tala have?', opts: ['4','6','8','10'], ans: 1 },
            { q: 'Rupaka tala starts with:', opts: ['A clap','A wave','A finger count','Silence'], ans: 1 },
          ]
        }
      },
      {
        id: 'l1-3',
        title: 'Alankarams — Patterned Exercises',
        titleTamil: 'அலங்காரம்',
        type: 'practice',
        duration: '25 min',
        xp: 50,
        content: {
          intro: 'Alankarams are systematic exercises that apply a repeating pattern (formula) to the 7 swaras in sequence. They develop melodic agility and pattern recognition across different talas.',
          sections: [
            { heading: 'Structure of Alankaram', body: 'Each alankaram applies a rhythmic/melodic pattern to each note in sequence. For example: pattern "1 2 3" gives: S R G | R G M | G M P | M P D | P D N | D N Ṡ' },
            { heading: 'Alankaram 1 (Adi Tala)', body: 'Pattern: S R G, R G M, G M P, M P D, P D N, D N Ṡ — then descend: Ṡ N D, N D P, D P M, P M G, M G R, G R S' },
          ],
          notation: {
            label: 'Alankaram 1 — Ascending',
            swaras: ['S','R','G','R','G','M','G','M','P','M','P','D','P','D','N','D','N','Ṡ'],
            lyrics: ['1','2','3','2','3','4','3','4','5','4','5','6','5','6','7','6','7','8'],
          },
          quiz: [
            { q: 'What is an Alankaram?', opts: ['A composition','A tala cycle','A patterned exercise on swaras','A type of raga'], ans: 2 },
            { q: 'In Alankaram 1, what is the pattern applied?', opts: ['1,2,3','1,3,2','2,1,3','1,1,2'], ans: 0 },
          ]
        }
      },
      {
        id: 'l1-4',
        title: 'Module 2 Assessment',
        titleTamil: 'மதிப்பீடு',
        type: 'assessment',
        duration: '25 min',
        xp: 100,
        content: {
          intro: 'Test your knowledge of ragas, geethams, Rupaka tala, and alankarams.',
          quiz: [
            { q: 'What is a Raga?', opts: ['A melodic framework with rules','A rhythmic cycle','A composition type','A swara set'], ans: 0 },
            { q: '"Sri Gananatha" is set in which tala?', opts: ['Rupaka','Adi','Misra Chapu','Khanda'], ans: 1 },
            { q: 'Rupaka tala has how many beats?', opts: ['4','5','6','7'], ans: 2 },
            { q: 'Arohana means:', opts: ['Descending scale','Ascending scale','A type of note','A composition'], ans: 1 },
            { q: 'What is "Vadi" in a raga?', opts: ['The last note','The first note','The most important note','A type of gamaka'], ans: 2 },
          ],
          passMark: 70,
        }
      }
    ]
  },

  // ────────────────────────────────────────────────────────────
  // MODULE 2: Alankarams & Jatisvaras
  // ────────────────────────────────────────────────────────────
  {
    id: 'module-2',
    title: 'Alankarams & Jatisvaras',
    titleTamil: 'அலங்காரம் & ஜதிஸ்வரம்',
    subtitle: 'Rhythm Mastery & Pattern Excellence',
    icon: '🥁',
    accentFrom: '#06B6D4',
    accentTo: '#67E8F9',
    duration: '~3 months',
    description: 'Master all 35 alankarams across 7 talas, learn your first jatisvaras, and develop rhythmic precision with multiple tala cycles.',
    skills: ['All 35 Alankarams','7 Talas (Sapta Tala)','Jatisvaras (2 pieces)','Misra Chapu','Konakkol basics','Rhythmic agility'],
    lessons: [
      {
        id: 'l2-0',
        title: 'Sapta Tala — Seven Talas',
        titleTamil: 'சப்த தாளம்',
        type: 'theory',
        duration: '25 min',
        xp: 45,
        content: {
          intro: 'Carnatic music has a systematic framework of <strong>35 talas</strong> derived from 7 basic talas (Sapta Tala) × 5 jaatis (rhythmic divisions). The 7 basic talas are: Dhruva, Matya, Rupaka, Jhampa, Triputa, Ata, and Eka.',
          sections: [
            { heading: 'Triputa Tala (Misra Chapu)', body: 'Misra Chapu is a 7-beat tala (3+2+2), very common in Carnatic music. Pattern: clap-2 fingers, clap-1 finger, clap-1 finger.' },
            { heading: 'Khanda Chapu (5 beats)', body: '5-beat tala: 2+3. Very popular in folk and semi-classical music.' },
            { heading: 'Jhampa Tala', body: 'Jhampa tala: 1+1/2+2 = 10 beats in standard form. Rarely used today but important to know.' },
          ],
          talaPattern: { name: 'Misra Chapu (7 beats)', beats: 7, pattern: [
            { type: 'sam', label: '1', beat: 1 },
            { type: 'normal', label: '2', beat: 2 },
            { type: 'normal', label: '3', beat: 3 },
            { type: 'wave', label: 'W', beat: 4 },
            { type: 'normal', label: '5', beat: 5 },
            { type: 'wave', label: 'W', beat: 6 },
            { type: 'normal', label: '7', beat: 7 },
          ]},
          quiz: [
            { q: 'How many basic talas are in the Sapta Tala system?', opts: ['5','7','10','35'], ans: 1 },
            { q: 'Misra Chapu has how many beats?', opts: ['5','6','7','8'], ans: 2 },
            { q: 'Khanda Chapu is a __ beat tala.', opts: ['4','5','6','7'], ans: 1 },
          ]
        }
      },
      {
        id: 'l2-1',
        title: 'Advanced Alankarams',
        titleTamil: 'அலங்காரம் (மேம்பட்ட)',
        type: 'practice',
        duration: '30 min',
        xp: 60,
        content: {
          intro: 'Now we practice Alankarams in Misra Chapu tala (7 beats) and with more complex patterns. Each alankaram develops a different melodic and rhythmic skill.',
          sections: [
            { heading: 'Alankaram 5 (Pattern: 1-2-3-4)', body: 'S R G M | R G M P | G M P D | M P D N | P D N Ṡ — ascending pattern of 4 notes' },
            { heading: 'Alankaram in Rupaka Tala', body: 'Practice Alankaram 3 in Rupaka (6 beats). Fit the pattern into 6-beat cycles — developing rhythmic flexibility.' },
          ],
          notation: {
            label: 'Alankaram 5 — 4-note pattern',
            swaras: ['S','R','G','M','R','G','M','P','G','M','P','D','M','P','D','N','P','D','N','Ṡ'],
            lyrics: ['1','2','3','4','2','3','4','5','3','4','5','6','4','5','6','7','5','6','7','8'],
          },
          quiz: [
            { q: 'In Alankaram 5, how many notes are in each group?', opts: ['2','3','4','5'], ans: 2 },
            { q: 'Practicing alankarams in different talas develops:', opts: ['Voice range','Rhythmic flexibility','Gamakas','Improvisation'], ans: 1 },
          ]
        }
      },
      {
        id: 'l2-2',
        title: 'First Jatiswaram',
        titleTamil: 'ஜதிஸ்வரம்',
        type: 'practice',
        duration: '30 min',
        xp: 70,
        content: {
          intro: 'A <strong>Jatiswaram</strong> is a composition in swaras (no lyrics initially). It has Pallavi, Anupallavi, and Charanams — all sung with solfège syllables (Sa Ri Ga etc.). Later, lyrics are added.',
          sections: [
            { heading: 'Structure', body: 'Jatiswarams have intricate rhythmic patterns (jati) fitted into tala cycles. They develop melody-rhythm coordination.' },
            { heading: 'Jatiswaram in Mohanam', body: 'Mohanam raga: S R₂ G₃ P D₂ Ṡ (pentatonic — only 5 notes). The most common raga for first jatiswarams.' },
          ],
          notation: {
            label: 'Jatiswaram — Pallavi (Mohanam)',
            swaras: ['S','R','G','P','D','Ṡ','D','P','G','R','S','R','G','P','D','P'],
            lyrics: ['ta','ka','di','mi','ta','ka','di','mi','ta','ka','di','mi','ta','ka','di','mi'],
          },
          quiz: [
            { q: 'A Jatiswaram is sung with:', opts: ['Lyrics only','Swaras (solfège) initially','Both always','No vocals'], ans: 1 },
            { q: 'Mohanam raga uses how many notes?', opts: ['5','6','7','All'], ans: 0 },
          ]
        }
      },
      {
        id: 'l2-3',
        title: 'Konakkol — Vocal Percussion',
        titleTamil: 'கொண்ணக்கோல்',
        type: 'theory',
        duration: '20 min',
        xp: 40,
        content: {
          intro: '<strong>Konakkol</strong> (கொண்ணக்கோல்) is the art of vocal percussion — reciting rhythmic syllables to represent mridangam strokes. It is the foundation of Carnatic rhythmic education.',
          sections: [
            { heading: 'Basic Syllables', body: 'The fundamental konakkol syllables are: <strong>Ta, Ka, Di, Mi, Ta, Ka, Jhu, Nu</strong>. In groups: "Ta Ka" (2), "Ta Ki Ta" (3), "Ta Ka Di Mi" (4), "Ta Di Gi Na Tom" (5).' },
            { heading: 'Tisram (3-beat group)', body: 'Ta Ki Ta — the 3-beat group. Very common in Carnatic rhythmic patterns.' },
            { heading: 'Chatusram (4-beat group)', body: 'Ta Ka Di Mi — the 4-beat group. The foundation of Adi tala (4+4 in chatusra jaati).' },
          ],
          quiz: [
            { q: 'What is Konakkol?', opts: ['A type of composition','Vocal percussion syllables','A raga system','A tala type'], ans: 1 },
            { q: '"Ta Ki Ta" is a __ beat konakkol group.', opts: ['2','3','4','5'], ans: 1 },
            { q: '"Ta Ka Di Mi" is a __ beat konakkol group.', opts: ['2','3','4','5'], ans: 2 },
          ]
        }
      },
      {
        id: 'l2-4',
        title: 'Module 3 Assessment',
        titleTamil: 'மதிப்பீடு',
        type: 'assessment',
        duration: '25 min',
        xp: 100,
        content: {
          intro: 'Comprehensive test on talas, alankarams, jatisvaras, and konakkol.',
          quiz: [
            { q: 'How many beats in Misra Chapu?', opts: ['5','6','7','8'], ans: 2 },
            { q: 'A Jatiswaram is initially sung with:', opts: ['Swaras','Lyrics','Both','Percussion only'], ans: 0 },
            { q: 'Mohanam is a __ note raga.', opts: ['5','6','7','4'], ans: 0 },
            { q: '"Ta Ka" in konakkol represents:', opts: ['1 beat','2 beats','3 beats','4 beats'], ans: 1 },
            { q: 'Sapta Tala contains how many base talas?', opts: ['5','7','10','14'], ans: 1 },
          ],
          passMark: 70,
        }
      }
    ]
  },

  // ────────────────────────────────────────────────────────────
  // MODULE 3: Varnams
  // ────────────────────────────────────────────────────────────
  {
    id: 'module-3',
    title: 'Varnams',
    titleTamil: 'வர்ணம்',
    subtitle: 'Melodic Development & Raga Mastery',
    icon: '🎻',
    accentFrom: '#10B981',
    accentTo: '#6EE7B7',
    duration: '~4–6 months',
    description: 'Varnams are the most comprehensive exercises in Carnatic music, encompassing all aspects of a raga. Master Adi and Ata tala varnams and deepen raga knowledge.',
    skills: ['Tana Varnam structure','2 Adi tala Varnams','1 Ata tala Varnam','Raga identification','Gamaka introduction','Swara singing (niraval basics)'],
    lessons: [
      {
        id: 'l3-0',
        title: 'What is a Varnam?',
        titleTamil: 'வர்ணம் என்றால் என்ன?',
        type: 'theory',
        duration: '20 min',
        xp: 40,
        content: {
          intro: 'A <strong>Varnam</strong> is the most comprehensive compositional form in Carnatic music. It showcases all aspects of a raga — its grammar, embellishments, and emotional quality — in a single piece.',
          sections: [
            { heading: 'Types of Varnams', body: 'There are two types: <strong>Tana Varnam</strong> (for practice — no lyrics in muktayi swara section) and <strong>Padha Varnam</strong> (for concert/dance — with lyrics throughout).' },
            { heading: 'Structure of Tana Varnam', body: 'Parts: Pallavi → Anupallavi → Muktayi Swaras → Charanam → Ettugada Swaras. Each part is a complete exercise in the raga.' },
            { heading: 'Significance', body: 'Varnams are practiced daily by serious students. A good varnam takes 6–12 months to perfect, and mastering one gives deep insight into the raga.' },
          ],
          quiz: [
            { q: 'What is the most comprehensive form in Carnatic music?', opts: ['Geetham','Alankaram','Varnam','Kriti'], ans: 2 },
            { q: 'A Tana Varnam is primarily used for:', opts: ['Concert performance with dance','Daily practice','Composition study only','Teaching theory'], ans: 1 },
            { q: 'Which is NOT a section of a Tana Varnam?', opts: ['Pallavi','Thillana','Muktayi Swaras','Charanam'], ans: 1 },
          ]
        }
      },
      {
        id: 'l3-1',
        title: 'Gamakas — Note Ornaments',
        titleTamil: 'கமகங்கள்',
        type: 'theory',
        duration: '25 min',
        xp: 50,
        content: {
          intro: '<strong>Gamakas</strong> (கமகங்கள்) are ornamental techniques — oscillations, slides, and embellishments applied to notes. They are the soul of Carnatic music and what distinguishes it from Western music.',
          sections: [
            { heading: 'Types of Gamakas', body: '10 types of gamakas are recognized. Common ones: <strong>Kampita</strong> (oscillation/vibrato), <strong>Andola</strong> (slow oscillation), <strong>Jaaru</strong> (slide), <strong>Sphurita</strong> (grace note).' },
            { heading: 'Kampita Gamaka', body: 'The most common gamaka — a rapid oscillation around a note. Creates the characteristic "wavering" sound of Carnatic music. Written as a tilde (~) above the note.' },
            { heading: 'Why Gamakas Matter', body: 'Without gamakas, Carnatic music would sound mechanical. Gamakas create the rasa (emotional quality) of each raga. Different ragas use different gamakas in characteristic ways.' },
          ],
          quiz: [
            { q: 'What are Gamakas?', opts: ['Note ornaments/embellishments','A type of tala','A raga classification','Composition types'], ans: 0 },
            { q: 'Which gamaka is a rapid oscillation around a note?', opts: ['Jaaru','Andola','Kampita','Sphurita'], ans: 2 },
            { q: 'Gamakas create which quality in music?', opts: ['Volume','Rasa (emotion)','Speed','Clarity'], ans: 1 },
          ]
        }
      },
      {
        id: 'l3-2',
        title: 'Varnam in Hamsadhwani',
        titleTamil: 'ஹம்ஸத்வனி வர்ணம்',
        type: 'practice',
        duration: '40 min',
        xp: 80,
        content: {
          intro: 'Hamsadhwani is a bright, auspicious pentatonic raga: S R₂ G₃ P N₃ Ṡ. It is considered a Janya of Shankarabharanam. The famous varnam "Viriboni" (or simpler "Hamsadhwani Varnam") is our starting piece.',
          sections: [
            { heading: 'Raga Profile: Hamsadhwani', body: 'Arohana: S R G P N Ṡ | Avarohana: Ṡ N P G R S. Only 5 notes (pentatonic). No Ma or Da. Known for its bright, uplifting character.' },
            { heading: 'Pallavi', body: 'The Pallavi of a Hamsadhwani varnam establishes the raga and tala (Adi tala) clearly. Practice phrase by phrase.' },
          ],
          notation: {
            label: 'Hamsadhwani Varnam — Pallavi',
            swaras: ['S','R','G','P','N','Ṡ','N','P','G','R','S','N','P','G','R','S'],
            lyrics: ['Va','ra','shi','vaa','bha','la','na','ma','mi','ha','na','ma','mi','ha','na','da'],
          },
          quiz: [
            { q: 'Hamsadhwani uses how many notes?', opts: ['5','6','7','All'], ans: 0 },
            { q: 'Which notes are absent in Hamsadhwani?', opts: ['Sa and Pa','Ri and Ga','Ma and Da','Ni and Ga'], ans: 2 },
            { q: 'Hamsadhwani is known for which character?', opts: ['Melancholic','Bright and auspicious','Romantic','Devotional and dark'], ans: 1 },
          ]
        }
      },
      {
        id: 'l3-3',
        title: 'Varnam in Mohanam',
        titleTamil: 'மோஹனம் வர்ணம்',
        type: 'practice',
        duration: '40 min',
        xp: 80,
        content: {
          intro: 'Our second varnam is in <strong>Mohanam</strong> raga — a pentatonic raga (S R₂ G₃ P D₂ Ṡ) known for its charming, romantic quality. This varnam is set in Adi tala.',
          sections: [
            { heading: 'Raga Profile: Mohanam', body: 'Arohana: S R G P D Ṡ | Avarohana: Ṡ D P G R S. No Ma or Ni. Janya of Harikambhoji. Evokes romance and beauty.' },
            { heading: 'Muktayi Swaras', body: 'After the Charanam, we practice Muktayi swaras — complex swara patterns that test the full range of the raga in intricate rhythmic settings.' },
          ],
          notation: {
            label: 'Mohanam Varnam — Opening',
            swaras: ['S','R','G','P','D','Ṡ','D','P','G','P','D','Ṡ','R','G','P','D'],
            lyrics: ['ka','nu','go','ni','ya','da','nu','go','ni','ka','da','nu','go','ni','ya','da'],
          },
          quiz: [
            { q: 'Mohanam evokes which emotion?', opts: ['Devotion','Romance/Charm','Sadness','Anger'], ans: 1 },
            { q: 'Which notes are absent in Mohanam?', opts: ['Sa and Pa','Ri and Ga','Ma and Ni','Ga and Da'], ans: 2 },
          ]
        }
      },
      {
        id: 'l3-4',
        title: 'Module 4 Assessment',
        titleTamil: 'மதிப்பீடு',
        type: 'assessment',
        duration: '30 min',
        xp: 120,
        content: {
          intro: 'Test your knowledge of varnams, gamakas, and ragas.',
          quiz: [
            { q: 'What is a Varnam?', opts: ['A simple exercise','The most comprehensive compositional form','A tala cycle','A type of gamaka'], ans: 1 },
            { q: 'Kampita gamaka is:', opts: ['A slide','A grace note','A rapid oscillation','A long hold'], ans: 2 },
            { q: 'Hamsadhwani raga has how many notes?', opts: ['4','5','6','7'], ans: 1 },
            { q: 'Mohanam is known for:', opts: ['Devotion','Romance','Sadness','Heroism'], ans: 1 },
            { q: 'Which is a part of Tana Varnam?', opts: ['Thillana','Muktayi Swaras','Javali','Padam'], ans: 1 },
            { q: 'Gamakas are applied to create:', opts: ['Faster tempo','Rasa (emotion)','Louder volume','More notes'], ans: 1 },
          ],
          passMark: 70,
        }
      }
    ]
  },

  // ────────────────────────────────────────────────────────────
  // MODULE 4: Kritis & Trinity
  // ────────────────────────────────────────────────────────────
  {
    id: 'module-4',
    title: 'Kritis & Trinity',
    titleTamil: 'கீர்த்தனை & திரித்துவம்',
    subtitle: 'Tyagaraja, Muthuswami Dikshitar & Syama Sastri',
    icon: '🏛️',
    accentFrom: '#F59E0B',
    accentTo: '#FCD34D',
    duration: '~1 year',
    description: 'Dive into the core repertoire of Carnatic music — the Kritis of the Trinity. Learn compositions by Tyagaraja, Muthuswami Dikshitar, and Syama Sastri in major ragas.',
    skills: ['Kriti structure','10+ Trinity Kritis','Major ragas (Shankarabharanam, Kalyani, Bhairavi)','Alapana basics','Niraval introduction','Concert etiquette'],
    lessons: [
      {
        id: 'l4-0',
        title: 'The Musical Trinity',
        titleTamil: 'இசை திரித்துவம்',
        type: 'theory',
        duration: '20 min',
        xp: 40,
        content: {
          intro: 'The <strong>Musical Trinity</strong> refers to three saint-composers who lived in the 18th–19th centuries and shaped Carnatic music as we know it today.',
          sections: [
            { heading: 'Tyagaraja (1767–1847)', body: 'Composed over 600 kritis, primarily in Telugu. Known for his devotion to Lord Rama and emotional depth. His pancharatna kritis (five gems) are pillars of the repertoire.' },
            { heading: 'Muthuswami Dikshitar (1775–1835)', body: 'Known for Sanskrit compositions with mantra-like quality. Introduced Carnatic interpretations of Western tunes. Composed 500+ kritis, including the Navagraha kritis.' },
            { heading: 'Syama Sastri (1762–1827)', body: 'Known for compositions in praise of Goddess Kamakshi. Considered most intellectual of the three, with complex rhythmic and melodic patterns.' },
          ],
          quiz: [
            { q: 'Tyagaraja composed primarily in which language?', opts: ['Sanskrit','Tamil','Telugu','Kannada'], ans: 2 },
            { q: 'Who composed the Navagraha kritis?', opts: ['Tyagaraja','Syama Sastri','Muthuswami Dikshitar','Purandaradasa'], ans: 2 },
            { q: '"Pancharatna Kritis" were composed by:', opts: ['Dikshitar','Syama Sastri','Tyagaraja','All three'], ans: 2 },
          ]
        }
      },
      {
        id: 'l4-1',
        title: 'Kriti Structure',
        titleTamil: 'கீர்த்தனை அமைப்பு',
        type: 'theory',
        duration: '15 min',
        xp: 35,
        content: {
          intro: 'A <strong>Kriti</strong> is the highest compositional form in Carnatic music, with rich literary and musical content. Understanding its structure is essential.',
          sections: [
            { heading: 'Parts of a Kriti', body: '<strong>Pallavi</strong>: Main refrain (2–4 lines) — always returned to. <strong>Anupallavi</strong>: Second section, musically complementary to Pallavi. <strong>Charanam</strong>: Verse(s) with the main content. May have multiple Charanams.' },
            { heading: 'Sangati', body: 'Sangatis are melodic variations of the same line — different ornamentations each time the line is repeated. Tyagaraja\'s kritis are famous for 3–5 sangatis per line.' },
            { heading: 'Raga and Tala', body: 'Each kriti is composed in a specific raga and tala. The raga\'s characteristic phrases (raga-specific gamakas) must be reproduced accurately.' },
          ],
          quiz: [
            { q: 'Which section is always returned to in a Kriti?', opts: ['Anupallavi','Charanam','Pallavi','All equally'], ans: 2 },
            { q: 'What are "Sangatis" in a Kriti?', opts: ['New compositions','Melodic variations of the same line','Types of talas','Rhythmic patterns'], ans: 1 },
          ]
        }
      },
      {
        id: 'l4-2',
        title: 'Shankarabharanam — The Complete Raga',
        titleTamil: 'சங்கராபரணம்',
        type: 'theory',
        duration: '20 min',
        xp: 45,
        content: {
          intro: 'Shankarabharanam is the most important raga in Carnatic music — it corresponds to the Western major scale and is the 29th Melakarta (parent raga). It encompasses the complete set of natural swaras.',
          sections: [
            { heading: 'Scale', body: 'Arohana: S R₂ G₃ M₁ P D₂ N₃ Ṡ | Avarohana: Ṡ N₃ D₂ P M₁ G₃ R₂ S. Uses all 7 notes in their natural positions.' },
            { heading: 'Characteristic Phrases', body: 'Phrases like "N D P M G R S" and "S R G M P D N Ṡ" are characteristic. Kampita gamaka on Ga and Ni is essential.' },
            { heading: 'Famous Kritis', body: 'Tyagaraja\'s "Endaro Mahanubhavulu" (Pancharatna Kriti) is the most famous in this raga. Dikshitar\'s "Sri Subrahmanyaya Namaste" is another gem.' },
          ],
          quiz: [
            { q: 'Shankarabharanam is which Melakarta number?', opts: ['22','29','36','15'], ans: 1 },
            { q: 'Shankarabharanam uses how many notes?', opts: ['5','6','7','All 12'], ans: 2 },
            { q: 'Which famous Pancharatna Kriti is in Shankarabharanam?', opts: ['Jagadanandakaraka','Endaro Mahanubhavulu','Nagumomu','Dudukugala'], ans: 1 },
          ]
        }
      },
      {
        id: 'l4-3',
        title: 'Kriti: "Endaro Mahanubhavulu"',
        titleTamil: 'எந்தரో மஹானுபாவுலு',
        type: 'practice',
        duration: '45 min',
        xp: 100,
        content: {
          intro: '"Endaro Mahanubhavulu" by Tyagaraja is perhaps the most celebrated kriti in Carnatic music. Set in Shankarabharanam, Adi tala, it is the fifth of the Pancharatna Kritis — sung at every Tyagaraja Aradhana festival worldwide.',
          sections: [
            { heading: 'Meaning', body: '"Many are the great souls — salutations to them all!" — a prayer of gratitude to great musicians and saints.' },
            { heading: 'Pallavi', body: '"Endaro mahanubhavulu andariki vandanamulu" — sung 3 times with increasing intensity and different sangatis.' },
            { heading: 'Sangati Concept', body: 'The Pallavi has 3 famous sangatis — each an increasingly ornate variation. Study all three and understand how melodic variation works.' },
          ],
          notation: {
            label: 'Endaro — Pallavi (Sangati 1)',
            swaras: ['N','S','R','G','M','P','D','N','S','R','G','M','G','R','S','N'],
            lyrics: ['En','da','ro','ma','hā','nu','bhā','vu','lu','an','da','ri','ki','van','da','na'],
          },
          quiz: [
            { q: '"Endaro Mahanubhavulu" is set in which raga?', opts: ['Kalyani','Bhairavi','Shankarabharanam','Todi'], ans: 2 },
            { q: 'It is the __ Pancharatna Kriti.', opts: ['1st','3rd','5th','2nd'], ans: 2 },
            { q: 'The meaning of "Endaro Mahanubhavulu" is:', opts: ['Praise to Ganesha','Salutations to many great souls','A prayer for rain','Devotion to Vishnu'], ans: 1 },
          ]
        }
      },
      {
        id: 'l4-4',
        title: 'Introduction to Alapana',
        titleTamil: 'ஆலாபனை',
        type: 'theory',
        duration: '25 min',
        xp: 60,
        content: {
          intro: '<strong>Alapana</strong> is free improvisation in a raga — without tala or words, using "aa" syllable. It showcases the raga\'s grammar, characteristic phrases, and emotional quality. It precedes a kriti in concerts.',
          sections: [
            { heading: 'Structure of Alapana', body: 'Alapana develops slowly from Mandra sthayi (low) to Madhya (mid) to Tara (high), then comes back down. It follows the raga\'s grammar strictly.' },
            { heading: 'Raga Grammar', body: 'Notes used, gamakas applied, phrases characteristic of the raga — all must be correct in alapana. A good alapana "paints" the raga so the audience can identify it.' },
            { heading: 'Starting Practice', body: 'Begin with short 1-minute alapana of a familiar raga (Hamsadhwani or Mohanam). Focus on characteristic phrases first.' },
          ],
          quiz: [
            { q: 'Alapana is performed:', opts: ['With tala','With lyrics','Without tala or words','With percussion only'], ans: 2 },
            { q: 'Alapana develops from which octave first?', opts: ['High (Tara)','Middle (Madhya)','Low (Mandra)','All together'], ans: 2 },
          ]
        }
      },
      {
        id: 'l4-5',
        title: 'Module 5 Assessment',
        titleTamil: 'மதிப்பீடு',
        type: 'assessment',
        duration: '30 min',
        xp: 150,
        content: {
          intro: 'Comprehensive assessment on Trinity, Kritis, major ragas, and Alapana.',
          quiz: [
            { q: 'Who composed "Endaro Mahanubhavulu"?', opts: ['Dikshitar','Syama Sastri','Tyagaraja','Purandaradasa'], ans: 2 },
            { q: 'Shankarabharanam corresponds to which Western scale?', opts: ['Minor scale','Harmonic minor','Major scale','Pentatonic'], ans: 2 },
            { q: 'Sangatis are:', opts: ['Different ragas','Melodic variations of the same line','Types of talas','Compositions by Dikshitar'], ans: 1 },
            { q: 'Alapana is improvisation:', opts: ['With tala','Without tala or words','With percussion','With lyrics'], ans: 1 },
            { q: 'The Pancharatna Kritis are how many?', opts: ['3','4','5','7'], ans: 2 },
            { q: 'Which raga uses all 7 natural notes?', opts: ['Mohanam','Hamsadhwani','Shankarabharanam','Kalyani'], ans: 2 },
          ],
          passMark: 70,
        }
      }
    ]
  },

  // ────────────────────────────────────────────────────────────
  // MODULE 5: Manodharma Sangeetam
  // ────────────────────────────────────────────────────────────
  {
    id: 'module-5',
    title: 'Manodharma Sangeetam',
    titleTamil: 'மனோதர்ம சங்கீதம்',
    subtitle: 'Improvisation & Concert Readiness',
    icon: '🌟',
    accentFrom: '#EC4899',
    accentTo: '#F9A8D4',
    duration: '~1.5–2 years',
    description: 'The highest form of Carnatic music — creative improvisation. Master Ragam-Tanam-Pallavi, Niraval, Swarakalpana, Thillana, and develop concert-level skills.',
    skills: ['Ragam (Alapana depth)','Tanam','Niraval','Swarakalpana','RTP basics','Thillana','Concert performance'],
    lessons: [
      {
        id: 'l5-0',
        title: 'Five Forms of Manodharma',
        titleTamil: 'மனோதர்ம ஐந்து வடிவங்கள்',
        type: 'theory',
        duration: '25 min',
        xp: 50,
        content: {
          intro: '<strong>Manodharma Sangeetam</strong> (மனோதர்ம சங்கீதம்) means "music from the mind/heart" — creative improvisation within the grammar of Carnatic music. It has 5 forms.',
          sections: [
            { heading: '1. Ragam (Alapana)', body: 'Free improvisation in a raga without tala. Can last from 1 minute to 30+ minutes for a major raga.' },
            { heading: '2. Tanam', body: 'Rhythmic improvisation using syllables "ta na nom" — faster than alapana, with rhythmic patterns but still without fixed tala.' },
            { heading: '3. Niraval', body: 'Taking one line of a kriti and improvising on it — changing the melody while keeping the words and rhythm (tala).' },
            { heading: '4. Swarakalpana', body: 'Improvising swara (note) patterns that fit the tala cycle. The most technical form — requires deep knowledge of raga and tala.' },
            { heading: '5. Ragam-Tanam-Pallavi (RTP)', body: 'The pinnacle of Carnatic music — a full-length improvised performance combining all four forms above, plus a composed pallavi phrase.' },
          ],
          quiz: [
            { q: 'How many forms of Manodharma Sangeetam are there?', opts: ['3','4','5','7'], ans: 2 },
            { q: 'Swarakalpana is improvisation in:', opts: ['Ragas only','Swara patterns within tala','Percussion only','Without notes'], ans: 1 },
            { q: 'RTP stands for:', opts: ['Raga-Tempo-Performance','Ragam-Tanam-Pallavi','Rhythm-Tala-Practice','Raga-Tala-Pattern'], ans: 1 },
          ]
        }
      },
      {
        id: 'l5-1',
        title: 'Niraval — Line Improvisation',
        titleTamil: 'நிரவல்',
        type: 'practice',
        duration: '35 min',
        xp: 80,
        content: {
          intro: 'Niraval is the art of elaborating a single line of a kriti — keeping the words and tala but changing the melody in each repetition. It requires internalizing both the raga and the tala deeply.',
          sections: [
            { heading: 'How Niraval Works', body: 'Choose a single line ("sahitya") from a kriti. Sing it repeatedly with different melodic elaborations — exploring different swara combinations while keeping the original lyrics and fitting the tala.' },
            { heading: 'Practice: "Endaro" Pallavi Line', body: 'Take "Endaro Mahanubhavulu" and improvise on the Pallavi line. Each repetition should differ in melody while maintaining Shankarabharanam raga grammar.' },
          ],
          notation: {
            label: 'Niraval — Starting Line (Original)',
            swaras: ['N','S','R','G','M','P','D','N','S','R','G','R','S','N','D','P'],
            lyrics: ['En','da','ro','ma','hā','nu','bhā','vu','lu','an','da','ri','ki','van','da','na'],
          },
          quiz: [
            { q: 'In Niraval, what changes with each repetition?', opts: ['The words','The tala','The melody','The raga'], ans: 2 },
            { q: 'Niraval requires deep knowledge of:', opts: ['Theory only','Raga and tala','Percussion','Western music'], ans: 1 },
          ]
        }
      },
      {
        id: 'l5-2',
        title: 'Thillana — Dance Composition',
        titleTamil: 'தில்லானா',
        type: 'practice',
        duration: '30 min',
        xp: 70,
        content: {
          intro: 'A <strong>Thillana</strong> is a rhythmic composition primarily used to conclude a Bharatanatyam dance performance. It uses rhythmic syllables (ta ka di mi, ta ki ta) mixed with song lyrics, creating a climactic, energetic finale.',
          sections: [
            { heading: 'Structure', body: 'Thillana has a Pallavi (rhythmic syllables), Anupallavi (also rhythmic), and Charanam (lyrics praising a deity or composer\'s patron). The tempo accelerates towards the end.' },
            { heading: 'Famous Thillanas', body: 'Swati Tirunal\'s thillanas are popular in Bharatanatyam. M. Balamurali Krishna composed several well-known thillanas in various ragas.' },
          ],
          notation: {
            label: 'Thillana — Pallavi (Rhythmic)',
            swaras: ['P','D','N','Ṡ','N','D','P','M','P','D','N','Ṡ','D','N','Ṡ','R'],
            lyrics: ['ta','ka','di','mi','ta','ka','di','mi','ta','ki','ta','ta','ka','di','mi','ta'],
          },
          quiz: [
            { q: 'Thillana is primarily used to:', opts: ['Begin a performance','End a dance performance','Practice basic notes','Teach theory'], ans: 1 },
            { q: 'Which syllables are used in Thillana?', opts: ['Sargam (Sa Ri Ga)','Words only','Rhythmic syllables (ta ka di mi)','None'], ans: 2 },
          ]
        }
      },
      {
        id: 'l5-3',
        title: 'RTP — Ragam Tanam Pallavi',
        titleTamil: 'ராகம் தானம் பல்லவி',
        type: 'theory',
        duration: '30 min',
        xp: 80,
        content: {
          intro: 'Ragam-Tanam-Pallavi is the pinnacle of Carnatic music performance. It is a completely improvised format combining extended alapana, tanam, and a chosen pallavi phrase, then niraval and swarakalpana on that pallavi.',
          sections: [
            { heading: 'Concert Format', body: 'A full RTP can last 45–90 minutes in a concert. The performer chooses the raga, composes the pallavi phrase on the spot, and elaborates it fully.' },
            { heading: 'Pallavi Phrase', body: 'The pallavi is a composed phrase that fits a specific tala cycle. It may have complex rhythmic offsets (eduppu) — starting on a beat other than Sam.' },
            { heading: 'Eduppu (Starting beat)', body: 'The pallavi phrase can start on any beat of the tala cycle. The challenge is to maintain the tala while the phrase starts off the beat — testing rhythmic mastery.' },
          ],
          quiz: [
            { q: 'RTP is considered:', opts: ['The simplest form','A basic exercise','The pinnacle of Carnatic performance','A beginner composition'], ans: 2 },
            { q: 'What is "Eduppu"?', opts: ['Type of gamaka','Starting beat of the pallavi phrase','Type of raga','A tala name'], ans: 1 },
          ]
        }
      },
      {
        id: 'l5-4',
        title: 'Module 6 Assessment — Concert Readiness',
        titleTamil: 'இறுதி மதிப்பீடு',
        type: 'assessment',
        duration: '35 min',
        xp: 200,
        content: {
          intro: 'Final comprehensive assessment on all advanced Carnatic concepts. This is your "concert readiness" evaluation. You need 75% to complete the curriculum.',
          quiz: [
            { q: 'How many forms of Manodharma are there?', opts: ['3','4','5','7'], ans: 2 },
            { q: 'Niraval involves improvising while keeping:', opts: ['The melody','The words and tala','The gamaka only','Nothing fixed'], ans: 1 },
            { q: 'Tanam uses which syllables?', opts: ['Ta Ki Ta','Ta Na Nom','Sa Ri Ga','Any syllables'], ans: 1 },
            { q: 'A Thillana typically:', opts: ['Begins a concert','Ends a dance performance','Is purely rhythmic','Is sung slowly'], ans: 1 },
            { q: 'RTP stands for:', opts: ['Rhythm-Tala-Pattern','Ragam-Tanam-Pallavi','Raga-Tempo-Practice','None'], ans: 1 },
            { q: 'Swarakalpana is improvising:', opts: ['Without notes','Swara patterns in tala','Only in alapana','With words'], ans: 1 },
            { q: '"Endaro Mahanubhavulu" is in which raga?', opts: ['Kalyani','Shankarabharanam','Todi','Bhairavi'], ans: 1 },
            { q: 'Pancharatna Kritis were composed by:', opts: ['Dikshitar','Syama Sastri','Tyagaraja','All three'], ans: 2 },
          ],
          passMark: 75,
        }
      }
    ]
  }
];

// Swara frequency map (based on C tonic)
window.SWARA_FREQS = {
  'C' : { S: 261.63, R1: 277.18, R2: 293.66, G2: 293.66, G3: 311.13, M1: 349.23, M2: 369.99, P: 392.00, D1: 415.30, D2: 440.00, N2: 440.00, N3: 466.16 },
  'C#': { S: 277.18, R1: 293.66, R2: 311.13, G2: 311.13, G3: 329.63, M1: 369.99, M2: 392.00, P: 415.30, D1: 440.00, D2: 466.16, N2: 466.16, N3: 493.88 },
  'D' : { S: 293.66, R1: 311.13, R2: 329.63, G2: 329.63, G3: 349.23, M1: 392.00, M2: 415.30, P: 440.00, D1: 466.16, D2: 493.88, N2: 493.88, N3: 523.25 },
  'D#': { S: 311.13, R1: 329.63, R2: 349.23, G2: 349.23, G3: 369.99, M1: 415.30, M2: 440.00, P: 466.16, D1: 493.88, D2: 523.25, N2: 523.25, N3: 554.37 },
  'E' : { S: 329.63, R1: 349.23, R2: 369.99, G2: 369.99, G3: 392.00, M1: 440.00, M2: 466.16, P: 493.88, D1: 523.25, D2: 554.37, N2: 554.37, N3: 587.33 },
  'F' : { S: 349.23, R1: 369.99, R2: 392.00, G2: 392.00, G3: 415.30, M1: 466.16, M2: 493.88, P: 523.25, D1: 554.37, D2: 587.33, N2: 587.33, N3: 622.25 },
  'F#': { S: 369.99, R1: 392.00, R2: 415.30, G2: 415.30, G3: 440.00, M1: 493.88, M2: 523.25, P: 554.37, D1: 587.33, D2: 622.25, N2: 622.25, N3: 659.25 },
  'G' : { S: 392.00, R1: 415.30, R2: 440.00, G2: 440.00, G3: 466.16, M1: 523.25, M2: 554.37, P: 587.33, D1: 622.25, D2: 659.25, N2: 659.25, N3: 698.46 },
  'G#': { S: 415.30, R1: 440.00, R2: 466.16, G2: 466.16, G3: 493.88, M1: 554.37, M2: 587.33, P: 622.25, D1: 659.25, D2: 698.46, N2: 698.46, N3: 739.99 },
  'A' : { S: 440.00, R1: 466.16, R2: 493.88, G2: 493.88, G3: 523.25, M1: 587.33, M2: 622.25, P: 659.25, D1: 698.46, D2: 739.99, N2: 739.99, N3: 783.99 },
  'A#': { S: 466.16, R1: 493.88, R2: 523.25, G2: 523.25, G3: 554.37, M1: 622.25, M2: 659.25, P: 698.46, D1: 739.99, D2: 783.99, N2: 783.99, N3: 830.61 },
  'B' : { S: 493.88, R1: 523.25, R2: 554.37, G2: 554.37, G3: 587.33, M1: 659.25, M2: 698.46, P: 739.99, D1: 783.99, D2: 830.61, N2: 830.61, N3: 880.00 },
};

// Swara display names
window.SWARA_NAMES = {
  S: 'Sa', R1: 'Ri₁', R2: 'Ri₂', G2: 'Ga₂', G3: 'Ga₃',
  M1: 'Ma₁', M2: 'Ma₂', P: 'Pa', D1: 'Da₁', D2: 'Da₂',
  N2: 'Ni₂', N3: 'Ni₃'
};

// Raga definitions
window.RAGAS = [
  { name: 'Mayamalavagowla', melakarta: 15, aroha: 'S R₁ G₃ M₁ P D₁ N₃ Ṡ', avaroha: 'Ṡ N₃ D₁ P M₁ G₃ R₁ S', notes: 7, mood: 'Serene, devotional', time: 'Dawn' },
  { name: 'Shankarabharanam', melakarta: 29, aroha: 'S R₂ G₃ M₁ P D₂ N₃ Ṡ', avaroha: 'Ṡ N₃ D₂ P M₁ G₃ R₂ S', notes: 7, mood: 'Dignified, complete', time: 'Morning' },
  { name: 'Kalyani',          melakarta: 65, aroha: 'S R₂ G₃ M₂ P D₂ N₃ Ṡ', avaroha: 'Ṡ N₃ D₂ P M₂ G₃ R₂ S', notes: 7, mood: 'Joyful, complete', time: 'Afternoon' },
  { name: 'Todi',             melakarta: 8,  aroha: 'S R₁ G₂ M₁ P D₁ N₂ Ṡ', avaroha: 'Ṡ N₂ D₁ P M₁ G₂ R₁ S', notes: 7, mood: 'Profound, serious', time: 'Morning' },
  { name: 'Bhairavi',         janya: true,   aroha: 'S R₁ G₂ M₁ P D₁ N₂ Ṡ', avaroha: 'Ṡ N₂ D₁ P M₁ G₂ R₁ S', notes: 7, mood: 'Melancholic, emotion', time: 'Morning' },
  { name: 'Mohanam',          janya: true,   aroha: 'S R₂ G₃ P D₂ Ṡ',        avaroha: 'Ṡ D₂ P G₃ R₂ S',       notes: 5, mood: 'Romantic, charming', time: 'Evening' },
  { name: 'Hamsadhwani',      janya: true,   aroha: 'S R₂ G₃ P N₃ Ṡ',        avaroha: 'Ṡ N₃ P G₃ R₂ S',       notes: 5, mood: 'Auspicious, bright', time: 'Any' },
  { name: 'Malahari',         janya: true,   aroha: 'S R₁ M₁ P D₁ Ṡ',        avaroha: 'Ṡ N₃ D₁ P M₁ G₃ R₁ S', notes: 5, mood: 'Peaceful, morning', time: 'Dawn' },
  { name: 'Hindolam',         janya: true,   aroha: 'S G₂ M₁ D₁ N₂ Ṡ',       avaroha: 'Ṡ N₂ D₁ M₁ G₂ S',       notes: 5, mood: 'Melancholic, night', time: 'Night' },
  { name: 'Abhogi',           janya: true,   aroha: 'S R₂ G₂ M₁ D₂ Ṡ',       avaroha: 'Ṡ D₂ M₁ G₂ R₂ S',       notes: 5, mood: 'Serene, tender', time: 'Evening' },
];
