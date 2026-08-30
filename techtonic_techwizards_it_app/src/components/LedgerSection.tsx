/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LedgerData, Verdict } from '../types';
import { Gauge, ShieldCheck, HelpCircle, Ban, FileCheck2 } from 'lucide-react';

interface LedgerSectionProps {
  ledger: LedgerData;
  onOpenKillModal: () => void;
  rawText?: string;
  hasParsingError?: boolean;
}

const verdictStyle = (verdict: Verdict): string => {
  switch (verdict) {
    case 'GO':
      return 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40';
    case 'CONDITIONAL GO':
      return 'bg-blue-950/60 text-blue-300 border-blue-500/40';
    case 'HOLD':
      return 'bg-amber-950/60 text-amber-300 border-amber-500/40';
    case 'NO-GO':
    default:
      return 'bg-red-950/60 text-red-300 border-red-500/40';
  }
};

// Below 60% the prompt forbids a GO, so the bar changes colour at the same line.
const confidenceStyle = (pct: number) =>
  pct >= 80 ? 'bg-emerald-400' : pct >= 60 ? 'bg-blue-400' : 'bg-amber-400';

export const LedgerSection: React.FC<LedgerSectionProps> = ({
  ledger,
  onOpenKillModal,
  rawText,
  hasParsingError,
}) => {
  if (hasParsingError && rawText) {
    return (
      <section className="bg-zinc-900/60 border border-amber-800/60 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2 text-amber-400 font-mono text-xs font-bold">
          <Gauge className="w-4 h-4" />
          <span>4. VERDICT &amp; CONFIDENCE — RAW FALLBACK</span>
        </div>
        <pre className="text-xs text-zinc-300 font-mono whitespace-pre-wrap">{rawText}</pre>
      </section>
    );
  }

  return (
    <section className="bg-[#0D0D0F] border border-zinc-800 rounded overflow-hidden">
      <div className="p-4 lg:p-5 border-b border-zinc-800 flex items-center gap-2.5">
        <div className="p-1.5 rounded bg-blue-950/50 text-blue-400 border border-blue-800/50">
          <Gauge className="w-4 h-4" />
        </div>
        <div>
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
            4. Verdict &amp; Confidence (Ledger)
          </h3>
          <p className="text-[10px] text-zinc-500 font-mono">
            What we concluded, how sure we are, and what we could not check
          </p>
        </div>
      </div>

      <div className="p-4 lg:p-5 space-y-4 text-xs">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <span
            className={`px-3 py-1.5 rounded border font-mono text-sm font-bold tracking-wider self-start ${verdictStyle(
              ledger.verdict
            )}`}
          >
            {ledger.verdict}
          </span>

          <div className="flex-1 min-w-0">
            <div className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-1">
              <span>Confidence</span>
              <strong className="text-sm text-zinc-100">{ledger.confidencePercentage}%</strong>
            </div>
            <div className="h-1.5 w-full rounded bg-zinc-800 overflow-hidden">
              <div
                className={`h-full rounded ${confidenceStyle(ledger.confidencePercentage)}`}
                style={{ width: `${Math.max(0, Math.min(100, ledger.confidencePercentage))}%` }}
              />
            </div>
          </div>
        </div>

        <p className="text-zinc-300 leading-relaxed font-sans text-[11px] border-l-2 border-zinc-700 pl-3">
          {ledger.confidenceBasis}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="bg-zinc-900 border border-zinc-800 rounded p-3.5">
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-2 font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              <span>Verified Against</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {ledger.verifiedAgainst.length > 0 ? (
                ledger.verifiedAgainst.map((source, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded border border-emerald-800/50 bg-emerald-950/40 text-emerald-300 font-mono text-[10px]"
                  >
                    {source}
                  </span>
                ))
              ) : (
                <span className="text-zinc-500 font-mono text-[10px]">No dossiers active</span>
              )}
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded p-3.5">
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-2 font-bold flex items-center gap-1.5">
              <FileCheck2 className="w-3 h-3 text-amber-400" />
              <span>Ungrounded</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {ledger.ungrounded.length > 0 ? (
                ledger.ungrounded.map((gap, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded border border-amber-800/50 bg-amber-950/40 text-amber-300 font-mono text-[10px]"
                  >
                    {gap}
                  </span>
                ))
              ) : (
                <span className="text-zinc-500 font-mono text-[10px]">
                  Full dossier coverage for this run
                </span>
              )}
            </div>
          </div>
        </div>

        <div>
          <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-2 font-bold flex items-center gap-1.5">
            <HelpCircle className="w-3 h-3 text-amber-400" />
            <span>Could Not Verify ({ledger.couldNotVerify.length})</span>
          </span>
          {ledger.couldNotVerify.length > 0 ? (
            <ul className="space-y-1.5">
              {ledger.couldNotVerify.map((item, i) => (
                <li
                  key={i}
                  className="bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-[11px] font-sans"
                >
                  <span className="text-zinc-200">{item.missing}</span>
                  <span className="text-zinc-500 font-mono text-[10px] block mt-0.5">
                    Closed by: {item.whatWouldCloseIt}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-zinc-500 font-mono text-[10px]">Nothing material outstanding.</p>
          )}
        </div>

        {ledger.conditions && ledger.conditions.length > 0 && (
          <div className="bg-zinc-900 border border-zinc-800 rounded p-3.5">
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-2 font-bold block">
              Conditions
            </span>
            <ul className="space-y-1 text-zinc-300 text-[11px] font-sans">
              {ledger.conditions.map((condition, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-blue-400 font-mono">›</span>
                  <span className="leading-snug">{condition}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 pt-1 border-t border-zinc-800">
          <p className="text-[10px] font-mono text-zinc-500 leading-snug">
            Pulse does not publish. Revocation stays available at all times.
          </p>
          <button
            type="button"
            onClick={onOpenKillModal}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded border border-red-900/60 bg-red-950/40 text-red-300 hover:bg-red-950/70 font-mono text-[10px] uppercase tracking-wider font-bold transition-colors"
          >
            <Ban className="w-3 h-3" />
            <span>Kill Signal</span>
          </button>
        </div>
      </div>
    </section>
  );
};
