import Project, { ProjectDocument } from "../models/Project.js";

class ProjectRepository {
    async create(project: Partial<ProjectDocument>){
        return await Project.create(project);
    }

    async findAll(){
        return await Project.find();
    }

    async findById(id: string){
        return await Project.findById(id);
    }
}

export default new ProjectRepository();