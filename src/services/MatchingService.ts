import ProjectRepository from "../repositories/ProjectRepository.js";
import ResourceRepository from "../repositories/ResourceRepository.js";


class MatchingService {

    async matchingResource (projectId: string){
        const project = await ProjectRepository.findById(projectId);

        if (!project) {
            throw new Error("Project not found");
        }

        const matches = [];

        for(const task of project.tasks){
            const resources = await ResourceRepository.findBySkill(task.requiredSkill);

            const available = resources.filter(resource => resource.availability.some(availability => {
                const start = new Date(availability.from);
                const end = new Date(availability.to);
                const taskStart = new Date(task.from);
                const taskEnd = new Date(task.to);
                return start <= taskEnd && taskStart <= end;
            }));
            matches.push({
                taskName: task.name,
                requireSkill: task.requiredSkill,
                startDate: task.from,
                endDate: task.to,
                matchedResources: available.map(resource => ({
                    id: resource.id,
                    name: resource.name,
                }))
            });
        }
        return {
            projectId: project.id,
            projectName: project.name,
            tasks: matches
        };
    }
}

export default new MatchingService();