import { describe, expect, it } from 'vitest';
import { submitEnquiry, validateEnquiry } from '@/services/enquiriesService';

describe('enquiriesService', () => {
  it('rejects empty or invalid enquiry fields', () => {
    const result = validateEnquiry({
      fullName: '',
      email: 'not-an-email',
      phone: '123',
      message: 'hi',
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toEqual({
      fullName: 'required_name',
      email: 'invalid_email',
      phone: 'required_phone',
      message: 'required_message',
    });
  });

  it('accepts valid enquiry and returns a persisted record shape', async () => {
    const response = await submitEnquiry({
      fullName: 'Ahmed Hassan',
      email: 'ahmed@farm.eg',
      phone: '+201001234567',
      company: 'Delta Greenhouses',
      region: 'Beheira',
      varietySlug: 'melissa',
      varietyName: 'MELISSA',
      message: 'Interested in 50 packs of Melissa winter cucumber for October.',
      locale: 'en',
    });

    expect(response.ok).toBe(true);
    expect(response.record?.id).toMatch(/^ENQ-/);
    expect(response.record?.status).toBe('pending-sync');
    expect(response.record?.varietySlug).toBe('melissa');
  });
});
