import 'dotenv/config';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import * as authSchema from './schema/auth';
import * as academicSchema from './schema/academic';

const sqlite = new Database(process.env.DATABASE_URL!.replace('sqlite:', ''));
sqlite.pragma('journal_mode = WAL');

export const db = drizzle(sqlite, {
    schema: { ...authSchema, ...academicSchema }
});

export const schema = { ...authSchema, ...academicSchema };

// Re-export all tables for convenience
export const {
    user,
    session,
    account,
    verification,
    studentProfile,
    lecturerProfile,
    adminProfile,
    faculty,
    major,
    semester,
    course,
    classSchedule,
    enrollment,
    grade,
    announcement,
    academicCalendar,
    alumni,
    message,
    documentRequest,
    learningMaterial
} = schema;