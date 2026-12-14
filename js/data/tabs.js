/**
 * Interactive Tablature Database & Song Library
 * Features:
 * - 🎮 Fun Video Game & Movie Themes (Mario, Star Wars, Pirates, Harry Potter, Godfather)
 * - 🎸 Iconic First Guitar Solos (Californication, Smells Like Teen Spirit, Let It Be)
 * - 🎼 Full Song Sections & Arpeggios (Nothing Else Matters, House of the Rising Sun, Stand By Me, Knockin' on Heaven's Door)
 * - 🟢 1-String Super Beginner Tunes
 * - ⚡ Classic Rock Riffs & Power Anthems (Brain Stew, TNT, Smoke on the Water)
 */

export const TAB_CATEGORIES = [
  { id: 'all', name: 'All Tabs & Songs', icon: '🌟' },
  { id: 'exercises', name: '🏋️ Beginner Drills & Exercises', icon: '🏋️' },
  { id: 'themes', name: '🎮 Themes & Movie Melodies', icon: '🎮' },
  { id: 'solos', name: '🎸 Iconic First Solos', icon: '🎸' },
  { id: 'full_songs', name: '🎼 Full Song Parts & Arpeggios', icon: '🎼' },
  { id: 'single_string', name: '🟢 1-String (Super Beginner)', icon: '🟢' },
  { id: 'riffs', name: '⚡ Rock & Punk Riffs', icon: '⚡' }
];

export const TAB_PRESETS = [
  // =========================================================================
  // 🎮 THEMES & MOVIE MELODIES (Most fun for beginners to show off!)
  // =========================================================================
  {
    id: 'super_mario_theme',
    title: 'Super Mario Bros (Overworld Theme)',
    artist: 'Nintendo / Koji Kondo',
    tabCategory: 'themes',
    stringCategory: 'two_string',
    difficulty: 'Beginner (Fun Melody)',
    tempo: 100,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The most iconic video game melody of all time! Starts with the famous triple-E intro, then launches into the bouncy main theme.',
    tips: 'Use your high E string (fret 0) and B string (frets 1 & 3). Practice the intro slowly: 0-0-0-1-0-3 on strings 1 & 2!',
    tabColumns: [
      // Intro: E E - E - C E - G
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 5, fret: 0 }], dur: 1.0, label: 'E' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.5, label: 'G' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 2, fret: 5 }], dur: 1.5, label: 'Low G' },
      { notes: [], dur: 1.0, label: '-' },
      // Main Bouncy Theme Part A: C - G - E - A - B - Bb A
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G' },
      { notes: [{ str: 2, fret: 2 }], dur: 1.0, label: 'E' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.75, label: 'A' },
      { notes: [{ str: 4, fret: 0 }], dur: 0.75, label: 'B' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'A#' },
      { notes: [{ str: 3, fret: 2 }], dur: 1.0, label: 'A' },
      // Finish: G - E - G - A - F - G - E - C - D - B
      { notes: [{ str: 3, fret: 0 }], dur: 0.66, label: 'G' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.66, label: 'E' },
      { notes: [{ str: 5, fret: 3 }], dur: 0.66, label: 'G' },
      { notes: [{ str: 5, fret: 5 }], dur: 1.0, label: 'A' },
      { notes: [{ str: 5, fret: 1 }], dur: 0.5, label: 'F' },
      { notes: [{ str: 5, fret: 3 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 5, fret: 0 }], dur: 1.0, label: 'E' }
    ]
  },
  {
    id: 'star_wars_imperial_march',
    title: 'The Imperial March (Darth Vader Theme)',
    artist: 'John Williams / Star Wars',
    tabCategory: 'themes',
    stringCategory: 'single_string',
    difficulty: 'Beginner (1-2 Strings)',
    tempo: 104,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The darkest and most powerful theme in cinematic history! Sounds incredible with crunchy electric guitar overdrive.',
    tips: 'Play with heavy, staccato pick strikes on the G and B strings.',
    tabColumns: [
      // G - G - G - Eb - Bb - G
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G' },
      { notes: [{ str: 2, fret: 1 }], dur: 0.75, label: 'Eb' },
      { notes: [{ str: 4, fret: 3 }], dur: 0.25, label: 'Bb' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G' },
      { notes: [{ str: 2, fret: 1 }], dur: 0.75, label: 'Eb' },
      { notes: [{ str: 4, fret: 3 }], dur: 0.25, label: 'Bb' },
      { notes: [{ str: 3, fret: 0 }], dur: 2.0, label: 'G' },
      // High section: D - D - D - Eb - Bb - F# - Eb - Bb - G
      { notes: [{ str: 5, fret: 10 }], dur: 1.0, label: 'D' },
      { notes: [{ str: 5, fret: 10 }], dur: 1.0, label: 'D' },
      { notes: [{ str: 5, fret: 10 }], dur: 1.0, label: 'D' },
      { notes: [{ str: 5, fret: 11 }], dur: 0.75, label: 'Eb' },
      { notes: [{ str: 4, fret: 11 }], dur: 0.25, label: 'Bb' },
      { notes: [{ str: 3, fret: 11 }], dur: 1.0, label: 'F#' },
      { notes: [{ str: 2, fret: 1 }], dur: 0.75, label: 'Eb' },
      { notes: [{ str: 4, fret: 3 }], dur: 0.25, label: 'Bb' },
      { notes: [{ str: 3, fret: 0 }], dur: 2.0, label: 'G' }
    ]
  },
  {
    id: 'pirates_caribbean',
    title: "He's a Pirate (Pirates of the Caribbean)",
    artist: 'Hans Zimmer / Klaus Badelt',
    tabCategory: 'themes',
    stringCategory: 'two_string',
    difficulty: 'Beginner (High Energy)',
    tempo: 140,
    timeSignature: '6/8',
    tuning: 'Standard (E A D G B E)',
    description: 'High-energy swashbuckling anthem! Fast, galloping melody across the D and G strings.',
    tips: 'Use alternate picking (down-up-down-up) to keep the rhythm bouncy like a galloping pirate ship.',
    tabColumns: [
      { notes: [{ str: 2, fret: 0 }], dur: 0.5, label: 'D' },
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 2, fret: 3 }], dur: 0.5, label: 'F' },
      { notes: [{ str: 2, fret: 3 }], dur: 1.0, label: 'F' },
      { notes: [{ str: 2, fret: 3 }], dur: 0.5, label: 'F' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A' },
      { notes: [{ str: 3, fret: 2 }], dur: 1.0, label: 'A' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A' },
      { notes: [{ str: 3, fret: 3 }], dur: 0.5, label: 'Bb' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G' },
      { notes: [{ str: 2, fret: 3 }], dur: 0.5, label: 'F' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G' },
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 2, fret: 0 }], dur: 1.5, label: 'D' }
    ]
  },
  {
    id: 'harry_potter_theme',
    title: "Hedwig's Theme (Harry Potter)",
    artist: 'John Williams',
    tabCategory: 'themes',
    stringCategory: 'two_string',
    difficulty: 'Beginner (Mystical Melody)',
    tempo: 90,
    timeSignature: '3/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The magical, mysterious waltz that introduces the wizarding world. Beautiful on clean electric guitar.',
    tips: 'Let each note sustain into the next to create a shimmering, enchanted sound.',
    tabColumns: [
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'B' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.5, label: 'E' },
      { notes: [{ str: 4, fret: 3 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 4, fret: 2 }], dur: 1.0, label: 'F#' },
      { notes: [{ str: 4, fret: 0 }], dur: 2.0, label: 'E' },
      { notes: [{ str: 5, fret: 2 }], dur: 1.0, label: 'B' },
      { notes: [{ str: 5, fret: 0 }], dur: 3.0, label: 'A' },
      { notes: [{ str: 4, fret: 2 }], dur: 3.0, label: 'F#' },
      // Part 2
      { notes: [{ str: 4, fret: 0 }], dur: 1.5, label: 'E' },
      { notes: [{ str: 4, fret: 3 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 4, fret: 2 }], dur: 1.0, label: 'F#' },
      { notes: [{ str: 3, fret: 3 }], dur: 2.0, label: 'D#' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'F' },
      { notes: [{ str: 3, fret: 0 }], dur: 3.0, label: 'B' }
    ]
  },
  {
    id: 'godfather_theme',
    title: 'The Godfather Theme (Speak Softly Love)',
    artist: 'Nino Rota',
    tabCategory: 'themes',
    stringCategory: 'single_string',
    difficulty: 'Super Beginner (Expressive)',
    tempo: 80,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Timeless, romantic, and tragic Italian melody. Played with delicate emotion across strings 2 and 3.',
    tips: 'Add a tiny bit of finger vibrato (wiggling the fretting finger) on the longer sustained notes.',
    tabColumns: [
      { notes: [{ str: 2, fret: 0 }], dur: 1.0, label: 'D' },
      { notes: [{ str: 3, fret: 2 }], dur: 1.0, label: 'A' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: 'B' },
      { notes: [{ str: 3, fret: 2 }], dur: 1.0, label: 'A' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C' },
      { notes: [{ str: 3, fret: 2 }], dur: 2.0, label: 'A' },
      { notes: [{ str: 3, fret: 3 }], dur: 1.0, label: 'Bb' },
      { notes: [{ str: 3, fret: 2 }], dur: 1.0, label: 'A' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G' },
      { notes: [{ str: 2, fret: 2 }], dur: 3.0, label: 'E' }
    ]
  },
  {
    id: 'happy_birthday',
    title: 'Happy Birthday (The Universal Party Trick)',
    artist: 'Traditional',
    tabCategory: 'themes',
    stringCategory: 'single_string',
    difficulty: 'Super Beginner (1-2 Strings)',
    tempo: 95,
    timeSignature: '3/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The single most useful melody any beginner guitarist will ever learn! Play it for friends and family.',
    tips: 'Played on the 3rd (G) and 2nd (B) strings. Frets: 0-0-2-0 on G string, then 1-0 on B string.',
    tabColumns: [
      { notes: [{ str: 3, fret: 0 }], dur: 0.75, label: 'G' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.25, label: 'G' },
      { notes: [{ str: 3, fret: 2 }], dur: 1.0, label: 'A' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C' },
      { notes: [{ str: 4, fret: 0 }], dur: 2.0, label: 'B' },
      // Phrase 2
      { notes: [{ str: 3, fret: 0 }], dur: 0.75, label: 'G' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.25, label: 'G' },
      { notes: [{ str: 3, fret: 2 }], dur: 1.0, label: 'A' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G' },
      { notes: [{ str: 4, fret: 3 }], dur: 1.0, label: 'D' },
      { notes: [{ str: 4, fret: 1 }], dur: 2.0, label: 'C' },
      // Climax
      { notes: [{ str: 3, fret: 0 }], dur: 0.75, label: 'G' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.25, label: 'G' },
      { notes: [{ str: 5, fret: 3 }], dur: 1.0, label: 'High G' },
      { notes: [{ str: 5, fret: 0 }], dur: 1.0, label: 'E' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: 'B' },
      { notes: [{ str: 3, fret: 2 }], dur: 1.0, label: 'A' },
      // Resolution
      { notes: [{ str: 5, fret: 1 }], dur: 0.75, label: 'F' },
      { notes: [{ str: 5, fret: 1 }], dur: 0.25, label: 'F' },
      { notes: [{ str: 5, fret: 0 }], dur: 1.0, label: 'E' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C' },
      { notes: [{ str: 4, fret: 3 }], dur: 1.0, label: 'D' },
      { notes: [{ str: 4, fret: 1 }], dur: 2.5, label: 'C' }
    ]
  },

  // =========================================================================
  // 🎸 ICONIC FIRST GUITAR SOLOS (Real Lead Guitar!)
  // =========================================================================
  {
    id: 'californication_solo',
    title: 'Californication (Complete Guitar Solo)',
    artist: 'Red Hot Chili Peppers / John Frusciante',
    tabCategory: 'solos',
    stringCategory: 'two_string',
    difficulty: 'Beginner-Intermediate (First Solo)',
    tempo: 96,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Widely considered the best first solo for any beginner electric guitarist! Lyrical, deeply emotional, and slow.',
    tips: 'Played on strings 2 and 3 around frets 9 to 14. Slide into fret 11 with confidence and let the high notes sing!',
    tabColumns: [
      // Measure 1: Slide into 11 on G, 10 on B
      { notes: [{ str: 3, fret: 9 }], dur: 0.5, label: '9' },
      { notes: [{ str: 3, fret: 11 }], dur: 1.5, label: '11' },
      { notes: [{ str: 4, fret: 10 }], dur: 1.0, label: '10' },
      { notes: [{ str: 3, fret: 11 }], dur: 1.0, label: '11' },
      // Measure 2: 12 on B -> 10 on B -> 11 on G
      { notes: [{ str: 4, fret: 12 }], dur: 1.5, label: '12' },
      { notes: [{ str: 4, fret: 10 }], dur: 0.5, label: '10' },
      { notes: [{ str: 3, fret: 11 }], dur: 2.0, label: '11' },
      // Measure 3: 14 on B -> 12 on B -> 10 on B
      { notes: [{ str: 4, fret: 14 }], dur: 1.5, label: '14' },
      { notes: [{ str: 4, fret: 12 }], dur: 0.5, label: '12' },
      { notes: [{ str: 4, fret: 10 }], dur: 1.0, label: '10' },
      { notes: [{ str: 3, fret: 11 }], dur: 1.0, label: '11' },
      // Measure 4: Resolution bend / slide
      { notes: [{ str: 4, fret: 12 }], dur: 1.5, label: '12' },
      { notes: [{ str: 4, fret: 10 }], dur: 0.5, label: '10' },
      { notes: [{ str: 3, fret: 9 }], dur: 2.0, label: '9' }
    ]
  },
  {
    id: 'smells_like_teen_spirit_solo',
    title: 'Smells Like Teen Spirit (Guitar Solo)',
    artist: 'Nirvana / Kurt Cobain',
    tabCategory: 'solos',
    stringCategory: 'two_string',
    difficulty: 'Beginner (Lead Solo)',
    tempo: 116,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Kurt Cobain’s iconic solo that doubles the vocal melody with crushing distortion and feedback.',
    tips: 'Slide from fret 8 down to 6 and 5 on the G string. Simple, rhythmic, and unforgettable!',
    tabColumns: [
      { notes: [{ str: 3, fret: 8 }], dur: 1.0, label: '8' },
      { notes: [{ str: 3, fret: 6 }], dur: 1.0, label: '6' },
      { notes: [{ str: 3, fret: 5 }], dur: 1.0, label: '5' },
      { notes: [{ str: 2, fret: 6 }], dur: 1.0, label: '6' },
      { notes: [{ str: 3, fret: 5 }], dur: 1.0, label: '5' },
      { notes: [{ str: 3, fret: 6 }], dur: 0.5, label: '6' },
      { notes: [{ str: 3, fret: 5 }], dur: 1.5, label: '5' },
      { notes: [{ str: 2, fret: 6 }], dur: 1.0, label: '6' },
      { notes: [{ str: 2, fret: 4 }], dur: 2.0, label: '4' }
    ]
  },
  {
    id: 'let_it_be_solo',
    title: 'Let It Be (Melodic Slow Solo)',
    artist: 'The Beatles / George Harrison',
    tabCategory: 'solos',
    stringCategory: 'two_string',
    difficulty: 'Beginner-Intermediate (Melodic)',
    tempo: 75,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'A masterclass in soulful, singing lead guitar phrasing using the C major & A minor pentatonic scale.',
    tips: 'Hold notes with your fingertip right behind the fret wire for pure, ringing sustain.',
    tabColumns: [
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: '7' },
      { notes: [{ str: 3, fret: 9 }], dur: 1.5, label: '9' },
      { notes: [{ str: 4, fret: 8 }], dur: 1.0, label: '8' },
      { notes: [{ str: 4, fret: 10 }], dur: 1.0, label: '10' },
      { notes: [{ str: 5, fret: 8 }], dur: 2.0, label: '8' },
      { notes: [{ str: 4, fret: 10 }], dur: 0.5, label: '10' },
      { notes: [{ str: 4, fret: 8 }], dur: 0.5, label: '8' },
      { notes: [{ str: 3, fret: 9 }], dur: 1.0, label: '9' },
      { notes: [{ str: 3, fret: 7 }], dur: 2.0, label: '7' }
    ]
  },

  // =========================================================================
  // 🎼 FULL SONG SECTIONS & ARPEGGIOS
  // =========================================================================
  {
    id: 'nothing_else_matters_intro',
    title: 'Nothing Else Matters (Full Intro Arpeggio)',
    artist: 'Metallica',
    tabCategory: 'full_songs',
    stringCategory: 'multi_string',
    difficulty: 'Beginner (Open String Arpeggio)',
    tempo: 72,
    timeSignature: '6/8',
    tuning: 'Standard (E A D G B E)',
    description: 'The most famous open-string fingerpicking/arpeggio intro in rock! James Hetfield wrote it while talking on the phone with his fretting hand free.',
    tips: 'Your left hand does ZERO work in the first 4 measures! All notes are open strings: Low E -> G -> B -> High E -> B -> G.',
    tabColumns: [
      // Measure 1: Open strings 6, 3, 2, 1, 2, 3
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: 'Low E' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: 'B' },
      { notes: [{ str: 5, fret: 0 }], dur: 1.0, label: 'High E' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: 'B' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G' },
      // Measure 2: Repeat open string cycle
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: 'Low E' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: 'B' },
      { notes: [{ str: 5, fret: 0 }], dur: 1.0, label: 'High E' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: 'B' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G' },
      // Measure 3: High 7th fret harmonic melody
      { notes: [{ str: 5, fret: 7 }], dur: 2.0, label: '7' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: '0' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: '0' },
      { notes: [{ str: 5, fret: 0 }], dur: 2.0, label: '0' }
    ]
  },
  {
    id: 'house_of_the_rising_sun',
    title: 'House of the Rising Sun (Full Arpeggio Verse)',
    artist: 'The Animals',
    tabCategory: 'full_songs',
    stringCategory: 'multi_string',
    difficulty: 'Beginner (Full Arpeggio)',
    tempo: 78,
    timeSignature: '6/8',
    tuning: 'Standard (E A D G B E)',
    description: 'The definitive 6/8 fingerpicking chord progression: Am -> C -> D -> F -> Am -> E -> Am -> E.',
    tips: 'Hold each chord shape firmly and pick down the strings (Bass -> 3rd -> 2nd -> 1st -> 2nd -> 3rd).',
    tabColumns: [
      // Am chord arpeggio
      { notes: [{ str: 1, fret: 0 }], dur: 0.5, label: 'A' },
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      // C chord arpeggio
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      // D chord arpeggio
      { notes: [{ str: 2, fret: 0 }], dur: 0.5, label: 'D' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A' },
      { notes: [{ str: 4, fret: 3 }], dur: 0.5, label: 'D' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.5, label: 'F#' },
      { notes: [{ str: 4, fret: 3 }], dur: 0.5, label: 'D' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A' },
      // F easy chord arpeggio
      { notes: [{ str: 2, fret: 3 }], dur: 0.5, label: 'F' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A' }
    ]
  },
  {
    id: 'stand_by_me_song',
    title: 'Stand By Me (Intro & Verse Progression)',
    artist: 'Ben E. King',
    tabCategory: 'full_songs',
    stringCategory: 'multi_string',
    difficulty: 'Beginner (Bassline + Strum)',
    tempo: 118,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The beloved classic combining the walking bassline and sweet acoustic/electric chord groove (A -> F#m -> D -> E7 -> A).',
    tips: 'Play the low bass note on beat 1, then strum the chord on beats 2 and 4 with a rhythmic backbeat.',
    tabColumns: [
      // A chord & bass walk
      { notes: [{ str: 1, fret: 0 }], dur: 1.0, label: 'A bass' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }], dur: 1.0, label: 'A' },
      { notes: [{ str: 1, fret: 4 }], dur: 1.0, label: 'C# bass' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }], dur: 1.0, label: 'A' },
      // F#m bass walk
      { notes: [{ str: 0, fret: 2 }], dur: 1.0, label: 'F# bass' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }, { str: 2, fret: 4 }], dur: 1.0, label: 'F#m' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: 'E bass' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }, { str: 2, fret: 4 }], dur: 1.0, label: 'F#m' },
      // D -> E7 -> A
      { notes: [{ str: 2, fret: 0 }], dur: 1.0, label: 'D bass' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }], dur: 1.0, label: 'D' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: 'E bass' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 3, fret: 1 }], dur: 1.0, label: 'E7' }
    ]
  },
  {
    id: 'knockin_on_heavens_door',
    title: "Knockin' on Heaven's Door (Full Strum Pattern)",
    artist: 'Bob Dylan / Guns N’ Roses',
    tabCategory: 'full_songs',
    stringCategory: 'multi_string',
    difficulty: 'Beginner (Full Chords)',
    tempo: 68,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'One of the most famous campfire and rock songs in history: G -> D -> Am7, then G -> D -> C.',
    tips: 'Use smooth down-down-down-up strumming. Let every chord ring full and open.',
    tabColumns: [
      // Measure 1: G -> D
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 3 }], dur: 2.0, label: 'G' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 2 }], dur: 2.0, label: 'D' },
      // Measure 2: Am
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 4.0, label: 'Am' },
      // Measure 3: G -> D
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 3 }], dur: 2.0, label: 'G' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 2 }], dur: 2.0, label: 'D' },
      // Measure 4: C
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 4.0, label: 'C' }
    ]
  },
  {
    id: 'boulevard_broken_dreams',
    title: 'Boulevard of Broken Dreams (Verse & Chorus)',
    artist: 'Green Day',
    tabCategory: 'full_songs',
    stringCategory: 'multi_string',
    difficulty: 'Beginner (Full Chords)',
    tempo: 84,
    timeSignature: '4/4',
    tuning: 'Standard (Capo 1 / Standard)',
    description: 'Atmospheric clean electric rhythm with Em - G - D - A open chord progression.',
    tips: 'Keep your strumming hand relaxed with smooth down-down-up-up-down-up strokes.',
    tabColumns: [
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 2.0, label: 'Em' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 3 }, { str: 5, fret: 3 }], dur: 2.0, label: 'G' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 2 }], dur: 2.0, label: 'D' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }, { str: 5, fret: 0 }], dur: 2.0, label: 'A' }
    ]
  },

  // =========================================================================
  // ⚡ ROCK & PUNK RIFFS
  // =========================================================================
  {
    id: 'brain_stew',
    title: 'Brain Stew (5-Power-Chord Slide)',
    artist: 'Green Day',
    tabCategory: 'riffs',
    stringCategory: 'two_string',
    difficulty: 'Beginner (Power Chords)',
    tempo: 76,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The ultimate power-chord practice song! 5 power chords sliding down the neck (A5 -> G5 -> F#5 -> F5 -> E5).',
    tips: 'Lock your index on root and ring on 5th. Slide your hand down one fret at a time, muting the strings during rests.',
    tabColumns: [
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 0.5, label: 'A5' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5' },
      { notes: [], dur: 0.5, label: 'X' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 0.5, label: 'G5' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5' },
      { notes: [], dur: 0.5, label: 'X' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 0.5, label: 'F#5' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 1.0, label: 'F#5' },
      { notes: [], dur: 0.5, label: 'X' },
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 0.5, label: 'F5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.5, label: 'E5' }
    ]
  },
  {
    id: 'tnt_acdc',
    title: 'T.N.T. (Oi! Power Riff)',
    artist: 'AC/DC',
    tabCategory: 'riffs',
    stringCategory: 'two_string',
    difficulty: 'Beginner (Power Chords)',
    tempo: 126,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Iconic hard-rock groove using open E5, G5, and A5 power chords with classic rock pauses.',
    tips: 'Hit the open E power chord hard, then jump to the 3rd fret G5 and 5th fret A5 on the beat.',
    tabColumns: [
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.5, label: 'E5' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 0.75, label: 'G5' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 0.75, label: 'A5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 2.0, label: 'E5' }
    ]
  },
  {
    id: 'smells_like_teen_spirit',
    title: 'Smells Like Teen Spirit (4-Power-Chord Grunge)',
    artist: 'Nirvana',
    tabCategory: 'riffs',
    stringCategory: 'multi_string',
    difficulty: 'Beginner-Intermediate',
    tempo: 116,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The anthem of 90s grunge! 4 power chords alternating between strings 6 and 5.',
    tips: 'F5 (fret 1 str 6) -> Bb5 (fret 1 str 5) -> Ab5 (fret 4 str 6) -> Db5 (fret 4 str 5).',
    tabColumns: [
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }, { str: 2, fret: 3 }], dur: 0.75, label: 'F5' },
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }, { str: 2, fret: 3 }], dur: 0.75, label: 'F5' },
      { notes: [{ str: 1, fret: 1 }, { str: 2, fret: 3 }, { str: 3, fret: 3 }], dur: 0.75, label: 'Bb5' },
      { notes: [{ str: 1, fret: 1 }, { str: 2, fret: 3 }, { str: 3, fret: 3 }], dur: 0.75, label: 'Bb5' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }, { str: 2, fret: 6 }], dur: 0.75, label: 'Ab5' },
      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }, { str: 2, fret: 6 }], dur: 0.75, label: 'Ab5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }, { str: 3, fret: 6 }], dur: 0.75, label: 'Db5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }, { str: 3, fret: 6 }], dur: 0.75, label: 'Db5' }
    ]
  },
  {
    id: 'smoke_on_the_water',
    title: 'Smoke on the Water (Classic Double-Stops)',
    artist: 'Deep Purple',
    tabCategory: 'riffs',
    stringCategory: 'two_string',
    difficulty: 'Beginner (2 Strings)',
    tempo: 112,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The standard 2-string version played with 4th intervals on strings 4 and 3.',
    tips: 'Pluck both the D and G strings together with your pick.',
    tabColumns: [
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 0 }], dur: 1, label: '0' },
      { notes: [{ str: 2, fret: 3 }, { str: 3, fret: 3 }], dur: 1, label: '3' },
      { notes: [{ str: 2, fret: 5 }, { str: 3, fret: 5 }], dur: 1.5, label: '5' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 0 }], dur: 1, label: '0' },
      { notes: [{ str: 2, fret: 3 }, { str: 3, fret: 3 }], dur: 1, label: '3' },
      { notes: [{ str: 2, fret: 6 }, { str: 3, fret: 6 }], dur: 0.5, label: '6' },
      { notes: [{ str: 2, fret: 5 }, { str: 3, fret: 5 }], dur: 1.5, label: '5' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 0 }], dur: 1, label: '0' },
      { notes: [{ str: 2, fret: 3 }, { str: 3, fret: 3 }], dur: 1, label: '3' },
      { notes: [{ str: 2, fret: 5 }, { str: 3, fret: 5 }], dur: 1.5, label: '5' },
      { notes: [{ str: 2, fret: 3 }, { str: 3, fret: 3 }], dur: 0.5, label: '3' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 0 }], dur: 1.5, label: '0' }
    ]
  },
  {
    id: 'seven_nation_army',
    title: 'Seven Nation Army (1-String Anthem)',
    artist: 'The White Stripes',
    tabCategory: 'single_string',
    stringCategory: 'single_string',
    difficulty: 'Super Beginner (1 String)',
    tempo: 120,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Instant anthemic riff played entirely on the 5th (A) string (Frets: 7 -> 7 -> 10 -> 7 -> 5 -> 3 -> 2).',
    tips: 'Slide smoothly from fret 7 up to fret 10, then step down frets 5 -> 3 -> 2.',
    tabColumns: [
      { notes: [{ str: 1, fret: 7 }], dur: 1.5, label: '7' },
      { notes: [{ str: 1, fret: 7 }], dur: 0.5, label: '7' },
      { notes: [{ str: 1, fret: 10 }], dur: 0.75, label: '10' },
      { notes: [{ str: 1, fret: 7 }], dur: 0.75, label: '7' },
      { notes: [{ str: 1, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 1, fret: 3 }], dur: 2.0, label: '3' },
      { notes: [{ str: 1, fret: 2 }], dur: 2.0, label: '2' }
    ]
  },

  // =========================================================================
  // ⚡ THE OFFSPRING & 90s PUNK ANTHEMS
  // =========================================================================
  {
    id: 'the_kids_arent_alright',
    title: "The Kids Aren't Alright (Intro Lead & Power Riff)",
    artist: 'The Offspring',
    tabCategory: 'riffs',
    stringCategory: 'two_string',
    difficulty: 'Beginner (Fast Punk Lead)',
    tempo: 145,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The definitive 90s punk intro! Fast, melodic single-note riff that explodes into driving A5 -> F5 -> C5 -> G5 power chords.',
    tips: 'Played on the 4th (D) string: Frets 7-7-7-10-9-7, then 5-5-5-8-7-5! Use alternate picking.',
    tabColumns: [
      // D string 7-7-7-10-9-7
      { notes: [{ str: 2, fret: 7 }], dur: 0.5, label: '7' },
      { notes: [{ str: 2, fret: 7 }], dur: 0.5, label: '7' },
      { notes: [{ str: 2, fret: 7 }], dur: 0.5, label: '7' },
      { notes: [{ str: 2, fret: 10 }], dur: 0.75, label: '10' },
      { notes: [{ str: 2, fret: 9 }], dur: 0.75, label: '9' },
      { notes: [{ str: 2, fret: 7 }], dur: 1.0, label: '7' },
      // D string 5-5-5-8-7-5
      { notes: [{ str: 2, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 2, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 2, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 2, fret: 8 }], dur: 0.75, label: '8' },
      { notes: [{ str: 2, fret: 7 }], dur: 0.75, label: '7' },
      { notes: [{ str: 2, fret: 5 }], dur: 1.0, label: '5' },
      // Power Chords blast: A5 -> F5 -> C5 -> G5
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5' },
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5' }
    ]
  },
  {
    id: 'come_out_and_play',
    title: "Come Out and Play (Keep 'Em Separated - Authentic Riff)",
    artist: 'The Offspring',
    tabCategory: 'riffs',
    stringCategory: 'two_string',
    difficulty: 'Intermediate (Iconic B Phrygian Box)',
    tempo: 158,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The authentic Middle-Eastern surf-punk riff in B Phrygian Dominant! Played across strings 5 (A) and 4 (D), finishing with punchy B5 power chords.',
    tips: 'Use index on D-fret 1, middle on frets 2, ring on A-fret 3, and pinky on D-fret 4. Keep picking bouncy and punch the B5 stabs!',
    tabColumns: [
      // Measure 1: B -> C -> D# -> E -> F#
      { notes: [{ str: 1, fret: 2 }], dur: 0.5, label: 'B' },
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'D#' },
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 2, fret: 4 }], dur: 0.75, label: 'F#' },
      // Measure 2: E -> D# -> C -> B
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'D#' },
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 1, fret: 2 }], dur: 1.0, label: 'B' },
      { notes: [], dur: 0.25, label: '-' },
      // Measure 3: Repetition 2
      { notes: [{ str: 1, fret: 2 }], dur: 0.5, label: 'B' },
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'D#' },
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 2, fret: 4 }], dur: 0.75, label: 'F#' },
      // Measure 4: Return with tail: E -> D# -> C -> B -> C -> B
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'D#' },
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 1, fret: 2 }], dur: 0.5, label: 'B' },
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 1, fret: 2 }], dur: 1.0, label: 'B' },
      // Pause for chant: "You gotta keep 'em separated!"
      { notes: [], dur: 1.5, label: 'Chant' },
      // Staccato B5 power chord punch
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.75, label: 'B5' },
      { notes: [], dur: 0.25, label: '-' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.75, label: 'B5' }
    ]
  },
  {
    id: 'come_out_and_play_single_string',
    title: "Come Out and Play (1-String Beginner Slide)",
    artist: 'The Offspring',
    tabCategory: 'riffs',
    stringCategory: 'single_string',
    difficulty: 'Super Beginner (1-String Slide)',
    tempo: 140,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Learn the famous Middle-Eastern hook sliding up and down the 2nd (B) string with just one finger! Accurately hits all the Phrygian dominant notes.',
    tips: 'Play entirely on the B string: 0 -> 1 -> 4 -> 5 -> 7 -> 5 -> 4 -> 1 -> 0! Slide smoothly up to fret 7 and back down.',
    tabColumns: [
      // Measure 1: 0 -> 1 -> 4 -> 5 -> 7
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: '0 (B)' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: '1 (C)' },
      { notes: [{ str: 4, fret: 4 }], dur: 0.5, label: '4 (D#)' },
      { notes: [{ str: 4, fret: 5 }], dur: 0.5, label: '5 (E)' },
      { notes: [{ str: 4, fret: 7 }], dur: 0.75, label: '7 (F#)' },
      // Measure 2: 5 -> 4 -> 1 -> 0
      { notes: [{ str: 4, fret: 5 }], dur: 0.5, label: '5 (E)' },
      { notes: [{ str: 4, fret: 4 }], dur: 0.5, label: '4 (D#)' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: '1 (C)' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: '0 (B)' },
      { notes: [], dur: 0.25, label: '-' },
      // Measure 3: Second repetition
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: '0 (B)' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: '1 (C)' },
      { notes: [{ str: 4, fret: 4 }], dur: 0.5, label: '4 (D#)' },
      { notes: [{ str: 4, fret: 5 }], dur: 0.5, label: '5 (E)' },
      { notes: [{ str: 4, fret: 7 }], dur: 0.75, label: '7 (F#)' },
      // Measure 4: Return with tail
      { notes: [{ str: 4, fret: 5 }], dur: 0.5, label: '5 (E)' },
      { notes: [{ str: 4, fret: 4 }], dur: 0.5, label: '4 (D#)' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: '1 (C)' },
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: '0 (B)' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: '1 (C)' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: '0 (B)' },
      // Rest for the chant: "You gotta keep 'em separated!"
      { notes: [], dur: 1.5, label: 'Chant' },
      // Open B stabs
      { notes: [{ str: 4, fret: 0 }], dur: 0.75, label: '0 (B)' },
      { notes: [], dur: 0.25, label: '-' },
      { notes: [{ str: 4, fret: 0 }], dur: 0.75, label: '0 (B)' }
    ]
  },
  {
    id: 'self_esteem',
    title: 'Self Esteem (Intro & Verse Riff)',
    artist: 'The Offspring',
    tabCategory: 'riffs',
    stringCategory: 'two_string',
    difficulty: 'Beginner (Power Chords)',
    tempo: 104,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The huge 90s alternative anthem. Heavy power chords with two muted palm chugs (X-X) between each chord.',
    tips: 'Strum A5 -> mute-mute -> F5 -> mute-mute -> C5 -> mute-mute -> G5.',
    tabColumns: [
      // A5
      { notes: [{ str: 0, fret: 5 }, { str: 1, fret: 7 }], dur: 1.0, label: 'A5' },
      { notes: [{ str: 0, fret: 5 }, { str: 1, fret: 7 }], dur: 0.5, label: 'A5' },
      { notes: [], dur: 0.5, label: 'X' },
      // F5
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 0.5, label: 'F5' },
      { notes: [], dur: 0.5, label: 'X' },
      // C5
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 0.5, label: 'C5' },
      { notes: [], dur: 0.5, label: 'X' },
      // G5
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5' }
    ]
  },

  // =========================================================================
  // ⚡ IMAGINE DRAGONS ANTHEMS
  // =========================================================================
  {
    id: 'demons_imagine_dragons',
    title: 'Demons (Intro Arpeggio & Main Progression)',
    artist: 'Imagine Dragons',
    tabCategory: 'full_songs',
    stringCategory: 'multi_string',
    difficulty: 'Beginner (Clean Pluck)',
    tempo: 90,
    timeSignature: '4/4',
    tuning: 'Standard (Capo 1 / Standard)',
    description: 'The soaring global hit! Features the crisp clean guitar picking pattern over C -> G -> Am -> F with the famous melody line.',
    tips: 'Hold the open chord shape and pick Bass note -> 3rd string -> 2nd string -> 1st string.',
    tabColumns: [
      // C chord pluck
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G' },
      // G chord pluck
      { notes: [{ str: 0, fret: 3 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: 'B' },
      { notes: [{ str: 5, fret: 3 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: 'B' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G' },
      // Am chord pluck
      { notes: [{ str: 1, fret: 0 }], dur: 0.5, label: 'A' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C' },
      { notes: [{ str: 3, fret: 2 }], dur: 1.0, label: 'A' },
      // F chord pluck
      { notes: [{ str: 2, fret: 3 }], dur: 0.5, label: 'F' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C' },
      { notes: [{ str: 3, fret: 2 }], dur: 1.0, label: 'A' }
    ]
  },
  {
    id: 'radioactive_imagine_dragons',
    title: 'Radioactive (Heavy Distortion Groove)',
    artist: 'Imagine Dragons',
    tabCategory: 'full_songs',
    stringCategory: 'multi_string',
    difficulty: 'Beginner (Heavy Rhythm)',
    tempo: 136,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Massive stadium rock energy with the Am -> C -> G -> D progression and heavy palm-muted electric guitar chugs.',
    tips: 'Use heavy downstrokes with overdrive. Accentuate the downbeat of each chord change!',
    tabColumns: [
      // Am
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }], dur: 2.0, label: 'Am' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 2.0, label: 'Am chug' },
      // C
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }], dur: 2.0, label: 'C' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }], dur: 2.0, label: 'C chug' },
      // G
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }], dur: 2.0, label: 'G' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }], dur: 2.0, label: 'G chug' },
      // D
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }], dur: 2.0, label: 'D' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 2.0, label: 'D chug' }
    ]
  },
  {
    id: 'believer_imagine_dragons',
    title: 'Believer (Driving Rock Cadence)',
    artist: 'Imagine Dragons',
    tabCategory: 'riffs',
    stringCategory: 'two_string',
    difficulty: 'Beginner (Punchy Stabs)',
    tempo: 125,
    timeSignature: '12/8',
    tuning: 'Standard (E A D G B E)',
    description: 'The explosive hit with driving, percussive power chords: Am (A5) -> F (F5) -> E (E5).',
    tips: 'Play sharp, punchy downstrokes. Rest your picking palm on the strings right after striking for a tight stop.',
    tabColumns: [
      { notes: [{ str: 0, fret: 5 }, { str: 1, fret: 7 }], dur: 1.0, label: 'A5' },
      { notes: [{ str: 0, fret: 5 }, { str: 1, fret: 7 }], dur: 0.5, label: 'A5' },
      { notes: [{ str: 0, fret: 5 }, { str: 1, fret: 7 }], dur: 1.5, label: 'A5' },
      { notes: [], dur: 0.5, label: 'X' },
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 0.5, label: 'F5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 2.0, label: 'E5' }
    ]
  },
  {
    id: 'overthinker_hudson_stone',
    title: 'Overthinker (Indie-Rock Power Riff)',
    artist: 'Hudson Stone',
    tabCategory: 'riffs',
    stringCategory: 'two_string',
    difficulty: 'Beginner (Power Chords)',
    tempo: 158,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The driving debut single by Hudson Stone! Driven by an infectious C#5 -> E5 -> B5 -> F#5 punchy electric guitar power progression.',
    tips: 'Use crisp downstrokes with a crunchy electric overdrive. Keep the rhythm tight: hit C#5 on fret 4 (A string), open E5, B5 on fret 2 (A string), and F#5 on fret 2 (Low E string)!',
    tabColumns: [
      // Measure 1: C#5 (Fret 4 on A string, Fret 6 on D string)
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.75, label: 'C#5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.75, label: 'C#5' },
      { notes: [], dur: 0.5, label: 'X' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5' },
      // Measure 2: E5 (Open Low E string, Fret 2 on A string)
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.75, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.75, label: 'E5' },
      { notes: [], dur: 0.5, label: 'X' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5' },
      // Measure 3: B5 (Fret 2 on A string, Fret 4 on D string)
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.75, label: 'B5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.75, label: 'B5' },
      { notes: [], dur: 0.5, label: 'X' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.0, label: 'B5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.0, label: 'B5' },
      // Measure 4: F#5 (Fret 2 on Low E string, Fret 4 on A string)
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 0.75, label: 'F#5' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 0.75, label: 'F#5' },
      { notes: [], dur: 0.5, label: 'X' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 1.0, label: 'F#5' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 1.0, label: 'F#5' }
    ]
  },
  {
    id: 'overthinker_melody',
    title: 'Overthinker (Chorus Vocal Hook & Lead Melody)',
    artist: 'Hudson Stone',
    tabCategory: 'solos',
    stringCategory: 'two_string',
    difficulty: 'Beginner (Lead Melody)',
    tempo: 158,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The catchy chorus vocal hook from Hudson Stone\'s debut: "Oh, I\'m an overthinker, thinkin\'... but I never thought twice about you!"',
    tips: 'Played across the top 2 strings (B and High E). Use index finger on fret 2 and ring finger on fret 4 for smooth transitions.',
    tabColumns: [
      // "Oh, I'm an over-" (B -> C# -> E -> F# -> G# -> G#)
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: 'B' },
      { notes: [{ str: 4, fret: 2 }], dur: 0.5, label: 'C#' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.5, label: 'F#' },
      { notes: [{ str: 5, fret: 4 }], dur: 1.0, label: 'G#' },
      { notes: [{ str: 5, fret: 4 }], dur: 1.0, label: 'G#' },
      // "-thinker, thinkin'" (G# -> F# -> E -> E)
      { notes: [{ str: 5, fret: 4 }], dur: 0.75, label: 'G#' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.75, label: 'F#' },
      { notes: [{ str: 5, fret: 0 }], dur: 1.5, label: 'E' },
      { notes: [], dur: 1.0, label: '-' },
      // "Everything that I say" (E E E E F# G#)
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.5, label: 'F#' },
      { notes: [{ str: 5, fret: 4 }], dur: 1.5, label: 'G#' },
      // "Everything that I try to do" (G# G# G# F# E F#)
      { notes: [{ str: 5, fret: 4 }], dur: 0.5, label: 'G#' },
      { notes: [{ str: 5, fret: 4 }], dur: 0.5, label: 'G#' },
      { notes: [{ str: 5, fret: 4 }], dur: 0.5, label: 'G#' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.5, label: 'F#' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 5, fret: 2 }], dur: 1.5, label: 'F#' },
      // "I'm overthinkin', thinkin'" (G# -> F# -> E -> E)
      { notes: [{ str: 5, fret: 4 }], dur: 0.75, label: 'G#' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.75, label: 'F#' },
      { notes: [{ str: 5, fret: 0 }], dur: 1.0, label: 'E' },
      { notes: [{ str: 5, fret: 0 }], dur: 1.5, label: 'E' },
      // "But I never thought twice, never thought twice about you"
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: 'B' },
      { notes: [{ str: 4, fret: 2 }], dur: 0.5, label: 'C#' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.5, label: 'F#' },
      { notes: [{ str: 5, fret: 4 }], dur: 1.0, label: 'G#' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.5, label: 'F#' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 5, fret: 2 }], dur: 1.0, label: 'F#' },
      { notes: [{ str: 5, fret: 0 }], dur: 2.0, label: 'E' }
    ]
  },
  {
    id: 'overthinker_single_string',
    title: 'Overthinker (1-String Super Beginner Slide)',
    artist: 'Hudson Stone',
    tabCategory: 'single_string',
    stringCategory: 'single_string',
    difficulty: 'Super Beginner (1 String)',
    stringTarget: 'Low 6th String (E)',
    tempo: 158,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Play the whole song on just the thickest 6th string! Slide between fret 9 (C#), open 0 (E), fret 7 (B), and fret 2 (F#). Instant day-one rock success!',
    tips: 'Slide your index finger along the 6th string: 9 -> 0 -> 7 -> 2. Count 4 steady beats for each note.',
    tabColumns: [
      // Measure 1: Fret 9 (C#)
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)' },
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)' },
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)' },
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)' },
      // Measure 2: Fret 0 (Open E)
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)' },
      // Measure 3: Fret 7 (B)
      { notes: [{ str: 0, fret: 7 }], dur: 1.0, label: '7 (B)' },
      { notes: [{ str: 0, fret: 7 }], dur: 1.0, label: '7 (B)' },
      { notes: [{ str: 0, fret: 7 }], dur: 1.0, label: '7 (B)' },
      { notes: [{ str: 0, fret: 7 }], dur: 1.0, label: '7 (B)' },
      // Measure 4: Fret 2 (F#)
      { notes: [{ str: 0, fret: 2 }], dur: 1.0, label: '2 (F#)' },
      { notes: [{ str: 0, fret: 2 }], dur: 1.0, label: '2 (F#)' },
      { notes: [{ str: 0, fret: 2 }], dur: 1.0, label: '2 (F#)' },
      { notes: [{ str: 0, fret: 2 }], dur: 1.0, label: '2 (F#)' }
    ]
  },

  // =========================================================================
  // ⚡ WEEZER (OK HUMAN)
  // =========================================================================
  {
    id: 'all_my_favorite_songs_chords',
    title: 'All My Favorite Songs (Chorus & Verse Chords — Key of E)',
    artist: 'Weezer',
    tabCategory: 'full_songs',
    stringCategory: 'multi_string',
    difficulty: 'Beginner-Intermediate (Chords)',
    tempo: 81,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Weezer\'s orchestral alt-pop hit from OK Human! Plays the bittersweet Chorus/Verse loop (E → G#7 → C#m → A) followed by the Post-Chorus hook ("I don\'t know what\'s wrong with me": A → E → G#7 → C#m).',
    tips: 'Use the no-barre G#7 (4-x-4-5-4-x) and C#m (x-4-6-6-5-x) shapes from the Chord Library so you can change smoothly every 2 beats!',
    tabColumns: [
      // Chorus Phrase 1: "All my favorite songs are slow and sad"
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: 'E' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: 'E' },
      { notes: [{ str: 0, fret: 4 }, { str: 2, fret: 4 }, { str: 3, fret: 5 }, { str: 4, fret: 4 }], dur: 1.0, label: 'G#7' },
      { notes: [{ str: 0, fret: 4 }, { str: 2, fret: 4 }, { str: 3, fret: 5 }, { str: 4, fret: 4 }], dur: 1.0, label: 'G#7' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }, { str: 3, fret: 6 }, { str: 4, fret: 5 }], dur: 1.0, label: 'C#m' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }, { str: 3, fret: 6 }, { str: 4, fret: 5 }], dur: 1.0, label: 'C#m' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }, { str: 5, fret: 0 }], dur: 1.0, label: 'A' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }, { str: 5, fret: 0 }], dur: 1.0, label: 'A' },
      // Chorus Phrase 2: "All my favorite people make me mad"
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: 'E' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: 'E' },
      { notes: [{ str: 0, fret: 4 }, { str: 2, fret: 4 }, { str: 3, fret: 5 }, { str: 4, fret: 4 }], dur: 1.0, label: 'G#7' },
      { notes: [{ str: 0, fret: 4 }, { str: 2, fret: 4 }, { str: 3, fret: 5 }, { str: 4, fret: 4 }], dur: 1.0, label: 'G#7' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }, { str: 3, fret: 6 }, { str: 4, fret: 5 }], dur: 1.0, label: 'C#m' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }, { str: 3, fret: 6 }, { str: 4, fret: 5 }], dur: 1.0, label: 'C#m' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }, { str: 5, fret: 0 }], dur: 1.0, label: 'A' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }, { str: 5, fret: 0 }], dur: 1.0, label: 'A' },
      // Post-Chorus: "I don't know what's wrong with me (ooh, ooh, ooh)"
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }, { str: 5, fret: 0 }], dur: 1.0, label: 'A' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }, { str: 5, fret: 0 }], dur: 1.0, label: 'A' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: 'E' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: 'E' },
      { notes: [{ str: 0, fret: 4 }, { str: 2, fret: 4 }, { str: 3, fret: 5 }, { str: 4, fret: 4 }], dur: 1.0, label: 'G#7' },
      { notes: [{ str: 0, fret: 4 }, { str: 2, fret: 4 }, { str: 3, fret: 5 }, { str: 4, fret: 4 }], dur: 1.0, label: 'G#7' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }, { str: 3, fret: 6 }, { str: 4, fret: 5 }], dur: 2.0, label: 'C#m' }
    ]
  },
  {
    id: 'all_my_favorite_songs_easy_open',
    title: 'All My Favorite Songs (Easy Open Arpeggio — C / Capo 4)',
    artist: 'Weezer',
    tabCategory: 'full_songs',
    stringCategory: 'multi_string',
    difficulty: 'Beginner (Open Chords)',
    tempo: 81,
    timeSignature: '4/4',
    tuning: 'Standard (Capo 4 for Original Pitch / Open Standard)',
    description: 'Beginner-friendly open chord arpeggio using C → E7 → Am → F for the Chorus and F → C → E7 → Am for the Post-Chorus! Put a capo on fret 4 to match the studio E Major key.',
    tips: 'Hold each Electric Dozen chord shape steady and pluck Bass → G → B → High E in smooth 8th notes.',
    tabColumns: [
      // Chorus: C -> E7 -> Am -> F
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E7' },
      { notes: [{ str: 2, fret: 0 }], dur: 0.5, label: 'D' },
      { notes: [{ str: 3, fret: 1 }], dur: 0.5, label: 'G#' },
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: 'B' },
      { notes: [{ str: 1, fret: 0 }], dur: 0.5, label: 'Am' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 2, fret: 3 }], dur: 0.5, label: 'F' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      // Post-Chorus: F -> C -> E7 -> Am (sustained chord)
      { notes: [{ str: 2, fret: 3 }], dur: 0.5, label: 'F' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E7' },
      { notes: [{ str: 2, fret: 0 }], dur: 0.5, label: 'D' },
      { notes: [{ str: 3, fret: 1 }], dur: 0.5, label: 'G#' },
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: 'B' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 2.0, label: 'Am' }
    ]
  },
  {
    id: 'all_my_favorite_songs_intro',
    title: 'All My Favorite Songs (Baroque-Pop Intro Melody)',
    artist: 'Weezer',
    tabCategory: 'solos',
    stringCategory: 'multi_string',
    difficulty: 'Beginner (1st-Position Lead)',
    tempo: 161,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The sparkling OK Human orchestral intro arranged in 1st position (Key of Ab Major)! Right after this 8-bar melody finishes, the song surprises listeners by modulating into E Major for the Chorus.',
    tips: 'Keep your hand anchored in 1st position (Index = Fret 1, Middle = Fret 2, Ring = Fret 3, Pinky = Fret 4) across the D, G, and B strings. Try Clean Electric tone!',
    tabColumns: [
      // Bar 1
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'Eb' },
      { notes: [{ str: 3, fret: 1 }], dur: 0.5, label: 'Ab' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 3, fret: 3 }], dur: 1.5, label: 'Bb' },
      // Bar 2
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'Eb' },
      { notes: [{ str: 3, fret: 3 }], dur: 0.5, label: 'Bb' },
      { notes: [{ str: 4, fret: 2 }], dur: 1.5, label: 'Db' },
      { notes: [{ str: 4, fret: 2 }], dur: 1.5, label: 'Db' },
      // Bar 3
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'Eb' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 4, fret: 4 }], dur: 1.0, label: 'Eb' },
      { notes: [{ str: 4, fret: 4 }], dur: 0.5, label: 'Eb' },
      { notes: [{ str: 4, fret: 2 }], dur: 1.0, label: 'Db' },
      { notes: [{ str: 4, fret: 2 }], dur: 0.5, label: 'Db' },
      // Bar 4
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C' },
      { notes: [{ str: 3, fret: 3 }], dur: 2.0, label: 'Bb' },
      // Bar 5 (Repeat Bar 1)
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'Eb' },
      { notes: [{ str: 3, fret: 1 }], dur: 0.5, label: 'Ab' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 3, fret: 3 }], dur: 1.5, label: 'Bb' },
      // Bar 6 (Repeat Bar 2)
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'Eb' },
      { notes: [{ str: 3, fret: 3 }], dur: 0.5, label: 'Bb' },
      { notes: [{ str: 4, fret: 2 }], dur: 1.5, label: 'Db' },
      { notes: [{ str: 4, fret: 2 }], dur: 1.5, label: 'Db' },
      // Bar 7 (Repeat Bar 3)
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'Eb' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 4, fret: 4 }], dur: 1.0, label: 'Eb' },
      { notes: [{ str: 4, fret: 4 }], dur: 0.5, label: 'Eb' },
      { notes: [{ str: 4, fret: 2 }], dur: 1.0, label: 'Db' },
      { notes: [{ str: 4, fret: 2 }], dur: 0.5, label: 'Db' },
      // Bar 8 (Final cadence to Ab)
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 3, fret: 3 }], dur: 0.5, label: 'Bb' },
      { notes: [{ str: 3, fret: 3 }], dur: 0.5, label: 'Bb' },
      { notes: [{ str: 3, fret: 1 }], dur: 0.5, label: 'Ab' },
      { notes: [{ str: 3, fret: 1 }], dur: 1.5, label: 'Ab' }
    ]
  },
  {
    id: 'all_my_favorite_songs_riff',
    title: 'All My Favorite Songs (Live Rock Power Riff)',
    artist: 'Weezer',
    tabCategory: 'riffs',
    stringCategory: 'two_string',
    difficulty: 'Beginner (Power Chords)',
    tempo: 161,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Crank the Overdrive! Play Weezer\'s live electric guitar power-chord arrangement for both the Chorus (E5 → G#5 → C#5 → A5) and the Post-Chorus hook (A5 → E5 → G#5 → C#5).',
    tips: 'Use crisp downstrokes on beats 1, 2+, 3, 4: hit open E5, slide to G#5 (fret 4 Low E), drop to C#5 (fret 4 A string), and resolve to open A5!',
    tabColumns: [
      // Chorus: E5 -> G#5 -> C#5 -> A5
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5' },

      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'G#5' },
      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 0.5, label: 'G#5' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'G#5' },
      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'G#5' },

      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5' },

      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 0.5, label: 'A5' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5' },

      // Post-Chorus: A5 -> E5 -> G#5 -> C#5
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 0.5, label: 'A5' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5' },

      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5' },

      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'G#5' },
      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 0.5, label: 'G#5' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'G#5' },
      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'G#5' },

      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5' }
    ]
  },
  {
    id: 'all_my_favorite_songs_single_string',
    title: 'All My Favorite Songs (1-String Super Beginner Slide)',
    artist: 'Weezer',
    tabCategory: 'single_string',
    stringCategory: 'single_string',
    difficulty: 'Super Beginner (1 String)',
    stringTarget: 'Low 6th String (E)',
    tempo: 161,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Play along with the whole Weezer song on just the thickest 6th string! Covers both the Chorus (0 → 4 → 9 → 5) and the Post-Chorus hook (5 → 0 → 4 → 9).',
    tips: 'Slide one finger cleanly along the 6th string: Chorus is 0 (E) → 4 (G#) → 9 (C#) → 5 (A), then Post-Chorus goes 5 (A) → 0 (E) → 4 (G#) → 9 (C#).',
    tabColumns: [
      // Chorus Measure 1: 0 (E)
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)' },
      // Chorus Measure 2: 4 (G#)
      { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: '4 (G#)' },
      { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: '4 (G#)' },
      { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: '4 (G#)' },
      { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: '4 (G#)' },
      // Chorus Measure 3: 9 (C#)
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)' },
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)' },
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)' },
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)' },
      // Chorus Measure 4: 5 (A)
      { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: '5 (A)' },
      { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: '5 (A)' },
      { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: '5 (A)' },
      { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: '5 (A)' },
      // Post-Chorus Measure 5: 5 (A)
      { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: '5 (A)' },
      { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: '5 (A)' },
      { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: '5 (A)' },
      { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: '5 (A)' },
      // Post-Chorus Measure 6: 0 (E)
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)' },
      // Post-Chorus Measure 7: 4 (G#)
      { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: '4 (G#)' },
      { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: '4 (G#)' },
      { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: '4 (G#)' },
      { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: '4 (G#)' },
      // Post-Chorus Measure 8: 9 (C#)
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)' },
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)' },
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)' },
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)' }
    ]
  },

  // =========================================================================
  // 🎸 THE ALL-AMERICAN REJECTS COLLECTION (Pop-Punk Anthems & Arpeggios)
  // =========================================================================
  {
    id: 'aar_dirty_little_secret_riff',
    title: 'Dirty Little Secret (Pop-Punk Power Riff)',
    artist: 'The All-American Rejects',
    tabCategory: 'riffs',
    stringCategory: 'two_string',
    difficulty: 'Beginner (High-Energy Power Chords)',
    tempo: 144,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'High-octane 2000s pop-punk classic! Drives through E5 → B5 → C#5 → A5 with crisp eighth-note energy and a bright octave hook. (Played in Standard E — studio recording is ½-step down in E♭.)',
    tips: 'Keep your wrist loose for steady eighth-note downstrokes! Anchor on open E5 (0-2), jump to B5 (2-4 on A/D), slide up two frets to C#5 (4-6), and open up on A5 (0-2 on A/D).',
    tabColumns: [
      // Measure 1: E5 driving chugs
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5' },
      // Measure 2: B5
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.0, label: 'B5' },
      // Measure 3: C#5
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5' },
      // Measure 4: A5 + bright octave hook turnaround
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5' },
      { notes: [{ str: 3, fret: 4 }, { str: 5, fret: 7 }], dur: 0.5, label: 'B oct' },
      { notes: [{ str: 3, fret: 6 }, { str: 5, fret: 9 }], dur: 0.5, label: 'C# oct' },
      { notes: [{ str: 3, fret: 4 }, { str: 5, fret: 7 }], dur: 0.5, label: 'B oct' },
      { notes: [{ str: 3, fret: 1 }, { str: 5, fret: 4 }], dur: 0.5, label: 'G# oct' }
    ]
  },
  {
    id: 'aar_gives_you_hell_riff',
    title: 'Gives You Hell (Staccato Groove & Chorus)',
    artist: 'The All-American Rejects',
    tabCategory: 'riffs',
    stringCategory: 'two_string',
    difficulty: 'Beginner (Bouncy Groove)',
    tempo: 100,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Native Standard E Major! Opens with the unmistakable punchy staccato verse groove, then explodes into the sing-along E5 → B5 → C#5 → A5 chorus.',
    tips: 'Leave crisp rests between the verse hits so the groove bounces, then let the chorus power chords ring out wide open!',
    tabColumns: [
      // Verse staccato groove: E - E - B - B - C# - C# - A - B
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 2 }], dur: 0.5, label: 'B' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 2 }], dur: 0.5, label: 'B' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 4 }], dur: 0.5, label: 'C#' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 4 }], dur: 0.5, label: 'C#' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 0 }], dur: 0.5, label: 'A' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 2 }], dur: 1.0, label: 'B' },
      // Chorus power chords: E5 -> B5 -> C#5 -> A5
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.0, label: 'B5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.0, label: 'B5' }
    ]
  },
  {
    id: 'aar_move_along_riff',
    title: 'Move Along (Stomping Intro & Chorus)',
    artist: 'The All-American Rejects',
    tabCategory: 'riffs',
    stringCategory: 'two_string',
    difficulty: 'Beginner (Anthem Chug)',
    tempo: 110,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Built around a thunderous palm-muted drum-and-guitar stomp that opens up into a huge D5 → A5 → B5 → G5 pop-rock chorus. (Arranged in Standard D — studio is ½-step up in E♭.)',
    tips: 'Mute the intro D5 chugs lightly with the side of your picking hand, then lift off for the wide-open chorus chords!',
    tabColumns: [
      // Stomping intro pulse on D5
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 0.5, label: 'D5' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 0.5, label: 'D5' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 0.5, label: 'D5' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 0.5, label: 'D5' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 0.5, label: 'D5' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 0.5, label: 'D5' },
      // Chorus: D5 -> A5 -> B5 -> G5
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 1.0, label: 'D5' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 0.5, label: 'D5' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 0.5, label: 'D5' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 0.5, label: 'A5' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 0.5, label: 'A5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.0, label: 'B5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5' },
      // Melodic chorus hook: D - E - F# - E - D - A
      { notes: [{ str: 4, fret: 3 }], dur: 0.5, label: 'D' },
      { notes: [{ str: 4, fret: 5 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 4, fret: 7 }], dur: 1.0, label: 'F#' },
      { notes: [{ str: 4, fret: 5 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 4, fret: 3 }], dur: 0.5, label: 'D' },
      { notes: [{ str: 3, fret: 2 }], dur: 1.0, label: 'A' }
    ]
  },
  {
    id: 'aar_swing_swing_full',
    title: 'Swing, Swing (Shimmering Intro & Chorus)',
    artist: 'The All-American Rejects',
    tabCategory: 'full_songs',
    stringCategory: 'multi_string',
    difficulty: 'Beginner-Intermediate (Arpeggio + Chorus)',
    tempo: 128,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Their breakout hit in native F# Major! Starts with the sparkling clean arpeggio intro, then kicks on overdrive for the F#5 → B5 → C#5 → B5 chorus.',
    tips: 'Let the intro notes ring into each other like bells (frets 4, 6, 7 on D/G/B), then switch to chunky 2-finger power chords on the low strings for the chorus!',
    tabColumns: [
      // Shimmering clean arpeggio intro (F# -> B -> C# -> B)
      { notes: [{ str: 2, fret: 4 }], dur: 0.5, label: 'F#' },
      { notes: [{ str: 3, fret: 6 }], dur: 0.5, label: 'C#' },
      { notes: [{ str: 4, fret: 7 }], dur: 0.5, label: 'F#' },
      { notes: [{ str: 3, fret: 6 }], dur: 0.5, label: 'C#' },
      { notes: [{ str: 2, fret: 4 }], dur: 0.5, label: 'F#' },
      { notes: [{ str: 3, fret: 6 }], dur: 0.5, label: 'C#' },
      { notes: [{ str: 4, fret: 7 }], dur: 1.0, label: 'F#' },

      { notes: [{ str: 2, fret: 4 }], dur: 0.5, label: 'F#' },
      { notes: [{ str: 3, fret: 4 }], dur: 0.5, label: 'B' },
      { notes: [{ str: 4, fret: 7 }], dur: 0.5, label: 'F#' },
      { notes: [{ str: 3, fret: 4 }], dur: 0.5, label: 'B' },
      { notes: [{ str: 2, fret: 6 }], dur: 0.5, label: 'G#' },
      { notes: [{ str: 3, fret: 6 }], dur: 0.5, label: 'C#' },
      { notes: [{ str: 4, fret: 6 }], dur: 1.0, label: 'F' },

      // Overdrive Chorus: F#5 -> B5 -> C#5 -> B5
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 1.0, label: 'F#5' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 0.5, label: 'F#5' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 0.5, label: 'F#5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.0, label: 'B5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.0, label: 'B5' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.0, label: 'B5' }
    ]
  },
  {
    id: 'aar_it_ends_tonight_ballad',
    title: 'It Ends Tonight (Ballad Arpeggio & Chorus)',
    artist: 'The All-American Rejects',
    tabCategory: 'full_songs',
    stringCategory: 'multi_string',
    difficulty: 'Beginner (Clean Arpeggio)',
    tempo: 86,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The emotional piano-to-guitar power ballad! Pick the gentle G → D → Em → C arpeggio intro, then strum full ringing chords on the soaring chorus.',
    tips: 'Hold each open chord shape with your left hand while your right hand plucks the strings one by one so every note sustains smoothly.',
    tabColumns: [
      // Gentle G arpeggio
      { notes: [{ str: 0, fret: 3 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 2, fret: 0 }], dur: 0.5, label: 'D' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: 'B' },
      // D arpeggio
      { notes: [{ str: 2, fret: 0 }], dur: 0.5, label: 'D' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A' },
      { notes: [{ str: 4, fret: 3 }], dur: 0.5, label: 'D' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.5, label: 'F#' },
      // Em arpeggio
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: 'B' },
      // C arpeggio
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      // Full ringing chorus chords: G -> D -> Em -> C
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 3 }, { str: 5, fret: 3 }], dur: 2.0, label: 'G' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 2 }], dur: 2.0, label: 'D' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 2.0, label: 'Em' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 2.0, label: 'C' }
    ]
  },

  // =========================================================================
  // 🎸 CRACKER — "LOW" (1993 90s Alt-Rock Classic)
  // =========================================================================
  {
    id: 'low_cracker_intro_riff',
    title: 'Low (Intro & Chorus Lead Riff)',
    artist: 'Cracker',
    tabCategory: 'riffs',
    stringCategory: 'two_string',
    difficulty: 'Beginner-Intermediate (90s Alt-Rock Hook)',
    tempo: 88,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Johnny Hickman’s unmistakable 90s alt-rock intro and chorus hook! Hammers 8→9 on the G string while letting the open B and high E strings ring out like a jangly drone, then hits the signature 8th-fret B-string bend hook.',
    tips: 'Use your index finger on G-8 and middle finger to hammer onto G-9 (8h9). Keep your fingers arched so the open B (0) and high E (0) strings shimmer underneath!',
    tabColumns: [
      // Measure 1: 8h9 drone groove on G + open B/E
      { notes: [{ str: 3, fret: 8 }, { str: 4, fret: 0 }], dur: 0.25, label: '8h' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.75, label: '9' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.5, label: '9' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.5, label: '9' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: '9+0' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.25, label: '8h' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.75, label: '9' },
      // Measure 2: Drone + B-string 8th-fret melodic hook
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.5, label: '9' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.5, label: '9' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: '9+0' },
      { notes: [{ str: 4, fret: 8 }], dur: 1.0, label: 'G (8b)' },
      { notes: [{ str: 3, fret: 9 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'D#' },
      // Measure 3: 7h9 gritty turnaround pass
      { notes: [{ str: 3, fret: 7 }], dur: 0.25, label: '7h' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.75, label: '9' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.5, label: '9' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.5, label: '9' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.25, label: '7h' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.75, label: '9' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: '9+0' },
      // Measure 4: High G hook resolution
      { notes: [{ str: 4, fret: 8 }], dur: 1.0, label: 'G (8b)' },
      { notes: [{ str: 4, fret: 8 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 3, fret: 9 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 3, fret: 7 }], dur: 1.0, label: 'D' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: 'E' }
    ]
  },
  {
    id: 'low_cracker_chords_groove',
    title: 'Low (Full Song Rhythm — D → C → E → G)',
    artist: 'Cracker',
    tabCategory: 'full_songs',
    stringCategory: 'multi_string',
    difficulty: 'Beginner (Open & Power Chords)',
    tempo: 88,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The complete driving 90s rhythm guitar part for "Low"! Starts with the jangling open-chord verse (D → C → E → G), then kicks into crunchy electric power chords (D5 → C5 → E5 → G5) for the chorus.',
    tips: 'Lock into the steady 88 BPM groove: accentuate Beat 1 on each chord change. On the chorus power chords, slide your 2-finger shape smoothly from D5 (fret 5 on A) down to C5 (fret 3 on A), then hit open E5 and G5!',
    tabColumns: [
      // Verse (Open Chords): D -> C -> E -> G
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 2 }], dur: 1.0, label: 'D' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 2 }], dur: 1.0, label: 'D' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 2 }], dur: 0.5, label: 'D' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 2 }], dur: 1.5, label: 'D' },

      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 1.0, label: 'C' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 1.0, label: 'C' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 1.5, label: 'C' },

      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: 'E' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: 'E' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.5, label: 'E' },

      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 3 }], dur: 1.0, label: 'G' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 3 }], dur: 1.0, label: 'G' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 3 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 3 }], dur: 1.5, label: 'G' },

      // Chorus (Crunchy Power Chords): D5 -> C5 -> E5 -> G5
      { notes: [{ str: 1, fret: 5 }, { str: 2, fret: 7 }], dur: 1.0, label: 'D5' },
      { notes: [{ str: 1, fret: 5 }, { str: 2, fret: 7 }], dur: 0.5, label: 'D5' },
      { notes: [{ str: 1, fret: 5 }, { str: 2, fret: 7 }], dur: 0.5, label: 'D5' },
      { notes: [{ str: 1, fret: 5 }, { str: 2, fret: 7 }], dur: 1.0, label: 'D5' },
      { notes: [{ str: 1, fret: 5 }, { str: 2, fret: 7 }], dur: 1.0, label: 'D5' },

      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 0.5, label: 'C5' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 0.5, label: 'C5' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5' },

      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5' },

      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 0.5, label: 'G5' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 0.5, label: 'G5' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5' }
    ]
  },
  {
    id: 'low_cracker_single_string',
    title: 'Low (1-String Super Beginner Groove)',
    artist: 'Cracker',
    tabCategory: 'single_string',
    stringCategory: 'single_string',
    difficulty: 'Super Beginner (1 String)',
    stringTarget: 'Low 6th String (E)',
    tempo: 88,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Play along with the entire Cracker classic on just the thickest 6th string! Follows the driving D → C → E → G bassline across frets 10 → 8 → 0 → 3.',
    tips: 'Slide one finger along the 6th string: start high at fret 10 (D), slide down two frets to 8 (C), let the open 0 (E) boom, then grab fret 3 (G)!',
    tabColumns: [
      // Measure 1: 10 (D)
      { notes: [{ str: 0, fret: 10 }], dur: 1.0, label: '10 (D)' },
      { notes: [{ str: 0, fret: 10 }], dur: 0.5, label: '10 (D)' },
      { notes: [{ str: 0, fret: 10 }], dur: 0.5, label: '10 (D)' },
      { notes: [{ str: 0, fret: 10 }], dur: 1.0, label: '10 (D)' },
      { notes: [{ str: 0, fret: 10 }], dur: 1.0, label: '10 (D)' },
      // Measure 2: 8 (C)
      { notes: [{ str: 0, fret: 8 }], dur: 1.0, label: '8 (C)' },
      { notes: [{ str: 0, fret: 8 }], dur: 0.5, label: '8 (C)' },
      { notes: [{ str: 0, fret: 8 }], dur: 0.5, label: '8 (C)' },
      { notes: [{ str: 0, fret: 8 }], dur: 1.0, label: '8 (C)' },
      { notes: [{ str: 0, fret: 8 }], dur: 1.0, label: '8 (C)' },
      // Measure 3: 0 (E)
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0 (E)' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0 (E)' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)' },
      // Measure 4: 3 (G)
      { notes: [{ str: 0, fret: 3 }], dur: 1.0, label: '3 (G)' },
      { notes: [{ str: 0, fret: 3 }], dur: 0.5, label: '3 (G)' },
      { notes: [{ str: 0, fret: 3 }], dur: 0.5, label: '3 (G)' },
      { notes: [{ str: 0, fret: 3 }], dur: 1.0, label: '3 (G)' },
      { notes: [{ str: 0, fret: 3 }], dur: 1.0, label: '3 (G)' }
    ]
  },

  // =========================================================================
  // 🤘 KORN (NU-METAL CLASSICS — 6-STRING STANDARD ADAPTATIONS)
  // =========================================================================
  {
    id: 'blind_korn_main_riff',
    title: 'Blind ("Are You Ready?!" Main Heavy Riff)',
    artist: 'Korn',
    tabCategory: 'riffs',
    stringCategory: 'two_string',
    difficulty: 'Beginner (Heavy Power Riff)',
    tempo: 95,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E — 6-String Adaptation)',
    description: 'The iconic nu-metal anthem from Korn\'s 1994 debut! Opens with the eerie dissonant chime, builds through the palm-muted 0-2-0-3 "Are You Ready?!" pulse, and drops into the crushing chromatic power-chord groove.',
    tips: 'Korn plays this on the bottom two strings of a 7-string in A Standard, so the exact same fret shapes transfer 1-to-1 onto your 6th (Low E) and 5th (A) strings! Crank Overdrive and palm-mute the chugs.',
    tabColumns: [
      // Intro: Eerie dissonant minor-2nd chime stabs
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 10 }], dur: 1.0, label: 'Chime', section: 'INTRO (Cymbal Ride)', lyric: '(cymbal' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 10 }], dur: 1.0, label: 'Chime', lyric: 'ride...' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 10 }], dur: 1.0, label: 'Chime', lyric: 'bass' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 10 }], dur: 1.0, label: 'Chime', lyric: 'builds...)' },
      // "Are You Ready?!" Palm-Muted Build-Up: 0-2-0-3-0-2-0-3
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5 (PM)', section: 'BUILD-UP ("ARE YOU READY?!")', lyric: 'ARE' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 0.5, label: 'F#5 (PM)', lyric: 'YOU' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5 (PM)', lyric: 'READ-' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 0.5, label: 'G5 (PM)', lyric: 'Y?!' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5 (PM)', lyric: '(heavy' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 0.5, label: 'F#5 (PM)', lyric: 'drum' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5 (PM)', lyric: 'drop' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 0.5, label: 'G5 (PM)', lyric: 'in!)' },
      // Main Heavy Drop Groove (Bar 1)
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', section: 'MAIN RIFF / VERSE (Bar 1)', lyric: 'This' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', lyric: 'place' },
      { notes: [], dur: 0.5, label: 'X', lyric: '' },
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 0.5, label: 'F5', lyric: 'in-' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', lyric: 'side' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', lyric: 'my' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 0.5, label: 'F#5', lyric: 'mind,' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 0.5, label: 'G5', lyric: '' },
      // Main Heavy Drop Groove (Bar 2)
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', section: 'MAIN RIFF / VERSE (Bar 2)', lyric: 'A' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', lyric: 'place' },
      { notes: [], dur: 0.5, label: 'X', lyric: '' },
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 0.5, label: 'F5', lyric: 'I' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 0.5, label: 'G5', lyric: 'like' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 0.5, label: 'F#5', lyric: 'to' },
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 0.5, label: 'F5', lyric: 'hide' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5', lyric: '(chug)' }
    ]
  },
  {
    id: 'blind_korn_single_string',
    title: 'Blind (1-String Super Beginner Chug)',
    artist: 'Korn',
    tabCategory: 'single_string',
    stringCategory: 'single_string',
    difficulty: 'Super Beginner (1 String)',
    stringTarget: 'Low 6th String (E)',
    tempo: 95,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Play Korn\'s "Blind" on just the thickest 6th string! Covers both the iconic 0-2-0-3 "Are You Ready?!" build-up and the crushing 0-0-1 / 0-0-2-3 main riff.',
    tips: 'Use index on fret 1, middle on fret 2, and ring on fret 3—or slide one finger cleanly! Rest your picking palm lightly on the bridge for a tight metal chug.',
    tabColumns: [
      // Build-up: 0-2-0-3 x2
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0 (PM)', section: 'BUILD-UP ("ARE YOU READY?!")', lyric: 'ARE' },
      { notes: [{ str: 0, fret: 2 }], dur: 0.5, label: '2 (PM)', lyric: 'YOU' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0 (PM)', lyric: 'READ-' },
      { notes: [{ str: 0, fret: 3 }], dur: 0.5, label: '3 (PM)', lyric: 'Y?!' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0 (PM)', lyric: '(heavy' },
      { notes: [{ str: 0, fret: 2 }], dur: 0.5, label: '2 (PM)', lyric: 'drum' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0 (PM)', lyric: 'drop' },
      { notes: [{ str: 0, fret: 3 }], dur: 0.5, label: '3 (PM)', lyric: 'in!)' },
      // Main Riff Bar 1: 0-0 - 1 - 0-0-2-3
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0', section: 'MAIN RIFF / VERSE (Bar 1)', lyric: 'This' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0', lyric: 'place' },
      { notes: [], dur: 0.5, label: 'X', lyric: '' },
      { notes: [{ str: 0, fret: 1 }], dur: 0.5, label: '1', lyric: 'in-' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0', lyric: 'side' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0', lyric: 'my' },
      { notes: [{ str: 0, fret: 2 }], dur: 0.5, label: '2', lyric: 'mind,' },
      { notes: [{ str: 0, fret: 3 }], dur: 0.5, label: '3', lyric: '' },
      // Main Riff Bar 2: 0-0 - 1 - 3-2-1-0
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0', section: 'MAIN RIFF / VERSE (Bar 2)', lyric: 'A' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0', lyric: 'place' },
      { notes: [], dur: 0.5, label: 'X', lyric: '' },
      { notes: [{ str: 0, fret: 1 }], dur: 0.5, label: '1', lyric: 'I' },
      { notes: [{ str: 0, fret: 3 }], dur: 0.5, label: '3', lyric: 'like' },
      { notes: [{ str: 0, fret: 2 }], dur: 0.5, label: '2', lyric: 'to' },
      { notes: [{ str: 0, fret: 1 }], dur: 0.5, label: '1', lyric: 'hide' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0', lyric: '(chug)' }
    ]
  },
  {
    id: 'coming_undone_korn_riff',
    title: 'Coming Undone (Stomp Verse & Heavy Chorus)',
    artist: 'Korn',
    tabCategory: 'riffs',
    stringCategory: 'two_string',
    difficulty: 'Beginner (Heavy Stomp Groove)',
    tempo: 76,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E — 6-String Adaptation)',
    description: 'Korn\'s massive stadium-stomp anthem! Starts with the tight palm-muted "stomp-stomp, pause" verse chug ("Keep holding on...") and explodes into the heavy D5 → Eb5 → C5 chorus power chords.',
    tips: 'Feel the "We Will Rock You" stomp-stomp-CLAP rhythm! Mute the open E5 double-hits tightly on beats 1 and 3, leaving space for the clap, then let the chorus power chords ring out huge on the A & D strings.',
    tabColumns: [
      // Verse Stomp ("Keep holding on..."): stomp-stomp (clap) x3 + chromatic F5-E5 hit
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5 (PM)', section: 'VERSE ("Keep holding on...")', lyric: 'Keep' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5 (PM)', lyric: 'hold-' },
      { notes: [], dur: 1.0, label: 'CLAP', lyric: 'ing on' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5 (PM)', lyric: 'when my' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5 (PM)', lyric: 'brain\'s' },
      { notes: [], dur: 1.0, label: 'CLAP', lyric: 'ticking' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5 (PM)', lyric: 'like a' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5 (PM)', lyric: 'bomb' },
      { notes: [], dur: 1.0, label: 'CLAP', lyric: '(clap)' },
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 0.5, label: 'F5', lyric: 'Guess the' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', lyric: 'black' },
      { notes: [], dur: 1.0, label: 'CLAP', lyric: 'thoughts...' },
      // Chorus ("Wait, I'm coming undone!"): D5 -> Eb5 -> C5 -> D5 (concert pitch)
      { notes: [{ str: 1, fret: 5 }, { str: 2, fret: 7 }], dur: 1.0, label: 'D5', section: 'CHORUS ("Wait, I\'m coming undone")', lyric: 'Wait,' },
      { notes: [{ str: 1, fret: 5 }, { str: 2, fret: 7 }], dur: 1.0, label: 'D5', lyric: 'I\'m' },
      { notes: [{ str: 1, fret: 6 }, { str: 2, fret: 8 }], dur: 1.0, label: 'Eb5', lyric: 'com-' },
      { notes: [{ str: 1, fret: 6 }, { str: 2, fret: 8 }], dur: 1.0, label: 'Eb5', lyric: 'ing' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5', lyric: 'un-' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5', lyric: 'done!' },
      { notes: [{ str: 1, fret: 5 }, { str: 2, fret: 7 }], dur: 2.0, label: 'D5', lyric: 'Irate...' }
    ]
  },
  {
    id: 'coming_undone_korn_chorus_lead',
    title: 'Coming Undone (Chorus Melody Hook — Original Pitch)',
    artist: 'Korn',
    tabCategory: 'solos',
    stringCategory: 'single_string',
    difficulty: 'Beginner (Lead Melody)',
    stringTarget: '3rd String (G)',
    tempo: 76,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The haunting, melancholic lead melody from the chorus ("Wait, I\'m coming undone... What looks so strong, so delicate") played at original concert pitch on the G string!',
    tips: 'Every note sits right on the 3rd (G) string: 12 (G) → 7-7 (D) → 8-8 (Eb) → 10-8 (F-Eb), then drop down to fret 5 (C) on the final line. Add slight finger vibrato on fret 12!',
    tabColumns: [
      // Phrase 1: "Wait, I'm coming undone"
      { notes: [{ str: 3, fret: 12 }], dur: 1.5, label: 'G (12)', section: 'CHORUS — Line 1', lyric: 'Wait,' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: 'D (7)', lyric: 'I\'m' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: 'D (7)', lyric: 'com-' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'ing' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'un-' },
      { notes: [{ str: 3, fret: 10 }], dur: 0.5, label: 'F (10)', lyric: 'do-' },
      { notes: [{ str: 3, fret: 8 }], dur: 1.0, label: 'Eb (8)', lyric: 'ne' },
      // Phrase 2: "Irate, I'm coming undone"
      { notes: [{ str: 3, fret: 12 }], dur: 1.5, label: 'G (12)', section: 'CHORUS — Line 2', lyric: 'Irate,' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: 'D (7)', lyric: 'I\'m' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: 'D (7)', lyric: 'com-' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'ing' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'un-' },
      { notes: [{ str: 3, fret: 10 }], dur: 0.5, label: 'F (10)', lyric: 'do-' },
      { notes: [{ str: 3, fret: 8 }], dur: 1.0, label: 'Eb (8)', lyric: 'ne' },
      // Phrase 3: "Too late, I'm coming undone"
      { notes: [{ str: 3, fret: 12 }], dur: 1.5, label: 'G (12)', section: 'CHORUS — Line 3', lyric: 'Too late,' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: 'D (7)', lyric: 'I\'m' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: 'D (7)', lyric: 'com-' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'ing' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'un-' },
      { notes: [{ str: 3, fret: 10 }], dur: 0.5, label: 'F (10)', lyric: 'do-' },
      { notes: [{ str: 3, fret: 8 }], dur: 1.0, label: 'Eb (8)', lyric: 'ne' },
      // Phrase 4: "What looks so strong, so delicate"
      { notes: [{ str: 3, fret: 12 }], dur: 1.5, label: 'G (12)', section: 'CHORUS — Line 4', lyric: 'What looks' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: 'D (7)', lyric: 'so' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: 'D (7)', lyric: 'strong,' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'so' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'del-' },
      { notes: [{ str: 3, fret: 5 }], dur: 2.0, label: 'C (5)', lyric: 'icate' }
    ]
  },
  {
    id: 'coming_undone_korn_single_string',
    title: 'Coming Undone (1-String Super Beginner Stomp)',
    artist: 'Korn',
    tabCategory: 'single_string',
    stringCategory: 'single_string',
    difficulty: 'Super Beginner (1 String)',
    stringTarget: 'Low 6th String (E)',
    tempo: 76,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Play the entire "Coming Undone" stomp-clap verse and heavy chorus on just the thickest 6th string! Heavy, rhythmic, and super fun on day one.',
    tips: 'Stomp-stomp (0-0), pause for the clap, repeat! In the chorus, slide smoothly between 0 (E), 1 (F), and 3 (G) on the 6th string.',
    tabColumns: [
      // Verse Stomp: 0-0 (CLAP) x3 + 1-0 (CLAP)
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0 (PM)', section: 'VERSE ("Keep holding on...")', lyric: 'Keep' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0 (PM)', lyric: 'hold-' },
      { notes: [], dur: 1.0, label: 'CLAP', lyric: 'ing on' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0 (PM)', lyric: 'when my' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0 (PM)', lyric: 'brain\'s' },
      { notes: [], dur: 1.0, label: 'CLAP', lyric: 'ticking' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0 (PM)', lyric: 'like a' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0 (PM)', lyric: 'bomb' },
      { notes: [], dur: 1.0, label: 'CLAP', lyric: '(clap)' },
      { notes: [{ str: 0, fret: 1 }], dur: 0.5, label: '1', lyric: 'Guess the' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0', lyric: 'black' },
      { notes: [], dur: 1.0, label: 'CLAP', lyric: 'thoughts...' },
      // Chorus: 0 -> 1 -> 3 -> 0
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)', section: 'CHORUS ("Wait, I\'m coming undone")', lyric: 'Wait,' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)', lyric: 'I\'m' },
      { notes: [{ str: 0, fret: 1 }], dur: 1.0, label: '1 (F)', lyric: 'com-' },
      { notes: [{ str: 0, fret: 1 }], dur: 1.0, label: '1 (F)', lyric: 'ing' },
      { notes: [{ str: 0, fret: 3 }], dur: 1.0, label: '3 (G)', lyric: 'un-' },
      { notes: [{ str: 0, fret: 3 }], dur: 1.0, label: '3 (G)', lyric: 'done!' },
      { notes: [{ str: 0, fret: 0 }], dur: 2.0, label: '0 (E)', lyric: 'Irate...' }
    ]
  },

  // =========================================================================
  // 🏋️ DAILY BEGINNER DRILLS & WARM-UPS
  // =========================================================================
  {
    id: 'spider_walk_tab',
    title: 'The Spider Walk (1-2-3-4 Chromatic Warm-Up)',
    artist: 'Essential Daily Drill',
    tabCategory: 'exercises',
    stringCategory: 'multi_string',
    difficulty: 'Super Beginner (Warm-Up)',
    tempo: 75,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The #1 exercise in guitar history! 4 fingers on 4 frets (1-2-3-4) across every string. Builds finger independence and stretches hands.',
    tips: 'Curl fingertips onto their tips right behind fret wires. Keep thumb rested in the middle-back of the neck.',
    tabColumns: [
      // 6th string
      { notes: [{ str: 0, fret: 1 }], dur: 0.5, label: '1' },
      { notes: [{ str: 0, fret: 2 }], dur: 0.5, label: '2' },
      { notes: [{ str: 0, fret: 3 }], dur: 0.5, label: '3' },
      { notes: [{ str: 0, fret: 4 }], dur: 0.5, label: '4' },
      // 5th string
      { notes: [{ str: 1, fret: 1 }], dur: 0.5, label: '1' },
      { notes: [{ str: 1, fret: 2 }], dur: 0.5, label: '2' },
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: '3' },
      { notes: [{ str: 1, fret: 4 }], dur: 0.5, label: '4' },
      // 4th string
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: '1' },
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: '2' },
      { notes: [{ str: 2, fret: 3 }], dur: 0.5, label: '3' },
      { notes: [{ str: 2, fret: 4 }], dur: 0.5, label: '4' },
      // 3rd string
      { notes: [{ str: 3, fret: 1 }], dur: 0.5, label: '1' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: '2' },
      { notes: [{ str: 3, fret: 3 }], dur: 0.5, label: '3' },
      { notes: [{ str: 3, fret: 4 }], dur: 0.5, label: '4' },
      // 2nd string
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: '1' },
      { notes: [{ str: 4, fret: 2 }], dur: 0.5, label: '2' },
      { notes: [{ str: 4, fret: 3 }], dur: 0.5, label: '3' },
      { notes: [{ str: 4, fret: 4 }], dur: 0.5, label: '4' },
      // 1st string
      { notes: [{ str: 5, fret: 1 }], dur: 0.5, label: '1' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.5, label: '2' },
      { notes: [{ str: 5, fret: 3 }], dur: 0.5, label: '3' },
      { notes: [{ str: 5, fret: 4 }], dur: 1.5, label: '4' }
    ]
  },
  {
    id: 'spider_skip_tab',
    title: 'The 1-3 Spider Alternate (1-3-2-4)',
    artist: 'Finger Independence Drill',
    tabCategory: 'exercises',
    stringCategory: 'multi_string',
    difficulty: 'Beginner (Coordination)',
    tempo: 70,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Skipping frets 1-3-2-4 forces fingers to work independently instead of clumping together.',
    tips: 'Index (1) -> Ring (3) -> Middle (2) -> Pinky (4). Take it slow and clean!',
    tabColumns: [
      // 6th string
      { notes: [{ str: 0, fret: 1 }], dur: 0.5, label: '1' },
      { notes: [{ str: 0, fret: 3 }], dur: 0.5, label: '3' },
      { notes: [{ str: 0, fret: 2 }], dur: 0.5, label: '2' },
      { notes: [{ str: 0, fret: 4 }], dur: 0.5, label: '4' },
      // 5th string
      { notes: [{ str: 1, fret: 1 }], dur: 0.5, label: '1' },
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: '3' },
      { notes: [{ str: 1, fret: 2 }], dur: 0.5, label: '2' },
      { notes: [{ str: 1, fret: 4 }], dur: 0.5, label: '4' },
      // 4th string
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: '1' },
      { notes: [{ str: 2, fret: 3 }], dur: 0.5, label: '3' },
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: '2' },
      { notes: [{ str: 2, fret: 4 }], dur: 1.5, label: '4' }
    ]
  },
  {
    id: 'pinky_power_tab',
    title: 'Pinky Power Builder (Frets 5 & 8 Stretch)',
    artist: 'Finger Strength Drill',
    tabCategory: 'exercises',
    stringCategory: 'two_string',
    difficulty: 'Beginner (Strength)',
    tempo: 80,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Builds power and reach in the pinky finger by stretching between frets 5 (Index) and 8 (Pinky).',
    tips: 'Keep your index finger anchored on fret 5 while your pinky strikes fret 8 boldly.',
    tabColumns: [
      // G string
      { notes: [{ str: 3, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: '8' },
      { notes: [{ str: 3, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: '8' },
      // B string
      { notes: [{ str: 4, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 4, fret: 8 }], dur: 0.5, label: '8' },
      { notes: [{ str: 4, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 4, fret: 8 }], dur: 0.5, label: '8' },
      // High E string
      { notes: [{ str: 5, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 5, fret: 8 }], dur: 0.5, label: '8' },
      { notes: [{ str: 5, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 5, fret: 8 }], dur: 1.5, label: '8' }
    ]
  },
  {
    id: 'alt_picking_tab',
    title: 'Alternate Picking Speed Engine (Down-Up-Down-Up)',
    artist: 'Picking Mechanics Drill',
    tabCategory: 'exercises',
    stringCategory: 'single_string',
    difficulty: 'Beginner (Picking)',
    tempo: 90,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Strict downstroke/upstroke alternation to build fast, effortless picking hand stamina without tension.',
    tips: 'Down (↓) -> Up (↑) -> Down (↓) -> Up (↑). Keep pick motion small and from the wrist.',
    tabColumns: [
      { notes: [{ str: 0, fret: 0 }], dur: 0.25, label: '↓' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.25, label: '↑' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.25, label: '↓' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.25, label: '↑' },
      { notes: [{ str: 0, fret: 3 }], dur: 0.25, label: '↓' },
      { notes: [{ str: 0, fret: 3 }], dur: 0.25, label: '↑' },
      { notes: [{ str: 0, fret: 3 }], dur: 0.25, label: '↓' },
      { notes: [{ str: 0, fret: 3 }], dur: 0.25, label: '↑' },
      { notes: [{ str: 0, fret: 5 }], dur: 0.25, label: '↓' },
      { notes: [{ str: 0, fret: 5 }], dur: 0.25, label: '↑' },
      { notes: [{ str: 0, fret: 5 }], dur: 0.25, label: '↓' },
      { notes: [{ str: 0, fret: 5 }], dur: 0.25, label: '↑' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: 'E' }
    ]
  },
  {
    id: 'palm_mute_tab',
    title: 'Palm Muting Rock Chug Workout',
    artist: 'Rhythm Guitar Technique',
    tabCategory: 'exercises',
    stringCategory: 'single_string',
    difficulty: 'Beginner (Heavy Rhythm)',
    tempo: 100,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Alternating between tight palm-muted chugs and wide-open ringing power notes.',
    tips: 'Rest picking hand edge on bridge saddle. Mute 4 times, then lift hand for 4 ringing open notes!',
    tabColumns: [
      // 4 Muted chugs
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'P.M.' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'P.M.' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'P.M.' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'P.M.' },
      // 4 Open ringing notes
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'Open' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'Open' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'Open' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'Open' },
      // Accent Power chord
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5' },
      { notes: [{ str: 0, fret: 5 }, { str: 1, fret: 7 }], dur: 1.0, label: 'A5' }
    ]
  },
  {
    id: 'anchor_chord_tab',
    title: 'The Anchor Finger Switch (G ↔ Cadd9 ↔ Dsus4)',
    artist: 'Chord Transition Mastery',
    tabCategory: 'exercises',
    stringCategory: 'multi_string',
    difficulty: 'Beginner (Smooth Chords)',
    tempo: 80,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Master instantaneous chord switching by anchoring fingers 3 & 4 on the top 2 strings.',
    tips: 'Glue ring and pinky to 3rd fret on strings 1 & 2. Only move index and middle fingers between chords!',
    tabColumns: [
      // G Major (with 3rd & 4th fingers anchored on 3rd fret)
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 3 }, { str: 5, fret: 3 }], dur: 2.0, label: 'G' },
      // Cadd9 (just move top 2 fingers down 1 string)
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 3 }, { str: 5, fret: 3 }], dur: 2.0, label: 'Cadd9' },
      // Dsus4 (move index to 3rd string fret 2)
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 3 }], dur: 2.0, label: 'Dsus4' },
      // Back to G
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 3 }, { str: 5, fret: 3 }], dur: 2.0, label: 'G' }
    ]
  },
  {
    id: 'power_slider_tab',
    title: 'Movable Power Chord Slider (F5 → G5 → A5 → B5)',
    artist: 'Power Chord Agility',
    tabCategory: 'exercises',
    stringCategory: 'two_string',
    difficulty: 'Beginner (Power Chords)',
    tempo: 90,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Slide the 2-finger power shape across the neck smoothly without looking at your hands.',
    tips: 'Fret 1 (F5) -> Fret 3 (G5) -> Fret 5 (A5) -> Fret 7 (B5) -> then slide back down!',
    tabColumns: [
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5' },
      { notes: [{ str: 0, fret: 5 }, { str: 1, fret: 7 }], dur: 1.0, label: 'A5' },
      { notes: [{ str: 0, fret: 7 }, { str: 1, fret: 9 }], dur: 1.0, label: 'B5' },
      { notes: [{ str: 0, fret: 5 }, { str: 1, fret: 7 }], dur: 1.0, label: 'A5' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5' },
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 2.0, label: 'F5' }
    ]
  },
  {
    id: 'hammer_pull_tab',
    title: 'Hammer-On & Pull-Off Legato Workout',
    artist: 'Lead Guitar Technique',
    tabCategory: 'exercises',
    stringCategory: 'two_string',
    difficulty: 'Beginner-Intermediate (Legato)',
    tempo: 75,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Sound notes with speed and fluid legato by hammering on and pulling off without picking every note.',
    tips: 'Pick fret 5, slam ring finger on fret 7 (Hammer), then snap ring finger off to sound fret 5 again (Pull).',
    tabColumns: [
      // G string 5h7 -> 7p5
      { notes: [{ str: 3, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: '7 (h)' },
      { notes: [{ str: 3, fret: 5 }], dur: 0.5, label: '5 (p)' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: '7' },
      // B string 5h8 -> 8p5
      { notes: [{ str: 4, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 4, fret: 8 }], dur: 0.5, label: '8 (h)' },
      { notes: [{ str: 4, fret: 5 }], dur: 0.5, label: '5 (p)' },
      { notes: [{ str: 4, fret: 8 }], dur: 0.5, label: '8' },
      // High E string 5h8 -> 8p5
      { notes: [{ str: 5, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 5, fret: 8 }], dur: 0.5, label: '8 (h)' },
      { notes: [{ str: 5, fret: 5 }], dur: 0.5, label: '5 (p)' },
      { notes: [{ str: 5, fret: 8 }], dur: 1.5, label: '8' }
    ]
  },
  {
    id: 'pentatonic_ladder_tab',
    title: 'A Minor Pentatonic Box 1 Scale Ladder',
    artist: 'Lead Solo Scale Drill',
    tabCategory: 'exercises',
    stringCategory: 'multi_string',
    difficulty: 'Beginner (Full Scale)',
    tempo: 80,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The foundation of 90% of electric guitar solos! Ascend and descend the 6-string pentatonic box.',
    tips: 'Use index for fret 5, ring for fret 7, pinky for fret 8. Strict alternate picking.',
    tabColumns: [
      // Ascending: Low E to High E
      { notes: [{ str: 0, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 0, fret: 8 }], dur: 0.5, label: '8' },
      { notes: [{ str: 1, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 1, fret: 7 }], dur: 0.5, label: '7' },
      { notes: [{ str: 2, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 2, fret: 7 }], dur: 0.5, label: '7' },
      { notes: [{ str: 3, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: '7' },
      { notes: [{ str: 4, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 4, fret: 8 }], dur: 0.5, label: '8' },
      { notes: [{ str: 5, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 5, fret: 8 }], dur: 1.0, label: '8' },
      // Descending
      { notes: [{ str: 5, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 4, fret: 8 }], dur: 0.5, label: '8' },
      { notes: [{ str: 4, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: '7' },
      { notes: [{ str: 3, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 2, fret: 7 }], dur: 0.5, label: '7' },
      { notes: [{ str: 2, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 1, fret: 7 }], dur: 0.5, label: '7' },
      { notes: [{ str: 1, fret: 5 }], dur: 0.5, label: '5' },
      { notes: [{ str: 0, fret: 8 }], dur: 0.5, label: '8' },
      { notes: [{ str: 0, fret: 5 }], dur: 1.5, label: 'A Root' }
    ]
  }
];
