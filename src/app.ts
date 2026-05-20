



import { envs } from "./config/plugins/envs.plugin";
import { MongoDatabase } from "./data/mongo";
import { prisma } from "./data/postgres/prisma";
import { Server } from "./presentation/server";


(async() => {
    main();
})();


async function main(){
    await MongoDatabase.connect({
        mongoUrl: envs.MONGO_URL,
        dbName: envs.MONGO_DB_NAME,
    });

    
    const newLog = await prisma.logModel.create({
        data:{
            level:'HIGH',
            message:'Hola mundo, test desde app.ts',
            origin:'app.ts'
        }
    });

    const logs  =  await prisma.logModel.findMany();

    //console.log({logs})




};


    Server.start()
    // console.log(envs.PORT)
    // console.log(envs.MAILER_EMAIL)
    // console.log(envs.MAILER_SECRET_KEY)

// para crear un nuevo registro en la base de datos, se puede usar el siguiente código:
/**
 *     const newLog= await LogModel.create({
        message: "Hola mundo, test desdes app.ts",
        origin: "app.ts",
        level: 'low'
    });

    await newLog.save();

    console.log(newLog);
 */

    // para consultar los registros de la base de datos, se puede usar el siguiente código:
    //const logs = await LogModel.find();
    //console.log(logs);