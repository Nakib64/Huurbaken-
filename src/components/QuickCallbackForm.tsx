'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useI18n } from '@/i18n/useI18n';
import type { PropertyCategory } from '@/i18n/types';
import { ArrowForwardIcon, CheckCircleIcon } from './Icons';

interface QuickCallbackFormProps {
  showPropertyType?: boolean;
  prefilledCity?: string;
  idPrefix?: string;
}

interface QuickFormValues {
  fullName: string;
  contact: string;
  propertyType: PropertyCategory;
  city: string;
  consent: boolean;
  _gotcha?: string;
}

export function QuickCallbackForm({
  showPropertyType = true,
  prefilledCity = '',
  idPrefix = 'quick',
}: QuickCallbackFormProps) {
  const { locale, t } = useI18n();
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedCity, setSubmittedCity] = useState<string>('');
  const [serverError, setServerError] = useState<string | null>(null);

  const schema = useMemo(
    () =>
      z.object({
        fullName: z.string().trim().min(1, t.quickForm.validation.fullNameRequired),
        contact: z.string().trim().min(3, t.quickForm.validation.contactRequired),
        propertyType: z.enum(['apartment', 'multi-family', 'inherited', 'portfolio']),
        city: z.string().trim().min(2, t.quickForm.validation.cityRequired),
        consent: z.boolean().refine((val) => val === true, {
          message: t.quickForm.validation.consentRequired,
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
  } = useForm<QuickFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: '',
      contact: '',
      propertyType: 'multi-family',
      city: prefilledCity,
      consent: false,
      _gotcha: '',
    },
  });

  useEffect(() => {
    if (prefilledCity && prefilledCity.trim().length > 0) {
      setValue('city', prefilledCity, { shouldDirty: true });
    }
  }, [prefilledCity, setValue]);

  const onSubmit = async (values: QuickFormValues) => {
    setServerError(null);
    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'quick',
          locale,
          fullName: values.fullName,
          contact: values.contact,
          propertyType: values.propertyType,
          address: values.city,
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
        throw new Error(data.error || t.quickForm.errorGeneric);
      }

      setSubmittedRef(data.referenceId ?? 'HB-INQ');
      setSubmittedCity(values.city);
      reset({
        fullName: '',
        contact: '',
        propertyType: 'multi-family',
        city: '',
        consent: false,
        _gotcha: '',
      });
    } catch (err) {
      setServerError(
        err instanceof Error && err.message ? err.message : t.quickForm.errorGeneric,
      );
    }
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        className="rounded-xl border border-white/20 bg-black/50 p-6 flex flex-col gap-4 text-on-dark"
      >
        <div className="flex items-start gap-3">
          <CheckCircleIcon className="text-headline-sm text-coral mt-0.5" />
          <div className="flex flex-col gap-1">
            <h3 className="font-title text-title-lg text-on-dark">
              {t.quickForm.successTitle}
            </h3>
            <p className="font-body text-body-sm text-on-dark-muted">
              {t.quickForm.successMessage}
            </p>
          </div>
        </div>
        <div className="border-t border-white/15 pt-3 flex items-center justify-between gap-4">
          <span className="font-label text-label-sm uppercase text-on-dark-muted tabular-nums">
            {t.quickForm.referenceLabel}: {submittedRef}
            {submittedCity ? ` · ${submittedCity}` : ''}
          </span>
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="font-label text-label-md text-on-dark underline underline-offset-4 hover:text-on-dark-muted cursor-pointer"
          >
            {t.quickForm.submitAnother}
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full rounded-md border border-white/20 bg-white/10 px-4 py-3 font-body text-body-md text-on-dark placeholder:text-on-dark-muted focus:border-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register('_gotcha')}
      />

      <div>
        <label htmlFor={`${idPrefix}-name`} className="sr-only">
          {t.quickForm.fullNamePlaceholder}
        </label>
        <input
          id={`${idPrefix}-name`}
          type="text"
          placeholder={t.quickForm.fullNamePlaceholder}
          aria-invalid={Boolean(errors.fullName)}
          className={inputBase}
          {...register('fullName')}
        />
        {errors.fullName && (
          <p className="mt-1 font-body text-body-sm text-coral">
            {errors.fullName.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={`${idPrefix}-contact`} className="sr-only">
          {t.quickForm.contactPlaceholder}
        </label>
        <input
          id={`${idPrefix}-contact`}
          type="text"
          placeholder={t.quickForm.contactPlaceholder}
          aria-invalid={Boolean(errors.contact)}
          className={inputBase}
          {...register('contact')}
        />
        {errors.contact && (
          <p className="mt-1 font-body text-body-sm text-coral">
            {errors.contact.message}
          </p>
        )}
      </div>

      {showPropertyType ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor={`${idPrefix}-type`} className="sr-only">
              {t.contact.propertyTypeLabel}
            </label>
            <select
              id={`${idPrefix}-type`}
              className="w-full rounded-md border border-white/20 bg-black/50 px-4 py-3 font-body text-body-md text-on-dark focus:border-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              {...register('propertyType')}
            >
              <option value="multi-family">
                {t.quickForm.propertyTypes['multi-family']}
              </option>
              <option value="apartment">{t.quickForm.propertyTypes.apartment}</option>
              <option value="inherited">{t.quickForm.propertyTypes.inherited}</option>
              <option value="portfolio">{t.quickForm.propertyTypes.portfolio}</option>
            </select>
          </div>
          <div>
            <label htmlFor={`${idPrefix}-city`} className="sr-only">
              {t.quickForm.cityPlaceholder}
            </label>
            <input
              id={`${idPrefix}-city`}
              type="text"
              placeholder={t.quickForm.cityPlaceholder}
              aria-invalid={Boolean(errors.city)}
              className={inputBase}
              {...register('city')}
            />
            {errors.city && (
              <p className="mt-1 font-body text-body-sm text-coral">
                {errors.city.message}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div>
          <label htmlFor={`${idPrefix}-city`} className="sr-only">
            {t.quickForm.cityPlaceholder}
          </label>
          <input
            id={`${idPrefix}-city`}
            type="text"
            placeholder={t.quickForm.cityPlaceholder}
            aria-invalid={Boolean(errors.city)}
            className={inputBase}
            {...register('city')}
          />
          {errors.city && (
            <p className="mt-1 font-body text-body-sm text-coral">
              {errors.city.message}
            </p>
          )}
        </div>
      )}

      <div>
        <label className="flex items-start gap-2.5 cursor-pointer pt-1">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-white/30 bg-white/10 text-primary focus:ring-primary"
            {...register('consent')}
          />
          <span className="font-body text-body-sm text-on-dark-muted">
            {t.quickForm.consentLabel}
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
        className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 sm:px-6 py-3.5 font-label text-label-md sm:text-label-lg text-on-primary hover:bg-primary-hover disabled:opacity-65 transition-colors duration-state-change cursor-pointer"
      >
        <span>
          {isSubmitting ? t.quickForm.submittingLabel : t.quickForm.submitLabel}
        </span>
        <ArrowForwardIcon className="text-title-md shrink-0" />
      </button>
    </form>
  );
}
