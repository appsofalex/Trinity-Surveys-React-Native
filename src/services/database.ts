import * as SQLite from 'expo-sqlite';
import { SurveyResponse } from '../types';

let db: SQLite.SQLiteDatabase | null = null;

export const initDatabase = async () => {
  try {
    db = await SQLite.openDatabaseAsync('surveys.db');
    await db.execAsync(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS responses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        timestamp INTEGER NOT NULL,
        cup_quality INTEGER NOT NULL,
        event_experience INTEGER NOT NULL,
        drink_taste TEXT NOT NULL,
        durability_rating INTEGER NOT NULL,
        additional_comments TEXT
      );
    `);
    console.log('Database initialized');
  } catch (error) {
    console.error('Error initializing database:', error);
  }
};

export const saveResponse = async (response: Omit<SurveyResponse, 'id'>) => {
  if (!db) {
    console.error('Database not initialized');
    return;
  }
  
  try {
    const result = await db.runAsync(
      `INSERT INTO responses (timestamp, cup_quality, event_experience, drink_taste, durability_rating, additional_comments) VALUES (?, ?, ?, ?, ?, ?)`,
      response.timestamp,
      response.cup_quality,
      response.event_experience,
      response.drink_taste,
      response.durability_rating,
      response.additional_comments || ''
    );
    console.log('Response saved:', result.lastInsertRowId);
    return result.lastInsertRowId;
  } catch (error) {
    console.error('Error saving response:', error);
    throw error;
  }
};

export const getAllResponses = async (): Promise<SurveyResponse[]> => {
  if (!db) {
    console.error('Database not initialized');
    return [];
  }
  
  try {
    const result = await db.getAllAsync<SurveyResponse>('SELECT * FROM responses ORDER BY timestamp DESC');
    return result;
  } catch (error) {
    console.error('Error getting responses:', error);
    return [];
  }
};

export const clearDatabase = async () => {
    if (!db) return;
    try {
        await db.runAsync('DELETE FROM responses');
    } catch (error) {
        console.error('Error clearing database:', error);
    }
}
