/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { PULSE_SYSTEM_INSTRUCTION } from './src/pulsePrompt.js';
import { buildContextPack } from './src/contextPacks.js';

dotenv.config();

const PORT = 3000;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured or is missing. Please provide a valid Gemini API key.');
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const JSON_SCHEMA_INSTRUCTION = `

# SYSTEM OUTPUT FORMAT SPECIFICATION

You must return ONLY a valid JSON object matching this schema with no markdown formatting around it:
{
  "id": "PLS-YYYYMMDD-XXXX",
  "brand": "string",
  "priorityMarkets": "string",
  "inputSignal": "string",
  "signal": {
    "event": "string",
    "platforms": ["string"],
    "velocity": "string",
    "lifecycle": "Emerging" | "Peaking" | "Decaying",
    "windowRemaining": "string",
    "windowMinutes": number,
    "signalConfidence": number
  },
  "culturalFit": {
    "brandEquityAlignment": { "score": number, "max": 30, "evidence": "string" },
    "culturalMomentum": { "score": number, "max": 25, "evidence": "string" },
    "audienceOverlap": { "score": number, "max": 20, "evidence": "string" },
    "executionalFeasibility": { "score": number, "max": 15, "evidence": "string" },
    "riskAdjustedHeadroom": { "score": number, "max": 10, "evidence": "string" },
    "totalScore": number,
    "confidencePercentage": number
  },
  "risk": {
    "riskTier": "R1" | "R2" | "R3" | "R4",
    "riskTierDescription": "string",
    "checks": [
      { "id": "c1", "name": "Brand Safety & Toxicity", "status": "pass" | "flag" | "fail", "note": "string" },
      { "id": "c2", "name": "Commercial Authenticity", "status": "pass" | "flag" | "fail", "note": "string" },
      { "id": "c3", "name": "Regulatory & ASA/FTC Compliance", "status": "pass" | "flag" | "fail", "note": "string" },
      { "id": "c4", "name": "Cultural Sensitivities & Appropriation", "status": "pass" | "flag" | "fail", "note": "string" },
      { "id": "c5", "name": "Competitor Ambush Vulnerability", "status": "pass" | "flag" | "fail", "note": "string" },
      { "id": "c6", "name": "ESG & Supply Chain Alignment", "status": "pass" | "flag" | "fail", "note": "string" }
    ],
    "mustNotSay": ["string"],
    "publicRecord": {
      "subject": "string",
      "searchStatus": "retrieved" | "unavailable" | "not_applicable",
      "findings": [ { "fact": "string", "source": "string" } ]
    }
  },
  "ledger": {
    "verdict": "GO" | "CONDITIONAL GO" | "HOLD" | "NO-GO",
    "confidencePercentage": number,
    "confidenceBasis": "string",
    "verifiedAgainst": ["string"],
    "ungrounded": ["string"],
    "couldNotVerify": [
      { "missing": "string", "whatWouldCloseIt": "string" }
    ],
    "conditions": ["string"]
  },
  "brief": {
    "coreHook": "string",
    "reactiveAngle": "string",
    "keyCopy": "string",
    "toneOfVoice": "string",
    "targetMicrosegment": "string",
    "channelSpecs": [
      { "platform": "string", "format": "string", "concept": "string", "captionOrScript": "string" }
    ]
  },
  "productionHandoff": {
    "deliverables": [
      { "item": "string", "eta": "string", "status": "QUEUED" | "IN_PROGRESS" | "READY" }
    ],
    "assetCreationDirectives": ["string"],
    "deploymentCadence": "string"
  }
}
Note: If verdict is NO-GO or HOLD, do not include brief or productionHandoff. Never add a field for an approver, an accountable human, a role, or an SLA.`;

const SYSTEM_INSTRUCTION_WITH_SCHEMA = `${PULSE_SYSTEM_INSTRUCTION}\n${JSON_SCHEMA_INSTRUCTION}`;

// Reported back to the client, so keep one source of truth.
const MODEL = 'gemini-3.5-flash-lite';

// A run carries only the packs it needs, so a Rexona signal is never judged
// against Dove rules, and an uncovered market stays a declared gap.
const systemInstructionFor = (contextPackText: string) => {
  // Injected per request: the model has no reliable sense of the current date,
  // and a card stamped with a stale year is an audit failure.
  const today = `TODAY: ${new Date().toISOString().slice(0, 10)}`;
  const parts = [today, SYSTEM_INSTRUCTION_WITH_SCHEMA];
  if (contextPackText) parts.push(contextPackText);
  return parts.join('\n\n');
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  // API Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'PULSE Cultural Response Engine', timestamp: new Date().toISOString() });
  });

  // Run Pulse Analysis endpoint
  app.post('/api/pulse', async (req, res) => {
    const { signalText, brand = 'Dove', priorityMarkets = 'UK, US, Global' } = req.body;

    if (!signalText || typeof signalText !== 'string' || signalText.trim().length === 0) {
      return res.status(400).json({ error: 'signalText is required' });
    }

    let ai: GoogleGenAI;
    try {
      ai = getGeminiClient();
    } catch (keyError: any) {
      console.error('Gemini API initialization error:', keyError.message);
      return res.status(503).json({
        error: keyError.message || 'GEMINI_API_KEY is missing or invalid',
      });
    }

    try {
      // Resolve dossiers for this brand and these markets only.
      const contextPack = buildContextPack(brand, priorityMarkets);

      const userContent = `SIGNAL: ${signalText}\nBrand: ${brand}\nPriority markets: ${priorityMarkets}`;

      const response = await ai.models.generateContent({
        model: MODEL,
        contents: userContent,
        config: {
          systemInstruction: systemInstructionFor(contextPack.text),
          tools: [{ googleSearch: {} }]
        },
      });

      const responseText = response.text || '';
      if (!responseText.trim()) {
        throw new Error('Received empty response from Gemini model.');
      }

      let parsedCard: any;
      try {
        parsedCard = JSON.parse(responseText);
      } catch (err) {
        const jsonMatch = responseText.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
        if (jsonMatch) {
          parsedCard = JSON.parse(jsonMatch[1]);
        } else {
          throw new Error('Could not parse valid JSON from Gemini response: ' + responseText.slice(0, 200));
        }
      }

      const cleanBrand = (brand || 'Dove').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3) || 'PLS';
      const todayStamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      parsedCard.id = parsedCard.id || `PLS-${todayStamp}-${Math.floor(1000 + Math.random() * 9000)}`;
      parsedCard.timestamp = new Date().toISOString();
      parsedCard.brand = brand;
      parsedCard.priorityMarkets = priorityMarkets;
      parsedCard.inputSignal = signalText;
      parsedCard.rawOutput = responseText;

      // If verdict is NO-GO or HOLD, enforce hard rule: brief and production handoff must be removed
      if (parsedCard.ledger?.verdict === 'NO-GO' || parsedCard.ledger?.verdict === 'HOLD') {
        delete parsedCard.brief;
        delete parsedCard.productionHandoff;
      }

      return res.json({
        card: parsedCard,
        source: MODEL,
        grounding: {
          brandFound: contextPack.brandFound,
          marketsFound: contextPack.marketsFound,
          gaps: contextPack.gaps,
        },
      });
    } catch (apiError: any) {
      console.error('Gemini API generateContent error:', apiError);
      return res.status(503).json({
        error: `Model execution failed: ${apiError.message || 'Unknown error'}`,
        details: apiError.message,
      });
    }
  });

  // Setup Vite middleware in dev mode, or static files in prod mode
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PULSE Decision Engine Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
