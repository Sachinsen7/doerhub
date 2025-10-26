import mongoose, { Schema, Document } from 'mongoose';
import { PROJECT_STATUS } from '../config/constants';


export interface IProject extends Document {
    _id: string;
    name: string;
    description?: string;
    status: 'active' | 'completed' | 'on_hold' | 'cancelled';
    startDate: Date;
    endDate?: Date;
    owner: mongoose.Types.ObjectId;
    members: mongoose.Types.ObjectId[];
    createdAt: Date;
    updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
    {
        name: {
            type: String,
            required: [true, 'Project name is required'],
            trim: true,
            minlength: [3, 'Project name must be at least 3 characters'],
            maxlength: [100, 'Project name cannot exceed 100 characters']
        },
        description: {
            type: String,
            trim: true,
            maxlength: [500, 'Description cannot exceed 500 characters']
        },
        status: {
            type: String,
            enum: Object.values(PROJECT_STATUS),
            default: PROJECT_STATUS.ACTIVE
        },
        startDate: {
            type: Date,
            default: Date.now
        },
        endDate: {
            type: Date,
            validate: {
                validator: function (this: IProject, value: Date) {
                    return !value || value > this.startDate;
                },
                message: 'End date must be after start date'
            }
        },
        owner: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        members: [{
            type: Schema.Types.ObjectId,
            ref: 'User'
        }]
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
);

ProjectSchema.virtual('tasks', {
    ref: 'Task',
    localField: '_id',
    foreignField: 'project'
});


ProjectSchema.index({ owner: 1, status: 1 });
ProjectSchema.index({ members: 1 });

export default mongoose.model<IProject>('Project', ProjectSchema);