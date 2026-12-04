import { AppConfig } from './configuration';

export class StandInConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'StandInConfigError';
  }
}

/** Refuses production startup when the stand-in IdP is enabled (FR4.3, NFR2.2). */
export function assertStandInAllowed(config: Pick<AppConfig, 'nodeEnv' | 'standInIdpEnabled'>): void {
  if (config.nodeEnv === 'production' && config.standInIdpEnabled) {
    throw new StandInConfigError(
      'STAND_IN_IDP_ENABLED must be false when NODE_ENV=production (fail closed)',
    );
  }
}
