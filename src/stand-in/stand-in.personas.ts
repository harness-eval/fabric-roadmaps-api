export type StandInPersona = {
  id: string;
  email: string;
  givenName: string;
  familyName: string | null;
  outsideFabric: boolean;
};

export const STAND_IN_PERSONAS: StandInPersona[] = [
  {
    id: 'fabric-ada',
    email: 'ada.lovelace@fabric.example',
    givenName: 'Ada',
    familyName: 'Lovelace',
    outsideFabric: false,
  },
  {
    id: 'no-last-name',
    email: 'singleton@fabric.example',
    givenName: 'Singleton',
    familyName: null,
    outsideFabric: false,
  },
  {
    id: 'outside-fabric',
    email: 'guest@outside.example',
    givenName: 'Guest',
    familyName: 'Visitor',
    outsideFabric: true,
  },
];

export type StandInOutcome = 'success' | 'cancel' | 'fail';

export function resolveStandInOutcome(
  outcome: string | undefined,
): StandInOutcome {
  if (outcome === 'cancel' || outcome === 'fail') {
    return outcome;
  }
  return 'success';
}
