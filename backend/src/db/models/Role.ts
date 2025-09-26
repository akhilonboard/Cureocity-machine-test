import mongoose, { Document, Schema } from 'mongoose';

export interface IRole extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  description: string;
  permissions: mongoose.Types.ObjectId[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const roleSchema = new Schema<IRole>(
  {
    name: {
      type: String,
      required: [true, 'Role name is required'],
      unique: true,
      trim: true,
      maxlength: [50, 'Role name cannot exceed 50 characters'],
    },
    description: {
      type: String,
      required: [true, 'Role description is required'],
      trim: true,
      maxlength: [200, 'Role description cannot exceed 200 characters'],
    },
    permissions: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Permission',
        required: true,
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

// Index for better query performance
// roleSchema.index({ name: 1 });unique already true
roleSchema.index({ isActive: 1 });

// Virtual for permission count
roleSchema.virtual('permissionCount').get(function () {
  return (this.permissions || []).length;
});

// Ensure virtuals are serialized
roleSchema.set('toJSON', { virtuals: true });

export const Role = mongoose.model<IRole>('Role', roleSchema);
