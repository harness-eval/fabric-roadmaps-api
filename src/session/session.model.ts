export type SessionRecord = {
  id: string;
  personId: string;
  createdAt: Date;
  expiresAt: Date;
};

export function createSessionRecord(input: SessionRecord): SessionRecord {
  if (!input.personId) {
    throw new Error('Session requires personId');
  }
  if (input.expiresAt <= input.createdAt) {
    throw new Error('Session expiresAt must be after createdAt');
  }
  return { ...input };
}

export function isSessionValid(session: SessionRecord, now: Date = new Date()): boolean {
  return session.expiresAt > now;
}
