import {
    sqliteTable,
    text,
    integer,
    real,
} from "drizzle-orm/sqlite-core";
import { relations, sql } from "drizzle-orm";
import { user } from "./auth";

// Student Profile
export const studentProfile = sqliteTable("student_profile", {
    id: text("id").primaryKey(],
    userId: text("user_id").references(() => user.id, { onDelete: "cascade" }).unique().notNull(],
    nim: text("nim").unique().notNull(],
    nik: text("nik").unique().notNull(],
    birthPlace: text("birth_place").notNull(],
    birthDate: integer("birth_date", { mode: "timestamp" }).notNull(],
    gender: text("gender", { enum: ["male", "female"] }).notNull(],
    religion: text("religion", { enum: ["islam", "kristen", "katolik", "hindu", "buddha", "khonghucu"] }).notNull(],
    address: text("address").notNull(],
    phone: text("phone").notNull(],
    emergencyContact: text("emergency_contact").notNull(],
    emergencyPhone: text("emergency_phone").notNull(],
    highSchool: text("high_school").notNull(],
    highSchoolMajor: text("high_school_major").notNull(],
    graduationYear: integer("graduation_year").notNull(],
    studyStatus: text("study_status", { enum: ["active", "non_active", "graduate", "drop_out"] }).default("active").notNull(],
    entryYear: integer("entry_year").notNull(],
    majorId: text("major_id").references(() => major.id],
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
    updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
});

// Lecturer Profile
export const lecturerProfile = sqliteTable("lecturer_profile", {
    id: text("id").primaryKey(],
    userId: text("user_id").references(() => user.id, { onDelete: "cascade" }).unique().notNull(],
    nidn: text("nidn").unique().notNull(],
    nik: text("nik").unique().notNull(],
    birthPlace: text("birth_place").notNull(],
    birthDate: integer("birth_date", { mode: "timestamp" }).notNull(],
    gender: text("gender", { enum: ["male", "female"] }).notNull(],
    religion: text("religion", { enum: ["islam", "kristen", "katolik", "hindu", "buddha", "khonghucu"] }).notNull(],
    address: text("address").notNull(],
    phone: text("phone").notNull(],
    education: text("education").notNull(],
    specialization: text("specialization").notNull(],
    rank: text("rank"],
    functionalPosition: text("functional_position"],
    employmentStatus: text("employment_status").notNull(],
    majorId: text("major_id").references(() => major.id],
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
    updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
});

// Admin Profile
export const adminProfile = sqliteTable("admin_profile", {
    id: text("id").primaryKey(],
    userId: text("user_id").references(() => user.id, { onDelete: "cascade" }).unique().notNull(],
    nip: text("nip").unique().notNull(],
    position: text("position").notNull(],
    department: text("department").notNull(],
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
    updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
});

// Faculty
export const faculty = sqliteTable("faculty", {
    id: text("id").primaryKey(],
    name: text("name").notNull(],
    code: text("code").unique().notNull(],
    description: text("description"],
    deanName: text("dean_name"],
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
    updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
});

// Major
export const major = sqliteTable("major", {
    id: text("id").primaryKey(],
    name: text("name").notNull(],
    code: text("code").unique().notNull(],
    facultyId: text("faculty_id").references(() => faculty.id, { onDelete: "cascade" }).notNull(],
    degree: text("degree").notNull(], // S1, S2, S3
    accreditation: text("accreditation"],
    description: text("description"],
    headOfMajor: text("head_of_major"],
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
    updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
});

// Semester
export const semester = sqliteTable("semester", {
    id: text("id").primaryKey(],
    name: text("name").notNull(], // Ganjil 2024/2025, Genap 2024/2025
    code: text("code").unique().notNull(],
    year: integer("year").notNull(],
    type: text("type", { enum: ["regular", "short"] }).notNull(],
    startDate: integer("start_date", { mode: "timestamp" }).notNull(],
    endDate: integer("end_date", { mode: "timestamp" }).notNull(],
    isActive: integer("is_active", { mode: "boolean" }).default(false).notNull(],
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
    updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
});

// Course
export const course = sqliteTable("course", {
    id: text("id").primaryKey(],
    code: text("code").unique().notNull(],
    name: text("name").notNull(],
    description: text("description"],
    credits: integer("credits").notNull(],
    type: text("type", { enum: ["mandatory", "elective"] }).notNull(],
    majorId: text("major_id").references(() => major.id, { onDelete: "cascade" }).notNull(],
    semesterOffered: text("semester_offered"], // ganjil, genap, both
    prerequisites: text("prerequisites"], // JSON array of course IDs
    syllabus: text("syllabus"],
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
    updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
});

// Class Schedule
export const classSchedule = sqliteTable("class_schedule", {
    id: text("id").primaryKey(],
    courseId: text("course_id").references(() => course.id, { onDelete: "cascade" }).notNull(],
    semesterId: text("semester_id").references(() => semester.id, { onDelete: "cascade" }).notNull(],
    lecturerId: text("lecturer_id").references(() => lecturerProfile.id, { onDelete: "cascade" }).notNull(],
    className: text("class_name").notNull(], // A, B, C, etc.
    room: text("room"],
    schedule: text("schedule").notNull(], // JSON: [{day: 'senin', startTime: '08:00', endTime: '10:00'}]
    capacity: integer("capacity").notNull(],
    currentEnrollment: integer("current_enrollment").default(0).notNull(],
    isActive: integer("is_active", { mode: "boolean" }).default(true).notNull(],
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
    updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
});

// Enrollment (KRS)
export const enrollment = sqliteTable("enrollment", {
    id: text("id").primaryKey(],
    studentId: text("student_id").references(() => studentProfile.id, { onDelete: "cascade" }).notNull(],
    classScheduleId: text("class_schedule_id").references(() => classSchedule.id, { onDelete: "cascade" }).notNull(],
    semesterId: text("semester_id").references(() => semester.id, { onDelete: "cascade" }).notNull(],
    status: text("status").notNull().default("pending"], // pending, approved, rejected
    enrolledAt: integer("enrolled_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
    approvedAt: integer("approved_at", { mode: "timestamp" }],
    approvedBy: text("approved_by").references(() => lecturerProfile.id],
});

// Grade
export const grade = sqliteTable("grade", {
    id: text("id").primaryKey(],
    enrollmentId: text("enrollment_id").references(() => enrollment.id, { onDelete: "cascade" }).unique().notNull(],
    assignmentGrade: real("assignment_grade"],
    midExamGrade: real("mid_exam_grade"],
    finalExamGrade: real("final_exam_grade"],
    finalGrade: real("final_grade"],
    gradeLetter: text("grade_letter", { enum: ["A", "B+", "B", "C+", "C", "D", "E"] }],
    gradeIndex: real("grade_index"], // 4.00, 3.50, etc.
    gradedAt: integer("graded_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
    gradedBy: text("graded_by").references(() => lecturerProfile.id],
    isLocked: integer("is_locked", { mode: "boolean" }).default(false).notNull(],
});

// Announcement
export const announcement = sqliteTable("announcement", {
    id: text("id").primaryKey(],
    title: text("title").notNull(],
    content: text("content").notNull(],
    category: text("category").notNull(], // academic, general, event, etc.
    priority: text("priority").notNull().default("normal"], // low, normal, high, urgent
    targetAudience: text("target_audience").notNull(], // all, students, lecturers, admin
    authorId: text("author_id").references(() => user.id, { onDelete: "cascade" }).notNull(],
    attachments: text("attachments"], // JSON array of file URLs
    isActive: integer("is_active", { mode: "boolean" }).default(true).notNull(],
    publishedAt: integer("published_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
    expiresAt: integer("expires_at", { mode: "timestamp" }],
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
    updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
});

// Academic Calendar
export const academicCalendar = sqliteTable("academic_calendar", {
    id: text("id").primaryKey(],
    title: text("title").notNull(],
    description: text("description"],
    startDate: integer("start_date", { mode: "timestamp" }).notNull(],
    endDate: integer("end_date", { mode: "timestamp" }).notNull(],
    category: text("category").notNull(], // registration, exam, holiday, etc.
    isImportant: integer("is_important", { mode: "boolean" }).default(false).notNull(],
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
    updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
});

// Alumni
export const alumni = sqliteTable("alumni", {
    id: text("id").primaryKey(],
    studentId: text("student_id").references(() => studentProfile.id, { onDelete: "cascade" }).unique().notNull(],
    graduationDate: integer("graduation_date", { mode: "timestamp" }).notNull(],
    graduationYear: integer("graduation_year").notNull(],
    gpa: real("gpa").notNull(],
    thesisTitle: text("thesis_title"],
    currentJob: text("current_job"],
    company: text("company"],
    position: text("position"],
    email: text("email"],
    phone: text("phone"],
    address: text("address"],
    linkedin: text("linkedin"],
    isWillingToMentor: integer("is_willing_to_mentor", { mode: "boolean" }).default(false).notNull(],
    canBeContacted: integer("can_be_contacted", { mode: "boolean" }).default(true).notNull(],
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
    updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
});

// Message/Communication
export const message = sqliteTable("message", {
    id: text("id").primaryKey(],
    senderId: text("sender_id").references(() => user.id, { onDelete: "cascade" }).notNull(],
    receiverId: text("receiver_id").references(() => user.id, { onDelete: "cascade" }).notNull(],
    subject: text("subject").notNull(],
    content: text("content").notNull(],
    category: text("category").notNull(], // consultation, document_request, general, etc.
    attachments: text("attachments"], // JSON array of file URLs
    isRead: integer("is_read", { mode: "boolean" }).default(false).notNull(],
    repliedTo: text("replied_to").references(() => message.id],
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
    updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
});

// Document Request
export const documentRequest = sqliteTable("document_request", {
    id: text("id").primaryKey(],
    studentId: text("student_id").references(() => studentProfile.id, { onDelete: "cascade" }).notNull(],
    documentType: text("document_type").notNull(], // transcript, certificate, etc.
    purpose: text("purpose").notNull(],
    status: text("status").notNull().default("pending"], // pending, approved, rejected, completed
    requestDate: integer("request_date", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
    processedDate: integer("processed_date", { mode: "timestamp" }],
    processedBy: text("processed_by").references(() => adminProfile.id],
    notes: text("notes"],
    pickupDate: integer("pickup_date", { mode: "timestamp" }],
    attachments: text("attachments"], // JSON array of file URLs
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
    updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
});

// Online Learning Material
export const learningMaterial = sqliteTable("learning_material", {
    id: text("id").primaryKey(],
    classScheduleId: text("class_schedule_id").references(() => classSchedule.id, { onDelete: "cascade" }).notNull(],
    title: text("title").notNull(],
    description: text("description"],
    type: text("type").notNull(], // document, video, link, assignment
    content: text("content"], // URL or content
    isPublished: integer("is_published", { mode: "boolean" }).default(false).notNull(],
    order: integer("order").notNull(],
    uploadedBy: text("uploaded_by").references(() => lecturerProfile.id],
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
    updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`).notNull(],
});

// Relations
export const userRelations = relations(user, ({ one, many }) => ({
    studentProfile: one(studentProfile, {
        fields: [user.id],
        references: [studentProfile.userId],
    }],
    lecturerProfile: one(lecturerProfile, {
        fields: [user.id],
        references: [lecturerProfile.userId],
    }],
    adminProfile: one(adminProfile, {
        fields: [user.id],
        references: [adminProfile.userId],
    }],
    sentMessages: [message],
    receivedMessages: [message],
    authoredAnnouncements: [announcement],
}));

export const studentProfileRelations = relations(studentProfile, ({ one, many }) => ({
    user: one(user, {
        fields: [studentProfile.userId],
        references: [user.id],
    }],
    major: one(major, {
        fields: [studentProfile.majorId],
        references: [major.id],
    }],
    enrollments: [enrollment],
    alumni: one(alumni, {
        fields: [studentProfile.id],
        references: [alumni.studentId],
    }],
    documentRequests: [documentRequest],
}));

export const lecturerProfileRelations = relations(lecturerProfile, ({ one, many }) => ({
    user: one(user, {
        fields: [lecturerProfile.userId],
        references: [user.id],
    }],
    major: one(major, {
        fields: [lecturerProfile.majorId],
        references: [major.id],
    }],
    classes: [classSchedule],
    approvedEnrollments: [enrollment, {
        relationName: "approvedEnrollments"
    }],
    gradedGrades: [grade],
    learningMaterials: [learningMaterial],
}));

export const adminProfileRelations = relations(adminProfile, ({ one, many }) => ({
    user: one(user, {
        fields: [adminProfile.userId],
        references: [user.id],
    }],
    processedDocumentRequests: [documentRequest],
}));

export const facultyRelations = relations(faculty, ({ many }) => ({
    majors: [major],
}));

export const majorRelations = relations(major, ({ one, many }) => ({
    faculty: one(faculty, {
        fields: [major.facultyId],
        references: [faculty.id],
    }],
    students: [studentProfile],
    lecturers: [lecturerProfile],
    courses: [course],
}));

export const semesterRelations = relations(semester, ({ many }) => ({
    classes: [classSchedule],
    enrollments: [enrollment],
}));

export const courseRelations = relations(course, ({ one, many }) => ({
    major: one(major, {
        fields: [course.majorId],
        references: [major.id],
    }],
    classes: [classSchedule],
}));

export const classScheduleRelations = relations(classSchedule, ({ one, many }) => ({
    course: one(course, {
        fields: [classSchedule.courseId],
        references: [course.id],
    }],
    semester: one(semester, {
        fields: [classSchedule.semesterId],
        references: [semester.id],
    }],
    lecturer: one(lecturerProfile, {
        fields: [classSchedule.lecturerId],
        references: [lecturerProfile.id],
    }],
    enrollments: [enrollment],
    learningMaterials: [learningMaterial],
}));

export const enrollmentRelations = relations(enrollment, ({ one }) => ({
    student: one(studentProfile, {
        fields: [enrollment.studentId],
        references: [studentProfile.id],
    }],
    classSchedule: one(classSchedule, {
        fields: [enrollment.classScheduleId],
        references: [classSchedule.id],
    }],
    semester: one(semester, {
        fields: [enrollment.semesterId],
        references: [semester.id],
    }],
    grade: one(grade, {
        fields: [enrollment.id],
        references: [grade.enrollmentId],
    }],
}));

export const gradeRelations = relations(grade, ({ one }) => ({
    enrollment: one(enrollment, {
        fields: [grade.enrollmentId],
        references: [enrollment.id],
    }],
    gradedByUser: one(lecturerProfile, {
        fields: [grade.gradedBy],
        references: [lecturerProfile.id],
    }],
}));

export const announcementRelations = relations(announcement, ({ one }) => ({
    author: one(user, {
        fields: [announcement.authorId],
        references: [user.id],
    }],
}));

export const alumniRelations = relations(alumni, ({ one }) => ({
    student: one(studentProfile, {
        fields: [alumni.studentId],
        references: [studentProfile.id],
    }],
}));

export const messageRelations = relations(message, ({ one }) => ({
    sender: one(user, {
        fields: [message.senderId],
        references: [user.id],
    }],
    receiver: one(user, {
        fields: [message.receiverId],
        references: [user.id],
    }],
    replyTo: one(message, {
        fields: [message.repliedTo],
        references: [message.id],
    }],
    replies: [message, {
        relationName: "replies"
    }],
}));

export const documentRequestRelations = relations(documentRequest, ({ one }) => ({
    student: one(studentProfile, {
        fields: [documentRequest.studentId],
        references: [studentProfile.id],
    }],
    processedByAdmin: one(adminProfile, {
        fields: [documentRequest.processedBy],
        references: [adminProfile.id],
    }],
}));

export const learningMaterialRelations = relations(learningMaterial, ({ one }) => ({
    classSchedule: one(classSchedule, {
        fields: [learningMaterial.classScheduleId],
        references: [classSchedule.id],
    }],
    uploadedByLecturer: one(lecturerProfile, {
        fields: [learningMaterial.uploadedBy],
        references: [lecturerProfile.id],
    }],
}));