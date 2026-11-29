import React, { useEffect } from 'react';
import { X, Check, ArrowRight, FileSpreadsheet } from 'lucide-react';

export const CTA_URLS = {
  topBar:
    'https://www.theseusworkshop.com/l/ftbvja?utm_source=github_pages&utm_medium=web_demo&utm_campaign=pm_cashflow&utm_content=top_bar_cta',
  exportModal:
    'https://www.theseusworkshop.com/l/ftbvja?utm_source=github_pages&utm_medium=web_demo&utm_campaign=pm_cashflow&utm_content=export_modal_cta',
  postInteractionNudge:
    'https://www.theseusworkshop.com/l/ftbvja?utm_source=github_pages&utm_medium=web_demo&utm_campaign=pm_cashflow&utm_content=post_interaction_nudge',
  footer:
    'https://www.theseusworkshop.com/l/ftbvja?utm_source=github_pages&utm_medium=web_demo&utm_campaign=pm_cashflow&utm_content=footer_cta',
  freeCvrFallback:
    'https://theseusworkshop.com/l/cnjyy?utm_source=github_pages&utm_medium=web_demo&utm_campaign=pm_cashflow&utm_content=free_cvr_fallback',
  docsGuide:
    'https://github.com/HyVoid/construction-project-management-excel#readme',
} as const;

export type IntentModalTrigger = 'export' | 'save' | 'own-data';

const TRIGGER_LABELS: Record<IntentModalTrigger, string> = {
  export: 'Export to .xlsx',
  save: 'Save My Project',
  'own-data': 'Use My Own Data',
};

export function trackCtaClick(placement: string, destination: string) {
  const win = window as Window & {
    gtag?: (
      command: string,
      eventName: string,
      params?: Record<string, string>
    ) => void;
  };
  if (typeof win.gtag === 'function') {
    win.gtag('event', 'demo_cta_click', {
      cta_placement: placement,
      cta_destination: destination,
    });
  }
}

/**
 * Layer 1 — Sticky Top Bar (44-52px)
 */
export function DemoTopBar() {
  return (
    <div className="bg-[#F5F5F2] text-[#051C2C] border-b border-[#E8E8E6] print:hidden">
      <div className="max-w-[1400px] min-h-[46px] mx-auto px-6 sm:px-10 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="text-[12px] text-[#051C2C]/80 leading-snug">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#2251FF] mr-2 align-middle" />
          <span className="hidden md:inline">
            Live Demo (sample data resets on refresh). Run real projects offline in Excel.
          </span>
          <span className="md:hidden">
            Live Demo · Run real projects offline in Excel.
          </span>
        </p>

        <div className="flex items-center gap-4 shrink-0 ml-auto sm:ml-0">
          <a
            href={CTA_URLS.docsGuide}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCtaClick('top_bar_docs', CTA_URLS.docsGuide)}
            className="text-[12px] font-medium text-[#051C2C]/70 hover:text-[#051C2C] transition-colors underline underline-offset-4 decoration-[#051C2C]/25 hover:decoration-[#051C2C]"
          >
            Docs &amp; Guide
          </a>

          <a
            href={CTA_URLS.topBar}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCtaClick('top_bar_cta', CTA_URLS.topBar)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#2251FF] hover:bg-[#1A40D6] text-white text-[12px] font-semibold tracking-wide transition-colors shadow-apple-sm whitespace-nowrap"
          >
            <span>Get the Offline Excel Workbook</span>
            <ArrowRight size={13} />
          </a>
        </div>
      </div>
    </div>
  );
}

/**
 * Layer 2 — Intent-Triggered Conversion Modal
 */
interface IntentConversionModalProps {
  trigger: IntentModalTrigger | null;
  onClose: () => void;
}

export function IntentConversionModal({
  trigger,
  onClose,
}: IntentConversionModalProps) {
  useEffect(() => {
    if (!trigger) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [trigger, onClose]);

  if (!trigger) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#051C2C]/55 backdrop-blur-sm print:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="intent-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-lg rounded-xl shadow-apple-lg border border-[#E8E8E6] p-7 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#2251FF] bg-[#2251FF]/[0.06] px-2.5 py-1 rounded">
            <FileSpreadsheet size={13} />
            <span>{TRIGGER_LABELS[trigger]}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 rounded-md text-[#888888] hover:text-[#051C2C] hover:bg-[#F5F5F2] transition-colors cursor-pointer"
          >
            <X size={17} />
          </button>
        </div>

        <h2
          id="intent-modal-title"
          className="font-heading-style text-[26px] leading-tight font-bold text-[#051C2C] tracking-[-0.02em] mb-3"
        >
          Save and run real projects locally in Excel
        </h2>

        <p className="text-[13px] text-[#1A1A2E]/80 leading-relaxed mb-5">
          This browser preview uses sample figures and resets when you close the tab. The full{' '}
          <span className="font-mono font-semibold text-[#051C2C]">.xlsx</span> workbook runs
          offline on your computer, keeps your contract values and vendor rates private, and works
          across unlimited builds.
        </p>

        <ul className="space-y-2.5 mb-6 bg-[#F5F5F2] rounded-lg p-4 border border-[#E8E8E6]">
          {[
            'Pre-wired formulas for Cost Codes, VOs, SOV billing, retainage, and rolling cash flow',
            'Clean input sheets separated from the executive dashboard',
            'One-time purchase with a 30-day money-back guarantee',
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[13px] text-[#051C2C] leading-snug"
            >
              <Check
                size={15}
                className="text-[#2251FF] shrink-0 mt-0.5 stroke-[2.5]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-stretch gap-3">
          <a
            href={CTA_URLS.exportModal}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackCtaClick(`export_modal_cta_${trigger}`, CTA_URLS.exportModal)
            }
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#2251FF] hover:bg-[#1A40D6] text-white text-[13px] font-semibold tracking-wide transition-colors shadow-apple-sm"
          >
            <span>Get the Full Excel Workbook</span>
            <ArrowRight size={15} />
          </a>

          <div className="text-center pt-1">
            <a
              href={CTA_URLS.freeCvrFallback}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackCtaClick('modal_free_cvr_fallback', CTA_URLS.freeCvrFallback)
              }
              className="text-[12px] text-[#888888] hover:text-[#051C2C] underline underline-offset-4 transition-colors"
            >
              Not ready to buy? Try our free Monthly CVR Excel template first
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Layer 3 — Post-Interaction Inline Nudge (non-blocking, dismissible)
 */
interface PostInteractionNudgeProps {
  visible: boolean;
  onDismiss: () => void;
}

export function PostInteractionNudge({
  visible,
  onDismiss,
}: PostInteractionNudgeProps) {
  if (!visible) return null;

  return (
    <div
      role="status"
      className="bg-[#2251FF]/[0.04] border-l-[3px] border-l-[#2251FF] border-y border-r border-[#2251FF]/15 rounded-r-xl px-5 py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-fade-up print:hidden"
    >
      <p className="text-[13px] text-[#051C2C] leading-relaxed">
        Notice how retainage delays actual cash? Run this exact forecast on your own job numbers
        offline.{' '}
        <a
          href={CTA_URLS.postInteractionNudge}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackCtaClick('post_interaction_nudge', CTA_URLS.postInteractionNudge)
          }
          className="inline-flex items-center gap-1 font-semibold text-[#2251FF] hover:text-[#1A40D6] underline underline-offset-4 ml-1 whitespace-nowrap"
        >
          <span>Get the .xlsx workbook</span>
          <ArrowRight size={13} />
        </a>
      </p>

      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss tip"
        className="p-1 rounded text-[#888888] hover:text-[#051C2C] hover:bg-[#051C2C]/5 transition-colors shrink-0 self-end sm:self-center cursor-pointer"
      >
        <X size={15} />
      </button>
    </div>
  );
}

/**
 * Layer 4 — Footer Conversion Strip
 */
export function FooterConversionStrip() {
  return (
    <section className="bg-white border-t border-[#E8E8E6] py-12 px-6 sm:px-10 print:hidden">
      <div className="max-w-[1040px] mx-auto">
        <div className="text-center mb-8">
          <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#2251FF] mb-1.5">
            Browser Preview vs. Offline Workbook
          </div>
          <h2 className="font-heading-style text-[28px] sm:text-[32px] font-bold text-[#051C2C] tracking-[-0.02em]">
            Ready to track your own build?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-9">
          {/* Column 1: Free Browser Demo */}
          <div className="bg-[#F5F5F2] border border-[#E8E8E6] rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#888888] mb-1">
                Current View
              </div>
              <h3 className="font-heading-style text-xl font-bold text-[#051C2C] mb-4">
                Free Browser Demo (You are here)
              </h3>
              <ul className="space-y-2.5 text-[13px] text-[#1A1A2E]/80">
                {[
                  'Pre-loaded sample renovation project',
                  'Resets on page refresh',
                  'Built to inspect dashboard logic in 2 minutes',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#888888] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 2: Full Offline Excel Workbook */}
          <div className="bg-white border border-[#2251FF]/30 rounded-xl p-6 shadow-apple-md flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#2251FF] mb-1">
                Production Excel File (.xlsx)
              </div>
              <h3 className="font-heading-style text-xl font-bold text-[#051C2C] mb-4">
                Full Offline Excel Workbook (One-Time Purchase)
              </h3>
              <ul className="space-y-2.5 text-[13px] text-[#051C2C]">
                {[
                  'Enter your own contracts, cost codes, VOs, and subcontractor payments',
                  'Save locally on your device with full data privacy',
                  'Reuse across unlimited projects with zero annual ERP fees',
                  'Backed by a 30-day money-back guarantee',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      size={15}
                      className="text-[#2251FF] shrink-0 mt-0.5 stroke-[2.5]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center">
          <a
            href={CTA_URLS.footer}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCtaClick('footer_cta', CTA_URLS.footer)}
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-[#2251FF] hover:bg-[#1A40D6] text-white text-[13px] font-semibold tracking-wide transition-colors shadow-apple-md"
          >
            <span>Get the Full Excel Workbook</span>
            <ArrowRight size={15} />
          </a>

          <p className="text-[12px] text-[#888888] mt-2.5">
            Instant .xlsx download for Microsoft Excel. One-time payment.
          </p>

          <div className="mt-4 pt-4 border-t border-[#E8E8E6] max-w-md mx-auto">
            <a
              href={CTA_URLS.freeCvrFallback}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackCtaClick('footer_free_cvr_fallback', CTA_URLS.freeCvrFallback)
              }
              className="text-[12px] font-medium text-[#051C2C] hover:text-[#2251FF] underline underline-offset-4 transition-colors"
            >
              Want to test our Excel quality locally first? Download the free Monthly CVR Template
              ($0+)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
