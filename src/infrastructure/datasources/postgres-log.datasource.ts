

import { prisma } from "../../data/postgres";
import { LogDataSource } from "../../domain/datasources/log.datasource";
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";
import { SeverityLevel } from "../../generated/prisma/enums";


const severityEnum ={
    low: SeverityLevel.LOW,
    medium: SeverityLevel.MEDIUM,
    high: SeverityLevel.HIGH
}

export class PostgresLogDatasource implements LogDataSource {



    async saveLog(log: LogEntity): Promise<void> {

        const level = severityEnum[log.level]
        const newLog = await prisma.logModel.create({
            data:{
                ...log,
                level: level
            }
        });

        console.log('Postgres saved')
    }
    async getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]> {
        const level = severityEnum[severityLevel]

        const dbLogs =  await prisma.logModel.findMany({
            where:{level}
        });

        return dbLogs.map(LogEntity.fromObject);
    }

}