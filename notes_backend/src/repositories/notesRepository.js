const fs = require('fs');
const path = require('path');

// Simple JSON file-based repository for notes
// This keeps data persistent across restarts without external DBs.
const DATA_DIR = path.join(__dirname, '../../data');
const DATA_FILE = path.join(DATA_DIR, 'notes.json');

// Ensure data directory and file exist
function ensureStorage() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ notes: [], lastId: 0 }, null, 2), 'utf-8');
  }
}

function readStore() {
  ensureStorage();
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  try {
    return JSON.parse(raw);
  } catch (e) {
    // If corrupted, reset safely
    const reset = { notes: [], lastId: 0 };
    fs.writeFileSync(DATA_FILE, JSON.stringify(reset, null, 2), 'utf-8');
    return reset;
  }
}

function writeStore(store) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf-8');
}

class NotesRepository {
  // PUBLIC_INTERFACE
  /**
   * Create a new note
   * @param {{title:string, content:string}} payload
   * @returns {{id:number,title:string,content:string,createdAt:string,updatedAt:string}}
   */
  create(payload) {
    const store = readStore();
    const id = store.lastId + 1;
    const now = new Date().toISOString();
    const note = {
      id,
      title: payload.title,
      content: payload.content,
      createdAt: now,
      updatedAt: now,
    };
    store.notes.push(note);
    store.lastId = id;
    writeStore(store);
    return note;
  }

  // PUBLIC_INTERFACE
  /**
   * List all notes
   * @returns {Array}
   */
  list() {
    const store = readStore();
    return store.notes;
  }

  // PUBLIC_INTERFACE
  /**
   * Get a single note by id
   * @param {number} id
   * @returns {object|null}
   */
  getById(id) {
    const store = readStore();
    return store.notes.find(n => n.id === id) || null;
  }

  // PUBLIC_INTERFACE
  /**
   * Update a note by id
   * @param {number} id
   * @param {{title?:string, content?:string}} payload
   * @returns {object|null}
   */
  update(id, payload) {
    const store = readStore();
    const idx = store.notes.findIndex(n => n.id === id);
    if (idx === -1) return null;
    const existing = store.notes[idx];
    const updated = {
      ...existing,
      title: payload.title !== undefined ? payload.title : existing.title,
      content: payload.content !== undefined ? payload.content : existing.content,
      updatedAt: new Date().toISOString(),
    };
    store.notes[idx] = updated;
    writeStore(store);
    return updated;
  }

  // PUBLIC_INTERFACE
  /**
   * Delete a note by id
   * @param {number} id
   * @returns {boolean} true if deleted
   */
  delete(id) {
    const store = readStore();
    const before = store.notes.length;
    store.notes = store.notes.filter(n => n.id !== id);
    const after = store.notes.length;
    const changed = after !== before;
    if (changed) {
      writeStore(store);
    }
    return changed;
  }
}

module.exports = new NotesRepository();
