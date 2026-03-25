import jwt, { type SignOptions } from 'jsonwebtoken';

export interface TokenPayload {
  userId: string;
  email: string;
  role: string;
}

export interface Stage2TokenPayload {
  userId: string;
  agentId: string;
  email: string;
  purpose: 'stage2_registration';
}

const JWT_SECRET = process.env['JWT_SECRET'] || 'dev-jwt-secret';
const JWT_REFRESH_SECRET = process.env['JWT_REFRESH_SECRET'] || 'dev-refresh-secret';
const ACCESS_EXPIRY = process.env['JWT_ACCESS_EXPIRY'] || '15m';
const REFRESH_EXPIRY = process.env['JWT_REFRESH_EXPIRY'] || '7d';

export function generateAccessToken(payload: TokenPayload): string {
  const options: SignOptions = { expiresIn: ACCESS_EXPIRY as unknown as number };
  return jwt.sign(payload, JWT_SECRET, options);
}

export function generateRefreshToken(payload: TokenPayload): string {
  const options: SignOptions = { expiresIn: REFRESH_EXPIRY as unknown as number };
  return jwt.sign(payload, JWT_REFRESH_SECRET, options);
}

export function verifyAccessToken(token: string): TokenPayload {
  return jwt.verify(token, JWT_SECRET) as TokenPayload;
}

export function verifyStage2Token(token: string): Stage2TokenPayload {
  const payload = jwt.verify(token, JWT_SECRET) as Stage2TokenPayload;
  if (payload.purpose !== 'stage2_registration') {
    throw new Error('Invalid token purpose');
  }
  return payload;
}

export function verifyRefreshToken(token: string): TokenPayload {
  return jwt.verify(token, JWT_REFRESH_SECRET) as TokenPayload;
}

/** Get refresh token expiry as a Date object */
export function getRefreshTokenExpiry(): Date {
  const match = REFRESH_EXPIRY.match(/^(\d+)([smhd])$/);
  if (!match) {
    return new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // default 7 days
  }
  const [, value, unit] = match;
  const multipliers: Record<string, number> = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };
  return new Date(Date.now() + Number(value) * (multipliers[unit!] || 0));
}
