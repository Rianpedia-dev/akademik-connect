import { db } from './index';
import { user, userRoleEnum, faculty, major, semester, course, lecturerProfile, studentProfile, adminProfile, genderEnum, religionEnum, studyStatusEnum, courseTypeEnum, gradeEnum, semesterTypeEnum } from './index';
import { faker } from '@faker-js/faker';

// Initialize faker with Indonesian locale
import { id } from '@faker-js/faker';
faker.locale = id;

async function seed() {
    console.log('🌱 Starting database seeding...');

    try {
        // Create admin user
        console.log('👤 Creating admin user...');
        const adminUser = await db.insert(user).values({
            id: 'admin-001',
            name: 'Administrator',
            email: 'admin@akademik.ac.id',
            emailVerified: true,
            role: 'admin',
        }).returning().then(res => res[0]);

        await db.insert(adminProfile).values({
            id: 'admin-profile-001',
            userId: adminUser.id,
            nip: '123456789012345678',
            position: 'System Administrator',
            department: 'IT Department',
        });

        // Create faculties
        console.log('🏛️ Creating faculties...');
        const faculties = await db.insert(faculty).values([
            {
                id: 'faculty-001',
                name: 'Fakultas Ilmu Komputer',
                code: 'FIK',
                description: 'Fakultas yang berfokus pada bidang teknologi informasi dan komputer',
                deanName: 'Prof. Dr. Budi Santoso, M.Kom.',
            },
            {
                id: 'faculty-002',
                name: 'Fakultas Ekonomi dan Bisnis',
                code: 'FEB',
                description: 'Fakultas yang berfokus pada bidang ekonomi dan bisnis',
                deanName: 'Prof. Dr. Siti Aminah, SE., MM.',
            },
            {
                id: 'faculty-003',
                name: 'Fakultas Teknik',
                code: 'FT',
                description: 'Fakultas yang berfokus pada bidang teknik dan teknologi',
                deanName: 'Prof. Dr. Ir. Ahmad Wijaya, M.T.',
            },
        ]).returning();

        // Create majors
        console.log('📚 Creating majors...');
        const majors = await db.insert(major).values([
            {
                id: 'major-001',
                name: 'Teknik Informatika',
                code: 'TI',
                facultyId: faculties[0].id,
                degree: 'S1',
                accreditation: 'A',
                description: 'Program studi yang mempelajari tentang pemrograman, jaringan, dan sistem informasi',
                headOfMajor: 'Dr. Indah Permata Sari, M.Kom.',
            },
            {
                id: 'major-002',
                name: 'Sistem Informasi',
                code: 'SI',
                facultyId: faculties[0].id,
                degree: 'S1',
                accreditation: 'B',
                description: 'Program studi yang mempelajari tentang analisis dan desain sistem informasi bisnis',
                headOfMajor: 'Dr. Budi Hartono, M.T.I.',
            },
            {
                id: 'major-003',
                name: 'Manajemen',
                code: 'MJ',
                facultyId: faculties[1].id,
                degree: 'S1',
                accreditation: 'A',
                description: 'Program studi yang mempelajari tentang manajemen bisnis dan organisasi',
                headOfMajor: 'Dr. Rina Wulandari, SE., MM.',
            },
            {
                id: 'major-004',
                name: 'Teknik Elektro',
                code: 'TE',
                facultyId: faculties[2].id,
                degree: 'S1',
                accreditation: 'B',
                description: 'Program studi yang mempelajari tentang teknik elektro dan kontrol',
                headOfMajor: 'Dr. Slamet Riyadi, S.T., M.T.',
            },
        ]).returning();

        // Create semesters
        console.log('📅 Creating semesters...');
        const currentYear = new Date().getFullYear();
        const semesters = await db.insert(semester).values([
            {
                id: 'semester-001',
                name: 'Ganjil 2023/2024',
                code: 'GANJIL-2023-2024',
                year: 2023,
                type: 'regular',
                startDate: new Date(`${currentYear-1}-09-01`),
                endDate: new Date(`${currentYear-1}-12-22`),
                isActive: false,
            },
            {
                id: 'semester-002',
                name: 'Genap 2023/2024',
                code: 'GENAP-2023-2024',
                year: 2023,
                type: 'regular',
                startDate: new Date(`${currentYear-1}-02-01`),
                endDate: new Date(`${currentYear-1}-06-30`),
                isActive: false,
            },
            {
                id: 'semester-003',
                name: 'Ganjil 2024/2025',
                code: 'GANJIL-2024-2025',
                year: 2024,
                type: 'regular',
                startDate: new Date(`${currentYear}-09-01`),
                endDate: new Date(`${currentYear}-12-22`),
                isActive: true,
            },
        ]).returning();

        // Create lecturers
        console.log('👨‍🏫 Creating lecturers...');
        const lecturers = [];
        const lecturerData = [
            {
                name: 'Dr. Ahmad Fauzi, M.Kom.',
                email: 'ahmad.fauzi@akademik.ac.id',
                nidn: '0123456789',
                specialization: 'Artificial Intelligence',
                majorId: majors[0].id,
            },
            {
                name: 'Dewi Lestari, S.Kom., M.T.',
                email: 'dewi.lestari@akademik.ac.id',
                nidn: '0123456790',
                specialization: 'Software Engineering',
                majorId: majors[0].id,
            },
            {
                name: 'Prof. Dr. Bambang Sugiarto, M.M.',
                email: 'bambang.sugiarto@akademik.ac.id',
                nidn: '0123456791',
                specialization: 'Strategic Management',
                majorId: majors[2].id,
            },
            {
                name: 'Ir. Siti Nurhaliza, M.T.',
                email: 'siti.nurhaliza@akademik.ac.id',
                nidn: '0123456792',
                specialization: 'Power Systems',
                majorId: majors[3].id,
            },
            {
                name: 'Dr. Hendra Kusuma, S.Kom., M.Kom.',
                email: 'hendra.kusuma@akademik.ac.id',
                nidn: '0123456793',
                specialization: 'Database Systems',
                majorId: majors[1].id,
            },
        ];

        for (const data of lecturerData) {
            const userRecord = await db.insert(user).values({
                id: faker.string.uuid(),
                name: data.name,
                email: data.email,
                emailVerified: true,
                role: 'lecturer',
            }).returning().then(res => res[0]);

            const lecturerRecord = await db.insert(lecturerProfile).values({
                id: faker.string.uuid(),
                userId: userRecord.id,
                nidn: data.nidn,
                nik: faker.string.numeric({ length: 16 }),
                birthPlace: faker.location.city(),
                birthDate: faker.date.past({ years: 40 }),
                gender: faker.helpers.arrayElement(['male', 'female'] as const),
                religion: faker.helpers.arrayElement(['islam', 'kristen', 'katolik', 'hindu', 'buddha', 'khonghucu'] as const),
                address: faker.location.streetAddress(),
                phone: faker.phone.number('08##########'),
                education: 'S3',
                specialization: data.specialization,
                rank: 'Lektor Kepala',
                functionalPosition: 'Lektor',
                employmentStatus: 'PNS',
                majorId: data.majorId,
            }).returning().then(res => res[0]);

            lecturers.push({ ...lecturerRecord, user: userRecord });
        }

        // Create courses
        console.log('📖 Creating courses...');
        const courses = await db.insert(course).values([
            // Teknik Informatika courses
            {
                id: 'course-001',
                code: 'IF001',
                name: 'Algoritma dan Pemrograman',
                description: 'Mempelajari dasar-dasar algoritma dan pemrograman komputer',
                credits: 4,
                type: 'mandatory',
                majorId: majors[0].id,
                semesterOffered: 'ganjil',
            },
            {
                id: 'course-002',
                code: 'IF002',
                name: 'Struktur Data',
                description: 'Mempelajari berbagai struktur data dan implementasinya',
                credits: 4,
                type: 'mandatory',
                majorId: majors[0].id,
                semesterOffered: 'genap',
                prerequisites: JSON.stringify(['IF001']),
            },
            {
                id: 'course-003',
                code: 'IF003',
                name: 'Basis Data',
                description: 'Mempelajari konsep dan implementasi basis data',
                credits: 3,
                type: 'mandatory',
                majorId: majors[0].id,
                semesterOffered: 'genap',
            },
            {
                id: 'course-004',
                code: 'IF004',
                name: 'Kecerdasan Buatan',
                description: 'Mempelajari konsep dan implementasi kecerdasan buatan',
                credits: 3,
                type: 'elective',
                majorId: majors[0].id,
                semesterOffered: 'ganjil',
                prerequisites: JSON.stringify(['IF002']),
            },
            // Sistem Informasi courses
            {
                id: 'course-005',
                code: 'SI001',
                name: 'Analisis dan Desain Sistem',
                description: 'Mempelajari analisis dan perancangan sistem informasi',
                credits: 4,
                type: 'mandatory',
                majorId: majors[1].id,
                semesterOffered: 'ganjil',
            },
            // Manajemen courses
            {
                id: 'course-006',
                code: 'MJ001',
                name: 'Manajemen Strategik',
                description: 'Mempelajari perencanaan strategik dalam organisasi',
                credits: 3,
                type: 'mandatory',
                majorId: majors[2].id,
                semesterOffered: 'ganjil',
            },
            // Teknik Elektro courses
            {
                id: 'course-007',
                code: 'TE001',
                name: 'Sistem Tenaga Listrik',
                description: 'Mempelajari sistem distribusi tenaga listrik',
                credits: 4,
                type: 'mandatory',
                majorId: majors[3].id,
                semesterOffered: 'genap',
            },
        ]).returning();

        // Create students
        console.log('👨‍🎓 Creating students...');
        const students = [];
        for (let i = 1; i <= 20; i++) {
            const studentMajor = faker.helpers.arrayElement(majors);
            const entryYear = faker.number.int({ min: 2020, max: 2024 });

            const userRecord = await db.insert(user).values({
                id: `student-${String(i).padStart(3, '0')}`,
                name: faker.person.fullName(),
                email: `student${i}@akademik.ac.id`,
                emailVerified: true,
                role: 'student',
            }).returning().then(res => res[0]);

            const studentRecord = await db.insert(studentProfile).values({
                id: faker.string.uuid(),
                userId: userRecord.id,
                nim: `${entryYear}${studentMajor.code}${String(i).padStart(4, '0')}`,
                nik: faker.string.numeric({ length: 16 }),
                birthPlace: faker.location.city(),
                birthDate: faker.date.birthdate({ min: 18, max: 25, mode: 'age' }),
                gender: faker.helpers.arrayElement(['male', 'female'] as const),
                religion: faker.helpers.arrayElement(['islam', 'kristen', 'katolik', 'hindu', 'buddha', 'khonghucu'] as const),
                address: faker.location.streetAddress(),
                phone: faker.phone.number('08##########'),
                emergencyContact: faker.person.fullName(),
                emergencyPhone: faker.phone.number('08##########'),
                highSchool: 'SMA Negeri ' + faker.number.int({ min: 1, max: 100 }),
                highSchoolMajor: 'IPA',
                graduationYear: entryYear,
                studyStatus: faker.helpers.arrayElement(['active', 'non_active', 'graduate'] as const),
                entryYear: entryYear,
                majorId: studentMajor.id,
            }).returning().then(res => res[0]);

            students.push({ ...studentRecord, user: userRecord });
        }

        console.log('✅ Database seeding completed successfully!');
        console.log(`📊 Created:
- 1 Admin user
- ${faculties.length} Faculties
- ${majors.length} Majors
- ${semesters.length} Semesters
- ${lecturers.length} Lecturers
- ${courses.length} Courses
- ${students.length} Students`);

    } catch (error) {
        console.error('❌ Error during seeding:', error);
        throw error;
    }
}

// Run the seed function
seed().catch(console.error);