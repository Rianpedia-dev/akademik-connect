import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/db"; // your drizzle instance
import { account, session, user, verification } from "@/db/schema/auth";

export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "sqlite", // or "mysql", "pg"
        schema: {
            user: user,
            account: account,
            session: session,
            verification: verification,
        }
    }),
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: false,
    },
    session: {
        expiresIn: 60 * 60 * 24 * 7, // 7 days
        updateAge: 60 * 60 * 24, // 1 day
        cookieCache: {
            enabled: true,
            maxAge: 5 * 60, // 5 minutes
        },
    },
    account: {
        accountLinking: {
            enabled: true,
        },
    },
    // Custom user creation to set default role
    user: {
        additionalFields: {
            role: {
                type: "string",
                required: false,
                defaultValue: "student",
            },
        },
    },
});

// Type definitions for our auth system
export type AuthUser = {
    id: string;
    name: string;
    email: string;
    role: "student" | "lecturer" | "admin";
    image?: string;
};

export type AuthSession = {
    user: AuthUser;
    expires: Date;
};

// RBAC Middleware Functions
export async function requireAuth(): Promise<AuthSession> {
    const session = await auth.api.getSession({
        headers: new Headers({
            cookie: process.env.NODE_ENV === 'development'
                ? `better-auth.session_token=${process.env.BETTER_AUTH_SESSION_TOKEN || ''}`
                : ''
        })
    });

    if (!session?.user) {
        throw new Error("Unauthorized: No valid session found");
    }

    return session as AuthSession;
}

export async function requireRole(requiredRole: "student" | "lecturer" | "admin"): Promise<AuthSession> {
    const session = await requireAuth();

    if (session.user.role !== requiredRole) {
        throw new Error(`Forbidden: Required role '${requiredRole}' but found '${session.user.role}'`);
    }

    return session;
}

export async function requireAnyRole(roles: ("student" | "lecturer" | "admin")[]): Promise<AuthSession> {
    const session = await requireAuth();

    if (!roles.includes(session.user.role)) {
        throw new Error(`Forbidden: Required one of roles [${roles.join(', ')}] but found '${session.user.role}'`);
    }

    return session;
}

export async function requireMinRole(minRole: "student" | "lecturer" | "admin"): Promise<AuthSession> {
    const session = await requireAuth();

    const roleHierarchy = {
        student: 1,
        lecturer: 2,
        admin: 3
    };

    const userRoleLevel = roleHierarchy[session.user.role];
    const requiredRoleLevel = roleHierarchy[minRole];

    if (userRoleLevel < requiredRoleLevel) {
        throw new Error(`Forbidden: Required minimum role '${minRole}' but found '${session.user.role}'`);
    }

    return session;
}

export function hasRole(user: AuthUser, role: "student" | "lecturer" | "admin"): boolean {
    return user.role === role;
}

export function hasAnyRole(user: AuthUser, roles: ("student" | "lecturer" | "admin")[]): boolean {
    return roles.includes(user.role);
}

export function hasMinRole(user: AuthUser, minRole: "student" | "lecturer" | "admin"): boolean {
    const roleHierarchy = {
        student: 1,
        lecturer: 2,
        admin: 3
    };

    return roleHierarchy[user.role] >= roleHierarchy[minRole];
}

export function canAccessStudentData(currentUser: AuthUser, targetStudentId: string): boolean {
    // Students can only access their own data
    if (currentUser.role === "student") {
        return false; // Students need additional checks with their profile ID
    }

    // Lecturers and admins can access student data
    return true;
}

export function canAccessCourseData(currentUser: AuthUser, courseLecturerId?: string): boolean {
    // Admins can access all course data
    if (currentUser.role === "admin") {
        return true;
    }

    // Lecturers can access their own course data
    if (currentUser.role === "lecturer" && courseLecturerId) {
        return false; // Need to check if this lecturer owns the course
    }

    // Students can access course data for courses they're enrolled in
    if (currentUser.role === "student") {
        return false; // Need to check enrollment
    }

    return false;
}

// Helper function to get current session from request headers
export async function getSessionFromHeaders(headers: Headers): Promise<AuthSession | null> {
    try {
        const session = await auth.api.getSession({
            headers
        });

        return session as AuthSession | null;
    } catch (error) {
        return null;
    }
}

// Role-based redirect function
export function getRedirectForRole(role: "student" | "lecturer" | "admin"): string {
    switch (role) {
        case "student":
            return "/mahasiswa/dashboard";
        case "lecturer":
            return "/dosen/dashboard";
        case "admin":
            return "/admin/dashboard";
        default:
            return "/auth/signin";
    }
}