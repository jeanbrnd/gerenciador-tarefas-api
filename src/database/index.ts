import taskService from "./services/task.service.js";
import teamService from "./services/team.service.js";
import userService from "./services/user.service.js";


const db = { 
  task: taskService,
  team: teamService,
  user: userService
};

export default db;