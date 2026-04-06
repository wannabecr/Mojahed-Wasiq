import mongoose, { Document, Model, Schema } from "mongoose";

export type ItemStatus = "todo" | "in_progress" | "done" | "archived";
export type ItemPriority = "low" | "medium" | "high" | "urgent";

export interface IItem extends Document {
  _id: mongoose.Types.ObjectId;
  title: string;
  description: string;
  status: ItemStatus;
  priority: ItemPriority;
  userId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ItemSchema = new Schema<IItem>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [1, "Title cannot be empty"],
      maxlength: [100, "Title must be less than 100 characters"],
    },
    description: {
      type: String,
      default: "",
      maxlength: [2000, "Description must be less than 2000 characters"],
    },
    status: {
      type: String,
      enum: ["todo", "in_progress", "done", "archived"],
      default: "todo",
      required: true,
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "medium",
      required: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },
  },
  {
    timestamps: true,
    collection: "items",
  }
);

// Compound index: allows efficient queries like "all items for user X sorted by date"
ItemSchema.index({ userId: 1, createdAt: -1 });
ItemSchema.index({ userId: 1, status: 1 });

const Item: Model<IItem> =
  mongoose.models.Item || mongoose.model<IItem>("Item", ItemSchema);

export default Item;
