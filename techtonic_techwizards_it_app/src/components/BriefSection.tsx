/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BriefData } from '../types';
import { Hammer, ChevronDown, ChevronUp, Sparkles, MessageSquare, Target, Film } from 'lucide-react';

interface BriefSectionProps {
  brief?: BriefData;
  rawText?: string;
  hasParsingError?: boolean;
}

export const BriefSection: React.FC<BriefSectionProps> = ({
  brief,
  rawText,
  hasParsingError,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  if (!brief && !rawText) {
    return null;
  }

  if (hasParsingError && rawText) {
    return (
      <section className="bg-zinc-900/60 border border-amber-800/60 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2 text-amber-400 font-mono text-xs font-bold">
          <Hammer className="w-4 h-4" />
          <span>5. BRIEF (FORGE) — RAW FALLBACK</span>
        </div>
        <pre className="text-xs text-zinc-300 font-mono whitespace-pre-wrap">{rawText}</pre>
      </section>
    );
  }

  if (!brief) return null;

  return (
    <section className="bg-[#0D0D0F] border border-zinc-800 rounded overflow-hidden transition-all">
      {/* Collapsible Header */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-4 lg:p-5 flex items-center justify-between bg-[#0D0D0F] hover:bg-zinc-900/60 border-b border-zinc-800 text-left transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded bg-blue-950/50 text-blue-400 border border-blue-800/50">
            <Hammer className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                5. Fast-Response Creative Brief (Forge)
              </h3>
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                COLLAPSIBLE
              </span>
            </div>
            <p className="text-[10px] text-zinc-500 font-mono">
              Creative Angle, Messaging Hierarchy & Channel Formats
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-zinc-400 font-mono text-[10px] uppercase font-bold tracking-wider">
          <span>{isOpen ? 'COLLAPSE' : 'EXPAND'}</span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {/* Collapsible Content */}
      {isOpen && (
        <div className="p-4 lg:p-5 space-y-4 text-xs">
          {/* Core Hook & Reactive Angle */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-zinc-900 border border-zinc-800 rounded p-3.5">
              <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider block mb-1 font-bold">
                Core Creative Hook
              </span>
              <p className="text-xs font-semibold text-white leading-snug">
                {brief.coreHook}
              </p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded p-3.5">
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block mb-1 font-bold">
                Reactive Cultural Angle
              </span>
              <p className="text-xs text-zinc-300 leading-snug">
                {brief.reactiveAngle}
              </p>
            </div>
          </div>

          {/* Key Copy & Tone of Voice */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2 bg-zinc-900 border border-zinc-800 rounded p-3.5">
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block mb-1.5 flex items-center gap-1">
                <MessageSquare className="w-3 h-3 text-blue-400" />
                <span>Key Copy / Primary Messaging</span>
              </span>
              <p className="text-xs font-mono text-blue-300 bg-zinc-950 p-3 rounded border border-zinc-800 leading-relaxed">
                {brief.keyCopy}
              </p>
            </div>

            <div className="space-y-3">
              <div className="bg-zinc-900 border border-zinc-800 rounded p-3">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-0.5">
                  Tone of Voice
                </span>
                <p className="text-xs font-semibold text-zinc-200">
                  {brief.toneOfVoice}
                </p>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded p-3">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-0.5 flex items-center gap-1">
                  <Target className="w-3 h-3 text-blue-400" />
                  <span>Target Microsegment</span>
                </span>
                <p className="text-xs text-zinc-300">
                  {brief.targetMicrosegment}
                </p>
              </div>
            </div>
          </div>

          {/* Channel-by-Channel Execution Specs */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block font-bold">
              Channel-Specific Asset Specifications
            </span>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {brief.channelSpecs.map((spec, i) => (
                <div
                  key={i}
                  className="bg-zinc-900 border border-zinc-800 rounded p-3 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-mono text-xs font-bold text-white">
                        {spec.platform}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400 px-1.5 py-0.5 rounded bg-zinc-950 border border-zinc-800">
                        {spec.format}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-400 leading-snug mb-2 font-sans">
                      {spec.concept}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-zinc-800 font-mono text-[10px] text-blue-300 bg-zinc-950 p-2 rounded">
                    <span className="text-zinc-500 block text-[9px] uppercase">Draft Script / Caption:</span>
                    {spec.captionOrScript}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
