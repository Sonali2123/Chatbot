import mongoose, {
  Schema,
  Document
} from "mongoose";

export interface IMessage extends Document {

  userId: mongoose.Types.ObjectId;

  role: string;

  content: string;
}

const MessageSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    role: {
      type: String,
      enum: ["user", "assistant"],
      required: true
    },

    content: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model<IMessage>(
  "Message",
  MessageSchema
);