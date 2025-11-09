import 'dotenv/config';
import Database from 'better-sqlite3';

async function seed() {
    console.log('🌱 Starting database seeding...');

    try {
        const sqlite = new Database('./dev.db');
        sqlite.pragma('journal_mode = WAL');

        // Create admin user
        console.log('👤 Creating admin user...');
        const adminUser = sqlite.prepare(`
            INSERT OR IGNORE INTO "user" (id, name, email, email_verified, role)
            VALUES (?, ?, ?, ?, ?)
        `).run(
            'admin-001',
            'Administrator',
            'admin@akademik.ac.id',
            1,
            'admin'
        );

        sqlite.prepare(`
            INSERT OR IGNORE INTO "admin_profile" (id, user_id, nip, position, department)
            VALUES (?, ?, ?, ?, ?)
        `).run(
            'admin-profile-001',
            adminUser.id,
            '123456789012345678',
            'System Administrator',
            'IT Department'
        );

        // Create faculties
        console.log('🏛️ Creating faculties...');
        const faculties = [
            {
                id: 'faculty-001',
                name: 'Fakultas Ilmu Komputer',
                code: 'FIK',
                description: 'Fakultas yang berfokus pada bidang teknologi informasi dan komputer',
                deanName: 'Prof. Dr. Budi Santoso, M.Kom.'
            },
            {
                id: 'faculty-002',
                name: 'Fakultas Ekonomi dan Bisnis',
                code: 'FEB',
                description: 'Fakultas yang berfokus pada bidang ekonomi dan bisnis',
                deanName: 'Prof. Dr. Siti Aminah, SE., MM.'
            },
            {
                id: 'faculty-003',
                name: 'Fakultas Teknik',
                code: 'FT',
                description: 'Fakultas yang berfokus pada bidang teknik dan teknologi',
                deanName: 'Prof. Dr. Ir. Ahmad Wijaya, M.T.'
            }
        ];

        const insertFaculty = sqlite.prepare(`
            INSERT OR IGNORE INTO "faculty" (id, name, code, description, dean_name)
            VALUES (?, ?, ?, ?, ?)
        `);

        faculties.forEach(faculty => {
            insertFaculty.run(faculty.id, faculty.name, faculty.code, faculty.description, faculty.deanName);
        });

        // Create majors
        console.log('📚 Creating majors...');
        const majors = [
            {
                id: 'major-001',
                name: 'Teknik Informatika',
                code: 'TI',
                facultyId: 'faculty-001',
                degree: 'S1',
                accreditation: 'A',
                description: 'Program studi yang mempelajari tentang pemrograman, jaringan, dan sistem informasi',
                headOfMajor: 'Dr. Indah Permata Sari, M.Kom.'
            },
            {
                id: 'major-002',
                name: 'Sistem Informasi',
                code: 'SI',
                facultyId: 'faculty-001',
                degree: 'S1',
                accreditation: 'B',
                description: 'Program studi yang mempelajari tentang analisis dan desain sistem informasi bisnis',
                headOfMajor: 'Dr. Budi Hartono, M.T.I.'
            },
            {
                id: 'major-003',
                name: 'Manajemen',
                code: 'MJ',
                facultyId: 'faculty-002',
                degree: 'S1',
                accreditation: 'A',
                description: 'Program studi yang mempelajari tentang manajemen bisnis dan organisasi',
                headOfMajor: 'Dr. Rina Wulandari, SE., MM.'
            },
            {
                id: 'major-004',
                name: 'Teknik Elektro',
                code: 'TE',
                facultyId: 'faculty-003',
                degree: 'S1',
                accreditation: 'B',
                description: 'Program studi yang mempelajari tentang teknik elektro dan kontrol',
                headOfMajor: 'Dr. Slamet Riyadi, S.T., M.T.'
            }
        ];

        const insertMajor = sqlite.prepare(`
            INSERT OR IGNORE INTO "major" (id, name, code, faculty_id, degree, accreditation, description, head_of_major)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `);

        majors.forEach(major => {
            insertMajor.run(major.id, major.name, major.code, major.facultyId, major.degree, major.accreditation, major.description, major.headOfMajor);
        });

        // Create semesters
        console.log('📅 Creating semesters...');
        const currentYear = new Date().getFullYear();
        const semesters = [
            {
                id: 'semester-001',
                name: 'Ganjil 2023/2024',
                code: 'GANJIL-2023-2024',
                year: 2023,
                type: 'regular',
                startDate: new Date(`${currentYear-1}-09-01`).getTime() / 1000,
                endDate: new Date(`${currentYear-1}-12-22`).getTime() / 1000,
                isActive: 0
            },
            {
                id: 'semester-002',
                name: 'Genap 2023/2024',
                code: 'GENAP-2023-2024',
                year: 2023,
                type: 'regular',
                startDate: new Date(`${currentYear-1}-02-01`).getTime() / 1000,
                endDate: new Date(`${currentYear-1}-06-30`).getTime() / 1000,
                isActive: 0
            },
            {
                id: 'semester-003',
                name: 'Ganjil 2024/2025',
                code: 'GANJIL-2024-2025',
                year: 2024,
                type: 'regular',
                startDate: new Date(`${currentYear}-09-01`).getTime() / 1000,
                endDate: new Date(`${currentYear}-12-22`).getTime() / 1000,
                isActive: 1
            }
        ];

        const insertSemester = sqlite.prepare(`
            INSERT OR IGNORE INTO "semester" (id, name, code, year, type, start_date, end_date, is_active)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `);

        semesters.forEach(semester => {
            insertSemester.run(semester.id, semester.name, semester.code, semester.year, semester.type, semester.startDate, semester.endDate, semester.isActive);
        });

        // Create lecturers
        console.log('👨‍🏫 Creating lecturers...');
        const lecturers = [
            {
                id: 'lecturer-001',
                name: 'Dr. Ahmad Fauzi, M.Kom.',
                email: 'ahmad.fauzi@akademik.ac.id',
                nidn: '0123456789',
                specialization: 'Artificial Intelligence',
                majorId: 'major-001',
                birthPlace: 'Jakarta',
                birthDate: new Date('1980-05-15').getTime() / 1000,
                gender: 'male',
                religion: 'islam',
                address: 'Jl. Sudirman No. 123, Jakarta',
                phone: '08123456789',
                education: 'S3',
                rank: 'Lektor Kepala',
                functionalPosition: 'Lektor',
                employmentStatus: 'PNS'
            },
            {
                id: 'lecturer-002',
                name: 'Dewi Lestari, S.Kom., M.T.',
                email: 'dewi.lestari@akademik.ac.id',
                nidn: '0123456790',
                specialization: 'Software Engineering',
                majorId: 'major-001',
                birthPlace: 'Bandung',
                birthDate: new Date('1985-08-22').getTime() / 1000,
                gender: 'female',
                religion: 'islam',
                address: 'Jl. Gatot Subroto No. 456, Bandung',
                phone: '08234567890',
                education: 'S2',
                rank: 'Lektor',
                functionalPosition: 'Asisten Ahli',
                employmentStatus: 'PNS'
            },
            {
                id: 'lecturer-003',
                name: 'Prof. Dr. Bambang Sugiarto, M.M.',
                email: 'bambang.sugiarto@akademik.ac.id',
                nidn: '0123456791',
                specialization: 'Strategic Management',
                majorId: 'major-003',
                birthPlace: 'Surabaya',
                birthDate: new Date('1975-03-10').getTime() / 1000,
                gender: 'male',
                religion: 'islam',
                address: 'Jl. Ahmad Yani No. 789, Surabaya',
                phone: '08345678901',
                education: 'S3',
                rank: 'Guru Besar',
                functionalPosition: 'Lektor Kepala',
                employmentStatus: 'PNS'
            }
        ];

        const insertLecturerUser = sqlite.prepare(`
            INSERT OR IGNORE INTO "user" (id, name, email, email_verified, role)
            VALUES (?, ?, ?, ?, ?)
        `);

        const insertLecturerProfile = sqlite.prepare(`
            INSERT OR IGNORE INTO "lecturer_profile" (id, user_id, nidn, nik, birth_place, birth_date, gender, religion, address, phone, education, specialization, rank, functional_position, employment_status, major_id)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        lecturers.forEach(lecturer => {
            insertLecturerUser.run(lecturer.id, lecturer.name, lecturer.email, 1, 'lecturer');
            insertLecturerProfile.run(
                lecturer.id + '-profile',
                lecturer.id,
                lecturer.nidn,
                lecturer.nidn + '00000000', // Generate dummy NIK
                lecturer.birthPlace,
                lecturer.birthDate,
                lecturer.gender,
                lecturer.religion,
                lecturer.address,
                lecturer.phone,
                lecturer.education,
                lecturer.specialization,
                lecturer.rank,
                lecturer.functionalPosition,
                lecturer.employmentStatus,
                lecturer.majorId
            );
        });

        // Create courses
        console.log('📖 Creating courses...');
        const courses = [
            {
                id: 'course-001',
                code: 'IF001',
                name: 'Algoritma dan Pemrograman',
                description: 'Mempelajari dasar-dasar algoritma dan pemrograman komputer',
                credits: 4,
                type: 'mandatory',
                majorId: 'major-001',
                semesterOffered: 'ganjil',
                prerequisites: null
            },
            {
                id: 'course-002',
                code: 'IF002',
                name: 'Struktur Data',
                description: 'Mempelajari berbagai struktur data dan implementasinya',
                credits: 4,
                type: 'mandatory',
                majorId: 'major-001',
                semesterOffered: 'genap',
                prerequisites: JSON.stringify(['IF001'])
            },
            {
                id: 'course-003',
                code: 'IF003',
                name: 'Basis Data',
                description: 'Mempelajari konsep dan implementasi basis data',
                credits: 3,
                type: 'mandatory',
                majorId: 'major-001',
                semesterOffered: 'genap',
                prerequisites: null
            },
            {
                id: 'course-004',
                code: 'MJ001',
                name: 'Manajemen Strategik',
                description: 'Mempelajari perencanaan strategik dalam organisasi',
                credits: 3,
                type: 'mandatory',
                majorId: 'major-003',
                semesterOffered: 'ganjil',
                prerequisites: null
            }
        ];

        const insertCourse = sqlite.prepare(`
            INSERT OR IGNORE INTO "course" (id, code, name, description, credits, type, major_id, semester_offered, prerequisites)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        courses.forEach(course => {
            insertCourse.run(
                course.id,
                course.code,
                course.name,
                course.description,
                course.credits,
                course.type,
                course.majorId,
                course.semesterOffered,
                course.prerequisites
            );
        });

        // Create some sample students
        console.log('👨‍🎓 Creating students...');
        const students = [
            {
                id: 'student-001',
                name: 'Budi Santoso',
                email: 'student001@akademik.ac.id',
                nim: '2024TI0001',
                nik: '3201011234560001',
                birthPlace: 'Jakarta',
                birthDate: new Date('2004-01-15').getTime() / 1000,
                gender: 'male',
                religion: 'islam',
                address: 'Jl. Merdeka No. 45, Jakarta',
                phone: '081234567890',
                emergencyContact: 'Ibu Budi',
                emergencyPhone: '081234567891',
                highSchool: 'SMA Negeri 1 Jakarta',
                highSchoolMajor: 'IPA',
                graduationYear: 2024,
                studyStatus: 'active',
                entryYear: 2024,
                majorId: 'major-001'
            },
            {
                id: 'student-002',
                name: 'Siti Nurhaliza',
                email: 'student002@akademik.ac.id',
                nim: '2024SI0001',
                nik: '3201011234560002',
                birthPlace: 'Bandung',
                birthDate: new Date('2004-03-22').getTime() / 1000,
                gender: 'female',
                religion: 'islam',
                address: 'Jl. Sudirman No. 123, Bandung',
                phone: '082345678901',
                emergencyContact: 'Ayah Siti',
                emergencyPhone: '082345678902',
                highSchool: 'SMA Negeri 2 Bandung',
                highSchoolMajor: 'IPA',
                graduationYear: 2024,
                studyStatus: 'active',
                entryYear: 2024,
                majorId: 'major-002'
            }
        ];

        const insertStudentUser = sqlite.prepare(`
            INSERT OR IGNORE INTO "user" (id, name, email, email_verified, role)
            VALUES (?, ?, ?, ?, ?)
        `);

        const insertStudentProfile = sqlite.prepare(`
            INSERT OR IGNORE INTO "student_profile" (id, user_id, nim, nik, birth_place, birth_date, gender, religion, address, phone, emergency_contact, emergency_phone, high_school, high_school_major, graduation_year, study_status, entry_year, major_id)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        students.forEach(student => {
            insertStudentUser.run(student.id, student.name, student.email, 1, 'student');
            insertStudentProfile.run(
                student.id + '-profile',
                student.id,
                student.nim,
                student.nik,
                student.birthPlace,
                student.birthDate,
                student.gender,
                student.religion,
                student.address,
                student.phone,
                student.emergencyContact,
                student.emergencyPhone,
                student.highSchool,
                student.highSchoolMajor,
                student.graduationYear,
                student.studyStatus,
                student.entryYear,
                student.majorId
            );
        });

        // Create some sample announcements
        console.log('📢 Creating announcements...');
        const announcements = [
            {
                id: 'announcement-001',
                title: 'Pengumuman Pembukaan Semester Ganjil 2024/2025',
                content: 'Diberitahukan kepada seluruh mahasiswa bahwa semester ganjil 2024/2025 akan dimulai pada tanggal 1 September 2024. Mahasiswa diharapkan melakukan registrasi ulang dan pengisian KRS sebelum tanggal 25 Agustus 2024.',
                category: 'academic',
                priority: 'high',
                targetAudience: 'students',
                authorId: 'admin-001',
                publishedAt: new Date().getTime() / 1000
            },
            {
                id: 'announcement-002',
                title: 'Workshop Kecerdasan Buatan',
                content: 'Fakultas Ilmu Komputer akan menyelenggarakan workshop tentang Kecerdasan Buatan dan Machine Learning. Workshop akan diadakan pada tanggal 15 September 2024 di Lab Komputer. Pendaftaran gratis terbuka untuk seluruh mahasiswa.',
                category: 'event',
                priority: 'normal',
                targetAudience: 'all',
                authorId: 'admin-001',
                publishedAt: new Date().getTime() / 1000
            }
        ];

        const insertAnnouncement = sqlite.prepare(`
            INSERT OR IGNORE INTO "announcement" (id, title, content, category, priority, target_audience, author_id, published_at, is_active)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        announcements.forEach(announcement => {
            insertAnnouncement.run(
                announcement.id,
                announcement.title,
                announcement.content,
                announcement.category,
                announcement.priority,
                announcement.targetAudience,
                announcement.authorId,
                announcement.publishedAt,
                1
            );
        });

        sqlite.close();

        console.log('✅ Database seeding completed successfully!');
        console.log(`📊 Created:
- 1 Admin user
- ${faculties.length} Faculties
- ${majors.length} Majors
- ${semesters.length} Semesters
- ${lecturers.length} Lecturers
- ${courses.length} Courses
- ${students.length} Students
- ${announcements.length} Announcements`);

    } catch (error) {
        console.error('❌ Error during seeding:', error);
        throw error;
    }
}

// Run the seed function
seed().catch(console.error);