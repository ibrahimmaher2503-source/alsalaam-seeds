import type { EnquiryPayload, EnquiryRecord } from '@/types/seed';

const STORAGE_KEY = 'alsalam_enquiries';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEnquiry(payload: EnquiryPayload): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  if (!payload.fullName || payload.fullName.trim().length < 2) {
    errors.fullName = 'required_name';
  }
  if (!payload.email || !EMAIL_REGEX.test(payload.email.trim())) {
    errors.email = 'invalid_email';
  }
  if (!payload.phone || payload.phone.trim().length < 6) {
    errors.phone = 'required_phone';
  }
  if (!payload.message || payload.message.trim().length < 8) {
    errors.message = 'required_message';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Enquiry submission service.
 * Persists enquiries locally for now; swap implementation with `fetch('/api/enquiries', { method: 'POST', ... })`
 * once the Admin Dashboard backend is deployed.
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<{
  ok: boolean;
  record?: EnquiryRecord;
  errors?: Record<string, string>;
}> {
  const check = validateEnquiry(payload);
  if (!check.valid) {
    return { ok: false, errors: check.errors };
  }

  const record: EnquiryRecord = {
    ...payload,
    fullName: payload.fullName.trim(),
    email: payload.email.trim(),
    phone: payload.phone.trim(),
    company: payload.company?.trim() || undefined,
    region: payload.region?.trim() || undefined,
    message: payload.message.trim(),
    id: `ENQ-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: 'pending-sync',
  };

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const existingRaw = window.localStorage.getItem(STORAGE_KEY);
      const existing: EnquiryRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
      existing.unshift(record);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(existing.slice(0, 50)));
    } catch {
      // Ignore storage quota or private-browsing failures
    }
  }

  return { ok: true, record };
}
