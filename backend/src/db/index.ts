import { IItem, Item } from './models/Item';
import { IPermission, Permission } from './models/Permission';
import { IRole, Role } from './models/Role';
import { IShoppingList, ShoppingList } from './models/ShoppingList';
import { IUser, User } from './models/User';

export type dbTypes = {
  IUser: IUser;
  IRole: IRole;
  IPermission: IPermission;
  IItem: IItem;
  IShoppingList: IShoppingList;
};

export const db = {
  models: {
    User,
    Role,
    Permission,
    Item,
    ShoppingList,
  },
};

export default db;
