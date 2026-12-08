import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

interface RequestFormState {
  name: string;
  phone: string;
  email: string;
  appTypeIdx: number;
  cityIdx: number;
  budgetIdx: number;
  description: string;
}

const PACKAGE_TO_INDEX: Record<string, number> = {
  starter: 0,
  growth: 1,
  enterprise: 2,
};

export const RequestPage: React.FC = () => {
  const { t } = useAppContext();
  const [searchParams] = useSearchParams();
  const packageParam = searchParams.get('package') ?? '';
  const initialBudgetIdx = PACKAGE_TO_INDEX[packageParam] ?? 1;

  const [form, setForm] = useState<RequestFormState>({
    name: '',
    phone: '',
    email: '',
    appTypeIdx: 0,
    cityIdx: 0,
    budgetIdx: initialBudgetIdx,
    description: '',
  });

  useEffect(() => {
    if (packageParam in PACKAGE_TO_INDEX) {
      setForm((prev) => ({ ...prev, budgetIdx: PACKAGE_TO_INDEX[packageParam] }));
    }
  }, [packageParam]);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedData, setSubmittedData] = useState<RequestFormState | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim() || !form.description.trim()) {
      setErrorMsg(t.request.validationError);
      return;
    }
    setErrorMsg('');
    setSubmittedData({ ...form });
  };

  const resetForm = () => {
    setSubmittedData(null);
    setForm({
      name: '',
      phone: '',
      email: '',
      appTypeIdx: 0,
      cityIdx: 0,
      budgetIdx: initialBudgetIdx,
      description: '',
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid gap-12 lg:grid-cols-12">
        {/* Left Context Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-3">
            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              {t.request.title}
            </h1>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.request.subtitle}
            </p>
          </div>

          <div className="rounded-2xl glass-panel p-6 space-y-5">
            <div className="flex items-start gap-3.5">
              <Mail className="mt-0.5 h-5 w-5 text-blue-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Email</p>
                <a
                  href="mailto:museyusuf611@gmail.com"
                  className="text-sm font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
                >
                  museyusuf611@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-4 border-t border-slate-900/10 dark:border-slate-100/10">
              <Phone className="mt-0.5 h-5 w-5 text-violet-600 dark:text-violet-400 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">WhatsApp / Phone</p>
                <a
                  href="tel:0939602794"
                  className="font-mono-nums text-sm font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
                  dir="ltr"
                >
                  0939602794
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-4 border-t border-slate-900/10 dark:border-slate-100/10">
              <MapPin className="mt-0.5 h-5 w-5 text-cyan-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Hubs</p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  Hargeisa · Mogadishu · Jigjiga
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7">
          {submittedData ? (
            <div className="rounded-3xl glass-panel p-8 sm:p-10 space-y-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
                  {t.request.successTitle}
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {t.request.successBody}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-900/10 dark:border-white/10 bg-slate-900/[0.03] dark:bg-white/[0.03] p-5 space-y-2 text-sm">
                <p className="font-semibold text-slate-900 dark:text-white">{submittedData.name}</p>
                <p className="text-slate-600 dark:text-slate-400">
                  {t.request.appTypes[submittedData.appTypeIdx]} · {t.request.cities[submittedData.cityIdx]}
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  {t.request.budgetOptions[submittedData.budgetIdx]}
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  {submittedData.email} · {submittedData.phone}
                </p>
              </div>

              <button
                type="button"
                onClick={resetForm}
                className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-900/15 dark:border-white/15 px-5 text-sm font-semibold text-slate-800 dark:text-white hover:border-blue-500/50 transition-colors"
              >
                {t.request.sendAnother}
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl glass-panel p-6 sm:p-8 lg:p-10 space-y-6"
            >
              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-700 dark:text-rose-300"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="req-name"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    {t.request.nameLabel}
                  </label>
                  <input
                    id="req-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder={t.request.namePlaceholder}
                    className="h-11 w-full rounded-xl border border-slate-900/15 dark:border-slate-100/15 bg-white/75 dark:bg-slate-950/65 px-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="req-phone"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    {t.request.phoneLabel}
                  </label>
                  <input
                    id="req-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder={t.request.phonePlaceholder}
                    className="h-11 w-full rounded-xl border border-slate-900/15 dark:border-slate-100/15 bg-white/75 dark:bg-slate-950/65 px-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="req-email"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  {t.request.emailLabel}
                </label>
                <input
                  id="req-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder={t.request.emailPlaceholder}
                  className="h-11 w-full rounded-xl border border-slate-900/15 dark:border-slate-100/15 bg-white/75 dark:bg-slate-950/65 px-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="req-type"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    {t.request.appTypeLabel}
                  </label>
                  <select
                    id="req-type"
                    value={form.appTypeIdx}
                    onChange={(e) => setForm((prev) => ({ ...prev, appTypeIdx: Number(e.target.value) }))}
                    className="h-11 w-full rounded-xl border border-slate-900/15 dark:border-slate-100/15 bg-white/90 dark:bg-slate-950/85 px-4 text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                  >
                    {t.request.appTypes.map((typeOption, idx) => (
                      <option key={typeOption} value={idx}>
                        {typeOption}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="req-city"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    {t.request.cityLabel}
                  </label>
                  <select
                    id="req-city"
                    value={form.cityIdx}
                    onChange={(e) => setForm((prev) => ({ ...prev, cityIdx: Number(e.target.value) }))}
                    className="h-11 w-full rounded-xl border border-slate-900/15 dark:border-slate-100/15 bg-white/90 dark:bg-slate-950/85 px-4 text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                  >
                    {t.request.cities.map((cityOption, idx) => (
                      <option key={cityOption} value={idx}>
                        {cityOption}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="req-budget"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  {t.request.budgetLabel}
                </label>
                <select
                  id="req-budget"
                  value={form.budgetIdx}
                  onChange={(e) => setForm((prev) => ({ ...prev, budgetIdx: Number(e.target.value) }))}
                  className="h-11 w-full rounded-xl border border-slate-900/15 dark:border-slate-100/15 bg-white/90 dark:bg-slate-950/85 px-4 text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                >
                  {t.request.budgetOptions.map((budgetOption, idx) => (
                    <option key={budgetOption} value={idx}>
                      {budgetOption}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="req-desc"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  {t.request.descriptionLabel}
                </label>
                <textarea
                  id="req-desc"
                  rows={5}
                  required
                  value={form.description}
                  onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder={t.request.descriptionPlaceholder}
                  className="w-full rounded-xl border border-slate-900/15 dark:border-slate-100/15 bg-white/75 dark:bg-slate-950/65 p-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-6 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:brightness-110 transition-all"
              >
                {t.request.submitButton}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
