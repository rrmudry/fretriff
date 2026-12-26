/**
 * Interactive Tablature Database & Song Library
 * Features:
 * - 🎮 Fun Video Game & Movie Themes (Mario, Star Wars, Pirates, Harry Potter, Godfather)
 * - 🎸 Iconic First Guitar Solos (Californication, Smells Like Teen Spirit, Let It Be)
 * - 🎼 Full Song Sections & Arpeggios (Nothing Else Matters, House of the Rising Sun, Stand By Me, Knockin' on Heaven's Door)
 * - 🟢 1-String Super Beginner Tunes
 * - ⚡ Classic Rock Riffs & Power Anthems (Brain Stew, TNT, Smoke on the Water)
 */

import { COMPLETE_SONG_UPGRADES } from './complete-songs.js';

export const TAB_CATEGORIES = [
  { id: 'all', name: 'All Tabs & Songs', icon: '🌟' },
  { id: 'exercises', name: '🏋️ Beginner Drills & Exercises', icon: '🏋️' },
  { id: 'themes', name: '🎮 Themes & Movie Melodies', icon: '🎮' },
  { id: 'solos', name: '🎸 Iconic First Solos', icon: '🎸' },
  { id: 'full_songs', name: '🎼 Practice Arrangements & Arpeggios', icon: '🎼' },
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
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 5, fret: 3 }], dur: 1.0, label: 'G' },
      { notes: [{ str: 5, fret: 5 }], dur: 1.0, label: 'A' },
      { notes: [{ str: 5, fret: 1 }], dur: 0.5, label: 'F' },
      { notes: [{ str: 5, fret: 3 }], dur: 0.5, label: 'G' },
      { notes: [{ str: 5, fret: 0 }], dur: 1.5, label: 'E' }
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
      { notes: [{ str: 2, fret: 0 }], dur: 2.5, label: 'D' }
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
      { notes: [{ str: 3, fret: 0 }], dur: 2.0, label: 'B' }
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
      { notes: [{ str: 2, fret: 2 }], dur: 4.0, label: 'E' },
      { notes: [], dur: 1.0, label: '-' }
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
      { notes: [{ str: 3, fret: 0 }], dur: 0.75, label: 'G', section: 'LINE 1', lyric: 'Hap-' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.25, label: 'G', lyric: 'py' },
      { notes: [{ str: 3, fret: 2 }], dur: 1.0, label: 'A', lyric: 'Birth-' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G', lyric: 'day' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C', lyric: 'to' },
      { notes: [{ str: 4, fret: 0 }], dur: 2.0, label: 'B', lyric: 'you' },
      // Phrase 2
      { notes: [{ str: 3, fret: 0 }], dur: 0.75, label: 'G', section: 'LINE 2', lyric: 'Hap-' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.25, label: 'G', lyric: 'py' },
      { notes: [{ str: 3, fret: 2 }], dur: 1.0, label: 'A', lyric: 'Birth-' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G', lyric: 'day' },
      { notes: [{ str: 4, fret: 3 }], dur: 1.0, label: 'D', lyric: 'to' },
      { notes: [{ str: 4, fret: 1 }], dur: 2.0, label: 'C', lyric: 'you' },
      // Climax
      { notes: [{ str: 3, fret: 0 }], dur: 0.75, label: 'G', section: 'LINE 3', lyric: 'Hap-' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.25, label: 'G', lyric: 'py' },
      { notes: [{ str: 5, fret: 3 }], dur: 1.0, label: 'High G', lyric: 'Birth-' },
      { notes: [{ str: 5, fret: 0 }], dur: 1.0, label: 'E', lyric: 'day' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C', lyric: 'dear' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: 'B', lyric: '[Name]' },
      { notes: [{ str: 3, fret: 2 }], dur: 1.0, label: 'A', lyric: '...' },
      // Resolution
      { notes: [{ str: 5, fret: 1 }], dur: 0.75, label: 'F', section: 'LINE 4', lyric: 'Hap-' },
      { notes: [{ str: 5, fret: 1 }], dur: 0.25, label: 'F', lyric: 'py' },
      { notes: [{ str: 5, fret: 0 }], dur: 1.0, label: 'E', lyric: 'Birth-' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C', lyric: 'day' },
      { notes: [{ str: 4, fret: 3 }], dur: 1.0, label: 'D', lyric: 'to' },
      { notes: [{ str: 4, fret: 1 }], dur: 2.0, label: 'C', lyric: 'you!' }
    ]
  },

  // =========================================================================
  // 🎸 ICONIC FIRST GUITAR SOLOS (Real Lead Guitar!)
  // =========================================================================
  {
    id: 'californication_solo',
    title: 'Californication (Guitar Solo — Practice Arrangement)',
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
      { notes: [{ str: 3, fret: 9 }], dur: 0.5, label: '9', section: 'SOLO — Phrase 1 (After Chorus 2)', lyric: '(bend' },
      { notes: [{ str: 3, fret: 11 }], dur: 1.5, label: '11', lyric: 'up)' },
      { notes: [{ str: 4, fret: 10 }], dur: 1.0, label: '10', lyric: '(let' },
      { notes: [{ str: 3, fret: 11 }], dur: 1.0, label: '11', lyric: 'ring)' },
      // Measure 2: 12 on B -> 10 on B -> 11 on G
      { notes: [{ str: 4, fret: 12 }], dur: 1.5, label: '12', lyric: '(soar' },
      { notes: [{ str: 4, fret: 10 }], dur: 0.5, label: '10', lyric: 'down' },
      { notes: [{ str: 3, fret: 11 }], dur: 2.0, label: '11', lyric: 'hold)' },
      // Measure 3: 14 on B -> 12 on B -> 10 on B
      { notes: [{ str: 4, fret: 14 }], dur: 1.5, label: '14', section: 'SOLO — Phrase 2 (High Climax)', lyric: '(high' },
      { notes: [{ str: 4, fret: 12 }], dur: 0.5, label: '12', lyric: 'peak)' },
      { notes: [{ str: 4, fret: 10 }], dur: 1.0, label: '10', lyric: '(walk' },
      { notes: [{ str: 3, fret: 11 }], dur: 1.0, label: '11', lyric: 'back)' },
      // Measure 4: Resolution bend / slide
      { notes: [{ str: 4, fret: 12 }], dur: 1.5, label: '12', lyric: '(re-' },
      { notes: [{ str: 4, fret: 10 }], dur: 0.5, label: '10', lyric: 'solve' },
      { notes: [{ str: 3, fret: 9 }], dur: 2.0, label: '9', lyric: 'home)' }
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
      { notes: [{ str: 3, fret: 8 }], dur: 1.0, label: '8', section: 'GUITAR SOLO (Mirrors Verse Melody)', lyric: 'Load' },
      { notes: [{ str: 3, fret: 6 }], dur: 1.0, label: '6', lyric: 'up' },
      { notes: [{ str: 3, fret: 5 }], dur: 1.0, label: '5', lyric: 'on' },
      { notes: [{ str: 2, fret: 6 }], dur: 1.0, label: '6', lyric: 'guns,' },
      { notes: [{ str: 3, fret: 5 }], dur: 1.0, label: '5', lyric: 'bring' },
      { notes: [{ str: 3, fret: 6 }], dur: 0.5, label: '6', lyric: 'your' },
      { notes: [{ str: 3, fret: 5 }], dur: 1.5, label: '5', lyric: 'friends' },
      { notes: [{ str: 2, fret: 6 }], dur: 1.0, label: '6', lyric: '(drop' },
      { notes: [{ str: 2, fret: 4 }], dur: 4.0, label: '4', lyric: 'down)' }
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
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: '7', section: 'GUITAR SOLO (After Chorus 2)', lyric: 'Let' },
      { notes: [{ str: 3, fret: 9 }], dur: 1.5, label: '9', lyric: 'it' },
      { notes: [{ str: 4, fret: 8 }], dur: 1.0, label: '8', lyric: 'be,' },
      { notes: [{ str: 4, fret: 10 }], dur: 1.0, label: '10', lyric: 'let' },
      { notes: [{ str: 5, fret: 8 }], dur: 2.0, label: '8', lyric: 'it' },
      { notes: [{ str: 4, fret: 10 }], dur: 0.5, label: '10', lyric: 'be,' },
      { notes: [{ str: 4, fret: 8 }], dur: 0.5, label: '8', lyric: 'oh' },
      { notes: [{ str: 3, fret: 9 }], dur: 1.0, label: '9', lyric: 'let' },
      { notes: [{ str: 3, fret: 7 }], dur: 4.0, label: '7', lyric: 'it be' }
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
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: 'Low E', section: 'INTRO — Bar 1 (Open Em)', lyric: '(open' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G', lyric: 'ar-' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: 'B', lyric: 'peg-' },
      { notes: [{ str: 5, fret: 0 }], dur: 1.0, label: 'High E', lyric: 'gio' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: 'B', lyric: 'ring' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G', lyric: 'out)' },
      // Measure 2: Repeat open string cycle
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: 'Low E', section: 'INTRO — Bar 2', lyric: '(let' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G', lyric: 'all' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: 'B', lyric: 'strings' },
      { notes: [{ str: 5, fret: 0 }], dur: 1.0, label: 'High E', lyric: 'shim-' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: 'B', lyric: 'mer' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G', lyric: '...)' },
      // Measure 3: High 7th fret harmonic melody
      { notes: [{ str: 5, fret: 7 }], dur: 2.0, label: '7', section: 'INTRO — High Melody', lyric: '(high' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: '0', lyric: 'B' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: '0', lyric: 'mel-' },
      { notes: [{ str: 5, fret: 0 }], dur: 2.0, label: '0', lyric: 'ody)' }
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
      { notes: [{ str: 1, fret: 0 }], dur: 0.5, label: 'A', section: 'VERSE — Am', lyric: 'There' },
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: 'E', lyric: 'is' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: 'a' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C', lyric: 'house' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E', lyric: 'in' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      // C chord arpeggio
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C', section: 'C', lyric: 'New' },
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: 'E', lyric: 'Or-' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G', lyric: 'leans,' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      // D chord arpeggio
      { notes: [{ str: 2, fret: 0 }], dur: 0.5, label: 'D', section: 'D', lyric: 'They' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: 'call' },
      { notes: [{ str: 4, fret: 3 }], dur: 0.5, label: 'D', lyric: 'the' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.5, label: 'F#', lyric: 'Ris-' },
      { notes: [{ str: 4, fret: 3 }], dur: 0.5, label: 'D', lyric: 'ing' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A' },
      // F easy chord arpeggio
      { notes: [{ str: 2, fret: 3 }], dur: 0.5, label: 'F', section: 'F', lyric: 'Sun...' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A' }
    ]
  },
  {
    id: 'stand_by_me_song',
    title: 'Stand By Me (Practice Arrangement)',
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
      { notes: [{ str: 1, fret: 0 }], dur: 1.0, label: 'A bass', section: 'VERSE — A', lyric: 'When' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }], dur: 1.0, label: 'A', lyric: 'the' },
      { notes: [{ str: 1, fret: 4 }], dur: 1.0, label: 'C# bass', lyric: 'night' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }], dur: 1.0, label: 'A', lyric: 'has come' },
      // F#m bass walk
      { notes: [{ str: 0, fret: 2 }], dur: 1.0, label: 'F# bass', section: 'F#m', lyric: 'And' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }, { str: 2, fret: 4 }], dur: 1.0, label: 'F#m', lyric: 'the' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: 'E bass', lyric: 'land' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }, { str: 2, fret: 4 }], dur: 1.0, label: 'F#m', lyric: 'is dark' },
      // D -> E7 -> A
      { notes: [{ str: 2, fret: 0 }], dur: 1.0, label: 'D bass', section: 'D → E7', lyric: 'And the' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }], dur: 1.0, label: 'D', lyric: 'moon' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: 'E bass', lyric: 'is the' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 3, fret: 1 }], dur: 1.0, label: 'E7', lyric: 'only light' }
    ]
  },
  {
    id: 'iris_complete',
    title: 'Iris (Practice Arrangement)',
    artist: 'Goo Goo Dolls',
    tabCategory: 'full_songs',
    stringCategory: 'multi_string',
    difficulty: 'Beginner-Intermediate (3/4 Waltz)',
    tempo: 150,
    timeSignature: '3/4',
    tuning: 'Standard (E A D G B E) — Original studio recording uses B-D-D-D-D-D',
    description: 'Soaring 1998 3/4 waltz rock ballad arranged for standard tuning! Cycles between D -> Em -> G and Bm -> A -> G across all full-song sections.',
    tips: 'Count "ONE-two-three, ONE-two-three" with a strong downstroke on beat 1. Use the 4-string no-barre Bm (A-2, D-4, G-4, B-3) for smooth transitions into A and G.',
    tabColumns: [
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 2 }], dur: 3.0, label: 'D', section: 'VERSE — D → Em → G' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 3.0, label: 'Em' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 3 }], dur: 3.0, label: 'G' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 3 }], dur: 3.0, label: 'G' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }, { str: 3, fret: 4 }, { str: 4, fret: 3 }], dur: 3.0, label: 'Bm', section: 'CHORUS — Bm → A → G' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }, { str: 5, fret: 0 }], dur: 3.0, label: 'A' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 3 }], dur: 3.0, label: 'G' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 3 }], dur: 3.0, label: 'G' }
    ]
  },
  {
    id: 'sweet_dreams_manson',
    title: 'Sweet Dreams (Are Made of This) (Practice Arrangement)',
    artist: 'Marilyn Manson (Eurythmics cover)',
    tabCategory: 'full_songs',
    stringCategory: 'two_string',
    difficulty: 'Beginner (3 Power Chords)',
    tempo: 100,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E) — original recording is drop-tuned lower',
    description: 'Dark, slow-grinding 1995 industrial cover built on one hypnotic loop: C5 for a full bar, then Ab5 and G5 for half a bar each.',
    tips: 'Same 2-finger power chord shape the whole song: C5 on the A string (fret 3), then Ab5 and G5 on the low E string (frets 4 and 3). Palm-mute lightly and let the G5 ring into the next C5.',
    tabColumns: [
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 2.0, label: 'C5', section: 'MAIN LOOP — C5 → Ab5 → G5' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 2.0, label: 'C5' },
      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 2.0, label: 'Ab5' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 2.0, label: 'G5' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 2.0, label: 'C5' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 2.0, label: 'C5' },
      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 2.0, label: 'Ab5' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 2.0, label: 'G5' }
    ]
  },
  {
    id: 'knockin_on_heavens_door',
    title: "Knockin' on Heaven's Door (Practice Arrangement)",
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
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 3 }], dur: 2.0, label: 'G', section: 'CHORUS (Part 1)', lyric: 'Knock, knock,' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 2 }], dur: 2.0, label: 'D', lyric: 'knockin\' on' },
      // Measure 2: Am
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 4.0, label: 'Am', lyric: 'heaven\'s door' },
      // Measure 3: G -> D
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 3 }], dur: 2.0, label: 'G', section: 'CHORUS (Part 2)', lyric: 'Knock, knock,' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 2 }], dur: 2.0, label: 'D', lyric: 'knockin\' on' },
      // Measure 4: C
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 4.0, label: 'C', lyric: 'heaven\'s door' }
    ]
  },
  {
    id: 'boulevard_broken_dreams',
    title: 'Boulevard of Broken Dreams (Practice Arrangement)',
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
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 2.0, label: 'Em', section: 'VERSE ("I walk a lonely road")', lyric: 'I walk a' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 3 }, { str: 5, fret: 3 }], dur: 2.0, label: 'G', lyric: 'lonely' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 2 }], dur: 2.0, label: 'D', lyric: 'road, the' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }, { str: 5, fret: 0 }], dur: 2.0, label: 'A', lyric: 'only one' }
    ]
  },

  // =========================================================================
  // ⚡ ROCK & PUNK RIFFS
  // =========================================================================
  {
    id: 'fuzz_box_stomp',
    title: 'Fuzz Box Stomp (Full Version)',
    artist: 'FretRiff Original',
    tabCategory: 'riffs',
    stringCategory: 'multi_string',
    difficulty: 'Beginner-Intermediate (Power Chords)',
    tempo: 130,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'An original 90s-style fuzz-rock workout: a quiet single-note riff that explodes into loud power chords. Great training for quiet-to-loud alt-rock songs.',
    tips: 'Pick the quiet part softly, then dig in hard for the loud part. Touch the strings with both hands to make every rest truly silent. Start at 0.5x speed.',
    sections: {
      quiet: {
        name: 'Quiet Riff',
        cols: [
          { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: 'E' },
          { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E' },
          { notes: [{ str: 0, fret: 3 }], dur: 0.5, label: 'G' },
          { notes: [{ str: 1, fret: 0 }], dur: 1.0, label: 'A' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E' },
          { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E' },
          { notes: [{ str: 1, fret: 2 }], dur: 1.0, label: 'B' },
          { notes: [{ str: 1, fret: 0 }], dur: 0.5, label: 'A' },
          { notes: [{ str: 0, fret: 3 }], dur: 0.5, label: 'G' },
          { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: 'E' }
        ]
      },
      loud: {
        name: 'LOUD Part',
        cols: [
          { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5' },
          { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5' },
          { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5' },
          { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5' },
          { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 0.5, label: 'G5' },
          { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 0.5, label: 'G5' },
          { notes: [], dur: 0.5, label: '-' },
          { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 0.5, label: 'G5' },
          { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 0.5, label: 'C5' },
          { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 0.5, label: 'C5' },
          { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 0.5, label: 'C5' },
          { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 0.5, label: 'C5' },
          { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5' },
          { notes: [], dur: 1.0, label: '-' }
        ]
      },
      breakdown: {
        name: 'Breakdown (Palm Mute)',
        cols: [
          { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E' },
          { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E' },
          { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E' },
          { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E' },
          { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E' },
          { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E' },
          { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E' },
          { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E' },
          { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5' },
          { notes: [], dur: 1.0, label: '-' }
        ]
      },
      ending: {
        name: 'Last Hit',
        cols: [
          { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 4.0, label: 'E5' }
        ]
      }
    },
    arrangement: ['quiet', 'quiet', 'loud', 'loud', 'quiet', 'loud', 'loud', 'breakdown', 'loud', 'loud', 'ending']
  },
  {
    id: 'fuzz_box_stomp_easy',
    title: 'Fuzz Box Stomp (Easy 1-String Version)',
    artist: 'FretRiff Original',
    tabCategory: 'riffs',
    stringCategory: 'single_string',
    difficulty: 'Super Beginner (1 String)',
    tempo: 90,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The easy version of our original fuzz-rock workout. Every note is on the thick low E string, one note per beat, with no chords.',
    tips: 'Only four spots to learn: open, fret 3, fret 5 and fret 8. Use all down-picks. Play the first part softly and the second part loud!',
    sections: {
      quiet: {
        name: 'Quiet Riff',
        cols: [
          { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: 'E' },
          { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: 'E' },
          { notes: [{ str: 0, fret: 3 }], dur: 1.0, label: 'G' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: 'A' },
          { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: 'A' },
          { notes: [{ str: 0, fret: 3 }], dur: 1.0, label: 'G' },
          { notes: [], dur: 1.0, label: '-' }
        ]
      },
      loud: {
        name: 'LOUD Part',
        cols: [
          { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: 'E' },
          { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: 'E' },
          { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: 'E' },
          { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: 'E' },
          { notes: [{ str: 0, fret: 3 }], dur: 1.0, label: 'G' },
          { notes: [{ str: 0, fret: 3 }], dur: 1.0, label: 'G' },
          { notes: [{ str: 0, fret: 3 }], dur: 1.0, label: 'G' },
          { notes: [{ str: 0, fret: 3 }], dur: 1.0, label: 'G' },
          { notes: [{ str: 0, fret: 8 }], dur: 1.0, label: 'C' },
          { notes: [{ str: 0, fret: 8 }], dur: 1.0, label: 'C' },
          { notes: [{ str: 0, fret: 8 }], dur: 1.0, label: 'C' },
          { notes: [{ str: 0, fret: 8 }], dur: 1.0, label: 'C' },
          { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: 'A' },
          { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: 'A' },
          { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: 'A' },
          { notes: [], dur: 1.0, label: '-' }
        ]
      },
      ending: {
        name: 'Last Note',
        cols: [
          { notes: [{ str: 0, fret: 0 }], dur: 4.0, label: 'E' }
        ]
      }
    },
    arrangement: ['quiet', 'quiet', 'loud', 'quiet', 'loud', 'ending']
  },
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
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 0.5, label: 'A5', section: 'VERSE / MAIN RIFF (A5 → G5 → F#5 → F5 → E5)', lyric: 'I\'m' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5', lyric: 'having' },
      { notes: [], dur: 0.5, label: 'X' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 0.5, label: 'G5', lyric: 'trouble' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5', lyric: 'trying to' },
      { notes: [], dur: 0.5, label: 'X' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 0.5, label: 'F#5', lyric: 'sleep,' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 1.0, label: 'F#5', lyric: 'I\'m' },
      { notes: [], dur: 0.5, label: 'X' },
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 0.5, label: 'F5', lyric: 'counting' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.5, label: 'E5', lyric: 'sheep...' }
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
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.5, label: 'E5', section: 'CHORUS ("Oi! \'Cause I\'m T.N.T.")', lyric: 'Oi!' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5', lyric: 'Oi!' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5', lyric: 'Oi!' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 0.75, label: 'G5', lyric: '\'Cause I\'m' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 0.75, label: 'A5', lyric: 'T.N.' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 2.0, label: 'E5', lyric: 'T.!' }
    ]
  },
  {
    id: 'smells_like_teen_spirit',
    title: 'Smells Like Teen Spirit (Practice Arrangement)',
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
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }, { str: 2, fret: 3 }], dur: 0.75, label: 'F5', section: 'INTRO / CHORUS (Part 1)', lyric: 'With the' },
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }, { str: 2, fret: 3 }], dur: 0.75, label: 'F5', lyric: 'lights' },
      { notes: [{ str: 1, fret: 1 }, { str: 2, fret: 3 }, { str: 3, fret: 3 }], dur: 0.75, label: 'Bb5', lyric: 'out,' },
      { notes: [{ str: 1, fret: 1 }, { str: 2, fret: 3 }, { str: 3, fret: 3 }], dur: 1.5, label: 'Bb5', lyric: 'it\'s less' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }, { str: 2, fret: 6 }], dur: 0.75, label: 'Ab5', section: 'CHORUS (Part 2)', lyric: 'dan-' },
      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }, { str: 2, fret: 6 }], dur: 0.75, label: 'Ab5', lyric: 'gerous,' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }, { str: 3, fret: 6 }], dur: 0.75, label: 'Db5', lyric: 'here we' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }, { str: 3, fret: 6 }], dur: 1.5, label: 'Db5', lyric: 'are now!' }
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
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 0 }], dur: 1, label: '0', section: 'MAIN RIFF — Phrase 1', lyric: 'Smo-' },
      { notes: [{ str: 2, fret: 3 }, { str: 3, fret: 3 }], dur: 1, label: '3', lyric: 'oke' },
      { notes: [{ str: 2, fret: 5 }, { str: 3, fret: 5 }], dur: 1.5, label: '5', lyric: 'on the' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 0 }], dur: 1, label: '0', section: 'Phrase 2', lyric: 'wa-' },
      { notes: [{ str: 2, fret: 3 }, { str: 3, fret: 3 }], dur: 1, label: '3', lyric: 'ter,' },
      { notes: [{ str: 2, fret: 6 }, { str: 3, fret: 6 }], dur: 0.5, label: '6', lyric: 'a' },
      { notes: [{ str: 2, fret: 5 }, { str: 3, fret: 5 }], dur: 1.5, label: '5', lyric: 'fire' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 0 }], dur: 1, label: '0', section: 'Phrase 3', lyric: 'in' },
      { notes: [{ str: 2, fret: 3 }, { str: 3, fret: 3 }], dur: 1, label: '3', lyric: 'the' },
      { notes: [{ str: 2, fret: 5 }, { str: 3, fret: 5 }], dur: 1.5, label: '5', lyric: 'sky...' },
      { notes: [{ str: 2, fret: 3 }, { str: 3, fret: 3 }], dur: 0.5, label: '3', lyric: '(walk' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 0 }], dur: 4.0, label: '0', lyric: 'down)' }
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
      { notes: [{ str: 1, fret: 7 }], dur: 1.5, label: '7', section: 'MAIN RIFF (Intro & Verse)', lyric: 'I\'m' },
      { notes: [{ str: 1, fret: 7 }], dur: 0.5, label: '7', lyric: 'gonna' },
      { notes: [{ str: 1, fret: 10 }], dur: 0.75, label: '10', lyric: 'fight' },
      { notes: [{ str: 1, fret: 7 }], dur: 0.75, label: '7', lyric: '\'em' },
      { notes: [{ str: 1, fret: 5 }], dur: 0.5, label: '5', lyric: 'all...' },
      { notes: [{ str: 1, fret: 3 }], dur: 2.0, label: '3', lyric: '(low' },
      { notes: [{ str: 1, fret: 2 }], dur: 2.0, label: '2', lyric: 'drop)' }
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
      { notes: [{ str: 2, fret: 7 }], dur: 0.5, label: '7', section: 'INTRO LEAD (Part 1)', lyric: '(fast' },
      { notes: [{ str: 2, fret: 7 }], dur: 0.5, label: '7', lyric: 'intro' },
      { notes: [{ str: 2, fret: 7 }], dur: 0.5, label: '7', lyric: 'lead' },
      { notes: [{ str: 2, fret: 10 }], dur: 0.75, label: '10', lyric: 'over' },
      { notes: [{ str: 2, fret: 9 }], dur: 0.75, label: '9', lyric: 'drums' },
      { notes: [{ str: 2, fret: 7 }], dur: 1.0, label: '7', lyric: '...)' },
      // D string 5-5-5-8-7-5
      { notes: [{ str: 2, fret: 5 }], dur: 0.5, label: '5', section: 'INTRO LEAD (Part 2)', lyric: '(step' },
      { notes: [{ str: 2, fret: 5 }], dur: 0.5, label: '5', lyric: 'down' },
      { notes: [{ str: 2, fret: 5 }], dur: 0.5, label: '5', lyric: 'into' },
      { notes: [{ str: 2, fret: 8 }], dur: 0.75, label: '8', lyric: 'the' },
      { notes: [{ str: 2, fret: 7 }], dur: 0.75, label: '7', lyric: 'main' },
      { notes: [{ str: 2, fret: 5 }], dur: 1.0, label: '5', lyric: 'riff!)' },
      // Power Chords blast: A5 -> F5 -> C5 -> G5
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5', section: 'CHORUS (Power Chords)', lyric: 'Chances' },
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5', lyric: 'thrown,' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5', lyric: 'nothing\'s' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5', lyric: 'free!' }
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
      { notes: [{ str: 1, fret: 2 }], dur: 0.5, label: 'B', section: 'MAIN RIFF (Phrase 1)', lyric: '(exotic' },
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C', lyric: 'intro' },
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'D#', lyric: 'riff' },
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: 'E', lyric: 'climbs' },
      { notes: [{ str: 2, fret: 4 }], dur: 0.75, label: 'F#', lyric: 'up' },
      // Measure 2: E -> D# -> C -> B
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: 'E', lyric: 'and' },
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'D#', lyric: 'back' },
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C', lyric: 'down' },
      { notes: [{ str: 1, fret: 2 }], dur: 1.0, label: 'B', lyric: '...)' },
      { notes: [], dur: 0.25, label: '-' },
      // Measure 3: Repetition 2
      { notes: [{ str: 1, fret: 2 }], dur: 0.5, label: 'B', section: 'MAIN RIFF (Phrase 2)', lyric: '(repeat' },
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C', lyric: 'riff' },
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'D#', lyric: 'with' },
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: 'E', lyric: 'quick' },
      { notes: [{ str: 2, fret: 4 }], dur: 0.75, label: 'F#', lyric: 'turn' },
      // Measure 4: Return with tail: E -> D# -> C -> B -> C -> B
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: 'E', lyric: 'at' },
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'D#', lyric: 'the' },
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C', lyric: 'end' },
      { notes: [{ str: 1, fret: 2 }], dur: 0.5, label: 'B', lyric: '—' },
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C', lyric: 'get' },
      { notes: [{ str: 1, fret: 2 }], dur: 1.0, label: 'B', lyric: 'ready!)' },
      // Pause for chant: "You gotta keep 'em separated!"
      { notes: [], dur: 1.5, label: 'Chant', section: 'THE CHANT', lyric: 'Gotta keep \'em separated!' },
      // Staccato B5 power chord punch
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.75, label: 'B5', lyric: 'HEY!' },
      { notes: [], dur: 0.25, label: '-' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.75, label: 'B5', lyric: 'HEY!' }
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
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: '0 (B)', section: 'MAIN RIFF (Phrase 1)', lyric: '(exotic' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: '1 (C)', lyric: 'intro' },
      { notes: [{ str: 4, fret: 4 }], dur: 0.5, label: '4 (D#)', lyric: 'riff' },
      { notes: [{ str: 4, fret: 5 }], dur: 0.5, label: '5 (E)', lyric: 'climbs' },
      { notes: [{ str: 4, fret: 7 }], dur: 0.75, label: '7 (F#)', lyric: 'up' },
      // Measure 2: 5 -> 4 -> 1 -> 0
      { notes: [{ str: 4, fret: 5 }], dur: 0.5, label: '5 (E)', lyric: 'and' },
      { notes: [{ str: 4, fret: 4 }], dur: 0.5, label: '4 (D#)', lyric: 'back' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: '1 (C)', lyric: 'down' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: '0 (B)', lyric: '...)' },
      { notes: [], dur: 0.25, label: '-' },
      // Measure 3: Second repetition
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: '0 (B)', section: 'MAIN RIFF (Phrase 2)', lyric: '(repeat' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: '1 (C)', lyric: 'riff' },
      { notes: [{ str: 4, fret: 4 }], dur: 0.5, label: '4 (D#)', lyric: 'with' },
      { notes: [{ str: 4, fret: 5 }], dur: 0.5, label: '5 (E)', lyric: 'quick' },
      { notes: [{ str: 4, fret: 7 }], dur: 0.75, label: '7 (F#)', lyric: 'turn' },
      // Measure 4: Return with tail
      { notes: [{ str: 4, fret: 5 }], dur: 0.5, label: '5 (E)', lyric: 'at' },
      { notes: [{ str: 4, fret: 4 }], dur: 0.5, label: '4 (D#)', lyric: 'the' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: '1 (C)', lyric: 'end' },
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: '0 (B)', lyric: '—' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: '1 (C)', lyric: 'get' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: '0 (B)', lyric: 'ready!)' },
      // Rest for the chant: "You gotta keep 'em separated!"
      { notes: [], dur: 1.5, label: 'Chant', section: 'THE CHANT', lyric: 'Gotta keep \'em separated!' },
      // Open B stabs
      { notes: [{ str: 4, fret: 0 }], dur: 0.75, label: '0 (B)', lyric: 'HEY!' },
      { notes: [], dur: 0.25, label: '-' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.75, label: '0 (B)', lyric: 'HEY!' }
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
      { notes: [{ str: 0, fret: 5 }, { str: 1, fret: 7 }], dur: 1.0, label: 'A5', section: 'INTRO / CHORUS ("La la, la la la")', lyric: 'La' },
      { notes: [{ str: 0, fret: 5 }, { str: 1, fret: 7 }], dur: 0.5, label: 'A5', lyric: 'la,' },
      { notes: [], dur: 0.5, label: 'X' },
      // F5
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5', lyric: 'la' },
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 0.5, label: 'F5', lyric: 'la' },
      { notes: [], dur: 0.5, label: 'X' },
      // C5
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5', lyric: 'la,' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 0.5, label: 'C5', lyric: 'la' },
      { notes: [], dur: 0.5, label: 'X' },
      // G5
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5', lyric: 'la' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5', lyric: 'la!' }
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
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C', section: 'VERSE — C', lyric: 'When' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G', lyric: 'the' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C', lyric: 'days' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E', lyric: 'are' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C', lyric: 'cold' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G' },
      // G chord pluck
      { notes: [{ str: 0, fret: 3 }], dur: 0.5, label: 'G', section: 'G', lyric: 'And' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G', lyric: 'the' },
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: 'B', lyric: 'cards' },
      { notes: [{ str: 5, fret: 3 }], dur: 0.5, label: 'G', lyric: 'all' },
      { notes: [{ str: 4, fret: 0 }], dur: 1.0, label: 'B', lyric: 'fold' },
      { notes: [{ str: 3, fret: 0 }], dur: 1.0, label: 'G' },
      // Am chord pluck
      { notes: [{ str: 1, fret: 0 }], dur: 0.5, label: 'A', section: 'Am', lyric: 'And' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: 'the' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C', lyric: 'saints' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E', lyric: 'we' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C', lyric: 'see' },
      { notes: [{ str: 3, fret: 2 }], dur: 1.0, label: 'A' },
      // F chord pluck
      { notes: [{ str: 2, fret: 3 }], dur: 0.5, label: 'F', section: 'F', lyric: 'Are' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: 'all' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C', lyric: 'made' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E', lyric: 'of' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C', lyric: 'gold' },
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
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }], dur: 2.0, label: 'Am', section: 'CHORUS ("I\'m waking up...")', lyric: 'I\'m' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 2.0, label: 'Am chug', lyric: 'waking up' },
      // C
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }], dur: 2.0, label: 'C', lyric: 'to ash' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }], dur: 2.0, label: 'C chug', lyric: 'and dust' },
      // G
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }], dur: 2.0, label: 'G', lyric: 'I wipe' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }], dur: 2.0, label: 'G chug', lyric: 'my brow' },
      // D
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }], dur: 2.0, label: 'D', lyric: 'and sweat' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 2.0, label: 'D chug', lyric: 'my rust' }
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
      { notes: [{ str: 0, fret: 5 }, { str: 1, fret: 7 }], dur: 1.0, label: 'A5', section: 'CHORUS ("Pain! ... Believer!")', lyric: 'Pain!' },
      { notes: [{ str: 0, fret: 5 }, { str: 1, fret: 7 }], dur: 0.5, label: 'A5', lyric: 'You' },
      { notes: [{ str: 0, fret: 5 }, { str: 1, fret: 7 }], dur: 1.5, label: 'A5', lyric: 'made me a' },
      { notes: [], dur: 0.5, label: 'X' },
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5', lyric: 'Be-' },
      { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 0.5, label: 'F5', lyric: 'liev-' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 3.0, label: 'E5', lyric: 'er!' }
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
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.75, label: 'C#5', section: 'CHORUS — C#5', lyric: 'Oh,' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.75, label: 'C#5', lyric: 'I\'m an' },
      { notes: [], dur: 0.5, label: 'X' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5', lyric: 'over-' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5', lyric: 'thinker' },
      // Measure 2: E5 (Open Low E string, Fret 2 on A string)
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.75, label: 'E5', section: 'E5', lyric: 'thinkin\'' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.75, label: 'E5', lyric: 'every-' },
      { notes: [], dur: 0.5, label: 'X' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5', lyric: 'thing' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5', lyric: 'I say' },
      // Measure 3: B5 (Fret 2 on A string, Fret 4 on D string)
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.75, label: 'B5', section: 'B5', lyric: 'But I' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.75, label: 'B5', lyric: 'never' },
      { notes: [], dur: 0.5, label: 'X' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.0, label: 'B5', lyric: 'thought' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.0, label: 'B5', lyric: 'twice' },
      // Measure 4: F#5 (Fret 2 on Low E string, Fret 4 on A string)
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 0.75, label: 'F#5', section: 'F#5', lyric: 'never' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 0.75, label: 'F#5', lyric: 'thought' },
      { notes: [], dur: 0.5, label: 'X' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 1.0, label: 'F#5', lyric: 'twice' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 1.0, label: 'F#5', lyric: 'about you' }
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
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: 'B', section: 'CHORUS — Line 1', lyric: 'Oh,' },
      { notes: [{ str: 4, fret: 2 }], dur: 0.5, label: 'C#', lyric: 'I\'m' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E', lyric: 'an' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.5, label: 'F#', lyric: 'o-' },
      { notes: [{ str: 5, fret: 4 }], dur: 1.0, label: 'G#', lyric: 'ver-' },
      { notes: [{ str: 5, fret: 4 }], dur: 1.0, label: 'G#', lyric: 'think-' },
      // "-thinker, thinkin'" (G# -> F# -> E -> E)
      { notes: [{ str: 5, fret: 4 }], dur: 0.75, label: 'G#', lyric: 'er,' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.75, label: 'F#', lyric: 'think-' },
      { notes: [{ str: 5, fret: 0 }], dur: 1.5, label: 'E', lyric: 'in\'' },
      { notes: [], dur: 1.0, label: '-' },
      // "Everything that I say" (E E E E F# G#)
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E', section: 'CHORUS — Line 2', lyric: 'Ev-' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E', lyric: 'ery-' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E', lyric: 'thing' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E', lyric: 'that' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.5, label: 'F#', lyric: 'I' },
      { notes: [{ str: 5, fret: 4 }], dur: 1.5, label: 'G#', lyric: 'say' },
      // "Everything that I try to do" (G# G# G# F# E F#)
      { notes: [{ str: 5, fret: 4 }], dur: 0.5, label: 'G#', section: 'CHORUS — Line 3', lyric: 'Ev-' },
      { notes: [{ str: 5, fret: 4 }], dur: 0.5, label: 'G#', lyric: 'ery-' },
      { notes: [{ str: 5, fret: 4 }], dur: 0.5, label: 'G#', lyric: 'thing' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.5, label: 'F#', lyric: 'that I' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E', lyric: 'try to' },
      { notes: [{ str: 5, fret: 2 }], dur: 1.5, label: 'F#', lyric: 'do' },
      // "I'm overthinkin', thinkin'" (G# -> F# -> E -> E)
      { notes: [{ str: 5, fret: 4 }], dur: 0.75, label: 'G#', section: 'CHORUS — Line 4', lyric: 'O-' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.75, label: 'F#', lyric: 'ver-' },
      { notes: [{ str: 5, fret: 0 }], dur: 1.0, label: 'E', lyric: 'think-' },
      { notes: [{ str: 5, fret: 0 }], dur: 1.5, label: 'E', lyric: 'in\'' },
      // "But I never thought twice, never thought twice about you"
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: 'B', section: 'CHORUS — Hook Finale', lyric: 'But' },
      { notes: [{ str: 4, fret: 2 }], dur: 0.5, label: 'C#', lyric: 'I' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E', lyric: 'nev-' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.5, label: 'F#', lyric: 'er' },
      { notes: [{ str: 5, fret: 4 }], dur: 1.0, label: 'G#', lyric: 'thought' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.5, label: 'F#', lyric: 'twice' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E', lyric: 'a-' },
      { notes: [{ str: 5, fret: 2 }], dur: 1.0, label: 'F#', lyric: 'bout' },
      { notes: [{ str: 5, fret: 0 }], dur: 3.0, label: 'E', lyric: 'you!' }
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
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)', section: 'CHORUS — C# (9)', lyric: 'Oh,' },
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)', lyric: 'I\'m an' },
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)', lyric: 'over-' },
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)', lyric: 'thinker' },
      // Measure 2: Fret 0 (Open E)
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)', section: 'E (0)', lyric: 'Every-' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)', lyric: 'thing' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)', lyric: 'that I' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)', lyric: 'say' },
      // Measure 3: Fret 7 (B)
      { notes: [{ str: 0, fret: 7 }], dur: 1.0, label: '7 (B)', section: 'B (7)', lyric: 'But I' },
      { notes: [{ str: 0, fret: 7 }], dur: 1.0, label: '7 (B)', lyric: 'never' },
      { notes: [{ str: 0, fret: 7 }], dur: 1.0, label: '7 (B)', lyric: 'thought' },
      { notes: [{ str: 0, fret: 7 }], dur: 1.0, label: '7 (B)', lyric: 'twice' },
      // Measure 4: Fret 2 (F#)
      { notes: [{ str: 0, fret: 2 }], dur: 1.0, label: '2 (F#)', section: 'F# (2)', lyric: 'Never' },
      { notes: [{ str: 0, fret: 2 }], dur: 1.0, label: '2 (F#)', lyric: 'thought' },
      { notes: [{ str: 0, fret: 2 }], dur: 1.0, label: '2 (F#)', lyric: 'twice' },
      { notes: [{ str: 0, fret: 2 }], dur: 1.0, label: '2 (F#)', lyric: 'about you' }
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
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: 'E', section: 'CHORUS — Line 1', lyric: 'All' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: 'E', lyric: 'my' },
      { notes: [{ str: 0, fret: 4 }, { str: 2, fret: 4 }, { str: 3, fret: 5 }, { str: 4, fret: 4 }], dur: 1.0, label: 'G#7', lyric: 'favor-' },
      { notes: [{ str: 0, fret: 4 }, { str: 2, fret: 4 }, { str: 3, fret: 5 }, { str: 4, fret: 4 }], dur: 1.0, label: 'G#7', lyric: 'ite' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }, { str: 3, fret: 6 }, { str: 4, fret: 5 }], dur: 1.0, label: 'C#m', lyric: 'songs' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }, { str: 3, fret: 6 }, { str: 4, fret: 5 }], dur: 1.0, label: 'C#m', lyric: 'are' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }, { str: 5, fret: 0 }], dur: 1.0, label: 'A', lyric: 'slow' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }, { str: 5, fret: 0 }], dur: 1.0, label: 'A', lyric: 'and sad' },
      // Chorus Phrase 2: "All my favorite people make me mad"
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: 'E', section: 'CHORUS — Line 2', lyric: 'All' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: 'E', lyric: 'my' },
      { notes: [{ str: 0, fret: 4 }, { str: 2, fret: 4 }, { str: 3, fret: 5 }, { str: 4, fret: 4 }], dur: 1.0, label: 'G#7', lyric: 'favor-' },
      { notes: [{ str: 0, fret: 4 }, { str: 2, fret: 4 }, { str: 3, fret: 5 }, { str: 4, fret: 4 }], dur: 1.0, label: 'G#7', lyric: 'ite' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }, { str: 3, fret: 6 }, { str: 4, fret: 5 }], dur: 1.0, label: 'C#m', lyric: 'peo-' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }, { str: 3, fret: 6 }, { str: 4, fret: 5 }], dur: 1.0, label: 'C#m', lyric: 'ple' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }, { str: 5, fret: 0 }], dur: 1.0, label: 'A', lyric: 'make' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }, { str: 5, fret: 0 }], dur: 1.0, label: 'A', lyric: 'me mad' },
      // Post-Chorus: "I don't know what's wrong with me (ooh, ooh, ooh)"
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }, { str: 5, fret: 0 }], dur: 1.0, label: 'A', section: 'POST-CHORUS', lyric: 'I don\'t' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }, { str: 5, fret: 0 }], dur: 1.0, label: 'A', lyric: 'know' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: 'E', lyric: 'what\'s' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: 'E', lyric: 'wrong' },
      { notes: [{ str: 0, fret: 4 }, { str: 2, fret: 4 }, { str: 3, fret: 5 }, { str: 4, fret: 4 }], dur: 1.0, label: 'G#7', lyric: 'with' },
      { notes: [{ str: 0, fret: 4 }, { str: 2, fret: 4 }, { str: 3, fret: 5 }, { str: 4, fret: 4 }], dur: 1.0, label: 'G#7', lyric: 'me' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }, { str: 3, fret: 6 }, { str: 4, fret: 5 }], dur: 2.0, label: 'C#m', lyric: '(ooh...)' }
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
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C', section: 'CHORUS (C → E7 → Am → F)', lyric: 'All' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G', lyric: 'my' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C', lyric: 'favor-' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E', lyric: 'ite' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E7', lyric: 'songs' },
      { notes: [{ str: 2, fret: 0 }], dur: 0.5, label: 'D', lyric: 'are' },
      { notes: [{ str: 3, fret: 1 }], dur: 0.5, label: 'G#', lyric: 'slow' },
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: 'B', lyric: 'and' },
      { notes: [{ str: 1, fret: 0 }], dur: 0.5, label: 'Am', lyric: 'sad,' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: 'all' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C', lyric: 'my' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E', lyric: 'people' },
      { notes: [{ str: 2, fret: 3 }], dur: 0.5, label: 'F', lyric: 'make' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: 'me' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C', lyric: 'mad' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      // Post-Chorus: F -> C -> E7 -> Am (sustained chord)
      { notes: [{ str: 2, fret: 3 }], dur: 0.5, label: 'F', section: 'POST-CHORUS (F → C → E7 → Am)', lyric: 'I' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: 'don\'t' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C', lyric: 'know' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E', lyric: 'what\'s' },
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C', lyric: 'wrong' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G', lyric: 'with' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C', lyric: 'me' },
      { notes: [{ str: 5, fret: 0 }], dur: 0.5, label: 'E' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E7', lyric: 'ooh,' },
      { notes: [{ str: 2, fret: 0 }], dur: 0.5, label: 'D', lyric: 'ooh,' },
      { notes: [{ str: 3, fret: 1 }], dur: 0.5, label: 'G#', lyric: 'ooh' },
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: 'B' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 2.0, label: 'Am', lyric: '(hold)' }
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
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'Eb', section: 'INTRO MELODY (Part 1)', lyric: '(strings' },
      { notes: [{ str: 3, fret: 1 }], dur: 0.5, label: 'Ab', lyric: 'intro' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C', lyric: 'leads' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C', lyric: 'into' },
      { notes: [{ str: 3, fret: 3 }], dur: 1.5, label: 'Bb', lyric: '"All' },
      // Bar 2
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'Eb', lyric: 'my' },
      { notes: [{ str: 3, fret: 3 }], dur: 0.5, label: 'Bb', lyric: 'favor-' },
      { notes: [{ str: 4, fret: 2 }], dur: 1.5, label: 'Db', lyric: 'ite' },
      { notes: [{ str: 4, fret: 2 }], dur: 1.5, label: 'Db', lyric: 'songs' },
      // Bar 3
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'Eb', lyric: 'are' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C', lyric: 'slow' },
      { notes: [{ str: 4, fret: 4 }], dur: 1.0, label: 'Eb', lyric: 'and' },
      { notes: [{ str: 4, fret: 4 }], dur: 0.5, label: 'Eb', lyric: 'sad"' },
      { notes: [{ str: 4, fret: 2 }], dur: 1.0, label: 'Db', lyric: '...)' },
      { notes: [{ str: 4, fret: 2 }], dur: 0.5, label: 'Db' },
      // Bar 4
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C' },
      { notes: [{ str: 3, fret: 3 }], dur: 2.0, label: 'Bb' },
      // Bar 5 (Repeat Bar 1)
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'Eb', section: 'INTRO MELODY (Part 2)', lyric: '(repeat' },
      { notes: [{ str: 3, fret: 1 }], dur: 0.5, label: 'Ab', lyric: 'melody' },
      { notes: [{ str: 4, fret: 1 }], dur: 1.0, label: 'C', lyric: 'and' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C', lyric: 'walk' },
      { notes: [{ str: 3, fret: 3 }], dur: 1.5, label: 'Bb', lyric: 'down' },
      // Bar 6 (Repeat Bar 2)
      { notes: [{ str: 2, fret: 1 }], dur: 0.5, label: 'Eb', lyric: 'into' },
      { notes: [{ str: 3, fret: 3 }], dur: 0.5, label: 'Bb', lyric: 'Verse' },
      { notes: [{ str: 4, fret: 2 }], dur: 1.5, label: 'Db', lyric: '1...)' },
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
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5', section: 'CHORUS (Power Chords)', lyric: 'All' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', lyric: 'my' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5', lyric: 'favor-' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5', lyric: 'ite' },

      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'G#5', lyric: 'songs' },
      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 0.5, label: 'G#5', lyric: 'are' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'G#5', lyric: 'slow' },
      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'G#5', lyric: 'and' },

      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5', lyric: 'sad' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5', lyric: '(all' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5', lyric: 'my)' },

      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5', lyric: 'peo-' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 0.5, label: 'A5', lyric: 'ple' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5', lyric: 'make me' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5', lyric: 'mad' },

      // Post-Chorus: A5 -> E5 -> G#5 -> C#5
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5', section: 'POST-CHORUS (Power Chords)', lyric: 'I' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 0.5, label: 'A5', lyric: 'don\'t' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5', lyric: 'know' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5' },

      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5', lyric: 'what\'s' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', lyric: 'wrong' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5', lyric: 'with' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5', lyric: 'me' },

      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'G#5', lyric: 'ooh' },
      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 0.5, label: 'G#5' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'G#5', lyric: 'ooh' },
      { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'G#5' },

      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5', lyric: 'ooh' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5', lyric: '(hold)' },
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
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)', section: 'CHORUS (0 → 4 → 9 → 5)', lyric: 'All' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)', lyric: 'my' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)', lyric: 'favor-' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)', lyric: 'ite' },
      // Chorus Measure 2: 4 (G#)
      { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: '4 (G#)', lyric: 'songs' },
      { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: '4 (G#)', lyric: 'are' },
      { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: '4 (G#)', lyric: 'slow' },
      { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: '4 (G#)', lyric: 'and' },
      // Chorus Measure 3: 9 (C#)
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)', lyric: 'sad,' },
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)', lyric: 'peo-' },
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)', lyric: 'ple' },
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)', lyric: 'make' },
      // Chorus Measure 4: 5 (A)
      { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: '5 (A)', lyric: 'me' },
      { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: '5 (A)', lyric: 'mad' },
      { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: '5 (A)' },
      { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: '5 (A)' },
      // Post-Chorus Measure 5: 5 (A)
      { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: '5 (A)', section: 'POST-CHORUS (5 → 0 → 4 → 9)', lyric: 'I' },
      { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: '5 (A)', lyric: 'don\'t' },
      { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: '5 (A)', lyric: 'know' },
      { notes: [{ str: 0, fret: 5 }], dur: 1.0, label: '5 (A)', lyric: 'what\'s' },
      // Post-Chorus Measure 6: 0 (E)
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)', lyric: 'wrong' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)', lyric: 'with' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)', lyric: 'me' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)' },
      // Post-Chorus Measure 7: 4 (G#)
      { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: '4 (G#)', lyric: 'ooh,' },
      { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: '4 (G#)', lyric: 'ooh,' },
      { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: '4 (G#)', lyric: 'ooh' },
      { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: '4 (G#)' },
      // Post-Chorus Measure 8: 9 (C#)
      { notes: [{ str: 0, fret: 9 }], dur: 1.0, label: '9 (C#)', lyric: '(hold)' },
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
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', section: 'CHORUS — E5', lyric: 'I\'ll' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', lyric: 'keep' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', lyric: 'you' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', lyric: 'my' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', lyric: 'dir-' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', lyric: 'ty' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5', lyric: 'little' },
      // Measure 2: B5
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5', section: 'B5', lyric: 'se-' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5', lyric: 'cret' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5', lyric: '(don\'t' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5', lyric: 'tell' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5', lyric: 'an-' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5', lyric: 'y-' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.0, label: 'B5', lyric: 'one)' },
      // Measure 3: C#5
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5', section: 'C#5', lyric: 'Who' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5', lyric: 'has' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5', lyric: 'to' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5', lyric: 'know?' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5', lyric: 'When' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5', lyric: 'we' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5', lyric: 'live' },
      // Measure 4: A5 + bright octave hook turnaround
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5', section: 'A5 + Octave Turn', lyric: 'such' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5', lyric: 'wrecked' },
      { notes: [{ str: 3, fret: 4 }, { str: 5, fret: 7 }], dur: 0.5, label: 'B oct', lyric: 'lives' },
      { notes: [{ str: 3, fret: 6 }, { str: 5, fret: 9 }], dur: 0.5, label: 'C# oct', lyric: '(oct' },
      { notes: [{ str: 3, fret: 4 }, { str: 5, fret: 7 }], dur: 0.5, label: 'B oct', lyric: 'turn' },
      { notes: [{ str: 3, fret: 1 }, { str: 5, fret: 4 }], dur: 0.5, label: 'G# oct', lyric: 'back)' }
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
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E', section: 'VERSE (Staccato Groove)', lyric: 'I' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E', lyric: 'wake' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 2 }], dur: 0.5, label: 'B', lyric: 'up' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 2 }], dur: 0.5, label: 'B', lyric: 'every' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 4 }], dur: 0.5, label: 'C#', lyric: 'eve-' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 4 }], dur: 0.5, label: 'C#', lyric: 'ning' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 0 }], dur: 0.5, label: 'A', lyric: 'with a' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 1, fret: 2 }], dur: 1.0, label: 'B', lyric: 'big smile' },
      // Chorus power chords: E5 -> B5 -> C#5 -> A5
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5', section: 'CHORUS (Power Chords)', lyric: 'When you' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', lyric: 'see' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', lyric: 'my' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.0, label: 'B5', lyric: 'face,' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5', lyric: 'hope it' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5', lyric: 'gives' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5', lyric: 'you' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5', lyric: 'hell,' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5', lyric: 'gives' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5', lyric: 'you' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.0, label: 'B5', lyric: 'hell!' }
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
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 0.5, label: 'D5', section: 'INTRO (Stomping Riff)', lyric: '(stomp' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 0.5, label: 'D5', lyric: 'intro' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 0.5, label: 'D5', lyric: 'chug' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 0.5, label: 'D5', lyric: 'build' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 0.5, label: 'D5', lyric: 'up' },
      { notes: [], dur: 0.5, label: '-' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 0.5, label: 'D5', lyric: 'go!)' },
      // Chorus: D5 -> A5 -> B5 -> G5
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 1.0, label: 'D5', section: 'CHORUS ("Move Along")', lyric: 'Even' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 0.5, label: 'D5', lyric: 'when' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }], dur: 0.5, label: 'D5', lyric: 'your' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 1.0, label: 'A5', lyric: 'hope' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 0.5, label: 'A5', lyric: 'is' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }], dur: 0.5, label: 'A5', lyric: 'gone,' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.0, label: 'B5', lyric: 'move' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5', lyric: 'a-' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5', lyric: 'long,' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5', lyric: 'move' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5', lyric: 'along!' },
      // Melodic chorus hook: D - E - F# - E - D - A
      { notes: [{ str: 4, fret: 3 }], dur: 0.5, label: 'D', section: 'POST-CHORUS LEAD', lyric: 'Just' },
      { notes: [{ str: 4, fret: 5 }], dur: 0.5, label: 'E', lyric: 'to' },
      { notes: [{ str: 4, fret: 7 }], dur: 1.0, label: 'F#', lyric: 'make' },
      { notes: [{ str: 4, fret: 5 }], dur: 0.5, label: 'E', lyric: 'it' },
      { notes: [{ str: 4, fret: 3 }], dur: 0.5, label: 'D', lyric: 'through' },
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
      { notes: [{ str: 2, fret: 4 }], dur: 0.5, label: 'F#', section: 'INTRO / VERSE (Arpeggio)', lyric: 'Days' },
      { notes: [{ str: 3, fret: 6 }], dur: 0.5, label: 'C#', lyric: 'gone' },
      { notes: [{ str: 4, fret: 7 }], dur: 0.5, label: 'F#', lyric: 'by,' },
      { notes: [{ str: 3, fret: 6 }], dur: 0.5, label: 'C#', lyric: 'I' },
      { notes: [{ str: 2, fret: 4 }], dur: 0.5, label: 'F#', lyric: 'still' },
      { notes: [{ str: 3, fret: 6 }], dur: 0.5, label: 'C#', lyric: 'can' },
      { notes: [{ str: 4, fret: 7 }], dur: 1.0, label: 'F#', lyric: 'see' },

      { notes: [{ str: 2, fret: 4 }], dur: 0.5, label: 'F#', lyric: 'you' },
      { notes: [{ str: 3, fret: 4 }], dur: 0.5, label: 'B', lyric: 'in' },
      { notes: [{ str: 4, fret: 7 }], dur: 0.5, label: 'F#', lyric: 'my' },
      { notes: [{ str: 3, fret: 4 }], dur: 0.5, label: 'B', lyric: 'head' },
      { notes: [{ str: 2, fret: 6 }], dur: 0.5, label: 'G#' },
      { notes: [{ str: 3, fret: 6 }], dur: 0.5, label: 'C#' },
      { notes: [{ str: 4, fret: 6 }], dur: 1.0, label: 'F' },

      // Overdrive Chorus: F#5 -> B5 -> C#5 -> B5
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 1.0, label: 'F#5', section: 'CHORUS ("Swing, Swing")', lyric: 'Swing,' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 0.5, label: 'F#5', lyric: 'swing,' },
      { notes: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }], dur: 0.5, label: 'F#5', lyric: 'swing' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.0, label: 'B5', lyric: 'from the' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5', lyric: 'tan-' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 0.5, label: 'B5', lyric: 'gles' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'C#5', lyric: 'of' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5', lyric: 'my' },
      { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 0.5, label: 'C#5', lyric: 'heart' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.0, label: 'B5', lyric: 'is' },
      { notes: [{ str: 1, fret: 2 }, { str: 2, fret: 4 }], dur: 1.0, label: 'B5', lyric: 'crushed' }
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
      { notes: [{ str: 0, fret: 3 }], dur: 0.5, label: 'G', section: 'VERSE (Ballad Arpeggio)', lyric: 'Your' },
      { notes: [{ str: 2, fret: 0 }], dur: 0.5, label: 'D', lyric: 'sub-' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G', lyric: 'tleties,' },
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: 'B' },
      // D arpeggio
      { notes: [{ str: 2, fret: 0 }], dur: 0.5, label: 'D', lyric: 'they' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: 'stran-' },
      { notes: [{ str: 4, fret: 3 }], dur: 0.5, label: 'D', lyric: 'gle' },
      { notes: [{ str: 5, fret: 2 }], dur: 0.5, label: 'F#', lyric: 'me,' },
      // Em arpeggio
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: 'E', lyric: 'I' },
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: 'E', lyric: 'can\'t' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G', lyric: 'ex-' },
      { notes: [{ str: 4, fret: 0 }], dur: 0.5, label: 'B', lyric: 'plain' },
      // C arpeggio
      { notes: [{ str: 1, fret: 3 }], dur: 0.5, label: 'C', lyric: 'my-' },
      { notes: [{ str: 2, fret: 2 }], dur: 0.5, label: 'E', lyric: 'self' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G', lyric: 'at' },
      { notes: [{ str: 4, fret: 1 }], dur: 0.5, label: 'C', lyric: 'all' },
      // Full ringing chorus chords: G -> D -> Em -> C
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 3 }, { str: 5, fret: 3 }], dur: 2.0, label: 'G', section: 'CHORUS (Big Chords)', lyric: 'When' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 2 }], dur: 2.0, label: 'D', lyric: 'darkness' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 2.0, label: 'Em', lyric: 'turns to' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 2.0, label: 'C', lyric: 'light!' }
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
      { notes: [{ str: 3, fret: 8 }, { str: 4, fret: 0 }], dur: 0.25, label: '8h', section: 'INTRO / CHORUS LEAD (Part 1)', lyric: '(gritty' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.75, label: '9', lyric: 'lead' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.5, label: '9', lyric: 'riff' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.5, label: '9', lyric: 'over' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: '9+0', lyric: 'D → C' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.25, label: '8h', lyric: '—' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.75, label: '9', lyric: 'bend' },
      // Measure 2: Drone + B-string 8th-fret melodic hook
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.5, label: '9', lyric: 'and' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.5, label: '9', lyric: 'walk' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: '9+0', lyric: 'down' },
      { notes: [{ str: 4, fret: 8 }], dur: 1.0, label: 'G (8b)', lyric: 'into' },
      { notes: [{ str: 3, fret: 9 }], dur: 0.5, label: 'E', lyric: 'E' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'D#', lyric: '...)' },
      // Measure 3: 7h9 gritty turnaround pass
      { notes: [{ str: 3, fret: 7 }], dur: 0.25, label: '7h', section: 'INTRO / CHORUS LEAD (Part 2)', lyric: 'Hey,' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.75, label: '9', lyric: 'don\'t' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.5, label: '9', lyric: 'you' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.5, label: '9', lyric: 'want' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.25, label: '7h', lyric: 'to' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }], dur: 0.75, label: '9', lyric: 'go' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: '9+0', lyric: 'down,' },
      // Measure 4: High G hook resolution
      { notes: [{ str: 4, fret: 8 }], dur: 1.0, label: 'G (8b)', lyric: 'like' },
      { notes: [{ str: 4, fret: 8 }], dur: 0.5, label: 'G', lyric: 'some' },
      { notes: [{ str: 3, fret: 9 }], dur: 0.5, label: 'E', lyric: 'junkie' },
      { notes: [{ str: 3, fret: 7 }], dur: 1.0, label: 'D', lyric: 'cos-' },
      { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: 'E', lyric: 'monaut' }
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
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 2 }], dur: 1.0, label: 'D', section: 'VERSE (Open Chords — D → C → E → G)', lyric: 'A' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 2 }], dur: 1.0, label: 'D', lyric: 'million' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 2 }], dur: 0.5, label: 'D', lyric: 'miles' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 2 }], dur: 1.5, label: 'D', lyric: 'of' },

      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 1.0, label: 'C', lyric: 'fun-' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 1.0, label: 'C', lyric: 'ny' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 0.5, label: 'C', lyric: 'smiles' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 1.5, label: 'C' },

      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: 'E', lyric: 'Be' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.0, label: 'E', lyric: 'with' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 0.5, label: 'E', lyric: 'you,' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }], dur: 1.5, label: 'E' },

      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 3 }], dur: 1.0, label: 'G', lyric: 'be' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 3 }], dur: 1.0, label: 'G', lyric: 'with' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 3 }], dur: 0.5, label: 'G', lyric: 'you' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 3 }], dur: 1.5, label: 'G' },

      // Chorus (Crunchy Power Chords): D5 -> C5 -> E5 -> G5
      { notes: [{ str: 1, fret: 5 }, { str: 2, fret: 7 }], dur: 1.0, label: 'D5', section: 'CHORUS (Power Chords — D5 → C5 → E5 → G5)', lyric: 'Being' },
      { notes: [{ str: 1, fret: 5 }, { str: 2, fret: 7 }], dur: 0.5, label: 'D5', lyric: 'with' },
      { notes: [{ str: 1, fret: 5 }, { str: 2, fret: 7 }], dur: 0.5, label: 'D5', lyric: 'you' },
      { notes: [{ str: 1, fret: 5 }, { str: 2, fret: 7 }], dur: 1.0, label: 'D5', lyric: 'girl,' },
      { notes: [{ str: 1, fret: 5 }, { str: 2, fret: 7 }], dur: 1.0, label: 'D5' },

      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5', lyric: 'like' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 0.5, label: 'C5', lyric: 'being' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 0.5, label: 'C5', lyric: 'low' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5' },

      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5', lyric: 'Hey,' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', lyric: 'hey,' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', lyric: 'hey' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5' },
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 1.0, label: 'E5' },

      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 1.0, label: 'G5', lyric: 'like' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 0.5, label: 'G5', lyric: 'being' },
      { notes: [{ str: 0, fret: 3 }, { str: 1, fret: 5 }], dur: 0.5, label: 'G5', lyric: 'low!' },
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
      { notes: [{ str: 0, fret: 10 }], dur: 1.0, label: '10 (D)', section: 'VERSE / CHORUS — D (10)', lyric: 'Being' },
      { notes: [{ str: 0, fret: 10 }], dur: 0.5, label: '10 (D)', lyric: 'with' },
      { notes: [{ str: 0, fret: 10 }], dur: 0.5, label: '10 (D)', lyric: 'you' },
      { notes: [{ str: 0, fret: 10 }], dur: 1.0, label: '10 (D)', lyric: 'girl' },
      { notes: [{ str: 0, fret: 10 }], dur: 1.0, label: '10 (D)' },
      // Measure 2: 8 (C)
      { notes: [{ str: 0, fret: 8 }], dur: 1.0, label: '8 (C)', section: 'C (8)', lyric: 'is like' },
      { notes: [{ str: 0, fret: 8 }], dur: 0.5, label: '8 (C)', lyric: 'being' },
      { notes: [{ str: 0, fret: 8 }], dur: 0.5, label: '8 (C)', lyric: 'low' },
      { notes: [{ str: 0, fret: 8 }], dur: 1.0, label: '8 (C)' },
      { notes: [{ str: 0, fret: 8 }], dur: 1.0, label: '8 (C)' },
      // Measure 3: 0 (E)
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)', section: 'E (0)', lyric: 'Hey,' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0 (E)', lyric: 'hey,' },
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0 (E)', lyric: 'hey' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)' },
      { notes: [{ str: 0, fret: 0 }], dur: 1.0, label: '0 (E)' },
      // Measure 4: 3 (G)
      { notes: [{ str: 0, fret: 3 }], dur: 1.0, label: '3 (G)', section: 'G (3)', lyric: 'like' },
      { notes: [{ str: 0, fret: 3 }], dur: 0.5, label: '3 (G)', lyric: 'being' },
      { notes: [{ str: 0, fret: 3 }], dur: 0.5, label: '3 (G)', lyric: 'low!' },
      { notes: [{ str: 0, fret: 3 }], dur: 1.0, label: '3 (G)' },
      { notes: [{ str: 0, fret: 3 }], dur: 1.0, label: '3 (G)' }
    ]
  },

  // =========================================================================
  // 🤘 KORN (NU-METAL CLASSICS — 6-STRING STANDARD ADAPTATIONS)
  // =========================================================================
  {
    id: 'blind_korn_main_riff',
    title: 'Blind (Practice Arrangement — Intro, Riff & Chorus)',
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
      { notes: [{ str: 0, fret: 0 }, { str: 1, fret: 2 }], dur: 0.5, label: 'E5', lyric: '(chug)' }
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
      { notes: [{ str: 0, fret: 0 }], dur: 0.5, label: '0', lyric: '(chug)' }
    ]
  },
  {
    id: 'coming_undone_korn_riff',
    title: 'Coming Undone (Practice Arrangement — Verse & Chorus)',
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
      { notes: [{ str: 3, fret: 12 }], dur: 1.0, label: 'G (12)', section: 'CHORUS — Line 1', lyric: 'Wait,' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: 'D (7)', lyric: 'I\'m' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: 'D (7)', lyric: 'com-' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'ing' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'un-' },
      { notes: [{ str: 3, fret: 10 }], dur: 0.5, label: 'F (10)', lyric: 'do-' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'ne' },
      // Phrase 2: "Irate, I'm coming undone"
      { notes: [{ str: 3, fret: 12 }], dur: 1.0, label: 'G (12)', section: 'CHORUS — Line 2', lyric: 'Irate,' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: 'D (7)', lyric: 'I\'m' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: 'D (7)', lyric: 'com-' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'ing' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'un-' },
      { notes: [{ str: 3, fret: 10 }], dur: 0.5, label: 'F (10)', lyric: 'do-' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'ne' },
      // Phrase 3: "Too late, I'm coming undone"
      { notes: [{ str: 3, fret: 12 }], dur: 1.0, label: 'G (12)', section: 'CHORUS — Line 3', lyric: 'Too late,' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: 'D (7)', lyric: 'I\'m' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: 'D (7)', lyric: 'com-' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'ing' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'un-' },
      { notes: [{ str: 3, fret: 10 }], dur: 0.5, label: 'F (10)', lyric: 'do-' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'ne' },
      // Phrase 4: "What looks so strong, so delicate"
      { notes: [{ str: 3, fret: 12 }], dur: 1.0, label: 'G (12)', section: 'CHORUS — Line 4', lyric: 'What looks' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: 'D (7)', lyric: 'so' },
      { notes: [{ str: 3, fret: 7 }], dur: 0.5, label: 'D (7)', lyric: 'strong,' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'so' },
      { notes: [{ str: 3, fret: 8 }], dur: 0.5, label: 'Eb (8)', lyric: 'del-' },
      { notes: [{ str: 3, fret: 5 }], dur: 1.0, label: 'C (5)', lyric: 'icate' }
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
  // 🎸 NIRVANA — MTV UNPLUGGED (PRACTICE ARRANGEMENT)
  // =========================================================================
  {
    id: 'man_who_sold_the_world_complete',
    title: 'The Man Who Sold the World (Practice Arrangement — Intro, Verse, Chorus & Outro)',
    artist: 'Nirvana (MTV Unplugged)',
    tabCategory: 'full_songs',
    stringCategory: 'multi_string',
    difficulty: 'Beginner (Practice Arrangement — Open Chords + Riff)',
    tempo: 115,
    timeSignature: '4/4',
    tuning: 'Standard (Tune 1/2 Step Down Eb for Album Pitch)',
    description: 'An easy beginner practice arrangement of Nirvana\'s iconic MTV Unplugged cover! Covers the intro riff, Verse 1, Chorus, Verse 2, interlude riff, and Kurt\'s outro solo using easy open chords (A, Dm, F, C, Bb5).',
    tips: 'Play the intro riff on the G string (2-2-2-0-2-3-2-0) landing on D-3. For the verse & chorus, use easy open A, Dm, easy F (xx3210), C, and 2-finger Bb5 (x133xx) with steady down-up strumming!',
    tabColumns: [
      // INTRO RIFF (x2)
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', section: 'INTRO RIFF (Play 2x)', lyric: '(iconic' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: 'intro' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: 'riff' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G', lyric: 'on' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: 'the' },
      { notes: [{ str: 3, fret: 3 }], dur: 0.5, label: 'Bb', lyric: 'G' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: 'string' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G', lyric: '→' },
      { notes: [{ str: 2, fret: 3 }], dur: 2.0, label: 'F (D-3)', lyric: 'D-3!)' },

      // VERSE 1 — Line 1: "We passed upon the stairs, we spoke of was and when"
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }], dur: 2.0, label: 'A', section: 'VERSE 1 (Line 1)', lyric: 'We passed up-' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }], dur: 2.0, label: 'A', lyric: 'on the stairs,' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 1 }], dur: 2.0, label: 'Dm', lyric: 'we spoke of' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 1 }], dur: 2.0, label: 'Dm', lyric: 'was and when' },

      // VERSE 1 — Line 2: "Although I wasn't there, he said I was his friend"
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }], dur: 2.0, label: 'A', section: 'VERSE 1 (Line 2)', lyric: 'Although I' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }], dur: 2.0, label: 'A', lyric: 'wasn\'t there,' },
      { notes: [{ str: 2, fret: 3 }, { str: 3, fret: 2 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 2.0, label: 'F (Easy)', lyric: 'he said I' },
      { notes: [{ str: 2, fret: 3 }, { str: 3, fret: 2 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 2.0, label: 'F (Easy)', lyric: 'was his friend' },

      // VERSE 1 — Line 3: "Which came as a surprise, I spoke into his eyes"
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }], dur: 2.0, label: 'C', section: 'VERSE 1 (Line 3)', lyric: 'Which came as' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }], dur: 2.0, label: 'C', lyric: 'a surprise,' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }], dur: 2.0, label: 'A', lyric: 'I spoke in-' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }], dur: 2.0, label: 'A', lyric: 'to his eyes' },

      // VERSE 1 — Line 4: "I thought you died alone, a long long time ago"
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 1 }], dur: 2.0, label: 'Dm', section: 'VERSE 1 (Line 4)', lyric: 'I thought you' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 1 }], dur: 2.0, label: 'Dm', lyric: 'died alone,' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }], dur: 2.0, label: 'C', lyric: 'a long, long' },
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }], dur: 2.0, label: 'C', lyric: 'time ago...' },

      // CHORUS — Part 1: "Oh no, not me, we never lost control"
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }], dur: 2.0, label: 'C', section: 'CHORUS (Part 1)', lyric: 'Oh no,' },
      { notes: [{ str: 2, fret: 3 }, { str: 3, fret: 2 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 2.0, label: 'F (Easy)', lyric: 'not me,' },
      { notes: [{ str: 1, fret: 1 }, { str: 2, fret: 3 }, { str: 3, fret: 3 }], dur: 2.0, label: 'Bb5', lyric: 'we never' },
      { notes: [{ str: 2, fret: 3 }, { str: 3, fret: 2 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 2.0, label: 'F (Easy)', lyric: 'lost control' },

      // CHORUS — Part 2: "You're face to face, with the man who sold the world"
      { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }], dur: 2.0, label: 'C', section: 'CHORUS (Part 2)', lyric: 'You\'re face' },
      { notes: [{ str: 2, fret: 3 }, { str: 3, fret: 2 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }], dur: 2.0, label: 'F (Easy)', lyric: 'to face,' },
      { notes: [{ str: 1, fret: 1 }, { str: 2, fret: 3 }, { str: 3, fret: 3 }], dur: 1.5, label: 'Bb5', lyric: 'with the man' },
      { notes: [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }], dur: 1.5, label: 'A', lyric: 'who sold' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 1 }], dur: 2.0, label: 'Dm', lyric: 'the world!' },

      // INTERLUDE RIFF (Returns after Chorus)
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', section: 'INTERLUDE RIFF', lyric: '(main' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: 'riff' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: 'returns' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G', lyric: 'between' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: 'verses' },
      { notes: [{ str: 3, fret: 3 }], dur: 0.5, label: 'Bb', lyric: 'and' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: 'choruses' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G', lyric: '→' },
      { notes: [{ str: 2, fret: 3 }], dur: 2.0, label: 'F (D-3)', lyric: 'hold!)' },

      // OUTRO SOLO (Kurt's Haunting Unplugged Melody)
      { notes: [{ str: 3, fret: 10 }], dur: 1.0, label: 'F (10)', section: 'OUTRO SOLO (Unplugged Finale)', lyric: '(haunting' },
      { notes: [{ str: 3, fret: 12 }], dur: 1.0, label: 'G (12)', lyric: 'outro' },
      { notes: [{ str: 3, fret: 10 }], dur: 1.0, label: 'F (10)', lyric: 'solo' },
      { notes: [{ str: 3, fret: 14 }], dur: 1.5, label: 'A (14)', lyric: 'soars' },
      { notes: [{ str: 3, fret: 10 }], dur: 0.75, label: 'F (10)', lyric: 'high,' },
      { notes: [{ str: 3, fret: 12 }], dur: 0.75, label: 'G (12)', lyric: 'then' },
      { notes: [{ str: 3, fret: 10 }], dur: 1.0, label: 'F (10)', lyric: 'walks' },
      { notes: [{ str: 2, fret: 10 }], dur: 1.0, label: 'C (D-10)', lyric: 'down' },
      { notes: [{ str: 2, fret: 7 }], dur: 1.0, label: 'A (D-7)', lyric: 'to' },
      { notes: [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 1 }], dur: 2.5, label: 'Dm', lyric: 'finish!)' }
    ]
  },
  {
    id: 'man_who_sold_the_world_riff_easy',
    title: 'The Man Who Sold the World (Iconic Intro & Outro Riff — Super Easy)',
    artist: 'Nirvana (MTV Unplugged)',
    tabCategory: 'single_string',
    stringCategory: 'single_string',
    difficulty: 'Super Beginner (1–2 Strings)',
    stringTarget: '3rd String (G) & 4th String (D)',
    tempo: 115,
    timeSignature: '4/4',
    tuning: 'Standard (Tune 1/2 Step Down Eb for Album Pitch)',
    description: 'Master the most recognizable acoustic riff of the 90s! Plays the hypnotic 2-2-2-0-2-3-2-0 → 3 main hook twice, followed by the soaring G-string outro melody.',
    tips: 'Use your index finger on fret 2 and middle finger on fret 3 of the G string, then drop your ring finger onto fret 3 of the D string. Smooth and spooky!',
    tabColumns: [
      // Intro Riff (Time 1)
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: '2 (A)', section: 'MAIN RIFF (Time 1)', lyric: '2' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: '2 (A)', lyric: '2' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: '2 (A)', lyric: '2' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: '0 (G)', lyric: '0' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: '2 (A)', lyric: '2h' },
      { notes: [{ str: 3, fret: 3 }], dur: 0.5, label: '3 (Bb)', lyric: '3p' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: '2 (A)', lyric: '2' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: '0 (G)', lyric: '0' },
      { notes: [{ str: 2, fret: 3 }], dur: 4.0, label: 'D-3 (F)', lyric: '(land on D-3)' },
      // Intro Riff (Time 2)
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: '2 (A)', section: 'MAIN RIFF (Time 2)', lyric: '2' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: '2 (A)', lyric: '2' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: '2 (A)', lyric: '2' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: '0 (G)', lyric: '0' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: '2 (A)', lyric: '2h' },
      { notes: [{ str: 3, fret: 3 }], dur: 0.5, label: '3 (Bb)', lyric: '3p' },
      { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: '2 (A)', lyric: '2' },
      { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: '0 (G)', lyric: '0' },
      { notes: [{ str: 2, fret: 3 }], dur: 4.0, label: 'D-3 (F)', lyric: '(into Verse!)' },
      // Outro Solo Hook (Single-String Crawl)
      { notes: [{ str: 3, fret: 10 }], dur: 1.0, label: '10 (F)', section: 'OUTRO MELODY (G String)', lyric: '10' },
      { notes: [{ str: 3, fret: 12 }], dur: 1.0, label: '12 (G)', lyric: '12' },
      { notes: [{ str: 3, fret: 10 }], dur: 1.0, label: '10 (F)', lyric: '10' },
      { notes: [{ str: 3, fret: 14 }], dur: 1.0, label: '14 (A)', lyric: '14!' },
      { notes: [{ str: 3, fret: 10 }], dur: 0.5, label: '10 (F)', lyric: '10' },
      { notes: [{ str: 3, fret: 12 }], dur: 0.5, label: '12 (G)', lyric: '12' },
      { notes: [{ str: 3, fret: 10 }], dur: 1.0, label: '10 (F)', lyric: '10' },
      { notes: [{ str: 2, fret: 10 }], dur: 1.0, label: 'D-10', lyric: 'D-10' },
      { notes: [{ str: 2, fret: 7 }], dur: 1.0, label: 'D-7 (A)', lyric: 'D-7 (fade)' }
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
    id: 'fminor_power_drill',
    title: 'F Minor Power Chord Drill (Full Version)',
    artist: 'FretRiff Original Drill',
    tabCategory: 'exercises',
    stringCategory: 'multi_string',
    difficulty: 'Beginner (Power Chords)',
    tempo: 90,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'Learn six power chords from the key of F minor. Climb up, climb down, then jump back and forth from F5.',
    tips: 'Keep the same two-finger shape the whole time: index on the low note, ring finger two frets higher on the next string. Use the rest to slide to the next chord.',
    sections: {
      up: {
        name: 'Climb Up',
        cols: [
          { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
          { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
          { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'Ab5' },
          { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'Ab5' },
          { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'Ab5' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 1, fret: 1 }, { str: 2, fret: 3 }], dur: 1.0, label: 'Bb5' },
          { notes: [{ str: 1, fret: 1 }, { str: 2, fret: 3 }], dur: 1.0, label: 'Bb5' },
          { notes: [{ str: 1, fret: 1 }, { str: 2, fret: 3 }], dur: 1.0, label: 'Bb5' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5' },
          { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5' },
          { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'Db5' },
          { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'Db5' },
          { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'Db5' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 1, fret: 6 }, { str: 2, fret: 8 }], dur: 1.0, label: 'Eb5' },
          { notes: [{ str: 1, fret: 6 }, { str: 2, fret: 8 }], dur: 1.0, label: 'Eb5' },
          { notes: [{ str: 1, fret: 6 }, { str: 2, fret: 8 }], dur: 1.0, label: 'Eb5' },
          { notes: [], dur: 1.0, label: '-' }
        ]
      },
      down: {
        name: 'Climb Down',
        cols: [
          { notes: [{ str: 1, fret: 6 }, { str: 2, fret: 8 }], dur: 1.0, label: 'Eb5' },
          { notes: [{ str: 1, fret: 6 }, { str: 2, fret: 8 }], dur: 1.0, label: 'Eb5' },
          { notes: [{ str: 1, fret: 6 }, { str: 2, fret: 8 }], dur: 1.0, label: 'Eb5' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'Db5' },
          { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'Db5' },
          { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'Db5' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5' },
          { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5' },
          { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 1, fret: 1 }, { str: 2, fret: 3 }], dur: 1.0, label: 'Bb5' },
          { notes: [{ str: 1, fret: 1 }, { str: 2, fret: 3 }], dur: 1.0, label: 'Bb5' },
          { notes: [{ str: 1, fret: 1 }, { str: 2, fret: 3 }], dur: 1.0, label: 'Bb5' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'Ab5' },
          { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'Ab5' },
          { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'Ab5' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
          { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
          { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
          { notes: [], dur: 1.0, label: '-' }
        ]
      },
      jumps: {
        name: 'Home Base Jumps',
        cols: [
          { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
          { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
          { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'Ab5' },
          { notes: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }], dur: 1.0, label: 'Ab5' },
          { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
          { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
          { notes: [{ str: 1, fret: 1 }, { str: 2, fret: 3 }], dur: 1.0, label: 'Bb5' },
          { notes: [{ str: 1, fret: 1 }, { str: 2, fret: 3 }], dur: 1.0, label: 'Bb5' },
          { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
          { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
          { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5' },
          { notes: [{ str: 1, fret: 3 }, { str: 2, fret: 5 }], dur: 1.0, label: 'C5' },
          { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
          { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
          { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'Db5' },
          { notes: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }], dur: 1.0, label: 'Db5' },
          { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
          { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 1.0, label: 'F5' },
          { notes: [{ str: 1, fret: 6 }, { str: 2, fret: 8 }], dur: 1.0, label: 'Eb5' },
          { notes: [{ str: 1, fret: 6 }, { str: 2, fret: 8 }], dur: 1.0, label: 'Eb5' },
          { notes: [{ str: 0, fret: 1 }, { str: 1, fret: 3 }], dur: 4.0, label: 'F5' }
        ]
      }
    },
    arrangement: ['up', 'down', 'jumps']
  },
  {
    id: 'fminor_power_drill_easy',
    title: 'F Minor Power Chord Drill (Easy 1-Finger Version)',
    artist: 'FretRiff Original Drill',
    tabCategory: 'exercises',
    stringCategory: 'two_string',
    difficulty: 'Super Beginner (1 Finger)',
    tempo: 70,
    timeSignature: '4/4',
    tuning: 'Standard (E A D G B E)',
    description: 'The easy version of the F minor drill. Play only the lowest note of each power chord, one note at a time.',
    tips: 'Press with one finger, just behind the fret. Use the rest to look ahead and move to the next note. Add the second finger when this feels easy.',
    sections: {
      up: {
        name: 'Climb Up',
        cols: [
          { notes: [{ str: 0, fret: 1 }], dur: 1.0, label: 'F' },
          { notes: [{ str: 0, fret: 1 }], dur: 1.0, label: 'F' },
          { notes: [{ str: 0, fret: 1 }], dur: 1.0, label: 'F' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: 'Ab' },
          { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: 'Ab' },
          { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: 'Ab' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 1, fret: 1 }], dur: 1.0, label: 'Bb' },
          { notes: [{ str: 1, fret: 1 }], dur: 1.0, label: 'Bb' },
          { notes: [{ str: 1, fret: 1 }], dur: 1.0, label: 'Bb' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 1, fret: 3 }], dur: 1.0, label: 'C' },
          { notes: [{ str: 1, fret: 3 }], dur: 1.0, label: 'C' },
          { notes: [{ str: 1, fret: 3 }], dur: 1.0, label: 'C' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 1, fret: 4 }], dur: 1.0, label: 'Db' },
          { notes: [{ str: 1, fret: 4 }], dur: 1.0, label: 'Db' },
          { notes: [{ str: 1, fret: 4 }], dur: 1.0, label: 'Db' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 1, fret: 6 }], dur: 1.0, label: 'Eb' },
          { notes: [{ str: 1, fret: 6 }], dur: 1.0, label: 'Eb' },
          { notes: [{ str: 1, fret: 6 }], dur: 1.0, label: 'Eb' },
          { notes: [], dur: 1.0, label: '-' }
        ]
      },
      down: {
        name: 'Climb Down',
        cols: [
          { notes: [{ str: 1, fret: 6 }], dur: 1.0, label: 'Eb' },
          { notes: [{ str: 1, fret: 6 }], dur: 1.0, label: 'Eb' },
          { notes: [{ str: 1, fret: 6 }], dur: 1.0, label: 'Eb' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 1, fret: 4 }], dur: 1.0, label: 'Db' },
          { notes: [{ str: 1, fret: 4 }], dur: 1.0, label: 'Db' },
          { notes: [{ str: 1, fret: 4 }], dur: 1.0, label: 'Db' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 1, fret: 3 }], dur: 1.0, label: 'C' },
          { notes: [{ str: 1, fret: 3 }], dur: 1.0, label: 'C' },
          { notes: [{ str: 1, fret: 3 }], dur: 1.0, label: 'C' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 1, fret: 1 }], dur: 1.0, label: 'Bb' },
          { notes: [{ str: 1, fret: 1 }], dur: 1.0, label: 'Bb' },
          { notes: [{ str: 1, fret: 1 }], dur: 1.0, label: 'Bb' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: 'Ab' },
          { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: 'Ab' },
          { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: 'Ab' },
          { notes: [], dur: 1.0, label: '-' },
          { notes: [{ str: 0, fret: 1 }], dur: 1.0, label: 'F' },
          { notes: [{ str: 0, fret: 1 }], dur: 1.0, label: 'F' },
          { notes: [{ str: 0, fret: 1 }], dur: 1.0, label: 'F' },
          { notes: [], dur: 1.0, label: '-' }
        ]
      },
      jumps: {
        name: 'Home Base Jumps',
        cols: [
          { notes: [{ str: 0, fret: 1 }], dur: 1.0, label: 'F' },
          { notes: [{ str: 0, fret: 1 }], dur: 1.0, label: 'F' },
          { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: 'Ab' },
          { notes: [{ str: 0, fret: 4 }], dur: 1.0, label: 'Ab' },
          { notes: [{ str: 0, fret: 1 }], dur: 1.0, label: 'F' },
          { notes: [{ str: 0, fret: 1 }], dur: 1.0, label: 'F' },
          { notes: [{ str: 1, fret: 1 }], dur: 1.0, label: 'Bb' },
          { notes: [{ str: 1, fret: 1 }], dur: 1.0, label: 'Bb' },
          { notes: [{ str: 0, fret: 1 }], dur: 1.0, label: 'F' },
          { notes: [{ str: 0, fret: 1 }], dur: 1.0, label: 'F' },
          { notes: [{ str: 1, fret: 3 }], dur: 1.0, label: 'C' },
          { notes: [{ str: 1, fret: 3 }], dur: 1.0, label: 'C' },
          { notes: [{ str: 0, fret: 1 }], dur: 1.0, label: 'F' },
          { notes: [{ str: 0, fret: 1 }], dur: 1.0, label: 'F' },
          { notes: [{ str: 1, fret: 4 }], dur: 1.0, label: 'Db' },
          { notes: [{ str: 1, fret: 4 }], dur: 1.0, label: 'Db' },
          { notes: [{ str: 0, fret: 1 }], dur: 1.0, label: 'F' },
          { notes: [{ str: 0, fret: 1 }], dur: 1.0, label: 'F' },
          { notes: [{ str: 1, fret: 6 }], dur: 1.0, label: 'Eb' },
          { notes: [{ str: 1, fret: 6 }], dur: 1.0, label: 'Eb' },
          { notes: [{ str: 0, fret: 1 }], dur: 4.0, label: 'F' }
        ]
      }
    },
    arrangement: ['up', 'down', 'jumps']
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

// Attach reusable practice-arrangement sections to upgraded presets
TAB_PRESETS.forEach(preset => {
  const upgrade = COMPLETE_SONG_UPGRADES[preset.id];
  if (upgrade) {
    preset.sections = upgrade.sections;
    preset.arrangement = upgrade.arrangement;
  }
});
