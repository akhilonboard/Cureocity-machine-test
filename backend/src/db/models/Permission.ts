import mongoose, { Document, Schema } from 'mongoose';

export interface IPermission extends Document {
  name: string;
  description: string;
  resource: string;
  action: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const permissionSchema = new Schema<IPermission>(
  {
    name: {
      type: String,
      required: [true, 'Permission name is required'],
      unique: true,
      trim: true,
      maxlength: [100, 'Permission name cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Permission description is required'],
      trim: true,
      maxlength: [200, 'Permission description cannot exceed 200 characters'],
    },
    resource: {
      type: String,
      required: [true, 'Resource is required'],
      trim: true,
      lowercase: true,
    },
    action: {
      type: String,
      required: [true, 'Action is required'],
      trim: true,
      lowercase: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

// Compound index for resource and action
permissionSchema.index({ resource: 1, action: 1 }, { unique: true });
// permissionSchema.index({ name: 1 }); unique already true
permissionSchema.index({ isActive: 1 });

// Virtual for full permission string
permissionSchema.virtual('fullPermission').get(function () {
  return `${this.resource}:${this.action}`;
});

// Ensure virtuals are serialized
permissionSchema.set('toJSON', { virtuals: true });

export const Permission = mongoose.model<IPermission>('Permission', permissionSchema);
