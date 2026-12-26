/**
 * Interactive Tablature Viewer & Riff Practice Trainer
 * Features: Single-String (Super Beginner), 2-String & Power Riffs, Multi-String Chords, and Speed Trainer
 */

import { TAB_PRESETS, TAB_CATEGORIES } from '../data/tabs.js';
import { CHORDS } from '../data/chords.js';
import { renderChordSvg } from './chord-diagram.js';
import { guitarSynth } from '../audio/synth.js';
import {
  parseTabText, convertChordSheet, splitSongHeader, formatSong,
  loadMySongs, storeMySongs, clampTempo, MIN_TEMPO, MAX_TEMPO
} from '../utils/my-songs.js';

// Map normalized chord label tokens to CHORDS ids
const CHORD_LABEL_ALIAS = {
  'E': 'E_maj', 'EM': 'Em_min', 'A': 'A_maj', 'AM': 'Am_min',
  'D': 'D_maj', 'DM': 'Dm_min', 'C': 'C_maj', 'G': 'G_maj',
  'F': 'F_easy', 'FMAJ7': 'F_easy', 'FMAJ7/F': 'F_easy',
  'E7': 'E7_dom', 'A7': 'A7_dom', 'D7': 'D7_dom', 'B7': 'B7_dom',
  'G#7': 'Gs7_dom', 'AB7': 'Gs7_dom',
  'C#M': 'Csm_voiced', 'F#M': 'Fsm_min', 'BM': 'Bm_min', 'B': 'B_easy',
  'CADD9': 'Cadd9_col', 'DSUS4': 'Dsus4_col', 'ASUS2': 'Asus2_col',
  'E5': 'E5_power', 'A5': 'A5_power', 'D5': 'D5_power',
  'G5': 'G5_power', 'C5': 'C5_power', 'F5': 'F5_power',
  'F#5': 'Fs5_power', 'GB5': 'Fs5_power',
  'AB5': 'Ab5_power', 'G#5': 'Ab5_power',
  'BB5': 'Bb5_power', 'A#5': 'Bb5_power',
  'B5': 'B5_power', 'C#5': 'Cs5_power', 'DB5': 'Db5_power',
  'EB5': 'Eb5_power', 'D#5': 'Eb5_power'
};

const CHORD_BY_ID = new Map(CHORDS.map(c => [c.id, c]));

function resolveChordName(name) {
  return CHORD_BY_ID.get(CHORD_LABEL_ALIAS[name.trim().toUpperCase()]) || null;
}

const MY_SONGS_CATEGORY = { id: 'my_songs', name: '💾 My Songs' };

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, ch => `&#${ch.charCodeAt(0)};`);
}

// Turn a saved { id, title, tempo, text } song into a playable preset (null if unreadable)
function songToPreset(song) {
  try {
    return {
      id: song.id,
      title: song.title,
      artist: 'My Songs',
      tabCategory: MY_SONGS_CATEGORY.id,
      difficulty: 'Custom',
      tempo: clampTempo(song.tempo),
      timeSignature: '4/4',
      description: 'Your own tab, saved only in this browser on this device.',
      tips: 'Start at 0.5x speed. To change this song, edit it in the My Songs box below and save it again.',
      tabColumns: parseTabText(song.text, resolveChordName),
      sourceText: song.text
    };
  } catch (err) {
    return null;
  }
}

function matchColumnChordId(col) {
  if (!col || !col.label) return null;
  const raw = col.label.trim();
  const token = raw
    .replace(/\([^)]*\)/g, '')
    .replace(/\b(chug|bass|oct|open)\b/gi, '')
    .trim()
    .toUpperCase();
  if (!token) return null;

  const isMultiNote = col.notes && col.notes.length >= 2;
  const hasExplicitQuality = /(M|5|7|SUS|ADD|MAJ)$/.test(token) && token.length >= 2;
  if (!isMultiNote && !hasExplicitQuality) return null;

  return CHORD_LABEL_ALIAS[token] || null;
}

function expandPresetColumns(preset) {
  if (preset && preset.sections && Array.isArray(preset.arrangement)) {
    const out = [];
    preset.arrangement.forEach((secKey) => {
      const sec = preset.sections[secKey];
      if (!sec || !Array.isArray(sec.cols) || sec.cols.length === 0) return;
      sec.cols.forEach((col, idx) => {
        out.push({
          ...col,
          section: idx === 0 ? (col.section || sec.name || secKey) : col.section
        });
      });
    });
    if (out.length > 0) return out;
  }
  return (preset && preset.tabColumns) ? preset.tabColumns : [];
}

export class TabViewer {
  constructor(containerEl) {
    this.container = containerEl;
    this.currentCategory = 'all';
    this.mySongs = loadMySongs();
    this.filteredPresets = this.getAllPresets();
    this.currentPreset = TAB_PRESETS[0];
    this.isPlaying = false;
    this.currentColIndex = 0;
    this.scheduleColIndex = 0;
    this.speedMultiplier = 1.0;
    this.isLooping = true;
    this.loopSectionOnly = false;
    this.metronomeOn = false;
    this.schedulerTimer = null;
    this.uiTimers = [];
    this.nextNoteTime = 0;
    this.beatAccumulator = 0;
    this.sectionRanges = [];
    this.tabColumns = expandPresetColumns(this.currentPreset);

    this.initUI();
    this.setupListeners();
  }

  initUI() {
    this.container.innerHTML = `
      <div class="tab-player-wrapper">
        <!-- Category Filter Tabs for Super Beginners -->
        <div class="tab-category-bar">
          <span class="category-bar-label">Riff Level:</span>
          <div class="category-chips-wrap" id="tab-category-chips">
            ${[...TAB_CATEGORIES, MY_SONGS_CATEGORY].map(cat => `
              <button class="filter-chip ${cat.id === this.currentCategory ? 'active' : ''}" data-tab-cat="${cat.id}">
                ${cat.name}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Header & Preset Selector -->
        <div class="tab-header">
          <div class="tab-selector-group">
            <label for="tab-preset-select" class="form-label">Select Riff / Song:</label>
            <select id="tab-preset-select" class="form-select">
              ${this.renderPresetOptions()}
            </select>
          </div>
        </div>

        <!-- Riff Info & Tips Banner -->
        <div class="tab-info-card">
          <div class="tab-info-main">
            <h3 id="tab-title">${this.currentPreset.title}</h3>
            <span class="tab-artist" id="tab-artist">by ${this.currentPreset.artist}</span>
            <span class="badge badge-difficulty" id="tab-diff">${this.currentPreset.difficulty}</span>
            ${this.currentPreset.stringTarget ? `<span class="badge badge-string-target" id="tab-string-target">🎯 ${this.currentPreset.stringTarget}</span>` : ''}
          </div>
          <p class="tab-desc" id="tab-desc">${this.currentPreset.description}</p>
          <div class="tab-tip-badge" id="tab-tip"><strong>💡 How to play:</strong> ${this.currentPreset.tips}</div>
        </div>

        <!-- Interactive Chord Charts Strip (auto-shown for chord & power-chord songs) -->
        <div class="tab-chords-panel" id="tab-chords-panel" style="display: none;">
          <div class="tab-chords-header">
            <span class="tab-chords-title">🎸 Chords Used in This Song</span>
            <span class="tab-chords-hint">Click any diagram to hear it • Highlights live as you play</span>
          </div>
          <div class="tab-chords-grid" id="tab-chords-grid"></div>
        </div>

        <!-- Section Jump & Loop Bar (auto-shown for multi-section songs) -->
        <div class="tab-sections-bar" id="tab-sections-bar" style="display: none;">
          <span class="tab-sections-label">🧭 Jump to:</span>
          <div class="tab-sections-pills" id="tab-sections-pills"></div>
          <button id="btn-loop-section" class="btn btn-sm btn-outline" title="Loop only the current section">🎯 Loop Section: OFF</button>
        </div>

        <!-- Live Synced Lyric & Section Cue Banner (auto-shown when tab has lyrics/sections) -->
        <div class="tab-lyric-banner" id="tab-lyric-banner" style="display: none;">
          <span class="tab-live-section-badge" id="tab-live-section">SECTION</span>
          <div class="tab-live-lyric-line" id="tab-live-lyric"></div>
        </div>

        <!-- The 6-String Tab Sheet Display -->
        <div class="tab-sheet-scroll-container" id="tab-sheet-container">
          <div class="tab-sheet" id="tab-sheet">
            <!-- Rendered dynamically -->
          </div>
        </div>

        <!-- Quick Tab Creator Section -->
        <div class="tab-creator-accordion">
          <details class="details-card">
            <summary class="details-summary">✍️ Create / Paste Custom Tab &amp; Save to My Songs</summary>
            <div class="custom-tab-input-wrap">
              <p><strong>Paste a chord sheet</strong> (chord names on the line above the words) and press Load. FretRiff turns it into steps for you. Or write your own steps, separated by commas or new lines:</p>
              <ul class="custom-tab-help">
                <li><code>0:3:1</code> one note: string 0, fret 3, 1 beat (string 0 = Low E, 5 = High E)</li>
                <li><code>0:3+1:5:2</code> two notes together for 2 beats</li>
                <li><code>Am:4</code> a chord by name for 4 beats</li>
                <li><code>r:1</code> a 1-beat rest</li>
                <li><code>Am:4 "words"</code> words to show under a step</li>
                <li><code>[Verse 1]</code> a section name on its own line</li>
              </ul>
              <div class="custom-tab-fields">
                <label>Song name
                  <input type="text" id="custom-tab-name" class="form-control" maxlength="80" placeholder="My practice song">
                </label>
                <label>Tempo (BPM)
                  <input type="number" id="custom-tab-tempo" class="form-control" min="${MIN_TEMPO}" max="${MAX_TEMPO}" value="100">
                </label>
              </div>
              <textarea id="custom-tab-text" class="form-control" rows="8" wrap="off" spellcheck="false" aria-label="Tab text" placeholder="e.g. Em:4, 0:0:1, 0:3:1, r:1, 1:2+2:4:1"></textarea>
              <div class="custom-tab-actions">
                <button type="button" id="btn-load-custom-tab" class="btn btn-sm btn-accent">Load Custom Tab</button>
                <button type="button" id="btn-save-my-song" class="btn btn-sm btn-primary">💾 Save to My Songs</button>
                <button type="button" id="btn-copy-song" class="btn btn-sm btn-outline">📋 Copy Song to Share</button>
                <button type="button" id="btn-delete-my-song" class="btn btn-sm btn-outline" hidden>🗑️ Delete This Song</button>
              </div>
              <p class="custom-tab-status" id="custom-tab-status" role="status"></p>
              <p class="custom-tab-note">Songs are saved only in this browser on this device. Clearing browser data erases them, and on a shared computer other people can see them.</p>
            </div>
          </details>
        </div>

        <!-- Floating Sticky Playback Dock -->
        <div class="floating-playback-dock" role="region" aria-label="Tab Playback Controls">
          <div class="tab-transport">
            <button id="btn-tab-play" class="btn btn-primary">
              <span class="btn-icon">▶</span> <span class="btn-text">Play Tab</span>
            </button>
            <button id="btn-tab-rewind" class="btn btn-outline" title="Rewind to start">⏮</button>
            
            <div class="speed-control-group">
              <span class="control-label">Speed:</span>
              <div class="btn-group">
                <button class="btn btn-sm btn-speed" data-speed="0.5">0.5x</button>
                <button class="btn btn-sm btn-speed" data-speed="0.75">0.75x</button>
                <button class="btn btn-sm btn-speed active" data-speed="1.0">1.0x</button>
                <button class="btn btn-sm btn-speed" data-speed="1.25">1.25x</button>
              </div>
            </div>

            <button id="btn-tab-loop" class="btn btn-sm btn-outline active" title="Toggle Loop">🔁 Loop: ON</button>
            <button id="btn-tab-click" class="btn btn-sm btn-outline" title="Toggle Metronome Click">🥁 Click: OFF</button>
          </div>
        </div>
      </div>
    `;

    this.renderTabSheet();
  }

  getAllPresets() {
    return [...this.mySongs.map(songToPreset).filter(Boolean), ...TAB_PRESETS];
  }

  renderPresetOptions() {
    if (this.filteredPresets.length === 0) {
      return '<option value="">No saved songs yet. Add one in the box below!</option>';
    }
    return this.filteredPresets.map(t => `
      <option value="${escapeHtml(t.id)}" ${t.id === this.currentPreset.id ? 'selected' : ''}>
        ${escapeHtml(t.title)} - ${escapeHtml(t.artist)}
      </option>
    `).join('');
  }

  setCustomStatus(message, isError = false) {
    const el = this.container.querySelector('#custom-tab-status');
    el.textContent = message;
    el.classList.toggle('is-error', isError);
  }

  // Read the editor. Shows the problem and returns null if the tab text is invalid.
  readCustomSong() {
    const textInput = this.container.querySelector('#custom-tab-text');
    const titleInput = this.container.querySelector('#custom-tab-name');
    const tempoInput = this.container.querySelector('#custom-tab-tempo');
    const pasted = splitSongHeader(textInput.value);
    try {
      const sheet = convertChordSheet(pasted.text, resolveChordName);
      const text = sheet ? sheet.text : pasted.text.trim();
      const tabColumns = parseTabText(text, resolveChordName);

      // Only change the editor once everything has been read successfully
      if (pasted.title) titleInput.value = pasted.title.slice(0, 80);
      const tempo = clampTempo(pasted.tempo || tempoInput.value);
      tempoInput.value = tempo;
      textInput.value = text;

      let note = '';
      if (sheet) {
        note = ' Your chord sheet has no rhythm, so every chord got 2 beats. Change the numbers to match the song.';
        if (sheet.swaps.length > 0) {
          note += ` Swapped chords: ${sheet.swaps.map(([from, to]) => `${from} → ${to}`).join(', ')}.`;
        }
      }
      return { title: titleInput.value.trim(), tempo, text, tabColumns, note };
    } catch (err) {
      this.setCustomStatus(err.message, true);
      return null;
    }
  }

  loadCustomSong() {
    const song = this.readCustomSong();
    if (!song) return;
    this.loadPreset({
      id: 'custom_unsaved',
      title: song.title || 'Custom Tab',
      artist: 'You',
      difficulty: 'Custom',
      tempo: song.tempo,
      timeSignature: '4/4',
      description: 'Your own tab. It is not saved yet.',
      tips: 'Start at 0.5x speed. Press Save to My Songs below to keep it.',
      tabColumns: song.tabColumns
    });
    this.container.querySelector('#tab-preset-select').value = '';
    this.setCustomStatus(`Loaded. Press Play Tab to hear it.${song.note}`);
  }

  saveCustomSong() {
    const song = this.readCustomSong();
    if (!song) return;
    if (!song.title) {
      this.setCustomStatus('Give your song a name first.', true);
      this.container.querySelector('#custom-tab-name').focus();
      return;
    }
    // Work from what is stored now, in case another tab saved something
    const songs = loadMySongs();
    const match = songs.findIndex(s => s.title.toLowerCase() === song.title.toLowerCase());
    if (match >= 0 && !confirm(`Replace your saved song "${songs[match].title}"?`)) return;

    const saved = {
      id: match >= 0 ? songs[match].id : `my_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      title: song.title,
      tempo: song.tempo,
      text: song.text
    };
    if (match >= 0) songs[match] = saved;
    else songs.push(saved);

    if (!storeMySongs(songs)) {
      this.setCustomStatus('This browser would not save the song. Copy your tab text somewhere safe.', true);
      return;
    }
    this.mySongs = songs;
    this.showMySongs(saved.id);
    this.setCustomStatus(`Saved "${saved.title}" to My Songs.${song.note}`);
  }

  async copyCustomSong() {
    const song = this.readCustomSong();
    if (!song) return;
    try {
      await navigator.clipboard.writeText(formatSong(song));
      this.setCustomStatus('Copied! Paste it into this box on another device, then press Save.');
    } catch (err) {
      this.container.querySelector('#custom-tab-text').select();
      this.setCustomStatus('This browser blocked copying. The text is selected, so press Ctrl+C (or Cmd+C).', true);
    }
  }

  deleteCurrentSong() {
    const { id, title } = this.currentPreset;
    if (!confirm(`Delete "${title}" from My Songs? This cannot be undone.`)) return;
    const songs = loadMySongs().filter(s => s.id !== id);
    if (!storeMySongs(songs)) {
      this.setCustomStatus('This browser would not delete the song.', true);
      return;
    }
    this.mySongs = songs;
    this.showMySongs();
    // The text stays in the editor, so an accidental delete can be saved again
    this.setCustomStatus(`Deleted "${title}".`);
  }

  showMySongs(songId = null) {
    this.container.querySelectorAll('#tab-category-chips .filter-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.tabCat === MY_SONGS_CATEGORY.id);
    });
    this.updateCategory(MY_SONGS_CATEGORY.id, songId);
  }

  updateCategory(catId, presetId = null) {
    this.currentCategory = catId;
    if (catId === 'all') {
      this.filteredPresets = this.getAllPresets();
    } else {
      this.filteredPresets = this.getAllPresets().filter(t => t.tabCategory === catId || t.stringCategory === catId);
    }

    // Update preset dropdown options
    const select = this.container.querySelector('#tab-preset-select');
    select.innerHTML = this.renderPresetOptions();

    if (this.filteredPresets.length > 0) {
      const preset = this.filteredPresets.find(t => t.id === presetId)
        || (catId === 'all' ? TAB_PRESETS[0] : this.filteredPresets[0]);
      select.value = preset.id;
      this.loadPreset(preset);
    } else if (this.currentPreset.tabCategory === MY_SONGS_CATEGORY.id) {
      // The last saved song was just deleted
      this.loadPreset(TAB_PRESETS[0]);
      select.value = '';
    }
  }

  loadPresetById(id) {
    const preset = this.getAllPresets().find(t => t.id === id);
    if (!preset) return;

    const cat = preset.tabCategory || 'all';
    this.updateCategory(cat);

    const filterChips = this.container.querySelectorAll('.tab-category-chip');
    filterChips.forEach(c => {
      c.classList.toggle('active', c.dataset.cat === cat);
    });

    const select = this.container.querySelector('#tab-preset-select');
    if (select) select.value = id;

    this.loadPreset(preset);
  }

  loadPreset(preset) {
    this.stop();
    this.currentPreset = preset;
    this.tabColumns = expandPresetColumns(preset);
    this.currentColIndex = 0;
    this.loopSectionOnly = false;
    const loopSecBtn = this.container.querySelector('#btn-loop-section');
    if (loopSecBtn) {
      loopSecBtn.classList.remove('active');
      loopSecBtn.textContent = '🎯 Loop Section: OFF';
    }

    this.container.querySelector('#tab-title').textContent = preset.title;
    this.container.querySelector('#tab-artist').textContent = `by ${preset.artist}`;
    this.container.querySelector('#tab-diff').textContent = preset.difficulty;
    this.container.querySelector('#tab-desc').textContent = preset.description;
    this.container.querySelector('#tab-tip').innerHTML = `<strong>💡 How to play:</strong> ${preset.tips}`;

    const targetEl = this.container.querySelector('#tab-string-target');
    if (preset.stringTarget) {
      if (targetEl) {
        targetEl.textContent = `🎯 ${preset.stringTarget}`;
        targetEl.style.display = 'inline-block';
      }
    } else if (targetEl) {
      targetEl.style.display = 'none';
    }

    // Saved songs load into the editor so they can be changed
    const isMySong = preset.tabCategory === MY_SONGS_CATEGORY.id;
    this.container.querySelector('#btn-delete-my-song').hidden = !isMySong;
    if (isMySong) {
      this.container.querySelector('#custom-tab-name').value = preset.title;
      this.container.querySelector('#custom-tab-tempo').value = preset.tempo;
      this.container.querySelector('#custom-tab-text').value = preset.sourceText;
    }
    this.setCustomStatus('');

    this.renderTabSheet();
  }

  renderTabSheet() {
    const sheet = this.container.querySelector('#tab-sheet');
    sheet.innerHTML = '';

    // Standard TAB String Names (from high string to low string):
    // line 0 = High E (str 5), line 1 = B (str 4), line 2 = G (str 3), line 3 = D (str 2), line 4 = A (str 1), line 5 = Low E (str 0)
    const stringLabels = ['e', 'B', 'G', 'D', 'A', 'E'];
    const stringIndices = [5, 4, 3, 2, 1, 0];

    const hasLabels = this.tabColumns.some(col => col.label);
    const hasSections = this.tabColumns.some(col => col.section);
    const hasLyrics = this.tabColumns.some(col => col.lyric);

    // Precompute section membership and sectionRanges for jump/loop controls
    let activeSection = '';
    this.sectionRanges = [];
    this.colSectionMap = this.tabColumns.map((col, idx) => {
      if (col.section) {
        activeSection = col.section;
        if (this.sectionRanges.length > 0) {
          this.sectionRanges[this.sectionRanges.length - 1].endIdx = idx - 1;
        }
        this.sectionRanges.push({ name: col.section, startIdx: idx, endIdx: this.tabColumns.length - 1 });
      }
      return activeSection;
    });

    // Left String Header Column
    const headerCol = document.createElement('div');
    headerCol.className = 'tab-string-labels';

    if (hasSections) {
      const secSpacer = document.createElement('div');
      secSpacer.className = 'tab-header-spacer tab-section-spacer';
      secSpacer.textContent = 'PART';
      headerCol.appendChild(secSpacer);
    }
    if (hasLabels) {
      const lblSpacer = document.createElement('div');
      lblSpacer.className = 'tab-header-spacer tab-label-spacer';
      lblSpacer.textContent = 'NOTE';
      headerCol.appendChild(lblSpacer);
    }

    stringLabels.forEach((label) => {
      const lineLabel = document.createElement('div');
      lineLabel.className = 'tab-line-label';
      lineLabel.textContent = label;
      headerCol.appendChild(lineLabel);
    });

    if (hasLyrics) {
      const lyrSpacer = document.createElement('div');
      lyrSpacer.className = 'tab-header-spacer tab-lyric-spacer';
      lyrSpacer.textContent = 'LYRIC';
      headerCol.appendChild(lyrSpacer);
    }

    sheet.appendChild(headerCol);

    // Render Note Columns
    const columnsWrap = document.createElement('div');
    columnsWrap.className = 'tab-columns-container';

    this.tabColumns.forEach((col, cIdx) => {
      const colEl = document.createElement('div');
      colEl.className = `tab-column ${cIdx === this.currentColIndex ? 'active-col' : ''} ${col.section && cIdx > 0 ? 'section-start' : ''}`;
      colEl.dataset.colIndex = cIdx;
      const dur = col.dur || 1.0;
      const colWidth = dur <= 0.3 ? 48 : dur <= 0.6 ? 56 : dur <= 1.1 ? 68 : dur <= 1.6 ? 80 : 94;
      colEl.style.minWidth = `${colWidth}px`;

      if (hasSections) {
        const secSlot = document.createElement('div');
        secSlot.className = 'tab-section-slot';
        if (col.section) {
          secSlot.innerHTML = `<span class="tab-section-pill">${escapeHtml(col.section)}</span>`;
        }
        colEl.appendChild(secSlot);
      }

      if (hasLabels) {
        const lblSlot = document.createElement('div');
        lblSlot.className = 'tab-label-slot';
        lblSlot.textContent = col.label || '';
        colEl.appendChild(lblSlot);
      }

      stringIndices.forEach((strIdx) => {
        const slotEl = document.createElement('div');
        slotEl.className = 'tab-note-slot';
        
        const noteMatch = col.notes.find(n => n.str === strIdx);
        if (noteMatch) {
          slotEl.innerHTML = `<span class="fret-badge">${noteMatch.fret}</span>`;
          slotEl.classList.add('has-note');
        } else {
          slotEl.innerHTML = `<span class="empty-line">—</span>`;
        }

        colEl.appendChild(slotEl);
      });

      if (hasLyrics) {
        const lyrSlot = document.createElement('div');
        lyrSlot.className = 'tab-lyric-slot';
        lyrSlot.textContent = col.lyric || '';
        colEl.appendChild(lyrSlot);
      }

      colEl.addEventListener('click', () => {
        const wasPlaying = this.isPlaying;
        if (wasPlaying) this.stop();
        this.currentColIndex = cIdx;
        this.updateColUI();
        this.playColumnNotes(col);
        if (wasPlaying) this.start();
      });

      columnsWrap.appendChild(colEl);
    });

    sheet.appendChild(columnsWrap);
    this.renderSectionBar();
    this.renderTabChords();
    this.updateLyricBanner();
  }

  renderSectionBar() {
    const bar = this.container.querySelector('#tab-sections-bar');
    const pillsWrap = this.container.querySelector('#tab-sections-pills');
    if (!bar || !pillsWrap) return;

    if (!this.sectionRanges || this.sectionRanges.length < 2) {
      bar.style.display = 'none';
      pillsWrap.innerHTML = '';
      return;
    }

    bar.style.display = 'flex';
    pillsWrap.innerHTML = '';

    this.sectionRanges.forEach((sec, sIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tab-section-jump-pill';
      btn.dataset.secIndex = sIdx;
      // Clean short label for jump pill (strip long parentheticals)
      const shortLabel = sec.name.replace(/\s*\([^)]*\)\s*/g, '').trim() || sec.name;
      btn.textContent = shortLabel;
      btn.title = `Jump to ${sec.name}`;
      btn.addEventListener('click', () => {
        const wasPlaying = this.isPlaying;
        if (wasPlaying) this.stop();
        this.currentColIndex = sec.startIdx;
        this.updateColUI();
        if (wasPlaying) {
          this.start();
        } else {
          this.playColumnNotes(this.tabColumns[sec.startIdx]);
        }
      });
      pillsWrap.appendChild(btn);
    });

    this.updateActiveSectionPill();
  }

  getActiveSectionRange() {
    if (!this.sectionRanges || this.sectionRanges.length === 0) return null;
    const idx = this.currentColIndex;
    return this.sectionRanges.find(s => idx >= s.startIdx && idx <= s.endIdx) || this.sectionRanges[0];
  }

  updateActiveSectionPill() {
    const pillsWrap = this.container.querySelector('#tab-sections-pills');
    if (!pillsWrap || !this.sectionRanges || this.sectionRanges.length < 2) return;
    const idx = this.currentColIndex;
    pillsWrap.querySelectorAll('.tab-section-jump-pill').forEach((btn, sIdx) => {
      const sec = this.sectionRanges[sIdx];
      btn.classList.toggle('active', sec && idx >= sec.startIdx && idx <= sec.endIdx);
    });
  }

  renderTabChords() {
    const panel = this.container.querySelector('#tab-chords-panel');
    const grid = this.container.querySelector('#tab-chords-grid');
    if (!panel || !grid) return;

    const seenIds = [];
    const seenSet = new Set();

    if (Array.isArray(this.currentPreset.chords)) {
      this.currentPreset.chords.forEach(cid => {
        if (CHORD_BY_ID.has(cid) && !seenSet.has(cid)) {
          seenSet.add(cid);
          seenIds.push(cid);
        }
      });
    }

    this.colChordIds = this.tabColumns.map(col => {
      const cid = matchColumnChordId(col);
      if (cid && CHORD_BY_ID.has(cid) && !seenSet.has(cid)) {
        seenSet.add(cid);
        seenIds.push(cid);
      }
      return cid;
    });

    if (seenIds.length === 0) {
      panel.style.display = 'none';
      grid.innerHTML = '';
      return;
    }

    panel.style.display = 'block';
    grid.innerHTML = '';

    seenIds.forEach(cid => {
      const chord = CHORD_BY_ID.get(cid);
      if (!chord) return;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'tab-chord-mini-card';
      card.dataset.chordId = cid;
      card.title = `Click to strum ${chord.name}`;
      card.innerHTML = `
        <span class="tab-chord-mini-name">${chord.shortName}</span>
        <div class="tab-chord-mini-svg">${renderChordSvg(chord, { width: 122, height: 146 })}</div>
      `;

      card.addEventListener('click', () => {
        guitarSynth.playChord(chord.frets);
        card.classList.add('strumming');
        setTimeout(() => card.classList.remove('strumming'), 260);
      });

      grid.appendChild(card);
    });

    this.updateActiveChordHighlight();
  }

  updateActiveChordHighlight() {
    const grid = this.container.querySelector('#tab-chords-grid');
    if (!grid || !this.colChordIds) return;
    const activeCid = this.colChordIds[this.currentColIndex] || null;
    grid.querySelectorAll('.tab-chord-mini-card').forEach(card => {
      card.classList.toggle('active-chord', card.dataset.chordId === activeCid);
    });
  }

  updateLyricBanner() {
    const banner = this.container.querySelector('#tab-lyric-banner');
    if (!banner) return;

    const hasSectionsOrLyrics = this.tabColumns.some(col => col.section || col.lyric);
    if (!hasSectionsOrLyrics) {
      banner.style.display = 'none';
      return;
    }

    banner.style.display = 'flex';
    const idx = Math.min(this.currentColIndex, this.tabColumns.length - 1);
    const currentSec = (this.colSectionMap && this.colSectionMap[idx]) || 'SONG CUE';

    const secEl = this.container.querySelector('#tab-live-section');
    const lyrEl = this.container.querySelector('#tab-live-lyric');
    if (secEl) secEl.textContent = currentSec;

    if (lyrEl) {
      // Collect all columns belonging to the current contiguous section block
      let start = idx;
      while (start > 0 && this.colSectionMap[start - 1] === currentSec && !this.tabColumns[start].section) {
        start--;
      }
      let end = idx;
      while (end < this.tabColumns.length - 1 && this.colSectionMap[end + 1] === currentSec && !this.tabColumns[end + 1].section) {
        end++;
      }

      const wordsHtml = [];
      for (let i = start; i <= end; i++) {
        const word = this.tabColumns[i].lyric;
        if (word) {
          const isActive = i === idx;
          wordsHtml.push(`<span class="lyric-word ${isActive ? 'active-word' : ''}">${escapeHtml(word)}</span>`);
        }
      }
      lyrEl.innerHTML = wordsHtml.length > 0
        ? wordsHtml.join(' ')
        : `<span class="lyric-word-muted">Follow the highlighted beat on the tab below</span>`;
    }
  }

  playColumnNotes(col, startTime = null, beatSec = null) {
    if (!col || !col.notes || col.notes.length === 0) return;
    guitarSynth.init();
    const bpm = this.currentPreset.tempo || 100;
    const bSec = beatSec || (60 / bpm) / this.speedMultiplier;
    const durSec = Math.max(0.18, (col.dur || 1.0) * bSec * 1.25);
    col.notes.forEach(n => {
      guitarSynth.playNote(n.str, n.fret, durSec, startTime);
    });
  }

  playMetronomeClick(time, isDownbeat = false) {
    guitarSynth.init();
    const ctx = guitarSynth.audioCtx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(isDownbeat ? 1200 : 850, time);
    gain.gain.setValueAtTime(isDownbeat ? 0.22 : 0.12, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.045);
    osc.connect(gain);
    gain.connect(guitarSynth.masterGain);
    osc.start(time);
    osc.stop(time + 0.05);
  }

  setupListeners() {
    // Category chips click
    const categoryWrap = this.container.querySelector('#tab-category-chips');
    categoryWrap.addEventListener('click', (e) => {
      const chip = e.target.closest('.filter-chip');
      if (chip) {
        categoryWrap.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        this.updateCategory(chip.dataset.tabCat);
      }
    });

    // Preset dropdown change
    const presetSelect = this.container.querySelector('#tab-preset-select');
    presetSelect.addEventListener('change', (e) => {
      const selected = this.getAllPresets().find(p => p.id === e.target.value);
      if (selected) {
        this.loadPreset(selected);
      }
    });

    // Transport buttons
    const playBtn = this.container.querySelector('#btn-tab-play');
    playBtn.addEventListener('click', () => {
      if (this.isPlaying) {
        this.stop();
      } else {
        this.start();
      }
    });

    const rewindBtn = this.container.querySelector('#btn-tab-rewind');
    rewindBtn.addEventListener('click', () => {
      this.stop();
      this.currentColIndex = 0;
      this.updateColUI();
    });

    const speedButtons = this.container.querySelectorAll('.btn-speed');
    speedButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        speedButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.speedMultiplier = parseFloat(btn.dataset.speed);
      });
    });

    const loopBtn = this.container.querySelector('#btn-tab-loop');
    loopBtn.addEventListener('click', () => {
      this.isLooping = !this.isLooping;
      loopBtn.classList.toggle('active', this.isLooping);
      loopBtn.textContent = this.isLooping ? '🔁 Loop: ON' : '➡️ Loop: OFF';
    });

    const loopSecBtn = this.container.querySelector('#btn-loop-section');
    if (loopSecBtn) {
      loopSecBtn.addEventListener('click', () => {
        this.loopSectionOnly = !this.loopSectionOnly;
        loopSecBtn.classList.toggle('active', this.loopSectionOnly);
        loopSecBtn.textContent = this.loopSectionOnly ? '🎯 Loop Section: ON' : '🎯 Loop Section: OFF';
      });
    }

    const clickBtn = this.container.querySelector('#btn-tab-click');
    if (clickBtn) {
      clickBtn.addEventListener('click', () => {
        this.metronomeOn = !this.metronomeOn;
        clickBtn.classList.toggle('active', this.metronomeOn);
        clickBtn.textContent = this.metronomeOn ? '🥁 Click: ON' : '🥁 Click: OFF';
      });
    }

    // Custom tabs & My Songs
    this.container.querySelector('#btn-load-custom-tab').addEventListener('click', () => this.loadCustomSong());
    this.container.querySelector('#btn-save-my-song').addEventListener('click', () => this.saveCustomSong());
    this.container.querySelector('#btn-copy-song').addEventListener('click', () => this.copyCustomSong());
    this.container.querySelector('#btn-delete-my-song').addEventListener('click', () => this.deleteCurrentSong());
  }

  start() {
    if (this.isPlaying || !this.tabColumns || this.tabColumns.length === 0) return;
    guitarSynth.init();
    this.isPlaying = true;

    const playBtn = this.container.querySelector('#btn-tab-play');
    playBtn.classList.add('btn-danger');
    playBtn.innerHTML = `<span class="btn-icon">⏹</span> <span class="btn-text">Stop</span>`;

    if (this.currentColIndex >= this.tabColumns.length) {
      this.currentColIndex = 0;
    }

    const ctx = guitarSynth.audioCtx;
    this.scheduleColIndex = this.currentColIndex;
    this.nextNoteTime = ctx.currentTime + 0.04;
    this.beatAccumulator = 0;

    this.scheduleLoop();
    this.schedulerTimer = setInterval(() => this.scheduleLoop(), 25);
  }

  stop() {
    this.isPlaying = false;
    if (this.schedulerTimer) {
      clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this.uiTimers.forEach(id => clearTimeout(id));
    this.uiTimers = [];

    const playBtn = this.container.querySelector('#btn-tab-play');
    if (playBtn) {
      playBtn.classList.remove('btn-danger');
      playBtn.innerHTML = `<span class="btn-icon">▶</span> <span class="btn-text">Play Tab</span>`;
    }
  }

  scheduleLoop() {
    if (!this.isPlaying) return;
    const ctx = guitarSynth.audioCtx;
    const lookaheadSec = 0.14;

    const bpm = this.currentPreset.tempo || 100;
    const beatSec = (60 / bpm) / this.speedMultiplier;
    const beatsPerBar = this.currentPreset.timeSignature === '3/4' ? 3 : 4;

    while (this.nextNoteTime < ctx.currentTime + lookaheadSec) {
      const activeRange = this.loopSectionOnly ? this.getActiveSectionRange() : null;
      const loopStart = activeRange ? activeRange.startIdx : 0;
      const loopEnd = activeRange ? activeRange.endIdx : this.tabColumns.length - 1;

      if (this.scheduleColIndex > loopEnd || this.scheduleColIndex < loopStart) {
        if (this.isLooping || this.loopSectionOnly) {
          this.scheduleColIndex = loopStart;
          this.beatAccumulator = 0;
        } else {
          const stopDelay = Math.max(0, (this.nextNoteTime - ctx.currentTime) * 1000);
          const tid = setTimeout(() => this.stop(), stopDelay);
          this.uiTimers.push(tid);
          clearInterval(this.schedulerTimer);
          this.schedulerTimer = null;
          return;
        }
      }

      const colIdx = this.scheduleColIndex;
      const col = this.tabColumns[colIdx];
      const scheduledTime = this.nextNoteTime;
      const colBeats = col.dur || 1.0;

      // Schedule guitar notes at exact Web Audio timestamp
      this.playColumnNotes(col, scheduledTime, beatSec);

      // Schedule optional metronome clicks on integer beat boundaries crossed by this column
      if (this.metronomeOn) {
        const startBeat = this.beatAccumulator;
        const endBeat = startBeat + colBeats;
        let b = Math.ceil(startBeat - 1e-6);
        while (b < endBeat - 1e-6) {
          const clickTime = scheduledTime + (b - startBeat) * beatSec;
          this.playMetronomeClick(clickTime, (b % beatsPerBar) === 0);
          b += 1;
        }
      }

      // Schedule UI playhead update synced to audio timestamp
      const uiDelayMs = Math.max(0, (scheduledTime - ctx.currentTime) * 1000);
      const tid = setTimeout(() => {
        if (!this.isPlaying) return;
        this.currentColIndex = colIdx;
        this.updateColUI();
      }, uiDelayMs);
      this.uiTimers.push(tid);

      this.beatAccumulator += colBeats;
      this.nextNoteTime += colBeats * beatSec;
      this.scheduleColIndex++;
    }
  }

  updateColUI() {
    const cols = this.container.querySelectorAll('.tab-column');
    cols.forEach((colEl, idx) => {
      if (idx === this.currentColIndex) {
        colEl.classList.add('active-col');
        colEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      } else {
        colEl.classList.remove('active-col');
      }
    });
    this.updateActiveSectionPill();
    this.updateActiveChordHighlight();
    this.updateLyricBanner();
  }
}
