import { SignOptions } from 'jsonwebtoken';
import * as jwt from 'jsonwebtoken';

import { getLogger } from '@/app/config/logger.config';
import { setCache } from '@/app/config/redis.config';
import { Role } from '@/db/models/Role';
import { User } from '@/db/models/User';
import { ApiResponse, LoginRequest } from '@/types';

const logger = getLogger('auth service');

export class AuthService {
  static async login(credentials: LoginRequest): Promise<ApiResponse> {
    try {
      // Find user by email
      const user = await User.findOne({ email: credentials.email }).populate({
        path: 'role',
        select: 'name permissions',
        populate: {
          path: 'permissions',
          select: 'name resource action',
        },
      });
      if (!user || !user.isActive) {
        return {
          success: false,
          message: 'Invalid credentials',
        };
      }

      // Verify password
      const isPasswordValid = await user.comparePassword(credentials.password);
      if (!isPasswordValid) {
        return {
          success: false,
          message: 'Invalid credentials',
        };
      }

      // Generate JWT token
      const token = this.generateToken(
        user._id.toString(),
        process.env.JWT_SECRET || 'somesecretkey',
        process.env.JWT_EXPIRES_IN || '24h',
      );

      // Cache user data
      const role = user.role as any;
      const permissions = role.permissions.map((perm: any) => `${perm.resource}:${perm.action}`);

      await setCache(
        `user:${user._id}`,
        {
          _id: user._id.toString(),
          email: user.email,
          role: role.name,
          permissions,
        },
        900,
      );

      return {
        success: true,
        message: 'Login successful',
        data: {
          user: {
            _id: user._id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            role: role.name,
            permissions,
          },
          token: token,
        },
      };
    } catch (error) {
      logger.error('Login error:', error);
      throw error;
    }
  }

  static async register(userData: any): Promise<ApiResponse> {
    try {
      // Check if user already exists
      const existingUser = await User.findOne({ email: userData.email });
      if (existingUser) {
        return {
          success: false,
          message: 'Email already in use',
        };
      }

      const userRole = await Role.findOne({ name: 'user' });
      // Create new user
      const newUser = new User({ ...userData, role: userRole?._id });
      await newUser.save();

      return {
        success: true,
        message: 'Registration successful',
        data: {
          user: {
            _id: newUser._id,
            email: newUser.email,
            firstName: newUser.firstName,
            lastName: newUser.lastName,
          },
        },
      };
    } catch (error) {
      logger.error('Registration error:', error);
      throw error;
    }
  }

  static async registerMember(userData: any, userId: string): Promise<ApiResponse> {
    try {
      // Check if user already exists
      const existingUser = await User.findOne({ email: userData.email });
      if (existingUser) {
        return {
          success: false,
          message: 'Email already in use',
        };
      }
      const userRole = await Role.findOne({ name: 'member' });
      // Create new user
      const newUser = new User({ ...userData, role: userRole?._id, userId });
      await newUser.save();

      return {
        success: true,
        message: 'Member Registration successful',
        data: {
          user: {
            _id: newUser._id,
            email: newUser.email,
            firstName: newUser.firstName,
            lastName: newUser.lastName,
          },
        },
      };
    } catch (error) {
      logger.error('Registration error:', error);
      throw error;
    }
  }

  static async listMembers(userId: string): Promise<ApiResponse> {
    try {
      if (!userId) {
        return {
          success: false,
          message: 'Unauthorized',
        };
      }
      const members = await User.find({ userId }).populate({
        path: 'role',
        select: 'name permissions',
        populate: {
          path: 'permissions',
          select: 'name resource action',
        },
      });
      return {
        success: true,
        message: 'Members retrieved successfully',
        data: members,
      };
    } catch (error) {
      logger.error('Get all members error:', error);
      throw error;
    }
  }

  static async updateMember(memberId: string, updateData: any): Promise<ApiResponse> {
    try {
      const updatedMember = await User.findByIdAndUpdate(memberId, updateData, { new: true });
      if (!updatedMember) {
        return {
          success: false,
          message: 'Member not found',
        };
      }
      return {
        success: true,
        message: 'Member updated successfully',
        data: updatedMember,
      };
    } catch (error) {
      logger.error('Update member error:', error);
      throw error;
    }
  }

  private static generateToken(
    userId: string,
    JWT_SECRET: string,
    JWT_EXPIRES_IN: any = '24h',
  ): string {
    const payload = { userId };
    const options: SignOptions = {
      expiresIn: JWT_EXPIRES_IN,
    };

    return jwt.sign(payload, JWT_SECRET, options);
  }
}
