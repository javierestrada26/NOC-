import 'dotenv/config';
import * as env from 'env-var';


export const envs = {
    PORT: env.get('PORT').required().asPortNumber(),
    // Opcionales: solo se validan al enviar correo (EmailService)
    MAILER_SERVICE: env.get('MAILER_SERVICE').asString(),
    MAILER_EMAIL: env.get('MAILER_EMAIL').asString(),
    MAILER_SECRET_KEY: env.get('MAILER_SECRET_KEY').asString(),
    

    //mongodb
    MONGO_URL: env.get('MONGO_URL').required().asString(),
    MONGO_DB_NAME: env.get('MONGO_DB_NAME').required().asString(),
    MONGO_USER: env.get('MONGO_USER').required().asString(),
    MONGO_PASS: env.get('MONGO_PASS').required().asString(),

    // postgres / prisma
    POSTGRES_USER: env.get('POSTGRES_USER').required().asString(),
    POSTGRES_PASSWORD: env.get('POSTGRES_PASSWORD').required().asString(),
    POSTGRES_DB: env.get('POSTGRES_DB').required().asString(),
    DATABASE_URL: env.get('DATABASE_URL').required().asString(),
}
