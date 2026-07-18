import { ResourceDocument } from "../models/Resource.js";
import ResourceRepository from "../repositories/ResourceRepository.js";


class ResourceSerice {
    async createResource(resource: Partial<ResourceDocument>) {
        return await ResourceRepository.create(resource);
    }

    async getAllResources() {
        return await ResourceRepository.findAll();
    }

    async getResourceById(id: string) {
        return await ResourceRepository.findById(id);
    }
}

export default new ResourceSerice();