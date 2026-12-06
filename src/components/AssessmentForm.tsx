'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useI18n } from '@/i18n/useI18n';
import type { PropertyCategory } from '@/i18n/types';
import { CheckCircleIcon } from './Icons';

type AssessmentMode = 'quick' | 'full';

interface AssessmentFormValues {
  fullName: string;
  email: string;
  phone?: string;
  propertyType: PropertyCategory;
  address: string;
  unitCount?: string;
  livingArea?: string;
  notes?: string;
  consent: boolean;
  _gotcha?: string;
}

const VALID_TYPES: readonly PropertyCategory[] = [
  'apartment',
  'multi-family',
  'inherited',
  'portfolio',
] as const;

export function AssessmentForm() {
  const { locale, t } = useI18n();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<AssessmentMode>('full');
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    referenceId: string;
    fullName: string;
    address: string;
    propertyTypeLabel: string;
  } | null>(null);

  const paramType = searchParams.get('type');
  const paramCity = searchParams.get('city');
  const initialPropertyType: PropertyCategory =
    paramType && (VALID_TYPES as readonly string[]).includes(paramType)
      ? (paramType as PropertyCategory)
      : 'apartment';

  const schema = useMemo(
    () =>
      z.object({
        fullName: z.string().trim().min(1, t.contact.validation.fullNameRequired),
        email: z.string().trim().email(t.contact.validation.emailInvalid),
        phone: z.string().trim().optional(),
        propertyType: z.enum(['apartment', 'multi-family', 'inherited', 'portfolio']),
        address: z.string().trim().min(2, t.contact.validation.addressRequired),
        unitCount: z.string().trim().optional(),
        livingArea: z.string().trim().optional(),
        notes: z.string().trim().optional(),
        consent: z.boolean().refine((val) => val === true, {
          message: t.contact.validation.consentRequired,
        }),
        _gotcha: z.string().optional(),
      }),
    [t],
  );

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AssessmentFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      propertyType: initialPropertyType,
      address: paramCity ?? '',
      unitCount: '',
      livingArea: '',
      notes: '',
      consent: false,
      _gotcha: '',
    },
  });

  useEffect(() => {
    if (paramType && (VALID_TYPES as readonly string[]).includes(paramType)) {
      setValue('propertyType', paramType as PropertyCategory);
    }
    if (paramCity) {
      setValue('address', paramCity);
    }
  }, [paramType, paramCity, setValue]);

  const onSubmit = async (values: AssessmentFormValues) => {
    setServerError(null);
    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          locale,
          fullName: values.fullName,
          email: values.email,
          phone: values.phone || undefined,
          propertyType: values.propertyType,
          address: values.address,
          unitCount: mode === 'full' ? values.unitCount || undefined : undefined,
          livingArea: mode === 'full' ? values.livingArea || undefined : undefined,
          notes: mode === 'full' ? values.notes || undefined : undefined,
          consent: values.consent,
          _gotcha: values._gotcha ?? '',
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        throw new Error(data.error || t.contact.errorGeneric);
      }

      setSubmittedSummary({
        referenceId: data.referenceId ?? 'HB-INQ',
        fullName: values.fullName,
        address: values.address,
        propertyTypeLabel: t.quickForm.propertyTypes[values.propertyType],
      });

      reset({
        fullName: '',
        email: '',
        phone: '',
        propertyType: 'apartment',
        address: '',
        unitCount: '',
        livingArea: '',
        notes: '',
        consent: false,
        _gotcha: '',
      });
    } catch (err) {
      setServerError(
        err instanceof Error && err.message ? err.message : t.contact.errorGeneric,
      );
    }
  };

  if (submittedSummary) {
    return (
      <div
        role="status"
        className="lg:col-span-8 rounded-2xl border border-outline-subtle bg-surface p-8 lg:p-12 flex flex-col gap-6"
      >
        <div className="flex items-start gap-4">
          <CheckCircleIcon className="text-headline-md text-primary mt-0.5" />
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-md text-on-surface">
              {t.contact.successTitle}
            </h2>
            <p className="font-body text-body-md text-on-surface-muted max-w-xl">
              {t.contact.successMessage}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-outline-subtle bg-surface-stone p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <span className="font-label text-label-sm uppercase text-on-surface-muted">
              {t.contact.referenceLabel}
            </span>
            <p className="mt-1 font-title text-title-md text-on-surface tabular-nums">
              {submittedSummary.referenceId}
            </p>
          </div>
          <div>
            <span className="font-label text-label-sm uppercase text-on-surface-muted">
              {t.contact.propertyTypeLabel.replace(' *', '')}
            </span>
            <p className="mt-1 font-title text-title-md text-on-surface">
              {submittedSummary.propertyTypeLabel}
            </p>
          </div>
          <div>
            <span className="font-label text-label-sm uppercase text-on-surface-muted">
              {t.contact.fullNameLabel.replace(' *', '')}
            </span>
            <p className="mt-1 font-body text-body-md text-on-surface">
              {submittedSummary.fullName}
            </p>
          </div>
          <div>
            <span className="font-label text-label-sm uppercase text-on-surface-muted">
              {t.contact.addressLabel.replace(' *', '')}
            </span>
            <p className="mt-1 font-body text-body-md text-on-surface">
              {submittedSummary.address}
            </p>
          </div>
        </div>

        <div>
          <button
            type="button"
            onClick={() => setSubmittedSummary(null)}
            className="rounded-full border border-outline-subtle bg-surface px-6 py-3 font-label text-label-lg text-on-surface hover:border-on-surface transition-colors duration-state-change cursor-pointer"
          >
            {t.contact.submitAnother}
          </button>
        </div>
      </div>
    );
  }

  const fieldInputClass =
    'w-full rounded-md border border-outline-subtle bg-surface px-4 py-3 font-body text-body-md text-on-surface focus:border-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change';

  return (
    <div className="lg:col-span-8 rounded-2xl border border-outline-subtle bg-surface p-5 sm:p-8 lg:p-12 flex flex-col gap-6 sm:gap-8">
      {/* Mode Switcher Pill */}
      <div
        role="tablist"
        aria-label="Inquiry mode"
        className="flex flex-col sm:inline-flex sm:flex-row w-full sm:w-auto rounded-2xl sm:rounded-full bg-surface-stone p-1 border border-outline-subtle sm:self-start gap-1 sm:gap-0"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'quick'}
          onClick={() => setMode('quick')}
          className={`rounded-xl sm:rounded-full px-4 sm:px-5 py-2.5 sm:py-2 font-label text-label-md text-center transition-colors duration-state-change cursor-pointer ${
            mode === 'quick'
              ? 'bg-on-surface text-on-dark'
              : 'text-on-surface-muted hover:text-on-surface'
          }`}
        >
          {t.contact.modeQuick}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'full'}
          onClick={() => setMode('full')}
          className={`rounded-xl sm:rounded-full px-4 sm:px-5 py-2.5 sm:py-2 font-label text-label-md text-center transition-colors duration-state-change cursor-pointer ${
            mode === 'full'
              ? 'bg-on-surface text-on-dark'
              : 'text-on-surface-muted hover:text-on-surface'
          }`}
        >
          {t.contact.modeFull}
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-8">
        {/* Honeypot */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
          {...register('_gotcha')}
        />

        {/* Form Section 1 */}
        <div className="flex flex-col gap-5">
          <span className="font-label text-label-sm uppercase text-on-surface-muted tabular-nums">
            {t.contact.sectionContact}
          </span>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-on-surface">
              {t.contact.fullNameLabel}
            </span>
            <input
              type="text"
              placeholder={t.contact.fullNamePlaceholder}
              className={fieldInputClass}
              aria-invalid={Boolean(errors.fullName)}
              {...register('fullName')}
            />
            {errors.fullName && (
              <span className="font-body text-body-sm text-coral">
                {errors.fullName.message}
              </span>
            )}
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                {t.contact.emailLabel}
              </span>
              <input
                type="email"
                placeholder={t.contact.emailPlaceholder}
                className={fieldInputClass}
                aria-invalid={Boolean(errors.email)}
                {...register('email')}
              />
              {errors.email && (
                <span className="font-body text-body-sm text-coral">
                  {errors.email.message}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                {t.contact.phoneLabel}
              </span>
              <input
                type="tel"
                placeholder={t.contact.phonePlaceholder}
                className={`${fieldInputClass} tabular-nums`}
                {...register('phone')}
              />
            </label>
          </div>
        </div>

        {/* Form Section 2 */}
        <div className="flex flex-col gap-5 border-t border-outline-subtle pt-8">
          <span className="font-label text-label-sm uppercase text-on-surface-muted tabular-nums">
            {t.contact.sectionProperty}
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                {t.contact.propertyTypeLabel}
              </span>
              <select className={fieldInputClass} {...register('propertyType')}>
                <option value="apartment">
                  {t.quickForm.propertyTypes.apartment}
                </option>
                <option value="multi-family">
                  {t.quickForm.propertyTypes['multi-family']}
                </option>
                <option value="inherited">
                  {t.quickForm.propertyTypes.inherited}
                </option>
                <option value="portfolio">
                  {t.quickForm.propertyTypes.portfolio}
                </option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                {t.contact.addressLabel}
              </span>
              <input
                type="text"
                placeholder={t.contact.addressPlaceholder}
                className={fieldInputClass}
                aria-invalid={Boolean(errors.address)}
                {...register('address')}
              />
              {errors.address && (
                <span className="font-body text-body-sm text-coral">
                  {errors.address.message}
                </span>
              )}
            </label>
          </div>

          {mode === 'full' && (
            <div className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    {t.contact.unitsLabel}
                  </span>
                  <input
                    type="number"
                    min="1"
                    placeholder={t.contact.unitsPlaceholder}
                    className={`${fieldInputClass} tabular-nums`}
                    {...register('unitCount')}
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    {t.contact.areaLabel}
                  </span>
                  <input
                    type="number"
                    min="1"
                    placeholder={t.contact.areaPlaceholder}
                    className={`${fieldInputClass} tabular-nums`}
                    {...register('livingArea')}
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  {t.contact.notesLabel}
                </span>
                <textarea
                  rows={3}
                  placeholder={t.contact.notesPlaceholder}
                  className={fieldInputClass}
                  {...register('notes')}
                />
              </label>
            </div>
          )}
        </div>

        {/* Consent & Submit */}
        <div className="flex flex-col gap-4 border-t border-outline-subtle pt-6">
          <div>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-outline-subtle text-primary focus:ring-primary"
                {...register('consent')}
              />
              <span className="font-body text-body-sm text-on-surface-muted">
                {t.contact.consentLabel}
              </span>
            </label>
            {errors.consent && (
              <p className="mt-1 font-body text-body-sm text-coral">
                {errors.consent.message}
              </p>
            )}
          </div>

          {serverError && (
            <p role="alert" className="font-body text-body-sm text-coral">
              {serverError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-on-surface px-7 py-4 font-label text-label-lg text-on-dark hover:bg-primary disabled:opacity-65 transition-colors duration-state-change cursor-pointer"
          >
            <span>
              {isSubmitting ? t.contact.submittingLabel : t.contact.submitLabel}
            </span>
          </button>

          <p className="text-center font-body text-body-sm text-on-surface-muted">
            {t.contact.reassuranceNote}
          </p>
        </div>
      </form>
    </div>
  );
}
