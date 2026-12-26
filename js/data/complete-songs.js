/**
 * Practice Arrangements (Sections + Arrangement Engine)
 * Condensed, multi-section practice arrangements snapped to exact measure math
 * so players can practice each section or jump/loop any part.
 */

// Helper chord note arrays (Standard Tuning: str 0=Low E .. str 5=High E)
const C = {
  E:   [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }],
  Em:  [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }],
  A:   [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }, { str: 5, fret: 0 }],
  Am:  [{ str: 1, fret: 0 }, { str: 2, fret: 2 }, { str: 3, fret: 2 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }],
  D:   [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 2 }],
  Dm:  [{ str: 2, fret: 0 }, { str: 3, fret: 2 }, { str: 4, fret: 3 }, { str: 5, fret: 1 }],
  G:   [{ str: 0, fret: 3 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 0 }, { str: 4, fret: 0 }, { str: 5, fret: 3 }],
  C:   [{ str: 1, fret: 3 }, { str: 2, fret: 2 }, { str: 3, fret: 0 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }],
  F:   [{ str: 2, fret: 3 }, { str: 3, fret: 2 }, { str: 4, fret: 1 }, { str: 5, fret: 0 }],
  E7:  [{ str: 0, fret: 0 }, { str: 1, fret: 2 }, { str: 2, fret: 0 }, { str: 3, fret: 1 }, { str: 4, fret: 0 }, { str: 5, fret: 0 }],
  B7:  [{ str: 1, fret: 2 }, { str: 2, fret: 1 }, { str: 3, fret: 2 }, { str: 4, fret: 0 }, { str: 5, fret: 2 }],
  Fsm: [{ str: 2, fret: 4 }, { str: 3, fret: 2 }, { str: 4, fret: 2 }, { str: 5, fret: 2 }],
  Bm:  [{ str: 1, fret: 2 }, { str: 2, fret: 4 }, { str: 3, fret: 4 }, { str: 4, fret: 3 }],
  // Power chords
  E5:  [{ str: 0, fret: 0 }, { str: 1, fret: 2 }],
  F5:  [{ str: 0, fret: 1 }, { str: 1, fret: 3 }],
  Fs5: [{ str: 0, fret: 2 }, { str: 1, fret: 4 }],
  G5:  [{ str: 0, fret: 3 }, { str: 1, fret: 5 }],
  Ab5: [{ str: 0, fret: 4 }, { str: 1, fret: 6 }],
  A5:  [{ str: 1, fret: 0 }, { str: 2, fret: 2 }],
  Bb5: [{ str: 1, fret: 1 }, { str: 2, fret: 3 }],
  B5:  [{ str: 1, fret: 2 }, { str: 2, fret: 4 }],
  C5:  [{ str: 1, fret: 3 }, { str: 2, fret: 5 }],
  Db5: [{ str: 1, fret: 4 }, { str: 2, fret: 6 }],
  D5:  [{ str: 1, fret: 5 }, { str: 2, fret: 7 }],
  Eb5: [{ str: 1, fret: 6 }, { str: 2, fret: 8 }]
};

const mwstwRiff = [
  { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: '(riff' },
  { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: 'on' },
  { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: 'G' },
  { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G', lyric: 'string' },
  { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: '2h' },
  { notes: [{ str: 3, fret: 3 }], dur: 0.5, label: 'Bb', lyric: '3p' },
  { notes: [{ str: 3, fret: 2 }], dur: 0.5, label: 'A', lyric: '2' },
  { notes: [{ str: 3, fret: 0 }], dur: 0.5, label: 'G', lyric: '→' },
  { notes: [{ str: 2, fret: 3 }], dur: 4.0, label: 'F (D-3)', lyric: 'D-3!)' }
];

const mwstwChorus = [
  { notes: C.C, dur: 2.0, label: 'C', lyric: 'Oh no,' },
  { notes: C.F, dur: 2.0, label: 'F (Easy)', lyric: 'not me,' },
  { notes: C.Bb5, dur: 2.0, label: 'Bb5', lyric: 'we never' },
  { notes: C.F, dur: 2.0, label: 'F (Easy)', lyric: 'lost control' },
  { notes: C.C, dur: 2.0, label: 'C', lyric: 'You\'re face' },
  { notes: C.F, dur: 2.0, label: 'F (Easy)', lyric: 'to face,' },
  { notes: C.Bb5, dur: 1.0, label: 'Bb5', lyric: 'with the man' },
  { notes: C.A, dur: 1.0, label: 'A', lyric: 'who sold' },
  { notes: C.Dm, dur: 2.0, label: 'Dm', lyric: 'the world!' }
];

export const COMPLETE_SONG_UPGRADES = {
  // =========================================================================
  // 1. NIRVANA — THE MAN WHO SOLD THE WORLD (Practice Arrangement)
  // =========================================================================
  man_who_sold_the_world_complete: {
    sections: {
      intro: { name: 'Intro Riff', cols: mwstwRiff },
      verse1: {
        name: 'Verse 1',
        cols: [
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'We passed up-' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'on the stairs,' },
          { notes: C.Dm, dur: 2.0, label: 'Dm', lyric: 'we spoke of' },
          { notes: C.Dm, dur: 2.0, label: 'Dm', lyric: 'was and when' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'Although I' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'wasn\'t there,' },
          { notes: C.F, dur: 2.0, label: 'F (Easy)', lyric: 'he said I' },
          { notes: C.F, dur: 2.0, label: 'F (Easy)', lyric: 'was his friend' },
          { notes: C.C, dur: 2.0, label: 'C', lyric: 'Which came as' },
          { notes: C.C, dur: 2.0, label: 'C', lyric: 'a surprise,' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'I spoke in-' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'to his eyes' },
          { notes: C.Dm, dur: 2.0, label: 'Dm', lyric: 'I thought you' },
          { notes: C.Dm, dur: 2.0, label: 'Dm', lyric: 'died alone,' },
          { notes: C.C, dur: 2.0, label: 'C', lyric: 'a long, long' },
          { notes: C.C, dur: 2.0, label: 'C', lyric: 'time ago...' }
        ]
      },
      chorus: { name: 'Chorus', cols: mwstwChorus },
      interlude: { name: 'Interlude Riff', cols: mwstwRiff },
      verse2: {
        name: 'Verse 2',
        cols: [
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'I laughed and' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'shook his hand,' },
          { notes: C.Dm, dur: 2.0, label: 'Dm', lyric: 'and made my' },
          { notes: C.Dm, dur: 2.0, label: 'Dm', lyric: 'way back home' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'I searched for' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'form and land,' },
          { notes: C.F, dur: 2.0, label: 'F (Easy)', lyric: 'for years and' },
          { notes: C.F, dur: 2.0, label: 'F (Easy)', lyric: 'years I roamed' },
          { notes: C.C, dur: 2.0, label: 'C', lyric: 'I gazed a' },
          { notes: C.C, dur: 2.0, label: 'C', lyric: 'gazeless stare,' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'we walked a' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'million hills' },
          { notes: C.Dm, dur: 2.0, label: 'Dm', lyric: 'I must have' },
          { notes: C.Dm, dur: 2.0, label: 'Dm', lyric: 'died alone,' },
          { notes: C.C, dur: 2.0, label: 'C', lyric: 'a long, long' },
          { notes: C.C, dur: 2.0, label: 'C', lyric: 'time ago...' }
        ]
      },
      outroSolo: {
        name: 'Outro Solo',
        cols: [
          { notes: [{ str: 3, fret: 10 }], dur: 1.0, label: 'F (10)', lyric: '(haunting' },
          { notes: [{ str: 3, fret: 12 }], dur: 1.0, label: 'G (12)', lyric: 'outro' },
          { notes: [{ str: 3, fret: 10 }], dur: 1.0, label: 'F (10)', lyric: 'solo' },
          { notes: [{ str: 3, fret: 14 }], dur: 1.0, label: 'A (14)', lyric: 'soars' },
          { notes: [{ str: 3, fret: 10 }], dur: 0.5, label: 'F (10)', lyric: 'high,' },
          { notes: [{ str: 3, fret: 12 }], dur: 0.5, label: 'G (12)', lyric: 'then' },
          { notes: [{ str: 3, fret: 10 }], dur: 1.0, label: 'F (10)', lyric: 'walks' },
          { notes: [{ str: 2, fret: 10 }], dur: 1.0, label: 'C (D-10)', lyric: 'down' },
          { notes: [{ str: 2, fret: 7 }], dur: 1.0, label: 'A (D-7)', lyric: 'to' },
          { notes: C.Dm, dur: 4.0, label: 'Dm', lyric: 'finish!)' }
        ]
      }
    },
    arrangement: ['intro', 'verse1', 'chorus', 'interlude', 'verse2', 'chorus', 'interlude', 'outroSolo']
  },

  // =========================================================================
  // 2. KORN — BLIND (Practice Arrangement)
  // =========================================================================
  blind_korn_main_riff: {
    sections: {
      intro: {
        name: 'Intro Chime',
        cols: [
          { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 10 }], dur: 1.0, label: 'Chime', lyric: '(cymbal' },
          { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 10 }], dur: 1.0, label: 'Chime', lyric: 'ride...' },
          { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 10 }], dur: 1.0, label: 'Chime', lyric: 'bass' },
          { notes: [{ str: 3, fret: 9 }, { str: 4, fret: 10 }], dur: 1.0, label: 'Chime', lyric: 'builds...)' }
        ]
      },
      buildUp: {
        name: 'Are You Ready?!',
        cols: [
          { notes: C.E5, dur: 0.5, label: 'E5 (PM)', lyric: 'ARE' },
          { notes: C.Fs5, dur: 0.5, label: 'F#5 (PM)', lyric: 'YOU' },
          { notes: C.E5, dur: 0.5, label: 'E5 (PM)', lyric: 'READ-' },
          { notes: C.G5, dur: 0.5, label: 'G5 (PM)', lyric: 'Y?!' },
          { notes: C.E5, dur: 0.5, label: 'E5 (PM)', lyric: '(heavy' },
          { notes: C.Fs5, dur: 0.5, label: 'F#5 (PM)', lyric: 'drum' },
          { notes: C.E5, dur: 0.5, label: 'E5 (PM)', lyric: 'drop' },
          { notes: C.G5, dur: 0.5, label: 'G5 (PM)', lyric: 'in!)' }
        ]
      },
      mainRiff: {
        name: 'Main Heavy Riff',
        cols: [
          { notes: C.E5, dur: 0.5, label: 'E5', lyric: '(heavy' },
          { notes: C.E5, dur: 0.5, label: 'E5', lyric: 'groove' },
          { notes: [], dur: 0.5, label: 'X', lyric: '' },
          { notes: C.F5, dur: 0.5, label: 'F5', lyric: 'drop!)' },
          { notes: C.E5, dur: 0.5, label: 'E5', lyric: 'chug' },
          { notes: C.E5, dur: 0.5, label: 'E5', lyric: 'chug' },
          { notes: C.Fs5, dur: 0.5, label: 'F#5', lyric: 'walk' },
          { notes: C.G5, dur: 0.5, label: 'G5', lyric: 'up' },
          { notes: C.E5, dur: 0.5, label: 'E5', lyric: 'chug' },
          { notes: C.E5, dur: 0.5, label: 'E5', lyric: 'chug' },
          { notes: [], dur: 0.5, label: 'X', lyric: '' },
          { notes: C.F5, dur: 0.5, label: 'F5', lyric: 'slide' },
          { notes: C.G5, dur: 0.5, label: 'G5', lyric: '3' },
          { notes: C.Fs5, dur: 0.5, label: 'F#5', lyric: '2' },
          { notes: C.F5, dur: 0.5, label: 'F5', lyric: '1' },
          { notes: C.E5, dur: 0.5, label: 'E5', lyric: '0!' }
        ]
      },
      verse1: {
        name: 'Verse 1',
        cols: [
          { notes: C.E5, dur: 0.5, label: 'E5', lyric: 'This' },
          { notes: C.E5, dur: 0.5, label: 'E5', lyric: 'place' },
          { notes: [], dur: 0.5, label: 'X', lyric: '' },
          { notes: C.F5, dur: 0.5, label: 'F5', lyric: 'in-' },
          { notes: C.E5, dur: 0.5, label: 'E5', lyric: 'side' },
          { notes: C.E5, dur: 0.5, label: 'E5', lyric: 'my' },
          { notes: C.Fs5, dur: 0.5, label: 'F#5', lyric: 'mind,' },
          { notes: C.G5, dur: 0.5, label: 'G5', lyric: '' },
          { notes: C.E5, dur: 0.5, label: 'E5', lyric: 'A' },
          { notes: C.E5, dur: 0.5, label: 'E5', lyric: 'place' },
          { notes: [], dur: 0.5, label: 'X', lyric: '' },
          { notes: C.F5, dur: 0.5, label: 'F5', lyric: 'I' },
          { notes: C.G5, dur: 0.5, label: 'G5', lyric: 'like' },
          { notes: C.Fs5, dur: 0.5, label: 'F#5', lyric: 'to' },
          { notes: C.F5, dur: 0.5, label: 'F5', lyric: 'hide' },
          { notes: C.E5, dur: 0.5, label: 'E5', lyric: '' }
        ]
      },
      chorus: {
        name: 'Chorus',
        cols: [
          { notes: C.E5, dur: 1.0, label: 'E5', lyric: 'I can' },
          { notes: C.F5, dur: 1.0, label: 'F5', lyric: 'see,' },
          { notes: C.E5, dur: 1.0, label: 'E5', lyric: 'I can' },
          { notes: C.G5, dur: 1.0, label: 'G5', lyric: 'see,' },
          { notes: C.Fs5, dur: 1.0, label: 'F#5', lyric: 'I\'m' },
          { notes: C.F5, dur: 1.0, label: 'F5', lyric: 'going' },
          { notes: C.E5, dur: 2.0, label: 'E5', lyric: 'BLIND!' }
        ]
      },
      outro: {
        name: 'Outro Breakdown',
        cols: [
          { notes: C.E5, dur: 1.0, label: 'E5 (PM)', lyric: 'I' },
          { notes: C.E5, dur: 1.0, label: 'E5 (PM)', lyric: 'am' },
          { notes: C.F5, dur: 1.0, label: 'F5', lyric: 'the' },
          { notes: C.E5, dur: 1.0, label: 'E5', lyric: 'one!' },
          { notes: C.G5, dur: 1.0, label: 'G5', lyric: 'Going' },
          { notes: C.F5, dur: 1.0, label: 'F5', lyric: 'blind...' },
          { notes: C.E5, dur: 2.0, label: 'E5', lyric: '(END!)' }
        ]
      }
    },
    arrangement: ['intro', 'buildUp', 'mainRiff', 'verse1', 'chorus', 'mainRiff', 'chorus', 'outro']
  },

  // =========================================================================
  // 3. KORN — COMING UNDONE (Practice Arrangement)
  // =========================================================================
  coming_undone_korn_riff: {
    sections: {
      verse1: {
        name: 'Verse 1 (Stomp)',
        cols: [
          { notes: C.E5, dur: 0.5, label: 'E5 (PM)', lyric: 'Keep' },
          { notes: C.E5, dur: 0.5, label: 'E5 (PM)', lyric: 'hold-' },
          { notes: [], dur: 1.0, label: 'CLAP', lyric: 'ing on' },
          { notes: C.E5, dur: 0.5, label: 'E5 (PM)', lyric: 'when my' },
          { notes: C.E5, dur: 0.5, label: 'E5 (PM)', lyric: 'brain\'s' },
          { notes: [], dur: 1.0, label: 'CLAP', lyric: 'ticking' },
          { notes: C.E5, dur: 0.5, label: 'E5 (PM)', lyric: 'like a' },
          { notes: C.E5, dur: 0.5, label: 'E5 (PM)', lyric: 'bomb' },
          { notes: [], dur: 1.0, label: 'CLAP', lyric: '(clap)' },
          { notes: C.F5, dur: 0.5, label: 'F5', lyric: 'Guess the' },
          { notes: C.E5, dur: 0.5, label: 'E5', lyric: 'black' },
          { notes: [], dur: 1.0, label: 'CLAP', lyric: 'thoughts...' }
        ]
      },
      chorus: {
        name: 'Chorus',
        cols: [
          { notes: C.D5, dur: 1.0, label: 'D5', lyric: 'Wait,' },
          { notes: C.D5, dur: 1.0, label: 'D5', lyric: 'I\'m' },
          { notes: C.Eb5, dur: 1.0, label: 'Eb5', lyric: 'com-' },
          { notes: C.Eb5, dur: 1.0, label: 'Eb5', lyric: 'ing' },
          { notes: C.C5, dur: 1.0, label: 'C5', lyric: 'un-' },
          { notes: C.C5, dur: 1.0, label: 'C5', lyric: 'done!' },
          { notes: C.D5, dur: 2.0, label: 'D5', lyric: 'Irate...' },
          { notes: C.D5, dur: 1.0, label: 'D5', lyric: 'Too' },
          { notes: C.D5, dur: 1.0, label: 'D5', lyric: 'late,' },
          { notes: C.Eb5, dur: 1.0, label: 'Eb5', lyric: 'I\'m' },
          { notes: C.Eb5, dur: 1.0, label: 'Eb5', lyric: 'coming' },
          { notes: C.C5, dur: 1.0, label: 'C5', lyric: 'un-' },
          { notes: C.C5, dur: 1.0, label: 'C5', lyric: 'done' },
          { notes: C.D5, dur: 2.0, label: 'D5', lyric: '(so delicate)' }
        ]
      },
      verse2: {
        name: 'Verse 2 (Stomp)',
        cols: [
          { notes: C.E5, dur: 0.5, label: 'E5 (PM)', lyric: 'Try' },
          { notes: C.E5, dur: 0.5, label: 'E5 (PM)', lyric: 'to be' },
          { notes: [], dur: 1.0, label: 'CLAP', lyric: 'sober' },
          { notes: C.E5, dur: 0.5, label: 'E5 (PM)', lyric: 'but I' },
          { notes: C.E5, dur: 0.5, label: 'E5 (PM)', lyric: 'can\'t' },
          { notes: [], dur: 1.0, label: 'CLAP', lyric: 'stay' },
          { notes: C.E5, dur: 0.5, label: 'E5 (PM)', lyric: 'still' },
          { notes: C.E5, dur: 0.5, label: 'E5 (PM)', lyric: 'for' },
          { notes: [], dur: 1.0, label: 'CLAP', lyric: 'long' },
          { notes: C.F5, dur: 0.5, label: 'F5', lyric: 'Now it\'s' },
          { notes: C.E5, dur: 0.5, label: 'E5', lyric: 'time' },
          { notes: [], dur: 1.0, label: 'CLAP', lyric: 'again!' }
        ]
      },
      outro: {
        name: 'Outro Stomp',
        cols: [
          { notes: C.D5, dur: 1.0, label: 'D5', lyric: 'Coming' },
          { notes: C.Eb5, dur: 1.0, label: 'Eb5', lyric: 'un-' },
          { notes: C.C5, dur: 1.0, label: 'C5', lyric: 'done!' },
          { notes: C.D5, dur: 1.0, label: 'D5', lyric: '(END!)' }
        ]
      }
    },
    arrangement: ['verse1', 'chorus', 'verse2', 'chorus', 'outro']
  },

  // =========================================================================
  // 4. GREEN DAY — BOULEVARD OF BROKEN DREAMS (Practice Arrangement)
  // =========================================================================
  boulevard_broken_dreams: {
    sections: {
      verse1: {
        name: 'Verse 1',
        cols: [
          { notes: C.Em, dur: 1.0, label: 'Em', lyric: 'I walk a' },
          { notes: C.Em, dur: 1.0, label: 'Em', lyric: 'lonely' },
          { notes: C.G, dur: 1.0, label: 'G', lyric: 'road, the' },
          { notes: C.G, dur: 1.0, label: 'G', lyric: 'only' },
          { notes: C.D, dur: 1.0, label: 'D', lyric: 'one that' },
          { notes: C.D, dur: 1.0, label: 'D', lyric: 'I have' },
          { notes: C.A, dur: 1.0, label: 'A', lyric: 'ever' },
          { notes: C.A, dur: 1.0, label: 'A', lyric: 'known' }
        ]
      },
      chorus: {
        name: 'Chorus',
        cols: [
          { notes: C.C, dur: 1.0, label: 'C', lyric: 'My' },
          { notes: C.C, dur: 1.0, label: 'C', lyric: 'shadow\'s' },
          { notes: C.G, dur: 1.0, label: 'G', lyric: 'the only' },
          { notes: C.G, dur: 1.0, label: 'G', lyric: 'one that' },
          { notes: C.D, dur: 1.0, label: 'D', lyric: 'walks be-' },
          { notes: C.D, dur: 1.0, label: 'D', lyric: 'side me' },
          { notes: C.Em, dur: 1.0, label: 'Em', lyric: '(walk' },
          { notes: C.Em, dur: 1.0, label: 'Em', lyric: 'alone)' },
          { notes: C.C, dur: 1.0, label: 'C', lyric: 'Sometimes' },
          { notes: C.C, dur: 1.0, label: 'C', lyric: 'I wish' },
          { notes: C.G, dur: 1.0, label: 'G', lyric: 'someone' },
          { notes: C.G, dur: 1.0, label: 'G', lyric: 'out there' },
          { notes: C.B7, dur: 2.0, label: 'B7', lyric: 'will find me' },
          { notes: C.Em, dur: 2.0, label: 'Em', lyric: 'I walk alone!' }
        ]
      },
      verse2: {
        name: 'Verse 2',
        cols: [
          { notes: C.Em, dur: 1.0, label: 'Em', lyric: 'I walk this' },
          { notes: C.Em, dur: 1.0, label: 'Em', lyric: 'empty' },
          { notes: C.G, dur: 1.0, label: 'G', lyric: 'street on' },
          { notes: C.G, dur: 1.0, label: 'G', lyric: 'the Boule-' },
          { notes: C.D, dur: 1.0, label: 'D', lyric: 'vard of' },
          { notes: C.D, dur: 1.0, label: 'D', lyric: 'Broken' },
          { notes: C.A, dur: 1.0, label: 'A', lyric: 'Dreams' },
          { notes: C.A, dur: 1.0, label: 'A', lyric: '' }
        ]
      },
      outro: {
        name: 'Heavy Outro',
        cols: [
          { notes: C.E5, dur: 1.0, label: 'E5', lyric: '(heavy' },
          { notes: C.C5, dur: 1.0, label: 'C5', lyric: 'power' },
          { notes: C.G5, dur: 1.0, label: 'G5', lyric: 'chord' },
          { notes: C.D5, dur: 1.0, label: 'D5', lyric: 'outro!)' },
          { notes: C.E5, dur: 4.0, label: 'E5', lyric: '(END)' }
        ]
      }
    },
    arrangement: ['verse1', 'chorus', 'verse2', 'chorus', 'outro']
  },

  // =========================================================================
  // 5. BOB DYLAN / GNR — KNOCKIN' ON HEAVEN'S DOOR (Practice Arrangement)
  // =========================================================================
  knockin_on_heavens_door: {
    sections: {
      verse1: {
        name: 'Verse 1',
        cols: [
          { notes: C.G, dur: 2.0, label: 'G', lyric: 'Mama, take' },
          { notes: C.D, dur: 2.0, label: 'D', lyric: 'this badge' },
          { notes: C.Am, dur: 2.0, label: 'Am', lyric: 'off of' },
          { notes: C.Am, dur: 2.0, label: 'Am', lyric: 'me' },
          { notes: C.G, dur: 2.0, label: 'G', lyric: 'I can\'t' },
          { notes: C.D, dur: 2.0, label: 'D', lyric: 'use it' },
          { notes: C.C, dur: 2.0, label: 'C', lyric: 'any-' },
          { notes: C.C, dur: 2.0, label: 'C', lyric: 'more' }
        ]
      },
      chorus: {
        name: 'Chorus',
        cols: [
          { notes: C.G, dur: 2.0, label: 'G', lyric: 'Knock, knock,' },
          { notes: C.D, dur: 2.0, label: 'D', lyric: 'knockin\' on' },
          { notes: C.Am, dur: 2.0, label: 'Am', lyric: 'heaven\'s' },
          { notes: C.Am, dur: 2.0, label: 'Am', lyric: 'door' },
          { notes: C.G, dur: 2.0, label: 'G', lyric: 'Knock, knock,' },
          { notes: C.D, dur: 2.0, label: 'D', lyric: 'knockin\' on' },
          { notes: C.C, dur: 2.0, label: 'C', lyric: 'heaven\'s' },
          { notes: C.C, dur: 2.0, label: 'C', lyric: 'door' }
        ]
      },
      verse2: {
        name: 'Verse 2',
        cols: [
          { notes: C.G, dur: 2.0, label: 'G', lyric: 'Mama, put' },
          { notes: C.D, dur: 2.0, label: 'D', lyric: 'my guns' },
          { notes: C.Am, dur: 2.0, label: 'Am', lyric: 'in the' },
          { notes: C.Am, dur: 2.0, label: 'Am', lyric: 'ground' },
          { notes: C.G, dur: 2.0, label: 'G', lyric: 'I can\'t' },
          { notes: C.D, dur: 2.0, label: 'D', lyric: 'shoot them' },
          { notes: C.C, dur: 2.0, label: 'C', lyric: 'any-' },
          { notes: C.C, dur: 2.0, label: 'C', lyric: 'more' }
        ]
      }
    },
    arrangement: ['verse1', 'chorus', 'verse2', 'chorus']
  },

  // =========================================================================
  // 6. BEN E. KING — STAND BY ME (Practice Arrangement)
  // =========================================================================
  stand_by_me_song: {
    sections: {
      verse1: {
        name: 'Verse 1',
        cols: [
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'When the' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'night has come' },
          { notes: C.Fsm, dur: 2.0, label: 'F#m', lyric: 'And the' },
          { notes: C.Fsm, dur: 2.0, label: 'F#m', lyric: 'land is dark' },
          { notes: C.D, dur: 2.0, label: 'D', lyric: 'And the moon' },
          { notes: C.E7, dur: 2.0, label: 'E7', lyric: 'is the only' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'light we\'ll' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'see' }
        ]
      },
      chorus: {
        name: 'Chorus',
        cols: [
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'So darling,' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'darling,' },
          { notes: C.Fsm, dur: 2.0, label: 'F#m', lyric: 'stand' },
          { notes: C.Fsm, dur: 2.0, label: 'F#m', lyric: 'by me,' },
          { notes: C.D, dur: 2.0, label: 'D', lyric: 'oh' },
          { notes: C.E7, dur: 2.0, label: 'E7', lyric: 'stand by me,' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'oh stand,' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'stand by me' }
        ]
      },
      verse2: {
        name: 'Verse 2',
        cols: [
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'If the sky' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'that we look' },
          { notes: C.Fsm, dur: 2.0, label: 'F#m', lyric: 'upon should' },
          { notes: C.Fsm, dur: 2.0, label: 'F#m', lyric: 'tumble and fall' },
          { notes: C.D, dur: 2.0, label: 'D', lyric: 'I won\'t cry,' },
          { notes: C.E7, dur: 2.0, label: 'E7', lyric: 'no I won\'t' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'shed a' },
          { notes: C.A, dur: 2.0, label: 'A', lyric: 'tear' }
        ]
      }
    },
    arrangement: ['verse1', 'chorus', 'verse2', 'chorus']
  },

  // =========================================================================
  // 7. NIRVANA — SMELLS LIKE TEEN SPIRIT (Practice Arrangement)
  // =========================================================================
  smells_like_teen_spirit: {
    sections: {
      intro: {
        name: 'Intro Riff',
        cols: [
          { notes: C.F5, dur: 0.75, label: 'F5', lyric: '(iconic' },
          { notes: C.F5, dur: 0.75, label: 'F5', lyric: 'grunge' },
          { notes: C.Bb5, dur: 0.75, label: 'Bb5', lyric: 'intro' },
          { notes: C.Bb5, dur: 1.25, label: 'Bb5', lyric: 'riff)' },
          { notes: [], dur: 0.5, label: 'X', lyric: '' },
          { notes: C.Ab5, dur: 0.75, label: 'Ab5', lyric: '(slide' },
          { notes: C.Ab5, dur: 0.75, label: 'Ab5', lyric: 'up' },
          { notes: C.Db5, dur: 0.75, label: 'Db5', lyric: 'to' },
          { notes: C.Db5, dur: 1.75, label: 'Db5', lyric: 'fret 4!)' }
        ]
      },
      verse1: {
        name: 'Verse 1',
        cols: [
          { notes: [{ str: 4, fret: 1 }, { str: 5, fret: 1 }], dur: 1.0, label: 'F (High)', lyric: 'Load up' },
          { notes: [{ str: 4, fret: 1 }, { str: 5, fret: 1 }], dur: 1.0, label: 'F (High)', lyric: 'on guns,' },
          { notes: [{ str: 4, fret: 1 }, { str: 5, fret: 1 }], dur: 1.0, label: 'F (High)', lyric: 'bring your' },
          { notes: [{ str: 4, fret: 1 }, { str: 5, fret: 1 }], dur: 1.0, label: 'F (High)', lyric: 'friends' },
          { notes: [{ str: 4, fret: 1 }, { str: 5, fret: 1 }], dur: 1.0, label: 'F (High)', lyric: 'It\'s fun' },
          { notes: [{ str: 4, fret: 1 }, { str: 5, fret: 1 }], dur: 1.0, label: 'F (High)', lyric: 'to lose' },
          { notes: [{ str: 4, fret: 1 }, { str: 5, fret: 1 }], dur: 1.0, label: 'F (High)', lyric: 'and to' },
          { notes: [{ str: 4, fret: 1 }, { str: 5, fret: 1 }], dur: 1.0, label: 'F (High)', lyric: 'pretend' }
        ]
      },
      preChorus: {
        name: 'Pre-Chorus',
        cols: [
          { notes: C.F5, dur: 1.0, label: 'F5', lyric: 'Hello,' },
          { notes: C.Bb5, dur: 1.0, label: 'Bb5', lyric: 'hello,' },
          { notes: C.Ab5, dur: 1.0, label: 'Ab5', lyric: 'hello,' },
          { notes: C.Db5, dur: 1.0, label: 'Db5', lyric: 'how low?' }
        ]
      },
      chorus: {
        name: 'Chorus',
        cols: [
          { notes: C.F5, dur: 0.75, label: 'F5', lyric: 'With the' },
          { notes: C.F5, dur: 0.75, label: 'F5', lyric: 'lights' },
          { notes: C.Bb5, dur: 0.75, label: 'Bb5', lyric: 'out,' },
          { notes: C.Bb5, dur: 1.25, label: 'Bb5', lyric: 'it\'s less' },
          { notes: [], dur: 0.5, label: 'X', lyric: '' },
          { notes: C.Ab5, dur: 0.75, label: 'Ab5', lyric: 'dan-' },
          { notes: C.Ab5, dur: 0.75, label: 'Ab5', lyric: 'gerous,' },
          { notes: C.Db5, dur: 0.75, label: 'Db5', lyric: 'here we' },
          { notes: C.Db5, dur: 1.75, label: 'Db5', lyric: 'are now!' }
        ]
      },
      solo: {
        name: 'Guitar Solo',
        cols: [
          { notes: [{ str: 3, fret: 8 }], dur: 1.0, label: '8', lyric: '(solo' },
          { notes: [{ str: 3, fret: 6 }], dur: 1.0, label: '6', lyric: 'mirrors' },
          { notes: [{ str: 3, fret: 5 }], dur: 1.0, label: '5', lyric: 'the' },
          { notes: [{ str: 3, fret: 6 }], dur: 1.0, label: '6', lyric: 'verse' },
          { notes: [{ str: 3, fret: 5 }], dur: 1.0, label: '5', lyric: 'mel-' },
          { notes: [{ str: 3, fret: 6 }], dur: 0.5, label: '6', lyric: 'o-' },
          { notes: [{ str: 3, fret: 5 }], dur: 1.5, label: '5', lyric: 'dy' },
          { notes: [{ str: 2, fret: 6 }], dur: 1.0, label: '6', lyric: 'drop' },
          { notes: [{ str: 2, fret: 4 }], dur: 4.0, label: '4', lyric: 'down!)' }
        ]
      }
    },
    arrangement: ['intro', 'verse1', 'preChorus', 'chorus', 'solo', 'chorus']
  },

  // =========================================================================
  // 8. GOO GOO DOLLS — IRIS (Practice Arrangement, 3/4 Waltz in Standard Tuning)
  // To add your own lyrics, fill in the lyric: '' strings inside each section below.
  // Each column below is 1 full bar of 3/4 time (dur: 3.0 = 3 beats).
  // =========================================================================
  iris_complete: {
    sections: {
      intro: {
        name: 'Intro (3/4 Waltz)',
        cols: [
          { notes: C.Bm, dur: 3.0, label: 'Bm', lyric: '(3/4' },
          { notes: C.A,  dur: 3.0, label: 'A',  lyric: 'waltz' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: 'acoustic' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: 'intro)' },
          { notes: C.Bm, dur: 3.0, label: 'Bm', lyric: '(1-2-3' },
          { notes: C.A,  dur: 3.0, label: 'A',  lyric: 'strum' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: 'let' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: 'ring)' }
        ]
      },
      verse1a: {
        name: 'Verse 1 (Part A)',
        cols: [
          // Verse 1, Line 1 (D - Em - G - G)
          { notes: C.D,  dur: 3.0, label: 'D',  lyric: '' },
          { notes: C.Em, dur: 3.0, label: 'Em', lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          // Verse 1, Line 2 (Bm - A - G - G)
          { notes: C.Bm, dur: 3.0, label: 'Bm', lyric: '' },
          { notes: C.A,  dur: 3.0, label: 'A',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          // Verse 1, Line 3 (D - Em - G - G)
          { notes: C.D,  dur: 3.0, label: 'D',  lyric: '' },
          { notes: C.Em, dur: 3.0, label: 'Em', lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          // Verse 1, Line 4 (Bm - A - G - G)
          { notes: C.Bm, dur: 3.0, label: 'Bm', lyric: '' },
          { notes: C.A,  dur: 3.0, label: 'A',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' }
        ]
      },
      verse1b: {
        name: 'Verse 1 (Part B)',
        cols: [
          // Verse 1, Line 5 (D - Em - G - G)
          { notes: C.D,  dur: 3.0, label: 'D',  lyric: '' },
          { notes: C.Em, dur: 3.0, label: 'Em', lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          // Verse 1, Line 6 (Bm - A - G - G)
          { notes: C.Bm, dur: 3.0, label: 'Bm', lyric: '' },
          { notes: C.A,  dur: 3.0, label: 'A',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          // Verse 1, Line 7 (D - Em - G - G)
          { notes: C.D,  dur: 3.0, label: 'D',  lyric: '' },
          { notes: C.Em, dur: 3.0, label: 'Em', lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          // Verse 1, Line 8 (Bm - A - G - G)
          { notes: C.Bm, dur: 3.0, label: 'Bm', lyric: '' },
          { notes: C.A,  dur: 3.0, label: 'A',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' }
        ]
      },
      chorus: {
        name: 'Chorus',
        cols: [
          // Chorus, Line 1 (Bm - A - G - G)
          { notes: C.Bm, dur: 3.0, label: 'Bm', lyric: '' },
          { notes: C.A,  dur: 3.0, label: 'A',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          // Chorus, Line 2 (Bm - A - G - G)
          { notes: C.Bm, dur: 3.0, label: 'Bm', lyric: '' },
          { notes: C.A,  dur: 3.0, label: 'A',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          // Chorus, Line 3 (Bm - A - G - G)
          { notes: C.Bm, dur: 3.0, label: 'Bm', lyric: '' },
          { notes: C.A,  dur: 3.0, label: 'A',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          // Chorus, Line 4 (Bm - A - G - G)
          { notes: C.Bm, dur: 3.0, label: 'Bm', lyric: '' },
          { notes: C.A,  dur: 3.0, label: 'A',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' }
        ]
      },
      verse2: {
        name: 'Verse 2',
        cols: [
          // Verse 2, Line 1 (D - Em - G - G)
          { notes: C.D,  dur: 3.0, label: 'D',  lyric: '' },
          { notes: C.Em, dur: 3.0, label: 'Em', lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          // Verse 2, Line 2 (Bm - A - G - G)
          { notes: C.Bm, dur: 3.0, label: 'Bm', lyric: '' },
          { notes: C.A,  dur: 3.0, label: 'A',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          // Verse 2, Line 3 (D - Em - G - G)
          { notes: C.D,  dur: 3.0, label: 'D',  lyric: '' },
          { notes: C.Em, dur: 3.0, label: 'Em', lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          // Verse 2, Line 4 (Bm - A - G - G)
          { notes: C.Bm, dur: 3.0, label: 'Bm', lyric: '' },
          { notes: C.A,  dur: 3.0, label: 'A',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' }
        ]
      },
      bridge: {
        name: 'Bridge / Instrumental',
        cols: [
          { notes: C.Bm,  dur: 3.0, label: 'Bm',  lyric: '(soaring' },
          { notes: C.Bm,  dur: 3.0, label: 'Bm',  lyric: 'bridge' },
          { notes: C.A,   dur: 3.0, label: 'A',   lyric: 'build' },
          { notes: C.A,   dur: 3.0, label: 'A',   lyric: 'up)' },
          { notes: C.G,   dur: 3.0, label: 'G',   lyric: '(big' },
          { notes: C.G,   dur: 3.0, label: 'G',   lyric: 'wide' },
          { notes: C.Fsm, dur: 3.0, label: 'F#m', lyric: 'open' },
          { notes: C.Fsm, dur: 3.0, label: 'F#m', lyric: 'chords)' },
          { notes: C.Bm,  dur: 3.0, label: 'Bm',  lyric: '(drive' },
          { notes: C.Bm,  dur: 3.0, label: 'Bm',  lyric: 'the' },
          { notes: C.A,   dur: 3.0, label: 'A',   lyric: '3/4' },
          { notes: C.A,   dur: 3.0, label: 'A',   lyric: 'rhythm)' },
          { notes: C.G,   dur: 3.0, label: 'G',   lyric: '(swell' },
          { notes: C.G,   dur: 3.0, label: 'G',   lyric: 'into' },
          { notes: C.A,   dur: 3.0, label: 'A',   lyric: 'final' },
          { notes: C.A,   dur: 3.0, label: 'A',   lyric: 'chorus!)' }
        ]
      },
      outro: {
        name: 'Outro Tag',
        cols: [
          // Outro repeat 1 (Bm - A - G - G)
          { notes: C.Bm, dur: 3.0, label: 'Bm', lyric: '' },
          { notes: C.A,  dur: 3.0, label: 'A',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          // Outro repeat 2 (Bm - A - G - G)
          { notes: C.Bm, dur: 3.0, label: 'Bm', lyric: '' },
          { notes: C.A,  dur: 3.0, label: 'A',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          // Outro repeat 3 + final resolve
          { notes: C.Bm, dur: 3.0, label: 'Bm', lyric: '' },
          { notes: C.A,  dur: 3.0, label: 'A',  lyric: '' },
          { notes: C.G,  dur: 3.0, label: 'G',  lyric: '' },
          { notes: C.D,  dur: 3.0, label: 'D',  lyric: '(ring out)' }
        ]
      }
    },
    arrangement: ['intro', 'verse1a', 'verse1b', 'chorus', 'verse2', 'chorus', 'bridge', 'chorus', 'chorus', 'outro']
  },

  // =========================================================================
  // 9. MARILYN MANSON — SWEET DREAMS (ARE MADE OF THIS) (Practice Arrangement)
  // Eurythmics cover. Standard tuning power chords in C minor: C5 -> Ab5 -> G5.
  // Each 'Pass' = 2 bars of 4/4. Fill in lyric: '' slots yourself if desired.
  // =========================================================================
  sweet_dreams_manson: {
    sections: {
      intro: {
        name: 'Intro (Grinding Riff)',
        cols: [
          { notes: [{ str: 1, fret: 3 }], dur: 1.0, label: 'C',  lyric: '(low' },
          { notes: [{ str: 1, fret: 3 }], dur: 1.0, label: 'C',  lyric: 'grinding' },
          { notes: [{ str: 1, fret: 3 }], dur: 1.0, label: 'C',  lyric: 'root' },
          { notes: [{ str: 1, fret: 3 }], dur: 1.0, label: 'C',  lyric: 'notes)' },
          { notes: [{ str: 0, fret: 4 }], dur: 2.0, label: 'Ab', lyric: '(Ab' },
          { notes: [{ str: 0, fret: 3 }], dur: 2.0, label: 'G',  lyric: 'G)' },
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '(heavy' },
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: 'power' },
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: 'chords' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: 'enter)' }
        ]
      },
      verse1: {
        name: 'Verse 1',
        cols: [
          // Pass 1: C5 (1 bar) -> Ab5 / G5 (half bar each)
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: '' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: '' },
          // Pass 2: C5 (1 bar) -> Ab5 / G5 (half bar each)
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: '' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: '' },
          // Pass 3: C5 (1 bar) -> Ab5 / G5 (half bar each)
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: '' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: '' },
          // Pass 4: C5 (1 bar) -> Ab5 / G5 (half bar each)
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: '' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: '' }
        ]
      },
      verse2: {
        name: 'Verse 2',
        cols: [
          // Pass 1: C5 (1 bar) -> Ab5 / G5 (half bar each)
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: '' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: '' },
          // Pass 2: C5 (1 bar) -> Ab5 / G5 (half bar each)
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: '' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: '' },
          // Pass 3: C5 (1 bar) -> Ab5 / G5 (half bar each)
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: '' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: '' },
          // Pass 4: C5 (1 bar) -> Ab5 / G5 (half bar each)
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: '' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: '' }
        ]
      },
      bridge: {
        name: 'Bridge (Ab5 / G5 Build)',
        cols: [
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: '(build' },
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: 'tension' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: 'hold' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: 'G5)' },
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: '(dig' },
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: 'in' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: 'let it' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: 'ring!)' }
        ]
      },
      verse3: {
        name: 'Verse 3 (Loud)',
        cols: [
          // Pass 1: C5 (1 bar) -> Ab5 / G5 (half bar each)
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: '' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: '' },
          // Pass 2: C5 (1 bar) -> Ab5 / G5 (half bar each)
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: '' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: '' },
          // Pass 3: C5 (1 bar) -> Ab5 / G5 (half bar each)
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: '' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: '' },
          // Pass 4: C5 (1 bar) -> Ab5 / G5 (half bar each)
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: '' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: '' }
        ]
      },
      outro: {
        name: 'Outro',
        cols: [
          // Pass 1: C5 (1 bar) -> Ab5 / G5 (half bar each)
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: '' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: '' },
          // Pass 2: C5 (1 bar) -> Ab5 / G5 (half bar each)
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.C5,  dur: 2.0, label: 'C5',  lyric: '' },
          { notes: C.Ab5, dur: 2.0, label: 'Ab5', lyric: '' },
          { notes: C.G5,  dur: 2.0, label: 'G5',  lyric: '' },
          { notes: C.C5,  dur: 4.0, label: 'C5',  lyric: '(final hit)' }
        ]
      }
    },
    arrangement: ['intro', 'verse1', 'verse2', 'bridge', 'verse3', 'outro']
  }
};
