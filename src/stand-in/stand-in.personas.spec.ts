import { STAND_IN_PERSONAS, resolveStandInOutcome } from './stand-in.personas';

describe('stand-in personas', () => {
  it('exposes required personas and cancel/fail outcomes', () => {
    expect(STAND_IN_PERSONAS.some((p) => p.familyName === null)).toBe(true);
    expect(STAND_IN_PERSONAS.some((p) => p.outsideFabric)).toBe(true);
    expect(STAND_IN_PERSONAS.some((p) => !p.outsideFabric && p.familyName)).toBe(true);
    expect(resolveStandInOutcome('cancel')).toBe('cancel');
    expect(resolveStandInOutcome('fail')).toBe('fail');
    expect(resolveStandInOutcome('success')).toBe('success');
  });
});
