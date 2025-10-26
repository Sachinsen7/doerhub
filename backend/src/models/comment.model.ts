import mongoose, { Schema, Document } from 'mongoose';

export interface IComment extends Document {
    _id: string;
    content: string;
    task: mongoose.Types.ObjectId;
    author: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const CommentSchema = new Schema<IComment>(
    {
        content: {
            type: String,
            required: [true, 'Comment content is required'],
            trim: true,
            maxlength: [500, 'Comment cannot exceed 500 characters']
        },
        task: {
            type: Schema.Types.ObjectId,
            ref: 'Task',
            required: true
        },
        author: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        }
    },
    {
        timestamps: true
    }
);

CommentSchema.index({ task: 1, createdAt: -1 });

export default mongoose.model<IComment>('Comment', CommentSchema);