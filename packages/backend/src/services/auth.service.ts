import { eq } from 'drizzle-orm';
import { db } from '../db/connection.js';
import { users, sessions } from '../db/schema/index.js';
import { hashPassword, verifyPassword } from '../utils/password.js';
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  getRefreshTokenExpiry,
  type TokenPayload,
} from '../utils/jwt.js';
import { getLogger } from '../utils/logger.js';

const log = getLogger('auth-service');

export interface RegisterInput {
  email: string;
  password: string;
  role?: 'agent' | 'admin' | 'employee';
}

export interface AuthResult {
  user: {
    id: string;
    email: string;
    role: string;
    isActive: boolean;
    isEmailVerified: boolean;
  };
  accessToken: string;
  refreshToken: string;
}

export class AuthService {
  async register(input: RegisterInput): Promise<AuthResult> {
    const { email, password, role = 'agent' } = input;

    // Check if user already exists
    const existing = await db.query.users.findFirst({
      where: eq(users.email, email.toLowerCase()),
    });

    if (existing) {
      throw Object.assign(new Error('User with this email already exists'), { statusCode: 409 });
    }

    const passwordHash = await hashPassword(password);

    const [newUser] = await db
      .insert(users)
      .values({
        email: email.toLowerCase(),
        passwordHash,
        role,
      })
      .returning();

    if (!newUser) {
      throw new Error('Failed to create user');
    }

    const payload: TokenPayload = {
      userId: newUser.id,
      email: newUser.email,
      role: newUser.role,
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    // Store refresh token (hashed)
    const refreshTokenHash = await hashPassword(refreshToken);
    await db.insert(sessions).values({
      userId: newUser.id,
      refreshTokenHash,
      expiresAt: getRefreshTokenExpiry(),
    });

    log.info('User registered', { userId: newUser.id, role: newUser.role });

    return {
      user: {
        id: newUser.id,
        email: newUser.email,
        role: newUser.role,
        isActive: newUser.isActive,
        isEmailVerified: newUser.isEmailVerified,
      },
      accessToken,
      refreshToken,
    };
  }

  async login(
    email: string,
    password: string,
    meta?: { userAgent?: string; ipAddress?: string }
  ): Promise<AuthResult> {
    const user = await db.query.users.findFirst({
      where: eq(users.email, email.toLowerCase()),
    });

    if (!user || user.deletedAt) {
      throw Object.assign(new Error('Invalid email or password'), { statusCode: 401 });
    }

    if (!user.isActive) {
      throw Object.assign(new Error('Account is deactivated'), { statusCode: 403 });
    }

    const isValid = await verifyPassword(user.passwordHash, password);
    if (!isValid) {
      throw Object.assign(new Error('Invalid email or password'), { statusCode: 401 });
    }

    const payload: TokenPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    // Store refresh token (hashed)
    const refreshTokenHash = await hashPassword(refreshToken);
    await db.insert(sessions).values({
      userId: user.id,
      refreshTokenHash,
      userAgent: meta?.userAgent || null,
      ipAddress: meta?.ipAddress || null,
      expiresAt: getRefreshTokenExpiry(),
    });

    // Update last seen
    await db.update(users).set({ lastSeenAt: new Date() }).where(eq(users.id, user.id));

    log.info('User logged in', { userId: user.id });

    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
        isEmailVerified: user.isEmailVerified,
      },
      accessToken,
      refreshToken,
    };
  }

  async refreshTokens(oldRefreshToken: string): Promise<{ accessToken: string; refreshToken: string }> {
    let payload: TokenPayload;
    try {
      payload = verifyRefreshToken(oldRefreshToken);
    } catch {
      throw Object.assign(new Error('Invalid or expired refresh token'), { statusCode: 401 });
    }

    // Find and validate session
    const userSessions = await db.query.sessions.findMany({
      where: eq(sessions.userId, payload.userId),
    });

    let validSession = null;
    for (const session of userSessions) {
      const isMatch = await verifyPassword(session.refreshTokenHash, oldRefreshToken);
      if (isMatch) {
        validSession = session;
        break;
      }
    }

    if (!validSession) {
      throw Object.assign(new Error('Session not found or expired'), { statusCode: 401 });
    }

    // Delete old session
    await db.delete(sessions).where(eq(sessions.id, validSession.id));

    // Generate new tokens
    const newPayload: TokenPayload = {
      userId: payload.userId,
      email: payload.email,
      role: payload.role,
    };

    const accessToken = generateAccessToken(newPayload);
    const refreshToken = generateRefreshToken(newPayload);

    // Store new refresh token
    const refreshTokenHash = await hashPassword(refreshToken);
    await db.insert(sessions).values({
      userId: payload.userId,
      refreshTokenHash,
      expiresAt: getRefreshTokenExpiry(),
    });

    log.info('Tokens refreshed', { userId: payload.userId });

    return { accessToken, refreshToken };
  }

  async logout(userId: string, refreshToken: string): Promise<void> {
    const userSessions = await db.query.sessions.findMany({
      where: eq(sessions.userId, userId),
    });

    for (const session of userSessions) {
      const isMatch = await verifyPassword(session.refreshTokenHash, refreshToken);
      if (isMatch) {
        await db.delete(sessions).where(eq(sessions.id, session.id));
        log.info('User logged out', { userId });
        return;
      }
    }

    log.warn('Logout called but session not found', { userId });
  }
}

export const authService = new AuthService();
