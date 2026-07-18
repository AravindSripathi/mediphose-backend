import { ProjectDocument } from "../models/Project.js";
import ProjectRepository from "../repositories/ProjectRepository.js";


class ProjectService {
    async createProject (project: Partial<ProjectDocument>) {
        return await ProjectRepository.create(project);
    }

    async getAllProjects() {
        return await ProjectRepository.findAll();
    }

    async getProjectById(id: string) {
        return await ProjectRepository.findById(id);
    }
}

export default new ProjectService();