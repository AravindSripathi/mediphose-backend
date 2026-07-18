import { NextFunction } from "express";
import ResourceService from "../services/ResourceService.js";

class ResourceController {
    async createResource(req: any, res: any, next: NextFunction): Promise<void> {
        try{
            const resource = await ResourceService.createResource(req.body);
            res.status(201).json({
                success: true,
                data: resource,
            });
        } catch (error){
            next(error)
        }
    }

    async getAllResources(req: any, res: any, next: NextFunction): Promise<void> {
        try{
            const resources = await ResourceService.getAllResources();
            res.status(200).json({
                success: true,
                data: resources,
            });
        } catch (error){
            next(error)
        }
    }

        async getResourceById(req: any, res: any, next: NextFunction): Promise<void> {
            try{
                const resource = await ResourceService.getResourceById(req.params.id);
                res.status(200).json({
                    success: true,
                    data: resource,
                });
            } catch (error){
                next(error);
            }
        }
}

export default new ResourceController();