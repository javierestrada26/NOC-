import { CheckServices } from "../domain/use-cases/checks/check-services";
import { CronServices } from "./cron/cron-services";


export class Server{

    public static start(){
        console.log("Server started");

        CronServices.createJob(
            "*/5 * * * * *",
            () => {
                new CheckServices(
                    () => console.log("Service is up"),
                    (error) => console.error("Service is down:", error)
                ).execute('https://google.com')

                //new CheckServices().execute('http://localhost:3000')

            }
        );
        }

}