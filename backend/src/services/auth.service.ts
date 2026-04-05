import jwt from 'jsonwebtoken';
import bcryptjs from 'bcryptjs';
import prisma from '../utils/prisma';
import { AppError } from '../utils/errors';
import { AuthPayload, Role } from '../types';

export class AuthService {
  async register(email: string, name: string, password: string) {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new AppError(409, 'User already exists', 'USER_EXISTS');
    }

    // Hash password
    const hashedPassword = await bcryptjs.hash(password, 10);

    // Check if this is the first user - if so, make them ADMIN
    const userCount = await prisma.user.count();
    const role = userCount === 0 ? Role.ADMIN : Role.VIEWER;

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
        role,
      },
    });

    return this.signToken(user.id, user.email, user.role as Role);
  }

  async login(email: string, password: string) {
    // Find user
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new AppError(401, 'Invalid credentials', 'INVALID_CREDENTIALS');
    }

    if (!user.active) {
      throw new AppError(403, 'User account is inactive', 'ACCOUNT_INACTIVE');
    }

    // Verify password
    const isPasswordValid = await bcryptjs.compare(password, user.password);

    if (!isPasswordValid) {
      throw new AppError(401, 'Invalid credentials', 'INVALID_CREDENTIALS');
    }

    return this.signToken(user.id, user.email, user.role as Role);
  }

  private signToken(userId: string, email: string, role: Role) {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new AppError(500, 'JWT secret not configured', 'CONFIG_ERROR');
    }

    const payload: AuthPayload = {
      userId,
      email,
      role,
    };

    const token = jwt.sign(payload, secret, {
      expiresIn: '7d',
    });

    return token;
  }
}

export const authService = new AuthService();
