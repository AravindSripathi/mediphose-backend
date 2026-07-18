import mongoose, { Schema } from "mongoose";
import { Availablity, Resource } from "../interfaces/Resource.interface.js";

export interface ResourceDocument extends Resource, Document {}


const AvailablitySchema = new Schema<Availablity>({
    from: { type: Date, required: true },
    to: { type: Date, required: true },
});

const ResourceSchema = new Schema<ResourceDocument>({
    id: { type: String, default: () => new mongoose.Types.ObjectId().toString() },
    name: { type: String, required: true },
    availability: { type: [AvailablitySchema], required: true },
    skills: { type: [String], required: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

export default mongoose.model<ResourceDocument>("Resource", ResourceSchema);