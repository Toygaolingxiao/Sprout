/**
 * Progress snapshot links (zero-backend partner sharing).
 *
 * The checked state is encoded as a bitmap and carried in the URL fragment
 * (`/ja/snapshot#s=...`). Fragments are never sent to the server, so the
 * snapshot does not appear in server logs, analytics beacons or referrers.
 * Anyone holding the link can read it — the share UI says so explicitly.
 *
 * Byte layout (base64url, no padding):
 *   [0]    format version (= 1)
 *   [1]    flags: bit0 = due date included
 *   [2..3] snapshot date, days since 2020-01-01 (uint16 BE)
 *   [4..5] due date, days since 2020-01-01 (uint16 BE, only if flag set)
 *   [..]   bitmap over SNAPSHOT_ID_REGISTRY (trailing zero bytes trimmed)
 *   [last] CRC-8 over all preceding bytes (truncation / typo detection;
 *          it is not a signature — a tampered link is just a different
 *          read-only snapshot, and import is always explicit + union-only)
 *
 * Compatibility rules:
 * - The registry is append-only. Never reorder or remove entries: bit i
 *   must keep meaning the same template id forever, or old links would
 *   silently point at different items.
 * - New templates must be appended to the registry (verify:content fails
 *   otherwise). Old links simply have no bit for them (= not done).
 * - Bits for ids that no longer exist as templates, and bits beyond the
 *   registry (links made by a newer version), are ignored on decode.
 */

export const SNAPSHOT_ID_REGISTRY: readonly string[] = [
  'prenatal_care-1', 'prenatal_care-2', 'prenatal_care-3', 'prenatal_care-4', 'prenatal_care-5',
  'prenatal_care-6', 'prenatal_care-7', 'prenatal_care-8', 'prenatal_care-9', 'prenatal_care-10',
  'prenatal_care-11', 'prenatal_care-12', 'prenatal_care-13', 'prenatal_care-14', 'prenatal_care-15',
  'prenatal_care-16', 'prenatal_care-17', 'pregnancy-1', 'pregnancy-2', 'pregnancy-3',
  'pregnancy-4', 'pregnancy-5', 'pregnancy-6', 'pregnancy-7', 'pregnancy-8',
  'pregnancy-9', 'pregnancy-10', 'pregnancy-11', 'pregnancy-12', 'pregnancy-13',
  'pregnancy-14', 'pregnancy-15', 'pregnancy-16', 'pregnancy-17', 'pregnancy-18',
  'pregnancy-19', 'pregnancy-20', 'pregnancy-21', 'pregnancy-22', 'pregnancy-23',
  'pregnancy-24', 'postpartum-1', 'postpartum-2', 'postpartum-3', 'postpartum-4',
  'postpartum-5', 'postpartum-6', 'postpartum-7', 'postpartum-8', 'postpartum-9',
  'postpartum-10', 'postpartum-11', 'postpartum-12', 'postpartum-13', 'postpartum-14',
  'postpartum-15', 'postpartum-16', 'postpartum-17', 'postpartum-18', 'childcare-1',
  'childcare-2', 'childcare-3', 'childcare-4', 'childcare-5', 'childcare-6',
  'childcare-7', 'childcare-8', 'childcare-9', 'childcare-10', 'childcare-11',
  'childcare-12', 'childcare-13', 'childcare-14', 'childcare-15', 'childcare-16',
  'childcare-17', 'childcare-18', 'childcare-19', 'childcare-20', 'childcare-21',
  'childcare-22', 'childcare-23', 'childcare-24', 'prenatal_care-18', 'pregnancy-25',
  'pregnancy-26', 'postpartum-19', 'postpartum-20', 'childcare-33', 'prenatal_care-19',
  'prenatal_care-20', 'prenatal_care-21', 'pregnancy-27', 'pregnancy-28', 'pregnancy-29',
  'postpartum-21', 'postpartum-22', 'postpartum-23', 'childcare-26', 'childcare-27',
  'prenatal_care-22', 'prenatal_care-23', 'prenatal_care-24', 'prenatal_care-25', 'prenatal_care-26',
  'prenatal_care-27', 'pregnancy-30', 'pregnancy-31', 'pregnancy-32', 'pregnancy-33',
  'pregnancy-34', 'pregnancy-35', 'pregnancy-36', 'pregnancy-37', 'pregnancy-38',
  'pregnancy-39', 'pregnancy-40', 'pregnancy-41', 'pregnancy-42', 'pregnancy-43',
  'pregnancy-44', 'pregnancy-45', 'pregnancy-46', 'pregnancy-47', 'pregnancy-48',
  'pregnancy-49', 'pregnancy-50', 'pregnancy-51', 'pregnancy-52', 'pregnancy-53',
  'postpartum-24', 'postpartum-25', 'prenatal_care-28', 'prenatal_care-29', 'childcare-28',
  'childcare-29', 'childcare-30', 'childcare-31', 'childcare-32', 'postpartum-26',
  'postpartum-27', 'postpartum-28', 'postpartum-29', 'postpartum-30', 'pregnancy-54',
  'pregnancy-55', 'pregnancy-56', 'pregnancy-57', 'pregnancy-58', 'pregnancy-59',
  'pregnancy-60', 'pregnancy-61', 'pregnancy-62', 'pregnancy-63', 'pregnancy-64',
  'pregnancy-65', 'pregnancy-66', 'pregnancy-67', 'pregnancy-68', 'pregnancy-69',
  'pregnancy-70', 'pregnancy-71', 'pregnancy-72', 'pregnancy-73', 'pregnancy-74', 'pregnancy-75',
  'pregnancy-76',
  'prenatal_care-30', 'pregnancy-77', 'pregnancy-78', 'postpartum-31', 'postpartum-32',
  'childcare-34', 'childcare-35', 'childcare-36', 'childcare-37',
  'postpartum-33', 'childcare-38', 'childcare-39', 'childcare-40', 'childcare-41',
  'husband-1', 'husband-2', 'husband-3', 'husband-4', 'husband-5', 'husband-6', 'husband-7', 'husband-8', 'husband-9', 'husband-10', 'husband-11', 'husband-12', 'husband-13', 'husband-14', 'husband-15', 'husband-16', 'husband-17', 'husband-18', 'husband-19', 'husband-20',
  'husband-21', 'husband-22', 'husband-23', 'husband-24', 'husband-25', 'husband-26',
  'husband-27', 'husband-28', 'husband-29', 'husband-30', 'husband-31', 'husband-32',
  'husband-33', 'husband-34', 'husband-35', 'husband-36', 'husband-37', 'husband-38',
  'husband-39', 'husband-40', 'husband-41', 'husband-42', 'husband-43', 'husband-44',
  'husband-45', 'husband-46', 'husband-47', 'husband-48', 'husband-49', 'husband-50',
  'husband-51', 'husband-52', 'husband-53', 'husband-54', 'husband-55', 'husband-56',
  'husband-57', 'husband-58', 'husband-59', 'husband-60', 'husband-61', 'husband-62',
  'husband-63', 'husband-64', 'husband-65', 'husband-66', 'husband-67', 'husband-68',
  'husband-69', 'husband-70', 'husband-71', 'husband-72', 'husband-73', 'husband-74', 'husband-75', 'husband-78', 'husband-76', 'husband-77', 'husband-82', 'husband-79', 'husband-80', 'husband-81',
  'husband-83', 'husband-84', 'husband-85', 'husband-86', 'husband-87', 'husband-88', 'husband-89', 'husband-90', 'husband-91', 'husband-92', 'husband-93', 'husband-94', 'husband-95', 'husband-96', 'husband-97', 'husband-98', 'husband-99',
];

const REGISTRY_INDEX = new Map(SNAPSHOT_ID_REGISTRY.map((id, i) => [id, i]));

const EPOCH_UTC = Date.UTC(2020, 0, 1);
const DAY_MS = 86_400_000;
/** Sanity bounds for decoded dates (rejects garbage / hostile payloads). */
const MAX_DAY_OFFSET = 365 * 80; // year 2100
const MAX_ENCODED_LENGTH = 512;

export interface SnapshotData {
  /** Template ids marked done (registry order, may include since-removed ids). */
  completedIds: string[];
  /** YYYY-MM-DD the snapshot was created. */
  snapshotDate: string;
  /** YYYY-MM-DD, only when the sharer opted in. */
  dueDate: string | null;
  /** Set bits that map to no known registry id (newer-version links). */
  unknownCount: number;
}

export type SnapshotDecodeResult =
  | { ok: true; data: SnapshotData }
  | { ok: false; reason: 'empty' | 'malformed' | 'unsupported-version' };

function crc8(bytes: Uint8Array): number {
  let crc = 0;
  for (const byte of bytes) {
    crc ^= byte;
    for (let i = 0; i < 8; i += 1) {
      crc = crc & 0x80 ? ((crc << 1) ^ 0x07) & 0xff : (crc << 1) & 0xff;
    }
  }
  return crc;
}

function dateToDayOffset(dateStr: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!m) return null;
  const utc = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const offset = Math.round((utc - EPOCH_UTC) / DAY_MS);
  return offset >= 0 && offset <= MAX_DAY_OFFSET ? offset : null;
}

function dayOffsetToDate(offset: number): string {
  const d = new Date(EPOCH_UTC + offset * DAY_MS);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

function base64UrlToBytes(text: string): Uint8Array | null {
  if (!/^[A-Za-z0-9_-]+$/.test(text) || text.length % 4 === 1) return null;
  try {
    const base64 = text.replaceAll('-', '+').replaceAll('_', '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(padded);
    return Uint8Array.from(binary, (c) => c.charCodeAt(0));
  } catch {
    return null;
  }
}

/**
 * Encode the checked ids. Ids not in the registry (e.g. kept from an old
 * JSON import) cannot be represented and are skipped — the share UI counts
 * progress over current templates only, so nothing visible is lost.
 * Returns null if the dates are out of the encodable range.
 */
export function encodeSnapshot(input: {
  completedIds: Iterable<string>;
  snapshotDate: string;
  dueDate: string | null;
}): string | null {
  const snapshotOffset = dateToDayOffset(input.snapshotDate);
  if (snapshotOffset === null) return null;
  const dueOffset = input.dueDate ? dateToDayOffset(input.dueDate) : null;
  if (input.dueDate && dueOffset === null) return null;

  const bitmap = new Uint8Array(Math.ceil(SNAPSHOT_ID_REGISTRY.length / 8));
  for (const id of input.completedIds) {
    const index = REGISTRY_INDEX.get(id);
    if (index !== undefined) bitmap[index >> 3] |= 1 << (index & 7);
  }
  let bitmapLength = bitmap.length;
  while (bitmapLength > 0 && bitmap[bitmapLength - 1] === 0) bitmapLength -= 1;

  const headerLength = dueOffset === null ? 4 : 6;
  const bytes = new Uint8Array(headerLength + bitmapLength + 1);
  bytes[0] = 1;
  bytes[1] = dueOffset === null ? 0 : 1;
  bytes[2] = snapshotOffset >> 8;
  bytes[3] = snapshotOffset & 0xff;
  if (dueOffset !== null) {
    bytes[4] = dueOffset >> 8;
    bytes[5] = dueOffset & 0xff;
  }
  bytes.set(bitmap.subarray(0, bitmapLength), headerLength);
  bytes[bytes.length - 1] = crc8(bytes.subarray(0, bytes.length - 1));
  return bytesToBase64Url(bytes);
}

export function decodeSnapshot(encoded: string): SnapshotDecodeResult {
  if (!encoded) return { ok: false, reason: 'empty' };
  if (encoded.length > MAX_ENCODED_LENGTH) return { ok: false, reason: 'malformed' };
  const bytes = base64UrlToBytes(encoded);
  if (!bytes || bytes.length < 5) return { ok: false, reason: 'malformed' };
  if (bytes[0] !== 1) return { ok: false, reason: 'unsupported-version' };
  if (crc8(bytes.subarray(0, bytes.length - 1)) !== bytes[bytes.length - 1]) {
    return { ok: false, reason: 'malformed' };
  }
  const hasDueDate = (bytes[1] & 1) === 1;
  const headerLength = hasDueDate ? 6 : 4;
  if (bytes.length < headerLength + 1) return { ok: false, reason: 'malformed' };

  const snapshotOffset = (bytes[2] << 8) | bytes[3];
  if (snapshotOffset > MAX_DAY_OFFSET) return { ok: false, reason: 'malformed' };
  let dueDate: string | null = null;
  if (hasDueDate) {
    const dueOffset = (bytes[4] << 8) | bytes[5];
    if (dueOffset > MAX_DAY_OFFSET) return { ok: false, reason: 'malformed' };
    dueDate = dayOffsetToDate(dueOffset);
  }

  const completedIds: string[] = [];
  let unknownCount = 0;
  const bitmap = bytes.subarray(headerLength, bytes.length - 1);
  for (let byteIndex = 0; byteIndex < bitmap.length; byteIndex += 1) {
    for (let bit = 0; bit < 8; bit += 1) {
      if ((bitmap[byteIndex] & (1 << bit)) === 0) continue;
      const id = SNAPSHOT_ID_REGISTRY[byteIndex * 8 + bit];
      if (id) completedIds.push(id);
      else unknownCount += 1;
    }
  }

  return {
    ok: true,
    data: {
      completedIds,
      snapshotDate: dayOffsetToDate(snapshotOffset),
      dueDate,
      unknownCount,
    },
  };
}
