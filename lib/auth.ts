import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { prisma } from './prisma';

const JWT_SECRET = process.env.JWT_SECRET || 'birthday-billboard-super-secure-secret-key-2026';
const COOKIE_NAME = 'admin_session';

export interface AdminPayload {
  userId: string;
  username: string;
  name: string;
}

export function signAdminToken(payload: AdminPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyAdminToken(token: string): AdminPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AdminPayload;
  } catch (err) {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminPayload | null> {
  const cookieStore = cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;

  const payload = verifyAdminToken(token);
  if (!payload) return null;

  // Confirm user still exists in DB
  const user = await prisma.adminUser.findUnique({
    where: { id: payload.userId },
  });

  if (!user) return null;

  return {
    userId: user.id,
    username: user.username,
    name: user.name,
  };
}

export { COOKIE_NAME };
