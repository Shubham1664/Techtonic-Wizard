/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PipelineStage } from '../types';
import { Compass, Eye, Shield, GitFork, Hammer, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';

interface PipelineTrackerProps {
  currentStage: PipelineStage;
  isStreaming: boolean;
}

const STAGES: Array<{
  id: PipelineStage;
  label: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'SCOUT', label: '1. SCOUT', sub: 'Signal & Velocity', icon: Compass },
  { id: 'LENS', label: '2. LENS', sub: 'Cultural Fit (100pt)', icon: Eye },
  { id: 'SHIELD', label: '3. SHIELD', sub: 'Risk Tier & Prohibitions', icon: Shield },
  { id: 'LEDGER', label: '4. LEDGER', sub: 'Verdict & Confidence', icon: GitFork },
  { id: 'FORGE', label: '5. FORGE', sub: 'Creative Brief & Handoff', icon: Hammer },
];

export const PipelineTracker: React.FC<PipelineTrackerProps> = ({
  currentStage,
  isStreaming,
}) => {
  const getStageStatus = (stageId: PipelineStage, index: number) => {
    if (currentStage === 'IDLE') return 'idle';
    if (currentStage === 'FAILED') return 'failed';
    if (currentStage === 'COMPLETE') return 'completed';

    const stageOrder: PipelineStage[] = ['SCOUT', 'LENS', 'SHIELD', 'LEDGER', 'FORGE'];
    const currentIndex = stageOrder.indexOf(currentStage);

    if (index < currentIndex) return 'completed';
    if (index === currentIndex) return 'active';
    return 'pending';
  };

  return (
    <div className="bg-[#0A0A0B] border border-zinc-800 rounded p-3 space-y-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] font-bold text-zinc-400 uppercase tracking-tight">Pipeline Activity</span>
        </div>
        <span className="font-mono text-[10px]">
          {currentStage === 'COMPLETE' ? (
            <span className="text-blue-400 font-bold">ALL 5 VERIFIED</span>
          ) : currentStage === 'IDLE' ? (
            <span className="text-zinc-600">IDLE</span>
          ) : (
            <span className="text-blue-400 font-bold animate-pulse">STAGE: {currentStage}</span>
          )}
        </span>
      </div>

      {/* Segmented Bar Track */}
      <div className="flex gap-1">
        {STAGES.map((stage, idx) => {
          const status = getStageStatus(stage.id, idx);
          return (
            <div
              key={stage.id}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                status === 'completed'
                  ? 'bg-blue-500 opacity-100 shadow-sm shadow-blue-500/40'
                  : status === 'active'
                  ? 'bg-blue-400 animate-pulse'
                  : 'bg-zinc-800'
              }`}
            />
          );
        })}
      </div>

      {/* Stage Labels Bar */}
      <div className="flex justify-between text-[9px] font-mono text-zinc-500 uppercase tracking-tighter">
        {STAGES.map((stage, idx) => {
          const status = getStageStatus(stage.id, idx);
          return (
            <span
              key={stage.id}
              className={
                status === 'completed' || status === 'active'
                  ? 'text-blue-400 font-semibold'
                  : 'text-zinc-600'
              }
            >
              {stage.id}
            </span>
          );
        })}
      </div>
    </div>
  );
};
