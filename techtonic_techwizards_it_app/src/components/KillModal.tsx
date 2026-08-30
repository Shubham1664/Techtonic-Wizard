/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Skull, AlertTriangle, X, ShieldX } from 'lucide-react';

interface KillModalProps {
  isOpen: boolean;
  onClose: () => void;
  brand: string;
  cardId: string;
  onConfirmKill: () => void;
}

export const KillModal: React.FC<KillModalProps> = ({
  isOpen,
  onClose,
  brand,
  cardId,
  onConfirmKill,
}) => {
  const [killReason, setKillReason] = useState<string>('Negative Brand Safety downside & risk of cultural misinterpretation');
  const [broadcastPodAlert, setBroadcastPodAlert] = useState<boolean>(true);

  if (!isOpen) return null;

  // Named as protocol steps rather than assigned to anyone: the kill switch
  // states what gets reversed, not who is accountable for reversing it.
  const rollbackSteps = [
    `Disarm scheduled draft queues across TikTok, Reels and X for ${brand}`,
    `Cease all creative generation against Card #${cardId}`,
    'Blacklist the associated cultural keywords and hashtags in social listening',
    'File the incident and termination rationale into the brand safety record',
  ];

  const handleKill = () => {
    onConfirmKill();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0D0D0F] border border-zinc-800 rounded max-w-lg w-full p-5 shadow-2xl text-xs font-mono relative">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded bg-rose-950/60 text-rose-400 border border-rose-500/40">
              <Skull className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-rose-300 uppercase tracking-wider">
                Emergency Signal Termination (KILL)
              </h3>
              <p className="text-[10px] text-zinc-500 font-mono">
                Brand Protection Protocol & Production Rollback
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-zinc-500 hover:text-zinc-300 p-1 rounded hover:bg-zinc-900 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Severe Hazard Banner */}
        <div className="bg-rose-950/20 border border-rose-500/30 rounded p-3 mb-4 text-rose-200">
          <div className="flex items-center gap-1.5 font-bold uppercase text-[10px] mb-1 text-rose-400">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Permanent Signal Termination</span>
          </div>
          <p className="text-[11px] text-zinc-300 font-sans leading-relaxed">
            Executing KILL will immediately discard this cultural pulse for <strong className="text-rose-300">{brand}</strong>, revoke asset generation authorization, and trigger automatic rollback protocols.
          </p>
        </div>

        {/* Form */}
        <div className="space-y-3 mb-4">
          <div>
            <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">
              Termination Rationale
            </label>
            <select
              value={killReason}
              onChange={(e) => setKillReason(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-rose-500"
            >
              <option value="Negative Brand Safety downside & risk of cultural misinterpretation">Negative Brand Safety downside & risk of cultural misinterpretation</option>
              <option value="Insufficient Brand Equity Alignment with core purpose">Insufficient Brand Equity Alignment with core purpose</option>
              <option value="Severe regulatory or legal risk in priority markets">Severe regulatory or legal risk in priority markets</option>
              <option value="Competitor ambush or coordinated astroturfing detected">Competitor ambush or coordinated astroturfing detected</option>
              <option value="Cultural window closed / Velocity decayed below activation threshold">Cultural window closed / Velocity decayed below activation threshold</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">
              Rollback Protocol
            </label>
            <ol className="bg-zinc-900 border border-zinc-800 rounded px-3 py-2 space-y-1 text-[11px] text-zinc-400 font-sans list-decimal list-inside">
              {rollbackSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>

        {/* Checkbox */}
        <div className="bg-zinc-900 p-3 rounded border border-zinc-800 mb-4 font-sans text-xs">
          <label className="flex items-start gap-2 cursor-pointer text-zinc-300">
            <input
              type="checkbox"
              checked={broadcastPodAlert}
              onChange={(e) => setBroadcastPodAlert(e.target.checked)}
              className="mt-0.5 rounded border-zinc-700 text-rose-500 focus:ring-rose-500/20 bg-zinc-950"
            />
            <span>Broadcast immediate containment alert to fast-response production pods and lock publishing permissions.</span>
          </label>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 pt-2 border-t border-zinc-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white font-mono text-xs transition-colors uppercase font-bold"
          >
            ABORT
          </button>
          <button
            id="confirm-kill-btn"
            type="button"
            onClick={handleKill}
            className="px-5 py-2 rounded bg-rose-600 hover:bg-rose-500 active:bg-rose-700 text-white font-bold font-mono text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all"
          >
            <ShieldX className="w-4 h-4" />
            <span>CONFIRM TERMINATION (KILL)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
