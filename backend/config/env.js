import 'dotenv/config'
import { cleanEnv, str, port, num, bool } from "envalid";

const env = cleanEnv(process.env, {
    PORT: port({ default: 5000 }),

    CLIENT_URL: str(),
    SERVER_URL: str(),

    ACCESS_TOKEN_SECRET: str(),
    REFRESH_TOKEN_SECRET: str(),

    ACCESS_TOKEN_EXPIRES_IN: str(),
    REFRESH_TOKEN_EXPIRES_IN: str(),

    REFRESH_TOKEN_TTL_DAYS: num({ default: 7 }),

    MONGO_URI: str(),

    NGN_MARKET_API_KEY: str(),

      // Email configuration
        EMAIL_HOST: str(),
        EMAIL_PORT: port(),
        EMAIL_SECURE: bool(),
        EMAIL_USER: str(),
        EMAIL_PASSWORD: str(),
        EMAIL_FROM: str(),

    NODE_ENV: str({
        default: 'development',
        choices: ['development','production', 'test']
    })
});

export default env;