/**
 * "My Songs": custom tab text parser + on-device storage.
 * Songs are kept only in this browser's localStorage. Nothing is uploaded.
 *
 * Tab text is a list of steps separated by commas or new lines:
 *   0:3:1         one note   (string:fret:beats, string 0 = Low E, 5 = High E)
 *   0:3+1:5:2     notes together (join with +, beats go last)
 *   Am:4          a chord by name
 *   r:1           a rest
 *   Am:4 "words"  words to show under a step
 *   [Verse 1]     a section name, on its own line
 *
 * A song can start with "title: ..." and "tempo: ..." lines (Copy Song adds these).
 * Chord sheets (chord names on a line above the words) are converted to this format.
 */

const STORAGE_KEY = 'fretriff_my_songs_v1';
const MAX_FRET = 24;
const MAX_BEATS = 16;
export const MIN_TEMPO = 40;
export const MAX_TEMPO = 240;

const NOTE_NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
const OPEN_PITCH = [4, 9, 2, 7, 11, 4]; // Low E .. High E

function parseBeats(raw, step) {
  if (raw === undefined) return 1;
  const beats = raw.trim() === '' ? NaN : Number(raw);
  if (!(beats > 0 && beats <= MAX_BEATS)) {
    throw new Error(`"${step}": beats must be more than 0 and no more than ${MAX_BEATS}.`);
  }
  return beats;
}

function parseStep(step, resolveChord) {
  const parts = step.split(':').map(p => p.trim());

  if (/^r(est)?$/i.test(parts[0])) {
    if (parts.length > 2) throw new Error(`"${step}": write a rest like r:1.`);
    return { notes: [], dur: parseBeats(parts[1], step), label: '-' };
  }

  if (/^[a-g]/i.test(parts[0])) {
    if (parts.length > 2) throw new Error(`"${step}": write a chord like Am:4.`);
    const chord = resolveChord(parts[0]);
    if (!chord) throw new Error(`"${step}": FretRiff doesn't know the chord ${parts[0]}.`);
    const notes = [];
    chord.frets.forEach((fret, str) => { if (fret >= 0) notes.push({ str, fret }); });
    return { notes, dur: parseBeats(parts[1], step), label: parts[0] };
  }

  // Notes: "s:f", "s:f:beats" or "s:f+s:f:beats"
  const groups = step.split('+').map(g => g.split(':').map(p => p.trim()));
  let beats;
  const notes = groups.map((g, i) => {
    const isLast = i === groups.length - 1;
    if (g.length < 2 || g.length > (isLast ? 3 : 2) || !/^\d+$/.test(g[0]) || !/^\d+$/.test(g[1])) {
      throw new Error(`"${step}": write a note like 0:3:1 (string:fret:beats).`);
    }
    if (isLast) beats = parseBeats(g[2], step);
    const str = Number(g[0]);
    const fret = Number(g[1]);
    if (str > 5) throw new Error(`"${step}": strings go from 0 (Low E) to 5 (High E).`);
    if (fret > MAX_FRET) throw new Error(`"${step}": frets go from 0 to ${MAX_FRET}.`);
    return { str, fret };
  });
  if (new Set(notes.map(n => n.str)).size !== notes.length) {
    throw new Error(`"${step}": each string can only play one note at a time.`);
  }
  const label = notes.length === 1 ? NOTE_NAMES[(OPEN_PITCH[notes[0].str] + notes[0].fret) % 12] : '';
  return { notes, dur: beats, label };
}

// Split one line on commas, ignoring commas inside "quoted words"
function splitSteps(line) {
  return (line.match(/(?:"[^"]*"|[^,"]|")+/g) || []).map(s => s.trim()).filter(Boolean);
}

/** Turn tab text into player columns. Throws an Error with a readable message. */
export function parseTabText(text, resolveChord) {
  const cols = [];
  let section = null;
  String(text).replace(/[\u201c\u201d]/g, '"').split(/\r?\n/).forEach(line => {
    const header = line.trim().match(/^\[(.+)\]$/);
    if (header) {
      section = header[1].trim();
      return;
    }
    splitSteps(line).forEach(step => {
      const withWords = step.match(/^([^"]+)"([^"]*)"$/);
      if (!withWords && step.includes('"')) {
        throw new Error(`${step}: put words after the step, like Am:4 "words".`);
      }
      const col = parseStep(withWords ? withWords[1].trim() : step, resolveChord);
      if (withWords && withWords[2].trim()) col.lyric = withWords[2].trim();
      if (section) {
        col.section = section;
        section = null;
      }
      cols.push(col);
    });
  });
  if (cols.length === 0) throw new Error('Type or paste some notes first.');
  return cols;
}

/** Pull optional "title:" and "tempo:" lines off the top of pasted text. */
export function splitSongHeader(text) {
  const lines = String(text).replace(/\r/g, '').split('\n');
  const header = {};
  while (lines.length > 0) {
    const match = lines[0].match(/^\s*(title|tempo)\s*:\s*(.+)$/i);
    if (match) header[match[1].toLowerCase()] = match[2].trim();
    else if (lines[0].trim()) break;
    lines.shift();
  }
  return { ...header, text: lines.join('\n').trimEnd() };
}

/** Text for sharing a song. Paste it back into the editor to load it. */
export function formatSong({ title, tempo, text }) {
  return `title: ${title || 'Custom Tab'}\ntempo: ${tempo}\n\n${text}\n`;
}

const CHORD_NAME = /^[A-G][#b]?(?:maj|min|m|sus|add|dim|aug|M|\+|\u00b0)?\d*(?:sus\d?|add\d+|[#b]\d+)*(?:\/[A-G][#b]?)?$/;
const SHEET_FILLER = /^(?:\||-|%|\(?x\d+\)?|N\.?C\.?)$/i;

function findChordTokens(line) {
  const tokens = [...line.matchAll(/\S+/g)].map(m => ({ name: m[0], col: m.index }));
  const chords = tokens.filter(t => CHORD_NAME.test(t.name));
  const onlyChords = tokens.every(t => CHORD_NAME.test(t.name) || SHEET_FILLER.test(t.name));
  return chords.length > 0 && onlyChords ? chords : null;
}

// Closest chord FretRiff can play: the same chord, then a simpler one, then the power chord
function simplifyChord(name, resolveChord) {
  const [, root, quality] = name.match(/^([A-G][#b]?)([^/]*)/);
  if (/dim|aug|\+|\u00b0|[#b]5/.test(quality)) return resolveChord(name) ? name : null;
  const options = [name, root + quality];
  if (/^m(?!aj)/.test(quality)) options.push(`${root}m`);
  else if (!/sus|^5/.test(quality)) options.push(root);
  options.push(`${root}5`);
  return options.find(resolveChord) || null;
}

/**
 * Convert a chord sheet (chords on a line above the words) into tab text.
 * Returns null if the text isn't a chord sheet, otherwise { text, swaps }.
 * Sheets carry no rhythm, so every chord gets the same number of beats.
 */
export function convertChordSheet(text, resolveChord, beats = 2) {
  const lines = String(text).replace(/\r/g, '').replace(/\t/g, '    ').split('\n')
    // Practice charts label their rows; blank the label but keep the spacing
    .map(l => l.replace(/^\s*(?:chords?|sing|words)\s*:?(?=\s{2,})/i, m => ' '.repeat(m.length)));

  if (lines.some(l => /^\s*(?:\d+:\d+|r:\d|[A-G][^\s:]*:\d)/.test(l))) return null; // already tab text
  if (!lines.some(findChordTokens)) return null;

  const out = [];
  const swaps = new Map();
  let steps = [];    // steps on the current output line
  let last = null;   // most recent chord, so words sung before the next chord have a home
  let waiting = [];  // words that come before the first chord
  const flush = () => { if (steps.length) out.push(steps); steps = []; };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const header = line.trim().match(/^\[(.+)\]$/);
    if (header) {
      flush();
      out.push(`[${header[1].trim()}]`);
      last = null;
      continue;
    }
    if (!line.trim() || /^\s*note\s{2,}/i.test(line) || /^\s*[A-Ga-g]?\|.*-/.test(line)) continue;

    const chords = findChordTokens(line);
    if (chords) flush();
    const placed = (chords || []).map(({ name, col }) => {
      const playable = simplifyChord(name, resolveChord);
      if (!playable) throw new Error(`FretRiff doesn't know the chord ${name}. Change it to a simpler one and try again.`);
      if (playable !== name) swaps.set(name, playable);
      const step = { chord: playable, col, words: [] };
      steps.push(step);
      return step;
    });

    let wordLine = chords ? '' : line;
    if (chords) {
      let next = i + 1;
      while (next < lines.length && /^\s*note\s{2,}/i.test(lines[next])) next++;
      const candidate = lines[next] || '';
      if (candidate.trim() && !/^\s*\[.+\]\s*$/.test(candidate) && !findChordTokens(candidate) && !/^\s*[A-Ga-g]?\|.*-/.test(candidate)) {
        wordLine = candidate;
        i = next;
      }
    }

    for (const m of wordLine.matchAll(/\S+/g)) {
      const word = m[0].replace(/["\u201c\u201d]/g, '');
      const end = m.index + m[0].length;
      const owner = placed.filter(s => s.col < end).pop() || last;
      if (owner) owner.words.push(word);
      else waiting.push(word);
    }
    if (placed.length) {
      placed[0].words.unshift(...waiting);
      waiting = [];
      last = placed[placed.length - 1];
    }
  }
  flush();

  const textOut = out.map(row => (typeof row === 'string' ? row : row.map(s => {
    const words = s.words.filter(Boolean).join(' ');
    return `${s.chord}:${beats}${words ? ` "${words}"` : ''}`;
  }).join(', '))).join('\n');
  return { text: textOut, swaps: [...swaps] };
}

export function clampTempo(value) {
  const n = Math.round(Number(value));
  return n ? Math.min(MAX_TEMPO, Math.max(MIN_TEMPO, n)) : 100;
}

/** Returns saved songs as [{ id, title, tempo, text }]. */
export function loadMySongs() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(data)) return [];
    return data.filter(s => s && typeof s.id === 'string' && typeof s.title === 'string' && typeof s.text === 'string');
  } catch (err) {
    return [];
  }
}

/** Returns false if the browser refused to store the songs. */
export function storeMySongs(songs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(songs));
    return true;
  } catch (err) {
    return false;
  }
}
