import env from "#env";
import chalk from "chalk";
import express from "express";


const app = express();



app.listen(env.PORT ?? 3000, () => { 
    console.log(chalk.green(`Http server listen as port ${env.PORT ?? 3000}`));
});
