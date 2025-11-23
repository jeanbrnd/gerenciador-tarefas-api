import { Prisma } from "#prisma/client";
import prisma from "../prisma.js";

class TaskService { 

    public async create(args: Prisma.TaskCreateArgs) { 
        const task = await prisma.task.create(args);
        return task;
    };

};

export default new TaskService();