import 'dotenv/config';
import { migrate } from 'drizzle-orm/better-sqlite3/migrator';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import { db } from './index';
import { seed } from './seed';

async function setupDatabase() {
    console.log('🚀 Setting up database...');

    try {
        // Create SQLite database if it doesn't exist
        const sqlite = new Database(process.env.DATABASE_URL!.replace('sqlite:', ''));
        sqlite.pragma('journal_mode = WAL');

        console.log('✅ Database created/connected');

        // Run seed data
        await seed();

        console.log('🎉 Database setup completed successfully!');

    } catch (error) {
        console.error('❌ Error setting up database:', error);
        throw error;
    }
}

// Run the setup
setupDatabase().catch(console.error);