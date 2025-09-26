import * as dotenv from 'dotenv';
import mongoose, { Error } from 'mongoose';

import { getLogger } from '@/app/config/logger.config';
const logger = getLogger('seed');

import { Permission } from '../models/Permission';
import { Role } from '../models/Role';

dotenv.config();

const MONGODB_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/test-db';

const permissions = [
  { name: 'Login', description: 'Can login to the system', resource: 'auth', action: 'login' },
  { name: 'Logout', description: 'Can logout from the system', resource: 'auth', action: 'logout' },
  { name: 'Register', description: 'Can register new users', resource: 'auth', action: 'register' },

  {
    name: 'Create Member',
    description: 'Can Create new members',
    resource: 'members',
    action: 'create',
  },
  {
    name: 'List Members',
    description: 'Can view list of members',
    resource: 'members',
    action: 'list',
  },
  {
    name: 'Delete Member',
    description: 'Can delete members',
    resource: 'members',
    action: 'delete',
  },
  {
    name: 'Update Member',
    description: 'Can update members',
    resource: 'members',
    action: 'update',
  },

  {
    name: 'Create Item',
    description: 'Can Create new items',
    resource: 'items',
    action: 'create',
  },
  {
    name: 'List Items',
    description: 'Can view list of items',
    resource: 'items',
    action: 'list',
  },
  {
    name: 'Update Item status',
    description: 'Can update item status',
    resource: 'items',
    action: 'update',
  },

  {
    name: 'Create ShoppingList',
    description: 'Can Create new shopping lists',
    resource: 'shopping-lists',
    action: 'create',
  },
  {
    name: 'List ShoppingLists',
    description: 'Can view list of shopping lists',
    resource: 'shopping-lists',
    action: 'list',
  },
  {
    name: 'Update ShoppingList',
    description: 'Can update shopping lists',
    resource: 'shopping-lists',
    action: 'update',
  },
  {
    name: 'Delete ShoppingList',
    description: 'Can delete shopping lists',
    resource: 'shopping-lists',
    action: 'delete',
  },
  {
    name: 'Inactivate ShoppingList',
    description: 'Can inactivate shopping lists',
    resource: 'shopping-lists',
    action: 'inactivate',
  },
];

const roles = [
  {
    name: 'user',
    description: 'User with all permissions',
    permissions: [],
  },
  {
    name: 'member',
    description: 'Member with limited permissions',
    permissions: [],
  },
];

const runSeeds = async (): Promise<void> => {
  try {
    //sent user warning
    process.stdout.write(
      `This will delete all data in the database (${MONGODB_URI}). Are you sure you want to continue? (y/n) `,
    );
    const answer = await new Promise<string>((resolve) => {
      process.stdin.once('data', (data) => resolve(data.toString().trim()));
    });
    if (answer !== 'y') {
      logger.info('Seeding cancelled');
      process.exit(0);
    }
    // Connect to database
    await mongoose.connect(MONGODB_URI);
    logger.info(`Connected to database (${MONGODB_URI}) for seeding`);

    // Clear existing data
    await Permission.deleteMany({});
    await Role.deleteMany({});

    // Create permissions
    const createdPermissions = await Permission.insertMany(permissions);

    logger.info(`Created ${createdPermissions.length} permissions`);

    // Create roles with permissions
    const allPermissionIds = createdPermissions.map((p) => p._id);
    const memberPermissionIds = createdPermissions
      .filter((p) =>
        ['auth:login', 'auth:logout', 'dashboard:read', 'shopping-lists:list'].includes(
          `${p.resource}:${p.action}`,
        ),
      )
      .map((p) => p._id);

    const rolesWithPermissions = [
      { ...roles[0], permissions: allPermissionIds }, // user
      { ...roles[1], permissions: memberPermissionIds }, // member
    ];

    const createdRoles = await Role.insertMany(rolesWithPermissions);
    logger.info(`Created ${createdRoles.length} roles`);

    logger.info('Database seeding completed successfully');
  } catch (error) {
    console.log(error);
    logger.error('Error during seeding:', error);
    throw error;
  } finally {
    await mongoose.disconnect();
    logger.info('Disconnected from database');
  }
};

// Run seeds if this file is executed directly
if (require.main === module) {
  runSeeds()
    .then(() => {
      logger.info('Seeding completed');
      process.exit(0);
    })
    .catch((error: Error) => {
      logger.error('Seeding failed:', error);
      process.exit(1);
    });
}

export { runSeeds };
