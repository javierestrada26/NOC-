import { LogEntity, LogSeverityLevel } from "../../entities/log.entity";
import { LogRepository } from "../../repository/log.repository";



interface CheckServiceMultiple {
    execute(url:string): Promise<boolean>;
}

type SuccessCallback = (() => void | undefined);
type ErrorCallback = ( (error: string) => void | undefined);

export class CheckServicesMultiple implements CheckServiceMultiple {

    constructor(
        private readonly logRepository: LogRepository[],
        private readonly successCallback: SuccessCallback,
        private readonly errorCallback: ErrorCallback

    ) {}

    private callLogs (log: LogEntity) {
        this.logRepository.forEach( logRepository =>{
            logRepository.saveLog(log);
        })
    }


    public async execute(url: string): Promise<boolean> {

        try {

            const req =  await fetch(url);
            if (!req.ok) {
                throw new Error(`Failed to fetch ${url}`);
            }
            const log = new LogEntity({

                message: `Service ${url} working`,
                level: LogSeverityLevel.low,
                origin: 'check-services.ts',
                });
            this.callLogs(log);
            this.successCallback &&this.successCallback();

            return true;
            
        } catch (error) {
            const errorMessage = `${url} is not ok. ${error}`
            const log = new LogEntity({
                message: errorMessage,
                level: LogSeverityLevel.high,
                origin: 'check-services.ts'
            });
            this.callLogs(log);
            this.errorCallback && this.errorCallback(errorMessage);
            return false;
        }

    }
   
}