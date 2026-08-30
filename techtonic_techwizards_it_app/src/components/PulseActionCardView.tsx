/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PulseActionCard } from '../types';
import { SignalSection } from './SignalSection';
import { CulturalFitSection } from './CulturalFitSection';
import { RiskSection } from './RiskSection';
import { LedgerSection } from './LedgerSection';
import { BriefSection } from './BriefSection';
import { ProductionHandoffSection } from './ProductionHandoffSection';
import { Building2, Globe } from 'lucide-react';

interface PulseActionCardViewProps {
  card: PulseActionCard;
  onOpenKillModal: () => void;
}

export const PulseActionCardView: React.FC<PulseActionCardViewProps> = ({
  card,
  onOpenKillModal,
}) => {
  // Hard Rule Check:
  // "If the verdict is NO-GO or HOLD, sections 5 and 6 must not render at all."
  const isNoGoOrHold = card.ledger.verdict === 'NO-GO' || card.ledger.verdict === 'HOLD';

  return (
    <div className="flex-1 p-4 lg:p-6 overflow-y-auto space-y-4 max-w-5xl mx-auto w-full">
      {/* Top Card Identification Banner */}
      <div className="bg-[#0D0D0F] border border-zinc-800 rounded p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded bg-zinc-900 border border-zinc-800 text-blue-400">
            <Building2 className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white text-sm tracking-wide">{card.brand}</span>
              <span className="text-zinc-600 font-mono">|</span>
              <span className="text-blue-400 font-bold tracking-wider">{card.id}</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-zinc-400 mt-0.5">
              <Globe className="w-3 h-3 text-zinc-500" />
              <span>MARKETS: {card.priorityMarkets}</span>
              <span className="text-zinc-700">•</span>
              <span>EVALUATED: {new Date(card.timestamp).toISOString().replace('T', ' ').slice(0, 19)} UTC</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400">
            ENGINE: <strong className="text-zinc-200">GEMINI 3.7 FLASH</strong>
          </span>
          <span className="px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400">
            CONFIDENCE:{' '}
            <strong className={card.ledger.confidencePercentage >= 60 ? 'text-emerald-400' : 'text-amber-400'}>
              {card.ledger.confidencePercentage}%
            </strong>
          </span>
          <span className="px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400">
            {card.ledger.ungrounded.length > 0 ? (
              <>
                GROUNDING: <strong className="text-amber-400">{card.ledger.ungrounded.length} GAP{card.ledger.ungrounded.length > 1 ? 'S' : ''}</strong>
              </>
            ) : card.risk.publicRecord?.searchStatus === 'retrieved' ? (
              <>
                GROUNDING: <strong className="text-emerald-400">DOSSIERS + PUBLIC RECORD</strong>
              </>
            ) : (
              <>
                GROUNDING: <strong className="text-emerald-400">{card.ledger.verifiedAgainst.length} DOSSIERS</strong>
              </>
            )}
          </span>
        </div>
      </div>

      {/* Section 1: SIGNAL (Scout) */}
      <SignalSection
        signal={card.signal}
        brand={card.brand}
        rawText={card.rawSectionSnippets?.signal}
        hasParsingError={card.parsingErrors?.signal !== undefined}
      />

      {/* Section 2: CULTURAL FIT (Lens) */}
      <CulturalFitSection
        culturalFit={card.culturalFit}
        rawText={card.rawSectionSnippets?.culturalFit}
        hasParsingError={card.parsingErrors?.culturalFit !== undefined}
      />

      {/* Section 3: RISK (Shield) */}
      <RiskSection
        risk={card.risk}
        rawText={card.rawSectionSnippets?.risk}
        hasParsingError={card.parsingErrors?.risk !== undefined}
      />

      {/* Section 4: VERDICT & CONFIDENCE (Ledger) */}
      <LedgerSection
        ledger={card.ledger}
        onOpenKillModal={onOpenKillModal}
        rawText={card.rawSectionSnippets?.ledger}
        hasParsingError={card.parsingErrors?.ledger !== undefined}
      />

      {/* HARD BEHAVIOURAL RULE:
          If the verdict is NO-GO or HOLD, sections 5 and 6 must NOT render at all. */}
      {!isNoGoOrHold && (
        <>
          {/* Section 5: BRIEF (Forge) - Collapsible */}
          <BriefSection
            brief={card.brief}
            rawText={card.rawSectionSnippets?.brief}
            hasParsingError={card.parsingErrors?.brief !== undefined}
          />

          {/* Section 6: PRODUCTION HANDOFF - Collapsible */}
          <ProductionHandoffSection
            handoff={card.productionHandoff}
            rawText={card.rawSectionSnippets?.productionHandoff}
            hasParsingError={card.parsingErrors?.productionHandoff !== undefined}
          />
        </>
      )}
    </div>
  );
};
