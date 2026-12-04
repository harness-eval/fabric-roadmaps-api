import { assertStandInAllowed, StandInConfigError } from './stand-in.validator';

describe('assertStandInAllowed', () => {
  it('fails validation when production and stand-in enabled', () => {
    expect(() =>
      assertStandInAllowed({ nodeEnv: 'production', standInIdpEnabled: true }),
    ).toThrow(StandInConfigError);
  });

  it('allows stand-in outside production', () => {
    expect(() =>
      assertStandInAllowed({ nodeEnv: 'development', standInIdpEnabled: true }),
    ).not.toThrow();
  });

  it('allows production when stand-in disabled', () => {
    expect(() =>
      assertStandInAllowed({ nodeEnv: 'production', standInIdpEnabled: false }),
    ).not.toThrow();
  });
});
