import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Loader2,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import {
  checkIsBatchFullRpc,
  SUPABASE_URL,
  supabase,
} from '../lib/supabaseClient';

export interface UpiPaymentSettings {
  upiId: string;
  payeeName: string;
  qrCodeDataUrl: string;
}

export interface UtrSubmissionRecord {
  email: string;
  name: string;
  utrNumber: string;
  submittedAt: string;
  status: 'pending_verification' | 'approved';
}

/* Official multi-color Google G Logo SVG */
export const GoogleGLogo: React.FC<{ className?: string }> = ({
  className = 'w-4 h-4',
}) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    aria-hidden="true"
  >
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.54-5.17 3.54-8.97z"
    />
    <path
      fill="#34A853"
      d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96h-4.01v3.14C3.505 21.3 7.565 24 12.255 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.535 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62h-4.01C.555 8.56 0 10.72 0 12s.555 3.44 1.525 5.38l4.01-3.14z"
    />
    <path
      fill="#EA4335"
      d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0 7.565 0 3.505 2.7 1.525 6.62l4.01 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
    />
  </svg>
);

/* ============================================================================
   1. BOTTOM OF DEMO / LANDING PAGE — LOCKED GATEWAY BAR (Matches Image 1)
   ============================================================================ */
interface CourseOfferCardProps {
  totalQuestions: number;
  totalPrelimQuestions: number;
  totalMainsQuestions: number;
  totalPapers: number;
  onClickUnlockCta: () => void;
  onClickPreviousYearPapers?: () => void;
  onClickSequentialMockTests?: () => void;
}

export const CourseOfferCard: React.FC<CourseOfferCardProps> = ({
  onClickUnlockCta,
  onClickPreviousYearPapers,
  onClickSequentialMockTests,
}) => {
  return (
    <section
      data-testid="course-offer-card"
      className="bg-white/95 border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-md"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Left Locked Gateway Card 1: Previous Year Papers */}
        <button
          type="button"
          data-testid="gateway-pyq-card"
          onClick={onClickPreviousYearPapers || onClickUnlockCta}
          className="lg:col-span-3 text-left p-4 rounded-xl bg-[#E8ECF2] hover:bg-[#DFE5EE] border border-slate-200/80 transition-colors cursor-pointer group"
        >
          <div className="flex items-center gap-2 text-slate-500 mb-1.5">
            <Lock className="w-4 h-4 text-slate-500 group-hover:text-slate-800 transition-colors" />
          </div>
          <div className="text-sm sm:text-base font-bold text-slate-900">
            Previous Year Papers
          </div>
        </button>

        {/* Middle Locked Gateway Card 2: Sequential Mock Tests */}
        <button
          type="button"
          data-testid="gateway-mock-card"
          onClick={onClickSequentialMockTests || onClickUnlockCta}
          className="lg:col-span-3 text-left p-4 rounded-xl bg-[#E8ECF2] hover:bg-[#DFE5EE] border border-slate-200/80 transition-colors cursor-pointer group"
        >
          <div className="flex items-center gap-2 text-slate-500 mb-1.5">
            <Lock className="w-4 h-4 text-slate-500 group-hover:text-slate-800 transition-colors" />
          </div>
          <div className="text-sm sm:text-base font-bold text-slate-900">
            Sequential Mock Tests
          </div>
        </button>

        {/* Right Prominent Warm Gold Unlock CTA Button (Matches Image 1) */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center space-y-2">
          <button
            type="button"
            data-testid="course-offer-cta-btn"
            onClick={onClickUnlockCta}
            className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#E09112] text-slate-950 text-sm sm:text-base font-extrabold shadow-md transition-all cursor-pointer"
          >
            <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center shadow-2xs shrink-0">
              <GoogleGLogo className="w-4 h-4" />
            </span>
            <span>Sign In with Google to Unlock All for ₹100</span>
            <Lock className="w-4 h-4 text-amber-950 shrink-0" />
          </button>
          <p className="text-xs font-medium text-slate-600 text-center">
            Includes Lifetime Access to All Prelims &amp; Mains Questions
          </p>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   2. STEP 1 OF STRICT FLOW — SPLIT-SCREEN LOGIN & UNLOCK PAGE (Matches Image 2)
   ============================================================================ */
interface StudentSignInScreenProps {
  totalQuestions: number;
  onReturnToFreePreview: () => void;
}

export const StudentSignInScreen: React.FC<StudentSignInScreenProps> = ({
  onReturnToFreePreview,
}) => {
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleContinueWithGoogle = async () => {
    setErrorMsg('');
    setIsRedirecting(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: 'https://wbpscexam.in/',
          queryParams: { prompt: 'select_account' },
        },
      });
      if (error) {
        setErrorMsg(error.message || 'Unable to initiate Google Sign-In.');
        setIsRedirecting(false);
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to connect to Google Sign-In. Please try again.'
      );
      setIsRedirecting(false);
    }
  };

  return (
    <section
      data-testid="signin-screen"
      className="rounded-3xl overflow-hidden shadow-xl border border-slate-200/90 grid grid-cols-1 lg:grid-cols-12 min-h-[560px]"
    >
      {/* LEFT PANEL: Soft Off-White Canvas with Centered Crisp White Login Card (Matches Image 2) */}
      <div className="lg:col-span-6 bg-[#EBEEF3] p-6 sm:p-10 flex flex-col items-center justify-center">
        <div className="w-full max-w-md bg-white rounded-3xl p-7 sm:p-9 shadow-lg border border-slate-100 space-y-6">
          {/* Emblem + Brand Lockup */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 font-extrabold text-xs shrink-0">
              🏛️
            </div>
            <div>
              <div className="text-sm sm:text-base font-extrabold text-[#0B192C] tracking-tight">
                WBPSC Clerkship 2026
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-600 flex items-center gap-1.5">
                <span>CBT Mock Series &amp; PYQ Hub</span>
                <span aria-label="India Flag">🇮🇳</span>
              </div>
            </div>
          </div>

          {/* Welcome Headline */}
          <div className="space-y-2.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B192C] leading-tight tracking-tight">
              Welcome,
              <br />
              WBPSC Aspirant
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sign in to save your Mock Test scores and unlock full access.
            </p>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-800">
              {errorMsg}
            </div>
          )}

          {/* Primary Pill-Shaped "Continue with Google" Button (Matches Image 2) */}
          <div className="space-y-3 pt-1">
            <button
              type="button"
              data-testid="signin-google-btn"
              disabled={isRedirecting}
              onClick={handleContinueWithGoogle}
              className="w-full inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 disabled:opacity-70 border-2 border-[#0B192C] text-[#0B192C] text-sm sm:text-base font-extrabold shadow-xs transition-all cursor-pointer"
            >
              {isRedirecting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-[#0B192C]" />
                  <span>Redirecting to Google...</span>
                </>
              ) : (
                <>
                  <GoogleGLogo className="w-5 h-5" />
                  <span>Continue with Google</span>
                </>
              )}
            </button>
          </div>

          {/* Permanent Link Reassurance Note */}
          <div className="flex items-start justify-center gap-2 text-center text-xs text-slate-500 leading-relaxed pt-1">
            <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
            <span>
              One-time ₹100 access links permanently to your Google account.
              Never pay twice.
            </span>
          </div>
        </div>

        {/* Bottom Trust Footer under White Card (Matches Image 2) */}
        <div className="mt-5 flex items-center justify-between w-full max-w-md px-2 text-xs text-slate-600 font-semibold">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-slate-500" />
              <span>Encrypted</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-slate-500" />
              <span>Verified</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onReturnToFreePreview}
            className="text-xs font-bold text-[#0B192C] hover:underline cursor-pointer"
          >
            ← Back to Free Demo
          </button>
        </div>
      </div>

      {/* RIGHT PANEL: Royal Navy Showcase Card (Matches Image 2) */}
      <div className="lg:col-span-6 bg-gradient-to-br from-[#0F1B2E] via-[#13223A] to-[#0B1526] text-white p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden">
        <div className="space-y-6 relative z-10">
          {/* Headline with Warm Gold Highlight */}
          <h3 className="text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight">
            Unlock <span className="text-[#F5A623]">Complete</span> Exam
            <br />
            Access for <span className="text-[#F5A623]">₹100 (Lifetime)</span>
          </h3>

          {/* Two-Column Feature List + Blurred QR Preview Card (Matches Image 2) */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center pt-2">
            {/* 3-Item Emerald Checkmark List */}
            <ul className="sm:col-span-7 space-y-4 text-sm sm:text-base font-medium text-slate-100">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
                <span className="leading-snug">
                  Previous Years Prelims &amp; Mains Questions And Answer
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
                <span className="leading-snug">
                  Full Sequential Mock Test (1,000+ New Questions)
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
                <span className="leading-snug">
                  ‘My Test’ Saved Scorecards &amp; Full Answer Review
                </span>
              </li>
            </ul>

            {/* Blurred QR Preview Card with Padlock Overlay (Matches Image 2) */}
            <div className="sm:col-span-5 flex justify-center">
              <div className="w-48 rounded-2xl bg-[#1A263D] border border-amber-400/40 p-3.5 shadow-xl text-center space-y-3">
                <div className="text-[10px] font-bold text-slate-200">
                  Scan &amp; Pay ₹100 After{' '}
                  <span className="text-[#F5A623]">Google Sign-In</span>
                </div>

                <div className="relative w-36 h-36 mx-auto bg-white rounded-xl p-2.5 flex items-center justify-center overflow-hidden">
                  {/* Blurred QR Matrix */}
                  <svg
                    viewBox="0 0 120 120"
                    className="w-full h-full text-slate-900 blur-[2px] opacity-75"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <rect x="8" y="8" width="32" height="32" rx="3" />
                    <rect x="13" y="13" width="22" height="22" fill="white" />
                    <rect x="18" y="18" width="12" height="12" />
                    <rect x="80" y="8" width="32" height="32" rx="3" />
                    <rect x="85" y="13" width="22" height="22" fill="white" />
                    <rect x="90" y="18" width="12" height="12" />
                    <rect x="8" y="80" width="32" height="32" rx="3" />
                    <rect x="13" y="85" width="22" height="22" fill="white" />
                    <rect x="18" y="90" width="12" height="12" />
                    <rect x="48" y="12" width="10" height="10" />
                    <rect x="64" y="24" width="10" height="14" />
                    <rect x="44" y="48" width="30" height="30" />
                    <rect x="82" y="54" width="14" height="12" />
                    <rect x="52" y="86" width="16" height="18" />
                    <rect x="80" y="84" width="24" height="22" />
                  </svg>

                  {/* Center Golden Lock Overlay */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/35 p-2">
                    <div className="w-10 h-10 rounded-xl bg-[#F5A623] text-slate-950 flex items-center justify-center shadow-md mb-1">
                      <Lock className="w-5 h-5 stroke-[2.5]" />
                    </div>
                    <span className="text-[10px] font-extrabold text-white bg-slate-950/85 px-2 py-0.5 rounded leading-tight">
                      Scan &amp; Pay ₹100
                      <br />
                      After Google Sign-In
                    </span>
                  </div>
                </div>

                {/* GPay / Razorpay / Paytm Badges */}
                <div className="flex items-center justify-center gap-2 pt-0.5">
                  <span className="px-2 py-0.5 rounded-full bg-white text-slate-900 text-[10px] font-extrabold">
                    GPay
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#02042B] text-[#3395FF] border border-[#3395FF]/40 text-[10px] font-extrabold">
                    Razorpay
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white text-sky-700 text-[10px] font-extrabold">
                    paytm
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Social Proof Line */}
        <div className="mt-8 pt-4 border-t border-amber-400/20 text-center text-xs sm:text-sm text-slate-200 relative z-10">
          Over <strong className="text-[#F5A623] font-extrabold">5,000+</strong>{' '}
          aspirants preparing right now.
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   3. STEP 2 OF STRICT FLOW — DEDICATED RAZORPAY PAYMENT GATEWAY CHECKOUT SCREEN
      (Zero static QR image & Zero manual 12-digit UTR input box)
   ============================================================================ */
interface UpiQrPaymentScreenProps {
  totalQuestions: number;
  userEmail: string;
  userName?: string;
  upiSettings?: UpiPaymentSettings;
  existingSubmission?: UtrSubmissionRecord | null;
  onSubmitUtrVerification?: (utrNumber: string) => void;
  onReturnToFreePreview: () => void | Promise<void>;
}

export const UpiQrPaymentScreen: React.FC<UpiQrPaymentScreenProps> = ({
  userEmail,
  userName,
  onReturnToFreePreview,
}) => {
  const [errorMsg, setErrorMsg] = useState('');
  const [isBatchFull, setIsBatchFull] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);

  // Silent 10,000-seat cap check via supabase.rpc('get_paid_seats_count')
  useEffect(() => {
    let active = true;
    checkIsBatchFullRpc().then((full) => {
      if (active) {
        setIsBatchFull(full);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const handleProceedToRazorpay = async () => {
    setErrorMsg('');
    setIsProcessingPayment(true);
    try {
      const fullNow = await checkIsBatchFullRpc();
      if (fullNow || isBatchFull) {
        setIsBatchFull(true);
        setErrorMsg(
          'Registrations for this batch are currently full. No new payments are being accepted at this time.'
        );
        setIsProcessingPayment(false);
        return;
      }

      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();
      const accessToken = sessionData?.session?.access_token;

      if (sessionError || !accessToken) {
        throw new Error(
          'Your Google sign-in session has expired. Please sign in again to continue.'
        );
      }

      const response = await fetch(
        `${SUPABASE_URL}/functions/v1/razorpay-create-order`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            email: userEmail,
            amount: 100,
            redirectUrl: window.location.origin,
          }),
        }
      );

      let payload: Record<string, unknown> = {};
      try {
        payload = (await response.json()) as Record<string, unknown>;
      } catch {
        // Ignore JSON parse error on non-JSON response
      }

      if (!response.ok) {
        const serverErr =
          typeof payload.error === 'string'
            ? payload.error
            : typeof payload.message === 'string'
            ? payload.message
            : 'Unable to initiate Razorpay checkout. Please try again.';
        throw new Error(serverErr);
      }

      const nestedData =
        payload.data && typeof payload.data === 'object'
          ? (payload.data as Record<string, unknown>)
          : null;

      const orderId =
        (typeof payload.orderId === 'string' && payload.orderId) ||
        (typeof payload.order_id === 'string' && payload.order_id) ||
        (typeof payload.id === 'string' && payload.id) ||
        (typeof nestedData?.orderId === 'string' && nestedData.orderId) ||
        (typeof nestedData?.order_id === 'string' && nestedData.order_id) ||
        (typeof nestedData?.id === 'string' && nestedData.id) ||
        '';

      const keyId =
        (typeof payload.keyId === 'string' && payload.keyId) ||
        (typeof payload.key_id === 'string' && payload.key_id) ||
        (typeof payload.key === 'string' && payload.key) ||
        (typeof nestedData?.keyId === 'string' && nestedData.keyId) ||
        (typeof nestedData?.key_id === 'string' && nestedData.key_id) ||
        (typeof nestedData?.key === 'string' && nestedData.key) ||
        '';

      const amountInPaise =
        typeof payload.amount === 'number'
          ? payload.amount
          : typeof nestedData?.amount === 'number'
          ? nestedData.amount
          : 10000;

      const currency =
        (typeof payload.currency === 'string' && payload.currency) ||
        (typeof nestedData?.currency === 'string' && nestedData.currency) ||
        'INR';

      const RazorpayConstructor = (
        window as unknown as {
          Razorpay?: new (options: Record<string, unknown>) => {
            open: () => void;
            on?: (
              event: string,
              handler: (response: {
                error?: { description?: string };
              }) => void
            ) => void;
          };
        }
      ).Razorpay;

      if (RazorpayConstructor && (orderId || keyId)) {
        const rzp = new RazorpayConstructor({
          key: keyId,
          amount: amountInPaise,
          currency,
          name: 'WBPSC Clerkship 2026',
          description:
            'WBPSC Clerkship 2026 Complete Prep Portal (All PYQs + Mock Tests 1–10) — ₹100 One-Time Payment',
          order_id: orderId || undefined,
          prefill: {
            email: userEmail,
            name: userName || undefined,
          },
          notes: {
            email: userEmail,
          },
          theme: {
            color: '#0B192C',
          },
          handler: async (paymentResponse: Record<string, unknown>) => {
            try {
              await fetch(
                `${SUPABASE_URL}/functions/v1/razorpay-verify-payment`,
                {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${accessToken}`,
                  },
                  body: JSON.stringify({
                    ...paymentResponse,
                    email: userEmail,
                  }),
                }
              );
            } catch {
              // Webhook or verification function will mark student as paid
            }
            window.location.reload();
          },
          modal: {
            ondismiss: () => {
              setIsProcessingPayment(false);
            },
          },
        });

        if (typeof rzp.on === 'function') {
          rzp.on('payment.failed', (failResp) => {
            setErrorMsg(
              failResp?.error?.description ||
                'Razorpay payment could not be completed. Please try again.'
            );
            setIsProcessingPayment(false);
          });
        }

        rzp.open();
        return;
      }

      const checkoutUrl =
        (typeof payload.url === 'string' && payload.url) ||
        (typeof payload.short_url === 'string' && payload.short_url) ||
        (typeof payload.redirectUrl === 'string' && payload.redirectUrl) ||
        (typeof payload.checkoutUrl === 'string' && payload.checkoutUrl) ||
        (typeof payload.paymentUrl === 'string' && payload.paymentUrl) ||
        (typeof nestedData?.url === 'string' && nestedData.url) ||
        (typeof nestedData?.short_url === 'string' && nestedData.short_url) ||
        (typeof nestedData?.redirectUrl === 'string' &&
          nestedData.redirectUrl) ||
        '';

      if (checkoutUrl) {
        window.location.assign(checkoutUrl);
        return;
      }

      throw new Error(
        'Razorpay order details were not returned by the payment server. Please try again shortly.'
      );
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Could not connect to Razorpay Payment Gateway. Please try again.'
      );
      setIsProcessingPayment(false);
    }
  };

  const handleCancelAndReturnToFreeDemo = async () => {
    setIsCancelling(true);
    try {
      await onReturnToFreePreview();
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <section
      data-testid="razorpay-checkout-screen"
      className="rounded-3xl overflow-hidden shadow-xl border border-slate-200/90 grid grid-cols-1 lg:grid-cols-12 min-h-[560px]"
    >
      {/* LEFT PANEL: Soft Off-White Canvas with Dedicated Razorpay Checkout Card */}
      <div className="lg:col-span-6 bg-[#EBEEF3] p-6 sm:p-10 flex flex-col items-center justify-center">
        <div className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-slate-100 space-y-6">
          {/* Signed-in Google Account Header */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                <GoogleGLogo className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                  Signed-In Google Account
                </div>
                <div
                  data-testid="checkout-user-email"
                  className="text-sm font-extrabold text-[#0B192C] truncate"
                >
                  {userEmail}
                </div>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#0B192C] text-[#F5A623] font-extrabold text-sm shrink-0">
              ₹100
            </span>
          </div>

          {/* Order Summary Box */}
          <div className="space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Order Summary
            </div>
            <div
              data-testid="razorpay-order-summary"
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-2"
            >
              <p className="text-sm sm:text-base font-extrabold text-[#0B192C] leading-snug">
                WBPSC Clerkship 2026 Complete Prep Portal (All PYQs + Mock Tests
                1–10) — ₹100 One-Time Payment
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-slate-200/80 text-xs font-bold text-slate-600">
                <span>Total Amount Payable</span>
                <span className="text-base font-extrabold text-[#0B192C]">
                  ₹100.00
                </span>
              </div>
            </div>
          </div>

          {isBatchFull && (
            <div
              data-testid="batch-full-notice"
              className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-xs sm:text-sm text-amber-950 space-y-1"
            >
              <div className="flex items-center gap-2 font-extrabold">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Registrations for This Batch Are Full</span>
              </div>
              <p className="text-xs text-amber-900 leading-relaxed">
                All seats for the current WBPSC Clerkship 2026 batch have been
                filled. Please do not initiate a new payment at this time.
              </p>
            </div>
          )}

          {errorMsg && (
            <div
              data-testid="razorpay-checkout-error"
              className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-800"
            >
              {errorMsg}
            </div>
          )}

          {/* Primary & Secondary Action Buttons */}
          <div className="space-y-3 pt-1">
            <button
              type="button"
              disabled={isBatchFull || isProcessingPayment || isCancelling}
              data-testid="proceed-razorpay-btn"
              onClick={handleProceedToRazorpay}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#02042B] hover:bg-[#0B192C] disabled:opacity-60 text-white text-sm sm:text-base font-extrabold shadow-md transition-all cursor-pointer"
            >
              {isProcessingPayment ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-[#3395FF]" />
                  <span>Opening Razorpay Checkout...</span>
                </>
              ) : (
                <>
                  <span className="w-6 h-6 rounded-full bg-[#3395FF] text-white flex items-center justify-center text-xs font-extrabold shrink-0">
                    ₹
                  </span>
                  <span>Proceed to Pay ₹100 via Razorpay</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={isProcessingPayment || isCancelling}
              data-testid="cancel-return-demo-btn"
              onClick={handleCancelAndReturnToFreeDemo}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-extrabold border border-slate-200 transition-colors cursor-pointer"
            >
              {isCancelling ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing Out &amp; Returning...</span>
                </>
              ) : (
                <span>Cancel &amp; Return to Free Demo</span>
              )}
            </button>
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-1.5 text-center text-xs text-slate-500">
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                Instant automatic account activation upon Razorpay payment
                completion.
              </span>
            </div>
            <div data-testid="razorpay-checkout-support-email">
              Payment Support:{' '}
              <a
                href="mailto:support@wbpscexam.in"
                className="font-extrabold text-[#0B192C] hover:underline"
              >
                support@wbpscexam.in
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL: Royal Navy Complete Portal Benefits Showcase */}
      <div className="lg:col-span-6 bg-gradient-to-br from-[#0F1B2E] via-[#13223A] to-[#0B1526] text-white p-6 sm:p-10 flex flex-col justify-between">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-amber-400/30 text-amber-300 text-xs font-extrabold">
            <Lock className="w-3.5 h-3.5" />
            <span>RBI-Compliant Razorpay Payment Gateway</span>
          </div>

          <h3 className="text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight">
            Unlock <span className="text-[#F5A623]">Complete</span> Exam
            <br />
            Access for <span className="text-[#F5A623]">₹100 (Lifetime)</span>
          </h3>

          <ul className="space-y-4 text-sm sm:text-base font-medium text-slate-100 pt-2">
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </span>
              <span className="leading-snug">
                Previous Years Prelims &amp; Mains Questions And Answer
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </span>
              <span className="leading-snug">
                Full Sequential Mock Test (1,000+ New Questions across Mock
                Tests 1–10)
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </span>
              <span className="leading-snug">
                ‘My Test’ Saved Scorecards &amp; Full Step-by-Step Answer Review
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-8 pt-4 border-t border-amber-400/20 text-center text-xs sm:text-sm text-slate-300">
          One-time ₹100 lifetime unlock permanently tied to{' '}
          <strong className="text-[#F5A623]">{userEmail}</strong>
        </div>
      </div>
    </section>
  );
};

