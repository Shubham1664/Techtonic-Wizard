/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PipelineStage = 'IDLE' | 'SCOUT' | 'LENS' | 'SHIELD' | 'LEDGER' | 'FORGE' | 'COMPLETE' | 'FAILED';

export interface ScoreItem {
  score: number;
  max: number;
  evidence: string;
}

export interface RiskCheck {
  id: string;
  name: string;
  status: 'pass' | 'flag' | 'fail';
  note: string;
}

export type RiskTier = 'R1' | 'R2' | 'R3' | 'R4';
export type Verdict = 'GO' | 'CONDITIONAL GO' | 'HOLD' | 'NO-GO';
export type LifecycleStage = 'Emerging' | 'Peaking' | 'Decaying';

export interface SignalData {
  event: string;
  platforms: string[];
  velocity: string;
  lifecycle: LifecycleStage;
  windowRemaining: string;
  windowMinutes: number;
  signalConfidence: number;
}

export interface CulturalFitData {
  brandEquityAlignment: ScoreItem;
  culturalMomentum: ScoreItem;
  audienceOverlap: ScoreItem;
  executionalFeasibility: ScoreItem;
  riskAdjustedHeadroom: ScoreItem;
  totalScore: number;
  confidencePercentage: number;
}

export type PublicRecordSearchStatus = 'retrieved' | 'unavailable' | 'not_applicable';

export interface PublicRecordFinding {
  fact: string;
  source: string;
}

/** Live public record on a film, match, festival or news event — not a dossier. */
export interface PublicRecord {
  subject: string;
  searchStatus: PublicRecordSearchStatus;
  findings: PublicRecordFinding[];
}

export interface RiskData {
  riskTier: RiskTier;
  riskTierDescription: string;
  checks: RiskCheck[];
  mustNotSay: string[];
  publicRecord?: PublicRecord;
}

/** One thing the agent could not confirm, and what would close it. */
export interface UnverifiedItem {
  missing: string;
  whatWouldCloseIt: string;
}

export interface LedgerData {
  verdict: Verdict;
  confidencePercentage: number;
  /** One line on what the confidence figure rests on. */
  confidenceBasis: string;
  /** Dossiers that were active, e.g. ["Dove brand dossier", "India market dossier"]. */
  verifiedAgainst: string[];
  /** Brands or markets with no dossier. Empty means full coverage. */
  ungrounded: string[];
  couldNotVerify: UnverifiedItem[];
  conditions?: string[];
}

export interface ChannelSpec {
  platform: string;
  format: string;
  concept: string;
  captionOrScript: string;
}

export interface BriefData {
  coreHook: string;
  reactiveAngle: string;
  keyCopy: string;
  toneOfVoice: string;
  targetMicrosegment: string;
  channelSpecs: ChannelSpec[];
}

export interface ProductionDeliverable {
  item: string;
  eta: string;
  status: 'QUEUED' | 'IN_PROGRESS' | 'READY';
}

export interface ProductionHandoffData {
  deliverables: ProductionDeliverable[];
  assetCreationDirectives: string[];
  deploymentCadence: string;
}

export interface PulseActionCard {
  id: string;
  timestamp: string;
  brand: string;
  priorityMarkets: string;
  inputSignal: string;
  signal: SignalData;
  culturalFit: CulturalFitData;
  risk: RiskData;
  ledger: LedgerData;
  brief?: BriefData;
  productionHandoff?: ProductionHandoffData;
  rawOutput: string;
  rawSectionSnippets?: Record<string, string>;
  parsingErrors?: Record<string, string>;
}
