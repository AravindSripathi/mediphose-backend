import { NextFunction } from "express";
import ProjectService from "../services/ProjectService.js";

class ProjectController {
    async createProject(req: any, res: any, next: NextFunction): Promise<void> {
        try{
            const project = await ProjectService.createProject(req.body);
            res.status(201).json({
                success: true,
                data: project,
            });
        } catch (error){
            next(error)
        }
    }

    async getAllProjects(req: any, res: any, next: NextFunction): Promise<void> {
        try{
            const projects = await ProjectService.getAllProjects();
            res.status(200).json({
                success: true,
                data: projects,
            });
        } catch (error){
            next(error)
        }
    }

    async getProjectById(req: any, res: any, next: NextFunction): Promise<void> {
        try{
            const project = await ProjectService.getProjectById(req.params.id); 
            res.status(200).json({
                success: true,
                data: project,
            });
        } catch (error){
            next(error)
        }
    }
}

export default new ProjectController();