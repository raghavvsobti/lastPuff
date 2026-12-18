/**
 * WhatsApp community join requests. Until the groups have invite links, a request is
 * saved on the phone only (the app's database), ready for the team's CRM later.
 * Nothing is sent. See docs/COMMUNITY.md.
 */

export type GroupType = 'everyone' | 'women' | 'men';
export const GROUP_TYPES: readonly GroupType[] = ['everyone', 'women', 'men'];

export interface CommunityRequest {
  /** Stable id, so a later sync to the CRM never adds the same person twice. */
  id: string;
  name: string;
  /** E.164, e.g. +971501234567. */
  phone: string;
  groupType: GroupType;
  requestedAt: number;
  /** 'saved' on the phone only. A later sync sets 'sent' after asking the person once more. */
  status: 'saved' | 'sent';
  /** Bump when the record shape changes, so the CRM import knows what it reads. */
  v: 1;
}

/**
 * A WhatsApp number in international form, or null. Accepts spaces, dashes, dots and
 * brackets, and 00 in place of +. E.164 allows 8 to 15 digits after the +, never a
 * leading 0.
 */
export function normalizePhone(input: string): string | null {
  const trimmed = input.trim();
  const plus = trimmed.startsWith('+') ? trimmed.slice(1) : trimmed.startsWith('00') ? trimmed.slice(2) : null;
  if (plus === null) return null;
  if (/[^\d\s\-.()]/.test(plus)) return null;
  const digits = plus.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15 || digits.startsWith('0')) return null;
  return `+${digits}`;
}

export function cleanName(input: string): string {
  return input.replace(/\s+/g, ' ').trim().slice(0, 40);
}

/** The Community tab and the join request show only after Day 7. */
export const communityOpen = (completedAt: Partial<Record<number, number>>) => completedAt[7] !== undefined;

export function makeRequest(
  input: { name: string; phone: string; groupType: GroupType },
  now: number,
  id: string,
): CommunityRequest | null {
  const phone = normalizePhone(input.phone);
  const name = cleanName(input.name);
  if (!phone || !name) return null;
  return { id, name, phone, groupType: input.groupType, requestedAt: now, status: 'saved', v: 1 };
}
