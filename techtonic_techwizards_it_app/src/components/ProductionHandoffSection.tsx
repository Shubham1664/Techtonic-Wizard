/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ProductionHandoffData } from '../types';
import { Layers, ChevronDown, ChevronUp, CheckSquare, Cpu } from 'lucide-react';

interface ProductionHandoffSectionProps {
  handoff?: ProductionHandoffData;
  rawText?: string;
  hasParsingError?: boolean;
}

export const ProductionHandoffSection: React.FC<ProductionHandoffSectionProps> = ({
  handoff,
  rawText,
  hasParsingError,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  if (!handoff && !rawText) {
    return null;
  }

  if (hasParsingError && rawText) {
    return (
      <section className="bg-zinc-900/60 border border-amber-800/60 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2 text-amber-400 font-mono text-xs font-bold">
          <Layers className="w-4 h-4" />
          <span>6. PRODUCTION HANDOFF — RAW FALLBACK</span>
        </div>
        <pre className="text-xs text-zinc-300 font-mono whitespace-pre-wrap">{rawText}</pre>
      </section>
    );
  }

  if (!handoff) return null;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'READY':
        return 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40';
      case 'IN_PROGRESS':
        return 'bg-amber-950/60 text-amber-300 border-amber-500/40';
      case 'QUEUED':
      default:
        return 'bg-zinc-800 text-zinc-400 border-zinc-700';
    }
  };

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
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                6. Production Handoff (Forge)
              </h3>
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                COLLAPSIBLE
              </span>
            </div>
            <p className="text-[10px] text-zinc-500 font-mono">
              Deliverables Matrix & Rapid Asset Creation Directives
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
          {/* Deliverables Checklist */}
          <div>
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block mb-2 font-bold flex items-center gap-1">
              <CheckSquare className="w-3 h-3 text-blue-400" />
              <span>Immediate Deliverables</span>
            </span>

            <div className="border border-zinc-800 rounded overflow-hidden">
              <table className="w-full text-left font-mono text-[11px]">
                <thead className="bg-zinc-950 text-zinc-500 border-b border-zinc-800">
                  <tr>
                    <th className="py-2.5 px-3.5">DELIVERABLE</th>
                    <th className="py-2.5 px-3.5">ETA</th>
                    <th className="py-2.5 px-3.5 text-right">STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60 bg-zinc-900/40">
                  {handoff.deliverables.map((d, i) => (
                    <tr key={i} className="hover:bg-zinc-900/80">
                      <td className="py-2.5 px-3.5 font-sans font-medium text-zinc-200">{d.item}</td>
                      <td className="py-2.5 px-3.5 text-amber-300 font-semibold">{d.eta}</td>
                      <td className="py-2.5 px-3.5 text-right">
                        <span className={`px-2 py-0.5 rounded text-[10px] border ${getStatusBadge(d.status)}`}>
                          {d.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Asset Directives */}
          <div className="bg-zinc-900 border border-zinc-800 rounded p-3.5">
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block mb-2 font-bold flex items-center gap-1">
              <Cpu className="w-3 h-3 text-blue-400" />
              <span>Rapid Asset Creation Directives</span>
            </span>
            <ul className="space-y-1.5 text-zinc-300 text-[11px] font-sans">
              {handoff.assetCreationDirectives.map((dir, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-blue-400 font-mono">›</span>
                  <span className="leading-snug">{dir}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
};
