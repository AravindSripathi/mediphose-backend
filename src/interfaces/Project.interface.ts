export interface Task {
    name: string;
    requiredSkill: string;
    from: Date;
    to: Date;
}

export interface Project {
    id: string;
    name: string;
    tasks: Task[];
    createdAt: Date;
    updatedAt: Date;
}
