

import { CheckServices } from "../domain/use-cases/checks/check-services";
import { CheckServicesMultiple } from "../domain/use-cases/checks/check-services-multiple";
import { SendEmailLogs } from "../domain/use-cases/logs/email/send-email-log";
import { FileSystemDataSource } from "../infrastructure/datasources/file-system.datasource";
import { MongoLogDataSource } from "../infrastructure/datasources/mongo-log.datasource";
import { PostgresLogDatasource } from "../infrastructure/datasources/postgres-log.datasource";
import { LogRepositoryImpl } from "../infrastructure/repositories/log.repository.impl";
import { CronServices } from "./cron/cron-services";
import { EmailService } from "./email/email.service";





const fsLogRepository = new LogRepositoryImpl(
   new FileSystemDataSource()
);

const mongoLogRepository = new LogRepositoryImpl(
    new MongoLogDataSource()
);

const postgresLogRepository = new LogRepositoryImpl(
    new PostgresLogDatasource()
);

const emailService = new EmailService();


export class Server{

    public static async start(){
        console.log("Server started");

        //todo: mandar email
       /* new SendEmailLogs(
            emailService,
            fileSystemLogRepository
        ).execute(
            ["estrada.rj@outlook.com"]
        )*/


      /* await emailService.sendEmailWithFileSystemLogs(
           
       );*/
/*
        const result = await emailService.sendMail({
            to: "@outlook.com",
            subject: "Test email",
            htmlBody: "<h1>This is a test email</h1><p>Sent from the server</p>"
        })

        console.log('Resultado',result)*/

   
       CronServices.createJob(
              "*/5 * * * * *",
              () => {
                  new CheckServicesMultiple(
                      [mongoLogRepository,postgresLogRepository],
                    () => console.log("Service is up"),
                     (error) => console.error("Service is down:", error)
                  ).execute('https://google.com')

                //new CheckServices().execute('http://localhost:3000')

             }
          );
        
        }

}