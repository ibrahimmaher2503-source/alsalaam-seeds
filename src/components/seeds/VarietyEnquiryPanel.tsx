'use client';

import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { getAllVarieties } from '@/services/seedsService';
import { submitEnquiry } from '@/services/enquiriesService';

interface VarietyEnquiryPanelProps {
  defaultVarietySlug?: string;
  defaultVarietyName?: string;
  showVarietySelector?: boolean;
  compactHeader?: boolean;
}

export function VarietyEnquiryPanel({
  defaultVarietySlug = '',
  defaultVarietyName = '',
  showVarietySelector = false,
  compactHeader = false,
}: VarietyEnquiryPanelProps) {
  const { locale, t } = useLanguage();
  const varieties = getAllVarieties();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [region, setRegion] = useState('');
  const [varietySlug, setVarietySlug] = useState(defaultVarietySlug);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});

    const selected = varieties.find((v) => v.slug === varietySlug);
    const result = await submitEnquiry({
      fullName,
      email,
      phone,
      company,
      region,
      varietySlug: varietySlug || undefined,
      varietyName: selected?.name || defaultVarietyName || undefined,
      message,
      locale,
    });

    setSubmitting(false);
    if (!result.ok) {
      setErrors(result.errors ?? {});
      return;
    }

    setSubmittedRef(result.record?.id ?? 'ENQ-RECEIVED');
    setFullName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setRegion('');
    setMessage('');
  }

  function renderError(field: string) {
    const code = errors[field];
    if (!code) return null;
    const errorMap = t.form.errors as Record<string, string>;
    return (
      <p className="mt-1 text-[12.5px] text-[#B42318]">
        {errorMap[code] ?? code}
      </p>
    );
  }

  if (submittedRef) {
    return (
      <div className="rounded-[10px] border border-[#CFE0D2] bg-white p-7 text-center shadow-xs">
        <div className="w-12 h-12 rounded-full bg-[#EAF4EC] text-[#2E7D32] mx-auto flex items-center justify-center mb-3">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-serif text-[24px] font-medium text-[#112A1B]">
          {t.form.successTitle}
        </h3>
        <p className="mt-2 text-[15px] text-[#425248] max-w-[440px] mx-auto">
          {t.form.successBody}
        </p>
        <p className="mt-3 text-[13px] font-semibold text-[#10321E] bg-[#EFECE3] inline-block px-3.5 py-1.5 rounded-md">
          {t.form.referenceCode}: {submittedRef}
        </p>
        <div className="mt-5">
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="text-[14px] font-semibold text-[#47883B] hover:text-[#10321E] underline underline-offset-2 cursor-pointer"
          >
            {t.form.sendAnother}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[10px] border border-[#E2DFD5] bg-white p-6 sm:p-8 shadow-xs"
    >
      {!compactHeader && (
        <div className="mb-6">
          <h3 className="font-serif text-[24px] font-medium text-[#112A1B]">
            {t.detail.enquiryTitle}
          </h3>
          <p className="mt-1 text-[14.5px] text-[#55645B]">
            {t.detail.enquirySubtitle}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[13.5px] font-semibold text-[#112A1B] mb-1.5">
            {t.form.fullName} *
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-[6px] border border-[#D9D5C9] bg-[#FAF9F5] px-3.5 py-2.5 text-[14.5px] text-[#112A1B] focus:outline-none focus:border-[#47883B] focus:bg-white"
          />
          {renderError('fullName')}
        </div>

        <div>
          <label className="block text-[13.5px] font-semibold text-[#112A1B] mb-1.5">
            {t.form.email} *
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-[6px] border border-[#D9D5C9] bg-[#FAF9F5] px-3.5 py-2.5 text-[14.5px] text-[#112A1B] focus:outline-none focus:border-[#47883B] focus:bg-white"
          />
          {renderError('email')}
        </div>

        <div>
          <label className="block text-[13.5px] font-semibold text-[#112A1B] mb-1.5">
            {t.form.phone} *
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            dir="ltr"
            className="w-full rounded-[6px] border border-[#D9D5C9] bg-[#FAF9F5] px-3.5 py-2.5 text-[14.5px] text-[#112A1B] focus:outline-none focus:border-[#47883B] focus:bg-white"
          />
          {renderError('phone')}
        </div>

        <div>
          <label className="block text-[13.5px] font-semibold text-[#112A1B] mb-1.5">
            {t.form.company}
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full rounded-[6px] border border-[#D9D5C9] bg-[#FAF9F5] px-3.5 py-2.5 text-[14.5px] text-[#112A1B] focus:outline-none focus:border-[#47883B] focus:bg-white"
          />
        </div>

        <div>
          <label className="block text-[13.5px] font-semibold text-[#112A1B] mb-1.5">
            {t.form.region}
          </label>
          <input
            type="text"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="w-full rounded-[6px] border border-[#D9D5C9] bg-[#FAF9F5] px-3.5 py-2.5 text-[14.5px] text-[#112A1B] focus:outline-none focus:border-[#47883B] focus:bg-white"
          />
        </div>

        {showVarietySelector ? (
          <div>
            <label className="block text-[13.5px] font-semibold text-[#112A1B] mb-1.5">
              {t.form.variety}
            </label>
            <select
              value={varietySlug}
              onChange={(e) => setVarietySlug(e.target.value)}
              className="w-full rounded-[6px] border border-[#D9D5C9] bg-[#FAF9F5] px-3.5 py-2.5 text-[14.5px] text-[#112A1B] focus:outline-none focus:border-[#47883B] focus:bg-white"
            >
              <option value="">{t.form.selectVariety}</option>
              {varieties.map((v) => (
                <option key={v.slug} value={v.slug}>
                  {v.name} — {v.categoryLabel[locale]}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div>
            <label className="block text-[13.5px] font-semibold text-[#112A1B] mb-1.5">
              {t.form.variety}
            </label>
            <input
              type="text"
              readOnly
              value={defaultVarietyName}
              className="w-full rounded-[6px] border border-[#E5E2D7] bg-[#EFECE3] px-3.5 py-2.5 text-[14.5px] font-semibold text-[#10321E]"
            />
          </div>
        )}
      </div>

      <div className="mt-4">
        <label className="block text-[13.5px] font-semibold text-[#112A1B] mb-1.5">
          {t.form.message} *
        </label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t.form.messagePlaceholder}
          className="w-full rounded-[6px] border border-[#D9D5C9] bg-[#FAF9F5] px-3.5 py-2.5 text-[14.5px] text-[#112A1B] focus:outline-none focus:border-[#47883B] focus:bg-white"
        />
        {renderError('message')}
      </div>

      <div className="mt-6">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-[6px] bg-[#DFC178] hover:bg-[#D2B060] disabled:opacity-60 text-[#10321E] font-semibold text-[15px] px-7 py-3 transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>{submitting ? t.form.submitting : t.form.submit}</span>
        </button>
      </div>
    </form>
  );
}
