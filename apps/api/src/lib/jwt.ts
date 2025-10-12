import jwt from 'jsonwebtoken';

const jwtSecret = process.env.JWT_SECRET || 'insecure';
const expiresIn = process.env.JWT_EXPIRES_IN || '7d';

export function signJwt(payload: object): string {
  return jwt.sign(payload, jwtSecret, { expiresIn });
}

export function verifyJwt(token: string): any {
  return jwt.verify(token, jwtSecret);
}
