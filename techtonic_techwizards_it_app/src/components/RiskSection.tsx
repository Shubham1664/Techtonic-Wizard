/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { RiskData, RiskTier } from '../types';
import { Shield, CheckCircle2, AlertTriangle, XCircle, Ban, AlertOctagon, Search } from 'lucide-react';

interface RiskSectionProps {
  risk: RiskData;
  rawText?: string;
  hasParsingError?: boolean;
}

export const RiskSection: React.FC<RiskSectionProps> = ({
  risk,
  rawText,
  hasParsingError,
}) => {
  if (hasParsingError && rawText) {
    return (
      <section className="bg-zinc-900/60 border border-amber-800/60 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2 text-amber-400 font-mono text-xs font-bold">
          <Shield className="w-4 h-4" />
          <span>3. RISK (SHIELD) — RAW FALLBACK</span>
        </div>
        <pre className="text-xs text-zinc-300 font-mono whitespace-pre-wrap">{rawText}</pre>
      </section>
    );
  }

  const getTierBadge = (tier: RiskTier) => {
    switch (tier) {
      case 'R1':
        return {
          bg: 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300',
          label: 'R1 LOW RISK',
          sub: 'Routine Fast-Track Authorization',
        };
      case 'R2':
        return {
          bg: 'bg-amber-950/60 border-amber-500/50 text-amber-300',
          label: 'R2 MEDIUM RISK',
          sub: 'Guarded Narrative & Pod Review',
        };
      case 'R3':
        return {
          bg: 'bg-orange-950/60 border-orange-500/50 text-orange-300',
          label: 'R3 ELEVATED RISK',
          sub: 'Mandatory VP Sign-Off Required',
        };
      case 'R4':
        return {
          bg: 'bg-rose-950/60 border-rose-500/50 text-rose-300 animate-pulse',
          label: 'R4 CRITICAL HAZARD',
          sub: 'Automatic Disqualification / Kill',
        };
      default:
        return {
          bg: 'bg-zinc-800 border-zinc-700 text-zinc-300',
          label: tier,
          sub: '',
        };
    }
  };

  const badgeInfo = getTierBadge(risk.riskTier);
  const publicRecord = risk.publicRecord;
  const showPublicRecord = publicRecord && publicRecord.searchStatus !== 'not_applicable';

  const renderStatusIcon = (status: 'pass' | 'flag' | 'fail') => {
    switch (status) {
      case 'pass':
        return (
          <span className="flex items-center gap-1 text-[11px] font-mono font-bold text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>PASS</span>
          </span>
        );
      case 'flag':
        return (
          <span className="flex items-center gap-1 text-[11px] font-mono font-bold text-amber-400">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>FLAG</span>
          </span>
        );
      case 'fail':
        return (
          <span className="flex items-center gap-1 text-[11px] font-mono font-bold text-rose-400">
            <XCircle className="w-3.5 h-3.5" />
            <span>FAIL</span>
          </span>
        );
    }
  };

  return (
    <section className="bg-[#0D0D0F] border border-zinc-800 rounded p-4 lg:p-5 transition-all space-y-4">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded bg-rose-950/40 text-rose-400 border border-rose-800/40">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              3. Risk & Brand Safety Audits (Shield)
            </h3>
            <p className="text-[10px] text-zinc-500 font-mono">
              Unilever 6-Point Compliance & Prohibitions Matrix
            </p>
          </div>
        </div>

        <div className={`px-3 py-1 rounded border text-right font-mono ${badgeInfo.bg}`}>
          <div className="text-xs font-black tracking-wider flex items-center gap-1.5 justify-end">
            <AlertOctagon className="w-3.5 h-3.5" />
            <span>{badgeInfo.label}</span>
          </div>
          <div className="text-[9px] opacity-80 uppercase tracking-tight">
            {risk.riskTierDescription || badgeInfo.sub}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">
          Compliance & Safety Verification Matrix
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {risk.checks.map((check) => (
            <div
              key={check.id}
              className="p-2.5 rounded bg-zinc-900 border border-zinc-800 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-mono text-xs font-semibold text-zinc-200 truncate">
                  {check.name}
                </span>
                {renderStatusIcon(check.status)}
              </div>
              <p className="text-[11px] text-zinc-400 leading-snug font-sans">{check.note}</p>
            </div>
          ))}
        </div>
      </div>

      {showPublicRecord && (
        <div className="bg-zinc-900 border border-zinc-700 rounded p-3.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-zinc-200 font-mono text-[10px] font-bold uppercase tracking-wider">
              <Search className="w-3.5 h-3.5 text-blue-400" />
              <span>Public record — {publicRecord.subject}</span>
            </div>
            <span
              className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border ${
                publicRecord.searchStatus === 'retrieved'
                  ? 'border-emerald-800/50 bg-emerald-950/40 text-emerald-300'
                  : 'border-amber-800/50 bg-amber-950/40 text-amber-300'
              }`}
            >
              {publicRecord.searchStatus === 'retrieved' ? 'search retrieved' : 'search unavailable'}
            </span>
          </div>
          {publicRecord.findings.length > 0 ? (
            <ul className="space-y-1.5">
              {publicRecord.findings.map((item, idx) => (
                <li
                  key={idx}
                  className="text-[11px] text-zinc-200 font-sans bg-zinc-950/60 p-2 rounded border border-zinc-800"
                >
                  <span className="leading-snug">{item.fact}</span>
                  <span className="block mt-0.5 font-mono text-[10px] text-zinc-500">
                    Source: {item.source}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[11px] text-amber-200/80 font-sans">
              No public-record brief retrieved. Listed under Could not verify — do not treat memory as a
              source.
            </p>
          )}
        </div>
      )}

      <div className="bg-rose-950/20 border border-rose-900/40 rounded p-3.5 space-y-2">
        <div className="flex items-center gap-1.5 text-rose-400 font-mono text-[10px] font-bold uppercase tracking-wider">
          <Ban className="w-3.5 h-3.5 text-rose-400" />
          <span>Strict Guardrails & Must-Not-Say Prohibitions</span>
        </div>

        <ul className="space-y-1.5">
          {risk.mustNotSay.map((item, idx) => (
            <li
              key={idx}
              className="text-xs text-rose-200 font-sans flex items-start gap-2 bg-zinc-900/80 p-2 rounded border border-rose-900/30"
            >
              <span className="font-mono text-rose-400 font-bold text-[10px] mt-0.5 select-none">
                [PROHIBITED]
              </span>
              <span className="leading-snug">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
