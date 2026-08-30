/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { SignalIntake } from './components/SignalIntake';
import { PulseActionCardView } from './components/PulseActionCardView';
import { KillModal } from './components/KillModal';
import { RawOutputDrawer } from './components/RawOutputDrawer';
import { PulseActionCard, PipelineStage } from './types';
import { Radio } from 'lucide-react';

export default function App() {
  // Signal Intake state. Empty by default: the operator supplies every signal.
  const [signalText, setSignalText] = useState<string>('');
  const [brand, setBrand] = useState<string>('');
  const [priorityMarkets, setPriorityMarkets] = useState<string>('');

  // Active Action Card. Starts empty: a card must come from a model run, never from sample data.
  const [currentCard, setCurrentCard] = useState<PulseActionCard | null>(null);
  const [killNotice, setKillNotice] = useState<string | null>(null);

  // Pipeline Execution state
  const [pipelineStage, setPipelineStage] = useState<PipelineStage>('SCOUT');
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);

  // Modals and Drawers
  const [showRawDrawer, setShowRawDrawer] = useState<boolean>(false);
  const [isKillModalOpen, setIsKillModalOpen] = useState<boolean>(false);

  const stampTime = () => `${new Date().toISOString().slice(0, 19).replace('T', ' ')} UTC`;

  // Run Pulse Pipeline
  const handleRunPulse = async () => {
    if (!signalText.trim()) return;

    setIsStreaming(true);
    setApiError(null);
    setKillNotice(null);

    // Sequence stages for operational transparency
    setPipelineStage('SCOUT');

    // Simulate stage stepping while fetch runs
    const stageTimer1 = setTimeout(() => setPipelineStage('LENS'), 700);
    const stageTimer2 = setTimeout(() => setPipelineStage('SHIELD'), 1400);
    const stageTimer3 = setTimeout(() => setPipelineStage('LEDGER'), 2100);
    const stageTimer4 = setTimeout(() => setPipelineStage('FORGE'), 2800);

    try {
      const response = await fetch('/api/pulse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          signalText,
          brand,
          priorityMarkets,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `HTTP ${response.status} Error`);
      }

      if (data.card) {
        setCurrentCard(data.card);
        setPipelineStage('COMPLETE');
      } else {
        throw new Error('No card returned in payload');
      }
    } catch (err: any) {
      console.error('Pulse execution failed:', err);
      setApiError(err.message || 'Operational execution failed');
      setCurrentCard(null);
      setPipelineStage('SCOUT');
    } finally {
      clearTimeout(stageTimer1);
      clearTimeout(stageTimer2);
      clearTimeout(stageTimer3);
      clearTimeout(stageTimer4);
      setIsStreaming(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-zinc-100 flex flex-col font-sans selection:bg-blue-500/30 selection:text-blue-200">
      {/* Top Operational Header */}
      <Header
        showRawOutput={showRawDrawer}
        onToggleRawOutput={() => setShowRawDrawer(!showRawDrawer)}
        activeCardId={currentCard?.id}
        isStreaming={isStreaming}
      />

      {/* Main Operational Split Console Layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Rail: Signal Intake & 5-Stage Pipeline Indicator */}
        <SignalIntake
          signalText={signalText}
          setSignalText={setSignalText}
          brand={brand}
          setBrand={setBrand}
          priorityMarkets={priorityMarkets}
          setPriorityMarkets={setPriorityMarkets}
          onRunPulse={handleRunPulse}
          isStreaming={isStreaming}
          pipelineStage={pipelineStage}
        />

        {/* Main Content Area: Structured Pulse Action Card */}
        <main className="flex-1 flex flex-col bg-zinc-950/40 overflow-hidden relative">
          {/* Subtle grid background pattern */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
              backgroundSize: '24px 24px',
            }}
          />

          {apiError && (
            <div className="m-4 lg:m-6 p-4 rounded-lg bg-red-950/40 border border-red-900/60 flex items-start gap-3 text-red-300">
              <div className="p-1 rounded bg-red-900/40 text-red-400 mt-0.5">
                <Radio className="w-4 h-4" />
              </div>
              <div className="flex-1 font-mono text-xs">
                <div className="font-bold text-red-200 uppercase tracking-wider mb-1 flex items-center gap-2">
                  <span>PULSE Model Execution Error</span>
                </div>
                <p className="text-red-300/90 leading-relaxed">{apiError}</p>
              </div>
            </div>
          )}

          {killNotice && (
            <div className="mx-4 lg:mx-6 mt-4 lg:mt-6 px-4 py-2 rounded border border-zinc-800 bg-zinc-900/60 font-mono text-xs uppercase tracking-wider text-zinc-300">
              {killNotice}
            </div>
          )}

          {currentCard ? (
            <PulseActionCardView
              card={currentCard}
              onOpenKillModal={() => setIsKillModalOpen(true)}
            />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center font-mono">
              <div className="p-4 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-600 mb-4">
                <Radio className="w-8 h-8" />
              </div>
              <h3 className="text-sm font-bold text-zinc-300 uppercase tracking-wider mb-1">
                Awaiting Cultural Signal Input
              </h3>
              <p className="text-xs text-zinc-500 max-w-sm">
                Enter a brand and paste a cultural signal on the left, then click{' '}
                <strong className="text-blue-400">RUN PULSE ANALYSIS</strong> to run the 5-stage
                Unilever decision engine.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* Modals & Drawers */}
      {currentCard && (
        <>
          <KillModal
            isOpen={isKillModalOpen}
            onClose={() => setIsKillModalOpen(false)}
            brand={currentCard.brand}
            cardId={currentCard.id}
            onConfirmKill={() => setKillNotice(`Signal killed — ${stampTime()}`)}
          />

          <RawOutputDrawer
            isOpen={showRawDrawer}
            onClose={() => setShowRawDrawer(false)}
            rawText={currentCard.rawOutput}
            cardId={currentCard.id}
          />
        </>
      )}
    </div>
  );
}
