export type PersonRecord = {
  id: string;
  email: string;
  givenName: string;
  familyName: string | null;
  createdAt: Date;
};

export type IdPClaims = {
  email: string;
  givenName: string;
  familyName?: string | null;
};

/** Domain rules mirroring the Prisma Person model (FR3.1). */
export function assertPersonEmailUnique(
  existingEmails: string[],
  candidateEmail: string,
): void {
  if (existingEmails.includes(candidateEmail.toLowerCase())) {
    throw new Error(`Person email already exists: ${candidateEmail}`);
  }
}

export function createPersonFromClaims(
  id: string,
  claims: IdPClaims,
  createdAt: Date = new Date(),
): PersonRecord {
  if (!claims.email?.trim()) {
    throw new Error('Person email is required');
  }
  if (!claims.givenName?.trim()) {
    throw new Error('Person givenName is required');
  }
  return {
    id,
    email: claims.email.trim().toLowerCase(),
    givenName: claims.givenName.trim(),
    familyName: claims.familyName?.trim() ? claims.familyName.trim() : null,
    createdAt,
  };
}
