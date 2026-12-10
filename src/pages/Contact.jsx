import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, Info, CheckCircle2, Loader2 } from 'lucide-react';
import SEO from '../components/SEO';
import { PageHero, FaqSection, fadeInUp } from '../components/common/ui.jsx';
import { useContent } from '../context/ContentContext.jsx';
import { attributionFields } from '../lib/track.js';

const infoIcons = {
  Email: Mail,
  Phone: Phone,
  Address: MapPin,
  'Business Hours': Clock,
};

// 채운 입력창 — 평소엔 연회색, 누르면 흰 바탕 + 파란 테두리 + 옅은 파란 링
const fieldCls =
  'w-full min-h-14 rounded-[14px] border-[1.5px] border-transparent bg-bg-soft px-4 py-3.5 text-[16px] text-text-primary outline-none transition-[background-color,border-color,box-shadow] duration-200 placeholder:text-text-muted hover:bg-[#eceef1] focus:border-accent-primary focus:bg-white focus:shadow-[0_0_0_4px_rgba(37,99,235,0.14)] focus-visible:outline-none';

/** Label wraps its control so clicking the text focuses the field. */
const Field = ({ label, required, children }) => (
  <label className="block space-y-2">
    <span className="block text-[14px] font-bold tracking-[-0.02em] text-text-primary">
      {label} {required && <span className="text-accent-primary" aria-hidden>*</span>}
    </span>
    {children}
  </label>
);

const Contact = () => {
  const { seo, hero, info, form } = useContent('contact');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');
  const [phone, setPhone] = useState('');

  // Auto-format a Korean mobile number as 010-XXXX-XXXX while typing (max 11 digits).
  const formatPhone = (v) => {
    const d = v.replace(/\D/g, '').slice(0, 11);
    if (d.length < 4) return d;
    if (d.length < 8) return `${d.slice(0, 3)}-${d.slice(3)}`;
    return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setError('');
    if (!fd.get('consent')) {
      setError('개인정보 수집 및 이용에 동의해주세요.');
      return;
    }
    // 휴대폰 번호는 11자리를 모두 채워야 발송된다 (pattern 미지원 브라우저 대비 이중 검사).
    if (String(fd.get('phone') || '').replace(/\D/g, '').length !== 11) {
      setError('전화번호 11자리를 모두 입력해주세요. (예: 010-1234-5678)');
      return;
    }
    const payload = { ...Object.fromEntries(fd.entries()), ...attributionFields() };
    payload.consent = true;
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || '전송에 실패했습니다. 잠시 후 다시 시도해주세요.');
      setStatus('sent');
    } catch (err) {
      setStatus('error');
      setError(err.message);
    }
  };

  return (
    <div className="bg-bg-primary">
      <SEO title={seo.title} description={seo.description} path="/contact" />

      <PageHero eyebrow="Contact" title={hero.headline} accent="Us" subhead={hero.subhead} />

      <section className="bg-bg-primary pb-[clamp(80px,10vw,140px)]">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Info sidebar */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="mb-6 text-[22px] font-extrabold tracking-[-0.03em] text-text-primary">{info.sectionTitle}</h2>
            <div className="divide-y divide-border-primary border-y border-border-primary">
              {info.items.map((item, i) => {
                const Icon = infoIcons[item.title] || Mail;
                return (
                  <div key={i} className="flex items-start gap-4 py-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent-primary">
                      <Icon size={19} />
                    </div>
                    <div>
                      <h3 className="text-[13px] font-semibold text-text-muted">{item.title}</h3>
                      <p className="mt-0.5 text-[16px] font-semibold text-text-primary">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="mb-4 text-[22px] font-extrabold tracking-[-0.03em] text-text-primary">{form.sectionTitle}</h2>
            <div className="mb-8 flex items-start gap-2.5 rounded-[14px] bg-accent-tint px-4 py-3.5 text-[14.5px] leading-relaxed text-[#1e3a8a]">
              <Info size={18} className="mt-0.5 shrink-0 text-accent-primary" />
              <p>{form.notice}</p>
            </div>

            {status === 'sent' ? (
              <div className="flex flex-col items-center justify-center rounded-[var(--radius-card)] bg-bg-secondary px-6 py-16 text-center" role="status">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-accent-primary text-white shadow-[var(--shadow-cta)]">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="h-card mb-2 text-text-primary">문의가 접수되었습니다</h3>
                <p className="text-text-secondary">
                  소중한 문의 감사합니다. 담당자가 순차적으로 빠르게 답변드리겠습니다.
                </p>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Honeypot (spam trap) — hidden from real users */}
                <input
                  type="text" name="_hp" tabIndex={-1} autoComplete="off" aria-hidden="true"
                  className="absolute left-[-9999px] h-0 w-0 opacity-0"
                />
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <Field label={form.brandLabel} required>
                    <input name="brand" required type="text" className={fieldCls} placeholder={form.brandPlaceholder} />
                  </Field>
                  <Field label={form.managerLabel} required>
                    <input name="manager" required type="text" className={fieldCls} placeholder={form.managerPlaceholder} />
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <Field label={form.positionLabel}>
                    <input name="position" type="text" className={fieldCls} placeholder={form.positionPlaceholder} />
                  </Field>
                  <Field label={form.phoneLabel} required>
                    <input
                      name="phone" required type="tel" inputMode="numeric" maxLength={13}
                      pattern="\d{3}-\d{4}-\d{4}"
                      title="휴대폰 번호 11자리를 모두 입력해주세요. (예: 010-1234-5678)"
                      value={phone} onChange={(e) => setPhone(formatPhone(e.target.value))}
                      className={fieldCls} placeholder={form.phonePlaceholder}
                    />
                  </Field>
                </div>

                <Field label={form.channelLabel} required>
                  <input name="channel" required type="url" className={fieldCls} placeholder={form.channelPlaceholder} />
                </Field>

                <Field label={form.bizLabel} required>
                  <textarea name="biz" required rows="3" className={`${fieldCls} resize-none`} placeholder={form.bizPlaceholder} />
                </Field>

                <Field label={form.benchLabel} required>
                  <input name="bench" required type="url" className={fieldCls} placeholder={form.benchPlaceholder} />
                </Field>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <Field label={form.budgetLabel} required>
                    <select name="budget" required className={`${fieldCls} select-chevron appearance-none`} defaultValue="">
                      <option value="" disabled>{form.budgetPlaceholder}</option>
                      {form.budgetOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  </Field>
                  <Field label={form.serviceLabel} required>
                    <select name="service" required className={`${fieldCls} select-chevron appearance-none`} defaultValue="">
                      <option value="" disabled>{form.servicePlaceholder}</option>
                      {form.serviceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  </Field>
                </div>

                <Field label={form.reasonLabel} required>
                  <textarea name="reason" required rows="2" className={`${fieldCls} resize-none`} placeholder={form.reasonPlaceholder} />
                </Field>

                <Field label={form.goalLabel} required>
                  <textarea name="goal" required rows="2" className={`${fieldCls} resize-none`} placeholder={form.goalPlaceholder} />
                </Field>

                <Field label={form.sourceLabel} required>
                  <select name="source" required className={`${fieldCls} select-chevron appearance-none`} defaultValue="">
                    <option value="" disabled>{form.sourcePlaceholder}</option>
                    {form.sourceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </Field>

                <label className="flex cursor-pointer items-center gap-3 border-t border-border-primary pt-6 text-[14.5px] text-text-secondary">
                  <input name="consent" type="checkbox" className="h-5 w-5 shrink-0 rounded accent-[var(--accent-primary)]" />
                  {form.consentLabel} <span className="text-accent-primary">*</span>
                </label>

                {error && (
                  <p role="alert" className="rounded-[14px] bg-[#fdecee] px-4 py-3 text-[14px] font-medium text-[#c92a2a]">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <><Loader2 size={18} className="animate-spin" /> <span>전송 중...</span></>
                  ) : (
                    <><span>{form.submitButton}</span> <Send size={18} /></>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      <FaqSection />
    </div>
  );
};

export default Contact;
