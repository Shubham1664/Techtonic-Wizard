/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Activity, ShieldAlert, Radio, FileCode2, Clock, Sparkles } from 'lucide-react';

interface HeaderProps {
  showRawOutput: boolean;
  onToggleRawOutput: () => void;
  activeCardId?: string;
  isStreaming: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  showRawOutput,
  onToggleRawOutput,
  activeCardId,
  isStreaming,
}) => {
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toISOString().replace('T', ' ').slice(0, 19) + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="border-b border-zinc-800 bg-[#0D0D0F] backdrop-blur sticky top-0 z-30 px-5 py-3 flex items-center justify-between text-xs">
      {/* Brand Identity & Title */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-pulse shadow-sm shadow-blue-500/50"></div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold tracking-widest text-xs text-white font-mono">PULSE // V4.2</span>
              <span className="text-zinc-600 font-mono text-[11px]">|</span>
              <span className="text-zinc-400 font-medium text-xs">Real-Time Cultural Response Agent</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-zinc-900 text-blue-400 border border-zinc-800">
                UNILEVER CONSOLE
              </span>
            </div>
            <p className="text-[10px] text-zinc-500 font-mono leading-none mt-0.5 uppercase tracking-tight">
              Brand Governance & Rapid Intervention Framework
            </p>
          </div>
        </div>
      </div>

      {/* System Telemetry & Controls */}
      <div className="flex items-center gap-3">
        {/* Live Active Card Indicator */}
        {activeCardId && (
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 font-mono text-[10px] text-zinc-400">
            <span className="text-zinc-500">NODE:</span>
            <span className="text-blue-400 font-bold">{activeCardId}</span>
          </div>
        )}

        {/* Live Engine Status */}
        <div className="flex items-center gap-2 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800">
          <span className="relative flex h-2 w-2">
            {isStreaming ? (
              <>
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </>
            ) : (
              <>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </>
            )}
          </span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider">
            {isStreaming ? (
              <span className="text-blue-400">PIPELINE_ACTIVE</span>
            ) : (
              <span className="text-zinc-400">SYSTEM_READY</span>
            )}
          </span>
        </div>

        {/* Live UTC Clock */}
        <div className="hidden lg:flex items-center gap-1.5 text-zinc-500 font-mono text-[10px]">
          <Clock className="w-3.5 h-3.5 text-zinc-600" />
          <span>{currentTime || '2026-08-18 00:00:00 UTC'}</span>
        </div>

        {/* Raw Output Toggle Button */}
        <button
          id="toggle-raw-output-btn"
          type="button"
          onClick={onToggleRawOutput}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded border font-mono text-[11px] font-bold uppercase tracking-wider transition-all ${
            showRawOutput
              ? 'bg-blue-950/50 border-blue-500/60 text-blue-300 shadow-sm shadow-blue-950'
              : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
          }`}
          title="Toggle Raw Model Output for verification"
        >
          <FileCode2 className="w-3.5 h-3.5" />
          <span>RAW OUTPUT</span>
          <span className={`w-1.5 h-1.5 rounded-full ${showRawOutput ? 'bg-blue-400' : 'bg-zinc-600'}`} />
        </button>
      </div>
    </header>
  );
};
