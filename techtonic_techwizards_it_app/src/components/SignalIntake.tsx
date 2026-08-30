/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PipelineStage } from '../types';
import { PipelineTracker } from './PipelineTracker';
import { Play, Globe2, Tag, RotateCcw, AlertCircle } from 'lucide-react';

interface SignalIntakeProps {
  signalText: string;
  setSignalText: (val: string) => void;
  brand: string;
  setBrand: (val: string) => void;
  priorityMarkets: string;
  setPriorityMarkets: (val: string) => void;
  onRunPulse: () => void;
  isStreaming: boolean;
  pipelineStage: PipelineStage;
}

export const SignalIntake: React.FC<SignalIntakeProps> = ({
  signalText,
  setSignalText,
  brand,
  setBrand,
  priorityMarkets,
  setPriorityMarkets,
  onRunPulse,
  isStreaming,
  pipelineStage,
}) => {
  const handleClear = () => {
    setSignalText('');
  };

  return (
    <aside className="w-full lg:w-[320px] xl:w-[340px] flex-none border-b lg:border-b-0 lg:border-r border-zinc-800 flex flex-col bg-[#0D0D0F] p-4 lg:p-5 gap-4 overflow-y-auto">
      {/* Rail Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
            Signal Intake
          </h2>
        </div>
        <button
          type="button"
          onClick={handleClear}
          disabled={isStreaming || !signalText}
          className="flex items-center gap-1 text-[10px] font-mono text-zinc-500 hover:text-zinc-300 disabled:opacity-30 transition-colors uppercase tracking-tight"
          title="Clear intake fields"
        >
          <RotateCcw className="w-3 h-3" />
          <span>RESET</span>
        </button>
      </div>

      {/* Pipeline Visualizer in Sequence */}
      <PipelineTracker currentStage={pipelineStage} isStreaming={isStreaming} />

      {/* Main Intake Form */}
      <div className="space-y-3.5">
        {/* Brand & Market Inputs */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="space-y-1">
            <label htmlFor="brand-input" className="block text-[10px] font-bold text-zinc-500 uppercase tracking-tighter flex items-center gap-1 font-mono">
              <Tag className="w-3 h-3 text-zinc-500" />
              <span>BRAND</span>
            </label>
            <input
              id="brand-input"
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              disabled={isStreaming}
              placeholder="e.g. Dove, Rexona, Vaseline"
              className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1.5 text-xs text-zinc-200 placeholder-zinc-700 focus:outline-none focus:border-blue-500 transition-colors font-mono"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="markets-input" className="block text-[10px] font-bold text-zinc-500 uppercase tracking-tighter flex items-center gap-1 font-mono">
              <Globe2 className="w-3 h-3 text-zinc-500" />
              <span>MARKETS</span>
            </label>
            <input
              id="markets-input"
              type="text"
              value={priorityMarkets}
              onChange={(e) => setPriorityMarkets(e.target.value)}
              disabled={isStreaming}
              placeholder="e.g. UK, India, Brazil"
              className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1.5 text-xs text-zinc-200 placeholder-zinc-700 focus:outline-none focus:border-blue-500 transition-colors font-mono"
            />
          </div>
        </div>

        {/* Large Signal Textarea */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="signal-textarea" className="text-[10px] font-bold text-zinc-500 uppercase tracking-tighter font-mono">
              PASTE CULTURAL SIGNAL
            </label>
            <span className="text-[9px] font-mono text-zinc-600">
              {signalText.length} CHARS
            </span>
          </div>
          <div className="relative">
            <textarea
              id="signal-textarea"
              rows={8}
              value={signalText}
              onChange={(e) => setSignalText(e.target.value)}
              disabled={isStreaming}
              placeholder="Paste a live cultural signal: what happened, on which platforms, how fast it is moving, and how long ago it was detected."
              className="w-full bg-zinc-900 border border-zinc-800 rounded p-3 text-xs leading-relaxed text-zinc-300 placeholder-zinc-700 focus:outline-none focus:border-blue-500 transition-colors font-sans resize-none"
            />
          </div>
        </div>

        {/* Primary Action Button */}
        <button
          id="run-pulse-btn"
          type="button"
          onClick={onRunPulse}
          disabled={isStreaming || !signalText.trim() || !brand.trim()}
          className="w-full bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-bold text-xs py-3 rounded shadow-lg shadow-blue-900/20 transition-all uppercase tracking-widest flex items-center justify-center gap-2 disabled:bg-zinc-800 disabled:text-zinc-600 disabled:cursor-not-allowed font-mono"
        >
          {isStreaming ? (
            <>
              <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>RUNNING PULSE...</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>RUN PULSE ANALYSIS</span>
            </>
          )}
        </button>
      </div>

      {/* Governance Footnote */}
      <div className="mt-auto pt-3 text-[10px] font-mono text-zinc-600 border-t border-zinc-800/60 flex items-start gap-1.5">
        <AlertCircle className="w-3.5 h-3.5 text-zinc-600 flex-shrink-0 mt-0.5" />
        <span>
          Autonomous publishing prohibited. All signals require authenticated brand director sign-off.
        </span>
      </div>
    </aside>
  );
};
