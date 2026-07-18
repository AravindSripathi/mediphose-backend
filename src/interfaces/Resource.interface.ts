export interface Availablity {
    from: Date;
    to: Date;
}

export interface Resource {
    id: string;
    name: string;
    skills: string[];
    availability: Availablity[];
    createdAt: Date;
    updatedAt: Date;
}
