const DB_NAME = 'notes_app_db';
const DB_VERSION = 1;
const STORE_NOTES = 'notes';

// Open (or create) DB + schema
export function openDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = () => {
            const db = request.result;

            // Create object store once
            if (!db.objectStoreNames.contains(STORE_NOTES)) {
                const store = db.createObjectStore(STORE_NOTES, {
                    keyPath: 'id',
                    autoIncrement: true
                });
                // Indexes to help searching/sorting later
                store.createIndex('by_title', 'titleLower', { unique: false });
                store.createIndex('by_createdAt', 'createdAt', { unique: false });
            }
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

// helper to get a store inside a transaction
function getStore(db, mode = 'readonly') {
    const tx = db.transaction([STORE_NOTES], mode);
    return tx.objectStore(STORE_NOTES);
}

// CREATE — add a note
export async function addNote({ title, content }) {
    const db = await openDB();
    const store = getStore(db, 'readwrite');
    const now = Date.now();

    const note = {
        title: title || '',
        titleLower: (title || '').toLowerCase(), // for case-insensitive search later
        content: content || '',
        createdAt: now,
        updatedAt: now
    };

    return new Promise((resolve, reject) => {
        const req = store.add(note);
        req.onsuccess = (e) => resolve(e.target.result); // new id
        req.onerror = () => reject(req.error);
    });
}

// READ — list notes newest → oldest
export async function listNotesNewestFirst(limit = 1000) {
    const db = await openDB();
    const store = getStore(db, 'readonly');
    const index = store.index('by_createdAt');

    return new Promise((resolve, reject) => {
        const notes = [];
        const cursorReq = index.openCursor(null, 'prev'); // reverse = newest first

        cursorReq.onsuccess = (e) => {
            const cursor = e.target.result;
            if (cursor && notes.length < limit) {
                notes.push(cursor.value);
                cursor.continue();
            } else {
                resolve(notes);
            }
        };
        cursorReq.onerror = () => reject(cursorReq.error);
    });
}

// --- SEARCH (case-insensitive prefix) ---
export async function searchByTitlePrefix(query) {
    const q = (query || '').toLowerCase();
    const db = await openDB();
    const store = db.transaction(['notes'], 'readonly').objectStore('notes');
    const index = store.index('by_title');

    return new Promise((resolve, reject) => {
        const results = [];
        if (!q) return resolve(results);

        // Range of all strings that start with q
        const range = IDBKeyRange.bound(q, q + '\uffff');
        const req = index.openCursor(range, 'next');

        req.onsuccess = (e) => {
            const cursor = e.target.result;
            if (cursor) {
                results.push(cursor.value);
                cursor.continue();
            } else {
                resolve(results);
            }
        };
        req.onerror = () => reject(req.error);
    });
}

// --- UPDATE (merge patch) ---
export async function updateNote(id, patch) {
    const db = await openDB();
    const store = db.transaction(['notes'], 'readwrite').objectStore('notes');

    const existing = await new Promise((resolve, reject) => {
        const getReq = store.get(id);
        getReq.onsuccess = () => resolve(getReq.result || null);
        getReq.onerror = () => reject(getReq.error);
    });

    if (!existing) throw new Error('Note not found');

    const next = {
        ...existing,
        ...patch,
        updatedAt: Date.now(),
    };
    if (typeof next.title === 'string') {
        next.titleLower = next.title.toLowerCase(); // keep index field in sync
    }

    return new Promise((resolve, reject) => {
        const putReq = store.put(next);
        putReq.onsuccess = () => resolve(next);
        putReq.onerror = () => reject(putReq.error);
    });
}

// --- DELETE ---
export async function deleteNote(id) {
    const db = await openDB();
    const store = db.transaction(['notes'], 'readwrite').objectStore('notes');

    return new Promise((resolve, reject) => {
        const delReq = store.delete(id);
        delReq.onsuccess = () => resolve(true);
        delReq.onerror = () => reject(delReq.error);
    });
}
