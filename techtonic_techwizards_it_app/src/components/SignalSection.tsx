/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SignalData } from '../types';
import { Compass, TrendingUp, Clock, ShieldCheck, Share2, Layers } from 'lucide-react';

interface SignalSectionProps {
  signal: SignalData;
  brand: string;
  rawText?: string;
  hasParsingError?: boolean;
}

export const SignalSection: React.FC<SignalSectionProps> = ({
  signal,
  brand,
  rawText,
  hasParsingError,
}) => {
  if (hasParsingError && rawText) {
    return (
      <section className="bg-zinc-900/60 border border-amber-800/60 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2 text-amber-400 font-mono text-xs font-bold">
          <Compass className="w-4 h-4" />
          <span>1. SIGNAL (SCOUT) — RAW FALLBACK</span>
        </div>
        <pre className="text-xs text-zinc-300 font-mono whitespace-pre-wrap">{rawText}</pre>
      </section>
    );
  }

  const getLifecycleColor = (stage: string) => {
    switch (stage) {
      case 'Emerging':
        return 'bg-blue-950/60 text-blue-300 border-blue-500/40';
      case 'Peaking':
        return 'bg-amber-950/60 text-amber-300 border-amber-500/40';
      case 'Decaying':
        return 'bg-rose-950/60 text-rose-300 border-rose-500/40';
      default:
        return 'bg-zinc-800 text-zinc-300 border-zinc-700';
    }
  };

  return (
    <section className="bg-[#0D0D0F] border border-zinc-800 rounded p-4 lg:p-5 transition-all space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded bg-blue-950/50 text-blue-400 border border-blue-800/50">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              1. Signal Intake & Velocity (Scout)
            </h3>
            <p className="text-[10px] text-zinc-500 font-mono">
              Algorithmic Cultural Sourcing & Window Calculation
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Signal Confidence */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 font-mono text-[10px]">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-zinc-500">CONFIDENCE:</span>
            <span className="text-blue-400 font-bold">{signal.signalConfidence}%</span>
          </div>

          {/* Lifecycle Chip */}
          <div
            className={`px-2.5 py-1 rounded font-mono text-[10px] font-bold uppercase border ${getLifecycleColor(
              signal.lifecycle
            )}`}
          >
            ● {signal.lifecycle}
          </div>
        </div>
      </div>

      {/* Main Signal Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        {/* Event description */}
        <div className="md:col-span-2 space-y-3">
          <div>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Identified Cultural Event</span>
            <p className="text-sm font-semibold text-white mt-1 leading-snug">
              {signal.event}
            </p>
          </div>

          {/* Platforms Tagging */}
          <div>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-1.5">
              Active Cultural Platforms
            </span>
            <div className="flex flex-wrap gap-1.5">
              {signal.platforms.map((plat) => (
                <span
                  key={plat}
                  className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 font-mono text-[10px] flex items-center gap-1.5 font-bold uppercase"
                >
                  <Share2 className="w-2.5 h-2.5 text-zinc-500" />
                  <span>{plat}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Velocity and Window Metrics */}
        <div className="space-y-3 bg-zinc-900 border border-zinc-800 rounded p-3.5">
          {/* Velocity Metric */}
          <div>
            <div className="flex items-center gap-1.5 text-zinc-400 text-[10px] font-mono mb-1">
              <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
              <span className="uppercase text-[10px] text-zinc-500 font-bold tracking-tight">Velocity Dynamics</span>
            </div>
            <p className="font-mono text-xs font-semibold text-blue-300">
              {signal.velocity}
            </p>
          </div>

          {/* Window Remaining */}
          <div className="pt-2.5 border-t border-zinc-800">
            <div className="flex items-center gap-1.5 text-zinc-400 text-[10px] font-mono mb-1">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span className="uppercase text-[10px] text-zinc-500 font-bold tracking-tight">Window Remaining</span>
            </div>
            <p className="font-mono text-xs font-semibold text-amber-300">
              {signal.windowRemaining}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
