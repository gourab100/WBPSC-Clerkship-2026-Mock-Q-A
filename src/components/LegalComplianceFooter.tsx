import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  FileText,
  HelpCircle,
  Lock,
  Mail,
  MapPin,
  RefreshCcw,
  ShieldCheck,
  X,
  Clock,
} from 'lucide-react';

export type LegalPolicyKey = 'terms' | 'privacy' | 'refund' | 'contact';

export const SUPPORT_EMAIL = 'support@wbpscexam.in';

export interface LegalComplianceFooterProps {
  activePolicy?: LegalPolicyKey | null;
  onSelectPolicy?: (policy: LegalPolicyKey | null) => void;
}

export const LegalComplianceFooter: React.FC<LegalComplianceFooterProps> = ({
  activePolicy: controlledActivePolicy,
  onSelectPolicy,
}) => {
  const [internalPolicy, setInternalPolicy] =
    useState<LegalPolicyKey | null>(null);

  const activePolicy =
    controlledActivePolicy !== undefined
      ? controlledActivePolicy
      : internalPolicy;

  const setActivePolicy = (nextPolicy: LegalPolicyKey | null) => {
    if (onSelectPolicy) {
      onSelectPolicy(nextPolicy);
    } else {
      setInternalPolicy(nextPolicy);
    }
  };

  // Close modal on Escape key
  useEffect(() => {
    if (!activePolicy) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (onSelectPolicy) {
          onSelectPolicy(null);
        } else {
          setInternalPolicy(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePolicy, onSelectPolicy]);

  return (
    <>
      {/* Sleek Royal Navy / Slate Legal & Compliance Footer Bar */}
      <footer
        data-testid="legal-compliance-footer"
        className="mt-12 border-t border-slate-200/90 bg-white/95 py-4 px-4 sm:px-8 text-xs text-slate-600 shadow-2xs"
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-2.5">
          <div className="flex items-center justify-center gap-2 text-center lg:text-left whitespace-nowrap">
            <span className="font-extrabold text-[#0B192C]">
              WBPSC Clerkship 2026 Prep Portal
            </span>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span className="hidden sm:inline text-slate-500">
              Independent Exam Preparation Platform
            </span>
          </div>

          <nav
            aria-label="Legal and Compliance Policies"
            className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-x-3 sm:gap-x-3.5 gap-y-1.5"
          >
            <button
              type="button"
              data-testid="footer-link-terms"
              onClick={() => setActivePolicy('terms')}
              className="font-semibold text-slate-600 hover:text-[#0B192C] hover:underline transition-colors cursor-pointer whitespace-nowrap"
            >
              Terms &amp; Conditions
            </button>
            <span className="text-slate-300 select-none">|</span>
            <button
              type="button"
              data-testid="footer-link-privacy"
              onClick={() => setActivePolicy('privacy')}
              className="font-semibold text-slate-600 hover:text-[#0B192C] hover:underline transition-colors cursor-pointer whitespace-nowrap"
            >
              Privacy Policy
            </button>
            <span className="text-slate-300 select-none">|</span>
            <button
              type="button"
              data-testid="footer-link-refund"
              onClick={() => setActivePolicy('refund')}
              className="font-semibold text-slate-600 hover:text-[#0B192C] hover:underline transition-colors cursor-pointer whitespace-nowrap"
            >
              Refund &amp; Cancellation Policy
            </button>
            <span className="text-slate-300 select-none">|</span>
            <button
              type="button"
              data-testid="footer-link-contact"
              onClick={() => setActivePolicy('contact')}
              className="font-semibold text-slate-600 hover:text-[#0B192C] hover:underline transition-colors cursor-pointer whitespace-nowrap"
            >
              Contact Us
            </button>
          </nav>
        </div>
      </footer>

      {/* Scrollable Legal & Compliance Policy Modal */}
      {activePolicy && (
        <div
          data-testid="legal-policy-modal"
          onClick={() => setActivePolicy(null)}
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[86vh] flex flex-col border border-slate-200 shadow-2xl overflow-hidden"
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#0B1528] via-[#112240] to-[#0F2942] text-white px-6 py-4 flex items-center justify-between gap-4 border-b border-amber-500/30 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/40 text-amber-300 flex items-center justify-center shrink-0">
                  {activePolicy === 'terms' && <FileText className="w-5 h-5" />}
                  {activePolicy === 'privacy' && (
                    <ShieldCheck className="w-5 h-5" />
                  )}
                  {activePolicy === 'refund' && (
                    <RefreshCcw className="w-5 h-5" />
                  )}
                  {activePolicy === 'contact' && <Mail className="w-5 h-5" />}
                </div>
                <div>
                  <h2
                    data-testid="legal-modal-title"
                    className="text-base sm:text-lg font-extrabold tracking-tight text-white"
                  >
                    {activePolicy === 'terms' && 'Terms & Conditions'}
                    {activePolicy === 'privacy' && 'Privacy Policy'}
                    {activePolicy === 'refund' &&
                      'Refund & Cancellation Policy'}
                    {activePolicy === 'contact' && 'Contact Us & Support'}
                  </h2>
                  <p className="text-[11px] text-slate-300">
                    WBPSC Clerkship 2026 Prep Portal • Official Policy Document
                  </p>
                </div>
              </div>

              <button
                type="button"
                data-testid="legal-modal-close-btn"
                aria-label="Close policy dialog"
                onClick={() => setActivePolicy(null)}
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Policy Switching Tabs */}
            <div className="bg-slate-50 border-b border-slate-200 px-4 sm:px-6 py-2.5 flex flex-wrap items-center gap-2 shrink-0">
              {(
                [
                  { id: 'terms', label: 'Terms & Conditions' },
                  { id: 'privacy', label: 'Privacy Policy' },
                  { id: 'refund', label: 'Refund & Cancellation' },
                  { id: 'contact', label: 'Contact Us' },
                ] as { id: LegalPolicyKey; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActivePolicy(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    activePolicy === tab.id
                      ? 'bg-[#0B1528] text-amber-300 shadow-2xs'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Scrollable Body Content */}
            <div
              data-testid="legal-modal-content"
              className="p-6 overflow-y-auto space-y-5 text-xs sm:text-sm text-slate-700 leading-relaxed"
            >
              {activePolicy === 'terms' && (
                <>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="font-extrabold text-slate-900">
                      1. Scope of Digital Educational Services
                    </div>
                    <p>
                      <strong>WBPSC Clerkship 2026 Prep Portal</strong> provides
                      digital educational practice materials—including solved
                      Previous Year Questions (Prelims Objective &amp; Mains
                      Descriptive) and full-length Computer-Based Test (CBT)
                      Mock Tests—designed strictly for individual self-study and
                      competitive exam preparation.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="font-extrabold text-slate-900">
                      2. Single-User Lifetime Access License (₹100)
                    </div>
                    <p>
                      The one-time payment of <strong>₹100</strong> grants a{' '}
                      <strong>
                        non-transferable, single-user lifetime access license
                      </strong>{' '}
                      linked strictly to the student&apos;s signed-in Google
                      account email address. Once unlocked, you may access all
                      Previous Year Questions, Mock Tests 1 to 10, and your
                      saved scorecards in <strong>My Test</strong> whenever you
                      sign in with that Google account.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="font-extrabold text-slate-900">
                      3. Acceptable Use &amp; Intellectual Property
                    </div>
                    <p>
                      All curated questions, step-by-step arithmetic solutions,
                      bilingual explanations, Mains descriptive model answers,
                      and CBT exam interfaces are proprietary digital content.
                      Users are strictly prohibited from sharing login
                      credentials, scraping, automated downloading, copying,
                      republishing, or reselling any portion of the question
                      bank.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1.5">
                    <div className="font-extrabold text-slate-900">
                      4. Independent Educational Disclaimer &amp; Support
                    </div>
                    <p>
                      <strong>WBPSC Clerkship 2026 Prep Portal</strong> is an
                      independent educational preparation platform and is{' '}
                      <strong>
                        not affiliated with, endorsed by, or officially
                        connected to the West Bengal Public Service Commission
                        (WBPSC)
                      </strong>{' '}
                      or any government agency. Official recruitment notices and
                      exam schedules are published solely by WBPSC on its
                      official government portal. For any queries regarding
                      these terms, contact{' '}
                      <a
                        href={`mailto:${SUPPORT_EMAIL}`}
                        className="font-extrabold text-[#0B192C] underline"
                      >
                        {SUPPORT_EMAIL}
                      </a>
                      .
                    </p>
                  </div>
                </>
              )}

              {activePolicy === 'privacy' && (
                <>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="font-extrabold text-slate-900">
                      1. Information Collected via Google Sign-In
                    </div>
                    <p>
                      When you sign in using Google OAuth, we collect only your
                      basic profile information—specifically your{' '}
                      <strong>name, Google email address, and profile avatar</strong>.
                      This information is used exclusively to identify your
                      account, save your Mock Test progress and scorecards in{' '}
                      <strong>My Test</strong>, and permanently link your ₹100
                      paid unlock status to your email address.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-1.5">
                    <div className="font-extrabold text-slate-900 flex items-center gap-2">
                      <Lock className="w-4 h-4 text-emerald-700" />
                      <span>
                        2. Secure RBI-Compliant Payment Processing
                      </span>
                    </div>
                    <p>
                      All payments are processed securely through RBI-compliant
                      payment gateways and channels (
                      <strong>PhonePe Payment Gateway / UPI</strong>). We{' '}
                      <strong>
                        never collect, store, or see your bank passwords,
                        debit/credit card numbers, CVV, or UPI PINs
                      </strong>
                      . Only the transaction reference / UTR ID and payment
                      verification status are recorded to unlock your account.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="font-extrabold text-slate-900">
                      3. Strict No-Selling &amp; Data Confidentiality Policy
                    </div>
                    <p>
                      We respect student privacy. Your email address, personal
                      identifiers, and test performance history are{' '}
                      <strong>
                        never sold, rented, or shared with third-party
                        marketers, advertisers, or external data brokers
                      </strong>
                      . For privacy inquiries or account assistance, email{' '}
                      <a
                        href={`mailto:${SUPPORT_EMAIL}`}
                        className="font-extrabold text-[#0B192C] underline"
                      >
                        {SUPPORT_EMAIL}
                      </a>
                      .
                    </p>
                  </div>
                </>
              )}

              {activePolicy === 'refund' && (
                <>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="font-extrabold text-slate-900">
                      1. Digital Product No-Refund &amp; No-Cancellation Rule
                    </div>
                    <p>
                      Because our question bank, step-by-step solutions, and
                      full-length CBT mock tests are instant-access digital
                      educational products—and because we provide a{' '}
                      <strong>20-question Free Demo / Practice Set</strong> plus
                      a full-length{' '}
                      <strong>100-question Free Mock Test 1</strong> so students
                      can thoroughly test and evaluate the platform before
                      paying—
                      <strong>
                        all ₹100 purchases are final and non-refundable
                      </strong>{' '}
                      once account access is activated, and access cannot be
                      cancelled after activation.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                    <div className="font-extrabold text-slate-900 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      <span>
                        2. Failed or Duplicate Transaction Protection
                      </span>
                    </div>
                    <p>
                      If <strong>₹100</strong> is deducted from your bank
                      account due to a network timeout or payment gateway error
                      without unlocking your account (or in the event of an
                      accidental duplicate payment for the same Google account),
                      please email{' '}
                      <a
                        href={`mailto:${SUPPORT_EMAIL}`}
                        className="font-extrabold text-[#0B192C] underline"
                      >
                        {SUPPORT_EMAIL}
                      </a>{' '}
                      with your registered Google email and PhonePe Transaction
                      ID: your transaction will be verified and either your
                      account will be activated or a{' '}
                      <strong>
                        full refund will be processed back to the original
                        payment source within 5–7 business days
                      </strong>
                      .
                    </p>
                  </div>
                </>
              )}

              {activePolicy === 'contact' && (
                <>
                  {/* Quick Self-Help Guide at Top of Contact Us Modal */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/80 border border-amber-300 space-y-3">
                    <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm sm:text-base">
                      <HelpCircle className="w-5 h-5 text-amber-600 shrink-0" />
                      <span>Quick Self-Help Guide</span>
                    </div>

                    <ol className="space-y-2.5 text-xs sm:text-sm text-slate-800 list-decimal list-inside">
                      <li className="leading-relaxed">
                        <strong>Already paid ₹100?</strong> Simply refresh the
                        page or sign out and sign back in with the exact same
                        Google account—access unlocks automatically.
                      </li>
                      <li className="leading-relaxed">
                        <strong>Money deducted on a failed transaction?</strong>{' '}
                        Failed UPI deductions are automatically refunded by your
                        bank within 3–5 business days.
                      </li>
                      <li className="leading-relaxed">
                        <strong>Still need help?</strong> Email{' '}
                        <a
                          href={`mailto:${SUPPORT_EMAIL}`}
                          className="font-extrabold text-[#0B192C] underline"
                        >
                          {SUPPORT_EMAIL}
                        </a>{' '}
                        with your registered Google email and PhonePe
                        Transaction ID (Response time: Within 24–48 hours |
                        Operating Region: Online Digital Platform — West Bengal,
                        India).
                      </li>
                    </ol>
                  </div>

                  {/* Official Support & Grievance Contact Card */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="font-extrabold text-slate-900 text-sm">
                      Student Support &amp; Payment Assistance Desk
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div className="sm:col-span-2 p-3.5 rounded-xl bg-white border border-slate-200 flex items-start gap-3">
                        <Mail className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <div>
                          <div className="text-[11px] font-bold text-slate-500 uppercase">
                            Support Email
                          </div>
                          <a
                            href={`mailto:${SUPPORT_EMAIL}`}
                            data-testid="support-email-address"
                            className="text-xs sm:text-sm font-extrabold text-[#0B192C] hover:underline"
                          >
                            {SUPPORT_EMAIL}
                          </a>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-start gap-3">
                        <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <div className="text-[11px] font-bold text-slate-500 uppercase">
                            Response Time
                          </div>
                          <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                            Within 24–48 hours
                          </div>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        <div>
                          <div className="text-[11px] font-bold text-slate-500 uppercase">
                            Operating Region
                          </div>
                          <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                            Online Digital Platform (West Bengal, India)
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 border-t border-slate-200 px-6 py-3.5 flex items-center justify-between gap-3 shrink-0">
              <span className="text-[11px] text-slate-500">
                Support: <strong>{SUPPORT_EMAIL}</strong>
              </span>
              <button
                type="button"
                data-testid="legal-modal-done-btn"
                onClick={() => setActivePolicy(null)}
                className="px-5 py-2 rounded-xl bg-[#0B1528] hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
