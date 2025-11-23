import { Prisma } from "#prisma/client";
import prisma from "../prisma.js";

class TeamService { 

  public async create(args: Prisma.TeamCreateArgs) { 
     const team = await prisma.team.create(args);
     return team;
  };

};

export default new TeamService();