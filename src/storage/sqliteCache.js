import * as SQLite from "expo-sqlite";

let databasePromise;

async function getDatabase() {
  if (!databasePromise) {
    databasePromise = SQLite.openDatabaseAsync("eduguide_cache.db");
  }
  return databasePromise;
}

export async function initializeCache() {
  try {
    const db = await getDatabase();
    await db.execAsync(
      "CREATE TABLE IF NOT EXISTS cache_entries (cache_key TEXT PRIMARY KEY NOT NULL, cache_value TEXT NOT NULL, updated_at INTEGER NOT NULL);"
    );
    return true;
  } catch (error) {
    console.warn("SQLite cache init failed", error);
    return false;
  }
}

export async function writeCache(key, value) {
  try {
    const db = await getDatabase();
    await db.runAsync(
      "INSERT OR REPLACE INTO cache_entries (cache_key, cache_value, updated_at) VALUES (?, ?, ?);",
      key,
      JSON.stringify(value),
      Date.now()
    );
  } catch (error) {
    console.warn("SQLite cache write failed", error);
  }
}

export async function readCache(key) {
  try {
    const db = await getDatabase();
    const rows = await db.getAllAsync("SELECT cache_value FROM cache_entries WHERE cache_key = ? LIMIT 1;", key);
    return rows.length ? JSON.parse(rows[0].cache_value) : null;
  } catch (error) {
    console.warn("SQLite cache read failed", error);
    return null;
  }
}
