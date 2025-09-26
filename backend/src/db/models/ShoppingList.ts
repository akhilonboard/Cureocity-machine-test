import mongoose, { Document, Schema } from 'mongoose';

type ItemEntry = {
  item: mongoose.Types.ObjectId;
  quantity: number;
};
export interface IShoppingList extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  items: ItemEntry[];
  assignedTo: mongoose.Types.ObjectId;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ShoppingListSchema = new Schema<IShoppingList, {}>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    items: [
      {
        item: {
          type: Schema.Types.ObjectId,
          ref: 'Item',
          required: [true, 'Item reference is required'],
        },
        quantity: {
          type: Number,
          required: [true, 'Quantity is required'],
          min: [1, 'Quantity must be at least 1'],
        },
      },
    ],
    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Assigned user is required'],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret: any) => {
        delete ret.password;
        return ret;
      },
    },
  },
);

export const ShoppingList = mongoose.model<IShoppingList, mongoose.Model<IShoppingList, {}>>(
  'IShoppingList',
  ShoppingListSchema,
);
