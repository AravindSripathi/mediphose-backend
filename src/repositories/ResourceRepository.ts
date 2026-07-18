import Resource, { ResourceDocument } from "../models/Resource.js";

class ResourceRepository {
    async create(resource: Partial<ResourceDocument>){
        return await Resource.create(resource);
    }

    async findAll(){
        return await Resource.find();
    }
    
    async findById(id: string){
        return await Resource.findById(id);
    }

    async findBySkill(skill: string){
        return await Resource.find({ skills: skill });
    }
}

export default new ResourceRepository();