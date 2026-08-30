/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CulturalFitData, ScoreItem } from '../types';
import { Eye, Award, CheckCircle, Percent } from 'lucide-react';

interface CulturalFitSectionProps {
  culturalFit: CulturalFitData;
  rawText?: string;
  hasParsingError?: boolean;
}

interface ScoreBarProps {
  label: string;
  item: ScoreItem;
}

const ScoreBar: React.FC<ScoreBarProps> = ({ label, item }) => {
  const percentage = Math.min(100, Math.round((item.score / item.max) * 100));

  // Determine bar color according to achievement ratio
  const getBarColor = (pct: number) => {
    if (pct >= 80) return 'bg-blue-500';
    if (pct >= 60) return 'bg-blue-400';
    if (pct >= 40) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-zinc-300 font-medium">{label}</span>
        <div className="flex items-center gap-1.5">
          <span className="text-white font-bold">{item.score}</span>
          <span className="text-zinc-500">/ {item.max}</span>
        </div>
      </div>

      {/* Progress Track */}
      <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden border border-zinc-800 flex">
        <div
          className={`h-full ${getBarColor(percentage)} rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* One-line Evidence */}
      <p className="text-[10px] text-zinc-400 font-sans italic leading-tight pl-0.5">
        "{item.evidence}"
      </p>
    </div>
  );
};

export const CulturalFitSection: React.FC<CulturalFitSectionProps> = ({
  culturalFit,
  rawText,
  hasParsingError,
}) => {
  if (hasParsingError && rawText) {
    return (
      <section className="bg-zinc-900/60 border border-amber-800/60 rounded p-4">
        <div className="flex items-center gap-2 mb-2 text-amber-400 font-mono text-xs font-bold">
          <Eye className="w-4 h-4" />
          <span>2. CULTURAL FIT (LENS) — RAW FALLBACK</span>
        </div>
        <pre className="text-xs text-zinc-300 font-mono whitespace-pre-wrap">{rawText}</pre>
      </section>
    );
  }

  const getTotalColor = (score: number) => {
    if (score >= 80) return 'text-blue-400 border-blue-500/40 bg-blue-950/20';
    if (score >= 60) return 'text-amber-400 border-amber-500/40 bg-amber-950/20';
    return 'text-rose-400 border-rose-500/40 bg-rose-950/20';
  };

  return (
    <section className="bg-[#0D0D0F] border border-zinc-800 rounded p-4 lg:p-5 transition-all space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded bg-blue-950/50 text-blue-400 border border-blue-800/50">
            <Eye className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              2. Cultural Fit Assessment (Lens)
            </h3>
            <p className="text-[10px] text-zinc-500 font-mono">
              Unilever 100-Point Weighted Brand Resonance Framework
            </p>
          </div>
        </div>

        {/* Aggregate Score & Confidence Pod */}
        <div className="flex items-center gap-3">
          {/* Separate Confidence Percentage */}
          <div className="text-right font-mono">
            <span className="text-[9px] text-zinc-500 uppercase block leading-none">Fit Confidence</span>
            <span className="text-xs font-bold text-blue-400 flex items-center justify-end gap-0.5 mt-0.5">
              <Percent className="w-3 h-3 text-blue-500" />
              {culturalFit.confidencePercentage}%
            </span>
          </div>

          {/* Large Total Score out of 100 */}
          <div
            className={`px-3.5 py-1.5 rounded border flex items-baseline gap-1 font-mono ${getTotalColor(
              culturalFit.totalScore
            )}`}
          >
            <span className="text-2xl font-black tracking-tight">{culturalFit.totalScore}</span>
            <span className="text-xs text-zinc-500 font-semibold">/100</span>
          </div>
        </div>
      </div>

      {/* 5 Horizontal Score Bars with Evidence */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
        {/* 1. Brand Equity Alignment (out of 30) */}
        <ScoreBar
          label="Brand Equity Alignment (max 30)"
          item={culturalFit.brandEquityAlignment}
        />

        {/* 2. Cultural Momentum (out of 25) */}
        <ScoreBar
          label="Cultural Momentum (max 25)"
          item={culturalFit.culturalMomentum}
        />

        {/* 3. Audience Overlap (out of 20) */}
        <ScoreBar
          label="Audience Overlap (max 20)"
          item={culturalFit.audienceOverlap}
        />

        {/* 4. Executional Feasibility (out of 15) */}
        <ScoreBar
          label="Executional Feasibility (max 15)"
          item={culturalFit.executionalFeasibility}
        />

        {/* 5. Risk-Adjusted Headroom (out of 10) - Full width or spans column */}
        <div className="md:col-span-2">
          <ScoreBar
            label="Risk-Adjusted Headroom (max 10)"
            item={culturalFit.riskAdjustedHeadroom}
          />
        </div>
      </div>
    </section>
  );
};
