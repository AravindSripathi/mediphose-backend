import mongoose, { Schema } from "mongoose";
import { Project } from "../interfaces/Project.interface.js";

export interface ProjectDocument extends Project, Document {}

const TaskSchema = new Schema({
    name: { type: String, required: true },
    requiredSkill:{ type: String, required: true },
    from: { type: Date, required: true },
    to: { type: Date, required: true },
});

const ProjectSchema = new Schema<ProjectDocument>({
    id: { type: String, default: () => new mongoose.Types.ObjectId().toString() },
    name: { type: String, required: true },
    tasks: { type: [TaskSchema], required: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt:  { type: Date, default: Date.now }
});

export default mongoose.model<ProjectDocument>("Project", ProjectSchema);