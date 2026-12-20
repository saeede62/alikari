import { useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { mailtoLink, whatsappLink } from '../data/company'
import { ArrowRight, Check, Mail, Whatsapp } from './icons'

const emptyForm = {
  name: '',
  company: '',
  email: '',
  phone: '',
  country: '',
  product: '',
  volume: '',
  message: '',
}

export default function InquiryForm({ tone = 'light', defaultProduct = '', context = '', className = '' }) {
  const { t } = useI18n()
  const [form, setForm] = useState({ ...emptyForm, product: defaultProduct })
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(null)

  const dark = tone === 'dark'

  const update = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError(t('inquiry.validation'))
      return
    }
    setError('')
    const lines = [
      `${t('inquiry.subject')}${context ? ` — ${context}` : ''}`,
      '',
      `${t('inquiry.name')}: ${form.name}`,
      form.company && `${t('inquiry.company')}: ${form.company}`,
      `${t('inquiry.email')}: ${form.email}`,
      form.phone && `${t('inquiry.phone')}: ${form.phone}`,
      form.country && `${t('inquiry.country')}: ${form.country}`,
      form.product && `${t('inquiry.product')}: ${form.product}`,
      form.volume && `${t('inquiry.volume')}: ${form.volume}`,
      '',
      form.message,
    ].filter(Boolean)
    setSubmitted(lines.join('\n'))
  }

  const fieldClass = dark ? 'field-dark' : 'field'
  const labelClass = `mb-1.5 block text-[10px] font-medium uppercase tracking-[0.22em] ${
    dark ? 'text-ivory/45' : 'text-charcoal/45'
  }`

  if (submitted) {
    return (
      <div
        className={`relative overflow-hidden border p-8 md:p-10 ${
          dark ? 'border-ivory/15 bg-ivory/[0.03]' : 'border-charcoal/10 bg-white/60'
        } ${className}`}
      >
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-copper/15 text-copper">
          <Check className="h-5 w-5" />
        </span>
        <h3 className={`mt-5 text-2xl font-medium ${dark ? 'text-ivory' : 'text-charcoal'}`}>
          {t('inquiry.successTitle')}
        </h3>
        <p className={`mt-3 text-[15px] ${dark ? 'text-ivory/60' : 'text-charcoal/60'}`}>
          {t('inquiry.successText')}
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink(submitted)}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-copper flex-1"
          >
            <Whatsapp className="h-4 w-4" />
            {t('inquiry.whatsapp')}
          </a>
          <a href={mailtoLink(t('inquiry.subject'), submitted)} className={dark ? 'btn-ghost-light flex-1' : 'btn-ghost flex-1'}>
            <Mail className="h-4 w-4" />
            {t('inquiry.email')}
          </a>
        </div>
        <button
          type="button"
          onClick={() => {
            setSubmitted(null)
            setForm({ ...emptyForm, product: defaultProduct })
          }}
          className={`mt-6 text-[11px] uppercase tracking-[0.2em] underline-offset-4 hover:underline ${
            dark ? 'text-ivory/45' : 'text-charcoal/45'
          }`}
        >
          {t('inquiry.again')}
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`relative overflow-hidden border p-8 md:p-10 ${
        dark ? 'border-ivory/15 bg-ivory/[0.03]' : 'border-charcoal/10 bg-white/60'
      } ${className}`}
    >
      <h3 className={`text-2xl font-medium ${dark ? 'text-ivory' : 'text-charcoal'}`}>{t('inquiry.title')}</h3>
      <p className={`mt-2 text-[14px] ${dark ? 'text-ivory/55' : 'text-charcoal/55'}`}>{t('inquiry.text')}</p>

      <div className="mt-7 grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="inq-name">
            {t('inquiry.name')} *
          </label>
          <input
            id="inq-name"
            className={fieldClass}
            value={form.name}
            onChange={update('name')}
            placeholder={t('inquiry.namePh')}
            autoComplete="name"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="inq-company">
            {t('inquiry.company')}
          </label>
          <input
            id="inq-company"
            className={fieldClass}
            value={form.company}
            onChange={update('company')}
            placeholder={t('inquiry.companyPh')}
            autoComplete="organization"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="inq-email">
            {t('inquiry.email')} *
          </label>
          <input
            id="inq-email"
            type="email"
            className={fieldClass}
            value={form.email}
            onChange={update('email')}
            placeholder={t('inquiry.emailPh')}
            autoComplete="email"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="inq-phone">
            {t('inquiry.phone')}
          </label>
          <input
            id="inq-phone"
            className={fieldClass}
            value={form.phone}
            onChange={update('phone')}
            placeholder={t('inquiry.phonePh')}
            autoComplete="tel"
            dir="ltr"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="inq-country">
            {t('inquiry.country')}
          </label>
          <input
            id="inq-country"
            className={fieldClass}
            value={form.country}
            onChange={update('country')}
            placeholder={t('inquiry.countryPh')}
            autoComplete="country-name"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="inq-product">
            {t('inquiry.product')}
          </label>
          <input
            id="inq-product"
            className={fieldClass}
            value={form.product}
            onChange={update('product')}
            placeholder={t('inquiry.productPh')}
          />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="inq-volume">
            {t('inquiry.volume')}
          </label>
          <input
            id="inq-volume"
            className={fieldClass}
            value={form.volume}
            onChange={update('volume')}
            placeholder={t('inquiry.volumePh')}
          />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="inq-message">
            {t('inquiry.message')} *
          </label>
          <textarea
            id="inq-message"
            rows={4}
            className={`${fieldClass} resize-none`}
            value={form.message}
            onChange={update('message')}
            placeholder={t('inquiry.messagePh')}
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-[13px] text-copper">
          {error}
        </p>
      )}

      <button type="submit" className="btn-copper mt-7 w-full sm:w-auto">
        {t('inquiry.submit')}
        <ArrowRight className="h-4 w-4 rtl:rotate-180" />
      </button>
    </form>
  )
}
