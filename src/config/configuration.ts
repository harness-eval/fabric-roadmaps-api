export type AppConfig = {
  nodeEnv: string;
  port: number;
  databaseUrl: string;
  standInIdpEnabled: boolean;
  webBaseUrl: string;
  apiBaseUrl: string;
  sessionSecret: string;
  sessionTtlHours: number;
};

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  return {
    nodeEnv: env.NODE_ENV ?? 'development',
    port: Number(env.PORT ?? 3001),
    databaseUrl: env.DATABASE_URL ?? '',
    standInIdpEnabled: (env.STAND_IN_IDP_ENABLED ?? 'false').toLowerCase() === 'true',
    webBaseUrl: env.WEB_BASE_URL ?? 'http://localhost:3000',
    apiBaseUrl: env.API_BASE_URL ?? 'http://localhost:3001',
    sessionSecret: env.SESSION_SECRET ?? '',
    sessionTtlHours: Number(env.SESSION_TTL_HOURS ?? 24),
  };
}
