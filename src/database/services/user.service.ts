import { Prisma } from "#prisma/client";
import prisma from "../prisma.js";

class UserService { 

  public async get(args: Prisma.UserFindUniqueArgs) { 
     const user = await prisma.user.findUnique(args);
     return user;
  };

  public async create(args: Prisma.UserCreateArgs) { 
    const user = await prisma.user.create(args);
    return user;
  };
 
  public async update(args: Prisma.UserUpdateArgs) { 
    const user = await prisma.user.update(args);
    return user;
  };
  
};

export default new UserService();