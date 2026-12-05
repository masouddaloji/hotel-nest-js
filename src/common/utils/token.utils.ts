import { createHash, randomBytes } from 'crypto';
import jwt from 'jsonwebtoken';

const accessTokenSecret = process.env.ACCESS_TOKEN_SECRET;

export const signAccessToken = ({
  userId,
  role,
}: {
  userId: string;
  role: string;
}) => {
  if (!accessTokenSecret) {
    throw new Error('ACCESS_TOKEN_SECRET is not set');
  }
  return jwt.sign({ userId, role }, accessTokenSecret, {
    expiresIn: '15m',
  });
};

export const verifyAccessToken = (token: string) => {
  if (!accessTokenSecret) {
    throw new Error('ACCESS_TOKEN_SECRET is not set');
  }
  return jwt.verify(token, accessTokenSecret);
};

export const signRefreshToken = () => {
  return randomBytes(32).toString('base64url');
};

export const hashRefreshToken = (refreshToken: string) => {
  return createHash('sha256').update(refreshToken).digest('base64url');
};
