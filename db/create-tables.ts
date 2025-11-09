import 'dotenv/config';
import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import * as schema from './index';

async function createTables() {
    console.log('🏗️ Creating database tables...');

    try {
        // Create SQLite database
        const sqlite = new Database(process.env.DATABASE_URL!.replace('sqlite:', ''));
        sqlite.pragma('journal_mode = WAL');

        // Initialize drizzle with the database
        const db = drizzle(sqlite, { schema });

        // Import all tables to create them
        // This will create all tables based on the schema
        console.log('📊 Creating tables...');

        // We'll use drizzle-kit or manual SQL to create tables
        // For now, let's try using the drizzle instance

        // Create tables manually using SQLite
        const createTablesSQL = `
        -- User table
        CREATE TABLE IF NOT EXISTS "user" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "name" TEXT NOT NULL,
            "email" TEXT NOT NULL UNIQUE,
            "email_verified" INTEGER DEFAULT false NOT NULL,
            "image" TEXT,
            "role" TEXT DEFAULT 'student' NOT NULL,
            "created_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "updated_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL
        );

        -- Session table
        CREATE TABLE IF NOT EXISTS "session" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "expires_at" INTEGER NOT NULL,
            "token" TEXT NOT NULL UNIQUE,
            "created_at" INTEGER NOT NULL,
            "updated_at" INTEGER NOT NULL,
            "ip_address" TEXT,
            "user_agent" TEXT,
            "user_id" TEXT NOT NULL,
            FOREIGN KEY ("user_id") REFERENCES "user" ("id") ON DELETE no action ON UPDATE no action
        );

        -- Account table
        CREATE TABLE IF NOT EXISTS "account" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "account_id" TEXT NOT NULL,
            "provider_id" TEXT NOT NULL,
            "user_id" TEXT NOT NULL,
            "access_token" TEXT,
            "refresh_token" TEXT,
            "id_token" TEXT,
            "access_token_expires_at" INTEGER,
            "refresh_token_expires_at" INTEGER,
            "scope" TEXT,
            "password" TEXT,
            "created_at" INTEGER NOT NULL,
            "updated_at" INTEGER NOT NULL,
            FOREIGN KEY ("user_id") REFERENCES "user" ("id") ON DELETE no action ON UPDATE no action
        );

        -- Verification table
        CREATE TABLE IF NOT EXISTS "verification" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "identifier" TEXT NOT NULL,
            "value" TEXT NOT NULL,
            "expires_at" INTEGER NOT NULL,
            "created_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "updated_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL
        );

        -- Faculty table
        CREATE TABLE IF NOT EXISTS "faculty" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "name" TEXT NOT NULL,
            "code" TEXT NOT NULL UNIQUE,
            "description" TEXT,
            "dean_name" TEXT,
            "created_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "updated_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL
        );

        -- Major table
        CREATE TABLE IF NOT EXISTS "major" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "name" TEXT NOT NULL,
            "code" TEXT NOT NULL UNIQUE,
            "faculty_id" TEXT NOT NULL,
            "degree" TEXT NOT NULL,
            "accreditation" TEXT,
            "description" TEXT,
            "head_of_major" TEXT,
            "created_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "updated_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            FOREIGN KEY ("faculty_id") REFERENCES "faculty" ("id") ON DELETE no action ON UPDATE no action
        );

        -- Student Profile table
        CREATE TABLE IF NOT EXISTS "student_profile" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "user_id" TEXT NOT NULL UNIQUE,
            "nim" TEXT NOT NULL UNIQUE,
            "nik" TEXT NOT NULL UNIQUE,
            "birth_place" TEXT NOT NULL,
            "birth_date" INTEGER NOT NULL,
            "gender" TEXT NOT NULL,
            "religion" TEXT NOT NULL,
            "address" TEXT NOT NULL,
            "phone" TEXT NOT NULL,
            "emergency_contact" TEXT NOT NULL,
            "emergency_phone" TEXT NOT NULL,
            "high_school" TEXT NOT NULL,
            "high_school_major" TEXT NOT NULL,
            "graduation_year" INTEGER NOT NULL,
            "study_status" TEXT DEFAULT 'active' NOT NULL,
            "entry_year" INTEGER NOT NULL,
            "major_id" TEXT,
            "created_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "updated_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            FOREIGN KEY ("user_id") REFERENCES "user" ("id") ON DELETE no action ON UPDATE no action,
            FOREIGN KEY ("major_id") REFERENCES "major" ("id") ON DELETE no action ON UPDATE no action
        );

        -- Lecturer Profile table
        CREATE TABLE IF NOT EXISTS "lecturer_profile" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "user_id" TEXT NOT NULL UNIQUE,
            "nidn" TEXT NOT NULL UNIQUE,
            "nik" TEXT NOT NULL UNIQUE,
            "birth_place" TEXT NOT NULL,
            "birth_date" INTEGER NOT NULL,
            "gender" TEXT NOT NULL,
            "religion" TEXT NOT NULL,
            "address" TEXT NOT NULL,
            "phone" TEXT NOT NULL,
            "education" TEXT NOT NULL,
            "specialization" TEXT NOT NULL,
            "rank" TEXT,
            "functional_position" TEXT,
            "employment_status" TEXT NOT NULL,
            "major_id" TEXT,
            "created_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "updated_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            FOREIGN KEY ("user_id") REFERENCES "user" ("id") ON DELETE no action ON UPDATE no action,
            FOREIGN KEY ("major_id") REFERENCES "major" ("id") ON DELETE no action ON UPDATE no action
        );

        -- Admin Profile table
        CREATE TABLE IF NOT EXISTS "admin_profile" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "user_id" TEXT NOT NULL UNIQUE,
            "nip" TEXT NOT NULL UNIQUE,
            "position" TEXT NOT NULL,
            "department" TEXT NOT NULL,
            "created_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "updated_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            FOREIGN KEY ("user_id") REFERENCES "user" ("id") ON DELETE no action ON UPDATE no action
        );

        -- Semester table
        CREATE TABLE IF NOT EXISTS "semester" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "name" TEXT NOT NULL,
            "code" TEXT NOT NULL UNIQUE,
            "year" INTEGER NOT NULL,
            "type" TEXT NOT NULL,
            "start_date" INTEGER NOT NULL,
            "end_date" INTEGER NOT NULL,
            "is_active" INTEGER DEFAULT false NOT NULL,
            "created_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "updated_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL
        );

        -- Course table
        CREATE TABLE IF NOT EXISTS "course" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "code" TEXT NOT NULL UNIQUE,
            "name" TEXT NOT NULL,
            "description" TEXT,
            "credits" INTEGER NOT NULL,
            "type" TEXT NOT NULL,
            "major_id" TEXT NOT NULL,
            "semester_offered" TEXT,
            "prerequisites" TEXT,
            "syllabus" TEXT,
            "created_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "updated_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            FOREIGN KEY ("major_id") REFERENCES "major" ("id") ON DELETE no action ON UPDATE no action
        );

        -- Class Schedule table
        CREATE TABLE IF NOT EXISTS "class_schedule" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "course_id" TEXT NOT NULL,
            "semester_id" TEXT NOT NULL,
            "lecturer_id" TEXT NOT NULL,
            "class_name" TEXT NOT NULL,
            "room" TEXT,
            "schedule" TEXT NOT NULL,
            "capacity" INTEGER NOT NULL,
            "current_enrollment" INTEGER DEFAULT 0 NOT NULL,
            "is_active" INTEGER DEFAULT true NOT NULL,
            "created_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "updated_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            FOREIGN KEY ("course_id") REFERENCES "course" ("id") ON DELETE no action ON UPDATE no action,
            FOREIGN KEY ("semester_id") REFERENCES "semester" ("id") ON DELETE no action ON UPDATE no action,
            FOREIGN KEY ("lecturer_id") REFERENCES "lecturer_profile" ("id") ON DELETE no action ON UPDATE no action
        );

        -- Enrollment table
        CREATE TABLE IF NOT EXISTS "enrollment" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "student_id" TEXT NOT NULL,
            "class_schedule_id" TEXT NOT NULL,
            "semester_id" TEXT NOT NULL,
            "status" TEXT DEFAULT 'pending' NOT NULL,
            "enrolled_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "approved_at" INTEGER,
            "approved_by" TEXT,
            FOREIGN KEY ("student_id") REFERENCES "student_profile" ("id") ON DELETE no action ON UPDATE no action,
            FOREIGN KEY ("class_schedule_id") REFERENCES "class_schedule" ("id") ON DELETE no action ON UPDATE no action,
            FOREIGN KEY ("semester_id") REFERENCES "semester" ("id") ON DELETE no action ON UPDATE no action,
            FOREIGN KEY ("approved_by") REFERENCES "lecturer_profile" ("id") ON DELETE no action ON UPDATE no action
        );

        -- Announcement table
        CREATE TABLE IF NOT EXISTS "announcement" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "title" TEXT NOT NULL,
            "content" TEXT NOT NULL,
            "category" TEXT NOT NULL,
            "priority" TEXT DEFAULT 'normal' NOT NULL,
            "target_audience" TEXT NOT NULL,
            "author_id" TEXT NOT NULL,
            "attachments" TEXT,
            "is_active" INTEGER DEFAULT true NOT NULL,
            "published_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "expires_at" INTEGER,
            "created_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "updated_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            FOREIGN KEY ("author_id") REFERENCES "user" ("id") ON DELETE no action ON UPDATE no action
        );

        -- Academic Calendar table
        CREATE TABLE IF NOT EXISTS "academic_calendar" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "title" TEXT NOT NULL,
            "description" TEXT,
            "start_date" INTEGER NOT NULL,
            "end_date" INTEGER NOT NULL,
            "category" TEXT NOT NULL,
            "is_important" INTEGER DEFAULT false NOT NULL,
            "created_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "updated_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL
        );

        -- Alumni table
        CREATE TABLE IF NOT EXISTS "alumni" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "student_id" TEXT NOT NULL UNIQUE,
            "graduation_date" INTEGER NOT NULL,
            "graduation_year" INTEGER NOT NULL,
            "gpa" REAL NOT NULL,
            "thesis_title" TEXT,
            "current_job" TEXT,
            "company" TEXT,
            "position" TEXT,
            "email" TEXT,
            "phone" TEXT,
            "address" TEXT,
            "linkedin" TEXT,
            "is_willing_to_mentor" INTEGER DEFAULT false NOT NULL,
            "can_be_contacted" INTEGER DEFAULT true NOT NULL,
            "created_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "updated_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            FOREIGN KEY ("student_id") REFERENCES "student_profile" ("id") ON DELETE no action ON UPDATE no action
        );

        -- Message table
        CREATE TABLE IF NOT EXISTS "message" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "sender_id" TEXT NOT NULL,
            "receiver_id" TEXT NOT NULL,
            "subject" TEXT NOT NULL,
            "content" TEXT NOT NULL,
            "category" TEXT NOT NULL,
            "attachments" TEXT,
            "is_read" INTEGER DEFAULT false NOT NULL,
            "replied_to" TEXT,
            "created_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "updated_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            FOREIGN KEY ("sender_id") REFERENCES "user" ("id") ON DELETE no action ON UPDATE no action,
            FOREIGN KEY ("receiver_id") REFERENCES "user" ("id") ON DELETE no action ON UPDATE no action,
            FOREIGN KEY ("replied_to") REFERENCES "message" ("id") ON DELETE no action ON UPDATE no action
        );

        -- Document Request table
        CREATE TABLE IF NOT EXISTS "document_request" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "student_id" TEXT NOT NULL,
            "document_type" TEXT NOT NULL,
            "purpose" TEXT NOT NULL,
            "status" TEXT DEFAULT 'pending' NOT NULL,
            "request_date" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "processed_date" INTEGER,
            "processed_by" TEXT,
            "notes" TEXT,
            "pickup_date" INTEGER,
            "attachments" TEXT,
            "created_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "updated_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            FOREIGN KEY ("student_id") REFERENCES "student_profile" ("id") ON DELETE no action ON UPDATE no action,
            FOREIGN KEY ("processed_by") REFERENCES "admin_profile" ("id") ON DELETE no action ON UPDATE no action
        );

        -- Learning Material table
        CREATE TABLE IF NOT EXISTS "learning_material" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "class_schedule_id" TEXT NOT NULL,
            "title" TEXT NOT NULL,
            "description" TEXT,
            "type" TEXT NOT NULL,
            "content" TEXT,
            "is_published" INTEGER DEFAULT false NOT NULL,
            "order" INTEGER NOT NULL,
            "uploaded_by" TEXT,
            "created_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "updated_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            FOREIGN KEY ("class_schedule_id") REFERENCES "class_schedule" ("id") ON DELETE no action ON UPDATE no action,
            FOREIGN KEY ("uploaded_by") REFERENCES "lecturer_profile" ("id") ON DELETE no action ON UPDATE no action
        );

        -- Grade table
        CREATE TABLE IF NOT EXISTS "grade" (
            "id" TEXT PRIMARY KEY NOT NULL,
            "enrollment_id" TEXT NOT NULL UNIQUE,
            "assignment_grade" REAL,
            "mid_exam_grade" REAL,
            "final_exam_grade" REAL,
            "final_grade" REAL,
            "grade_letter" TEXT,
            "grade_index" REAL,
            "graded_at" INTEGER DEFAULT (strftime('%s', 'now')) NOT NULL,
            "graded_by" TEXT,
            "is_locked" INTEGER DEFAULT false NOT NULL,
            FOREIGN KEY ("enrollment_id") REFERENCES "enrollment" ("id") ON DELETE no action ON UPDATE no action,
            FOREIGN KEY ("graded_by") REFERENCES "lecturer_profile" ("id") ON DELETE no action ON UPDATE no action
        );
        `;

        // Execute the SQL to create all tables
        sqlite.exec(createTablesSQL);

        console.log('✅ All tables created successfully!');

        // Close the database connection
        sqlite.close();

        console.log('🎉 Database tables setup completed!');

    } catch (error) {
        console.error('❌ Error creating tables:', error);
        throw error;
    }
}

// Run the table creation
createTables().catch(console.error);