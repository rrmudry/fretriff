/**
 * Interactive Tablature Viewer & Riff Practice Trainer
 * Features: Single-String (Super Beginner), 2-String & Power Riffs, Multi-String Chords, and Speed Trainer
 */

import { TAB_PRESETS, TAB_CATEGORIES } from '../data/tabs.js';
import { CHORDS } from '../data/chords.js';
import { renderChordSvg } from './chord-diagram.js';
import { guitarSynth } from '../audio/synth.js';

// Map normalized chord label tokens to CHORDS ids
const CHORD_LABEL_ALIAS = {
  'E': 'E_maj', 'EM': 'Em_min', 'A': 'A_maj', 'AM': 'Am_min',
  'D': 'D_maj', 'DM': 'Dm_min', 'C': 'C_maj', 'G': 'G_maj',
  'F': 'F_easy', 'FMAJ7': 'F_easy', 'FMAJ7/F': 'F_easy',
  'E7': 'E7_dom', 'A7': 'A7_dom', 'D7': 'D7_dom', 'B7': 'B7_dom',
  'G#7': 'Gs7_dom', 'AB7': 'Gs7_dom',
  'C#M': 'Csm_voiced', 'F#M': 'Fsm_min', 'B': 'B_easy',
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
    this.filteredPresets = TAB_PRESETS;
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
            ${TAB_CATEGORIES.map(cat => `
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
              ${this.filteredPresets.map(t => `
                <option value="${t.id}" ${t.id === this.currentPreset.id ? 'selected' : ''}>
                  ${t.title} - ${t.artist}
                </option>
              `).join('')}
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
            <summary class="details-summary">✍️ Create / Paste Custom Tab Text</summary>
            <div class="custom-tab-input-wrap">
              <p>Enter a simple sequence of notes (format <code>string:fret:duration</code> e.g. <code>0:0:1, 0:3:1, 0:5:2</code> where string 0 = Low E, 5 = High E):</p>
              <textarea id="custom-tab-text" class="form-control" rows="3" placeholder="e.g. 0:0:1, 0:3:1, 0:5:1.5, 0:0:1, 0:3:1, 0:6:0.5, 0:5:1.5"></textarea>
              <button id="btn-load-custom-tab" class="btn btn-sm btn-accent mt-2">Load Custom Tab</button>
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

  updateCategory(catId) {
    this.currentCategory = catId;
    if (catId === 'all') {
      this.filteredPresets = TAB_PRESETS;
    } else {
      this.filteredPresets = TAB_PRESETS.filter(t => t.tabCategory === catId || t.stringCategory === catId);
    }

    // Update preset dropdown options
    const select = this.container.querySelector('#tab-preset-select');
    select.innerHTML = this.filteredPresets.map(t => `
      <option value="${t.id}">
        ${t.title} - ${t.artist}
      </option>
    `).join('');

    if (this.filteredPresets.length > 0) {
      this.loadPreset(this.filteredPresets[0]);
    }
  }

  loadPresetById(id) {
    const preset = TAB_PRESETS.find(t => t.id === id);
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
          secSlot.innerHTML = `<span class="tab-section-pill">${col.section}</span>`;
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
          wordsHtml.push(`<span class="lyric-word ${isActive ? 'active-word' : ''}">${word}</span>`);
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
      const selected = TAB_PRESETS.find(p => p.id === e.target.value);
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

    // Custom Tab parser
    const loadCustomBtn = this.container.querySelector('#btn-load-custom-tab');
    loadCustomBtn.addEventListener('click', () => {
      const text = this.container.querySelector('#custom-tab-text').value.trim();
      if (!text) return;
      try {
        const parsed = text.split(',').map(part => {
          const [str, fret, dur] = part.trim().split(':').map(Number);
          return {
            notes: [{ str: isNaN(str) ? 0 : str, fret: isNaN(fret) ? 0 : fret }],
            dur: isNaN(dur) ? 1.0 : dur
          };
        });
        if (parsed.length > 0) {
          this.tabColumns = parsed;
          this.currentColIndex = 0;
          this.renderTabSheet();
        }
      } catch (err) {
        alert('Invalid tab format. Use format str:fret:dur (e.g. 0:0:1, 0:3:1)');
      }
    });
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
