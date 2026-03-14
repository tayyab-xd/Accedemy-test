import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET;

export function signToken(payload) {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token) {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch {
        return null;
    }
}

export async function getAuthUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return null;
    const decoded = verifyToken(token);
    return decoded;
}

export async function requireAuth() {
    const user = await getAuthUser();
    if (!user) {
        return null;
    }
    return user;
}

export async function requireAdmin() {
    const user = await getAuthUser();
    if (!user || user.role !== 'admin') {
        return null;
    }
    return user;
}
