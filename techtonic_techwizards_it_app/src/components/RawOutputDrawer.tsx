/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { FileCode2, X, Copy, Check, Terminal } from 'lucide-react';

interface RawOutputDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  rawText: string;
  cardId: string;
}

export const RawOutputDrawer: React.FC<RawOutputDrawerProps> = ({
  isOpen,
  onClose,
  rawText,
  cardId,
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(rawText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-y-0 right-0 z-40 w-full max-w-xl bg-[#0D0D0F] border-l border-zinc-800 shadow-2xl flex flex-col font-mono text-xs animate-in slide-in-from-right duration-200">
      {/* Drawer Header */}
      <div className="p-4 border-b border-zinc-800 flex items-center justify-between bg-[#0D0D0F]">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded bg-zinc-900 border border-zinc-800 text-blue-400">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-white uppercase tracking-wider text-xs">
              Raw Model Output Inspector
            </h3>
            <p className="text-[10px] text-zinc-500 font-mono">
              Unparsed Source Verification for Card #{cardId}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-[10px] uppercase font-bold tracking-wider transition-colors"
            title="Copy raw text to clipboard"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-blue-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'COPIED' : 'COPY'}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-zinc-500 hover:text-white p-1 rounded hover:bg-zinc-900 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Raw Content View */}
      <div className="flex-1 p-4 overflow-y-auto bg-[#0a0a0b]">
        <div className="bg-zinc-900 border border-zinc-800 rounded p-4 text-zinc-300 font-mono text-[11px] leading-relaxed whitespace-pre-wrap selection:bg-blue-500/30">
          {rawText || '// No raw model output available for this card.'}
        </div>
      </div>

      {/* Footer Info */}
      <div className="p-3.5 border-t border-zinc-800 bg-[#0D0D0F] text-[10px] text-zinc-500 flex items-center justify-between">
        <span>Parser Engine: Strict Component Mapper v3.4</span>
        <span>Output Encoding: UTF-8</span>
      </div>
    </div>
  );
};
