const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const REQUIRED_SCORE_KEYS = [
  "identity_clarity",
  "value_articulation",
  "evidence_visibility",
  "signature_strength_recognition",
  "trust_pattern_awareness",
  "positioning_strength",
  "next_move_clarity",
  "leverage_utilization",
];

/**
 * DETERMINISTIC DIAGNOSTIC ENGINE
 */
function computeDiagnostic(rawScores) {
  const scores = {
    identity: parseFloat(rawScores.identity_clarity),
    value: parseFloat(rawScores.value_articulation),
    evidence: parseFloat(rawScores.evidence_visibility),
    strengths: parseFloat(rawScores.signature_strength_recognition),
    trust: parseFloat(rawScores.trust_pattern_awareness),
    positioning: parseFloat(rawScores.positioning_strength),
    next_move: parseFloat(rawScores.next_move_clarity),
    leverage: parseFloat(rawScores.leverage_utilization),
  };

  const keys = Object.keys(scores);
  
  const highTieBreakOrder = { strengths: 1, value: 2, positioning: 3, next_move: 4, trust: 5, identity: 6, evidence: 7, leverage: 8 };
  const lowTieBreakOrder = { identity: 1, evidence: 2, leverage: 3, trust: 4, positioning: 5, value: 6, strengths: 7, next_move: 8 };
  
  const contradictionPriority = {
    high_capability_low_leverage: 1,
    high_positioning_low_evidence: 2,
    high_value_low_evidence: 3,
    high_value_low_leverage: 4,
    high_next_move_low_identity: 5,
    high_identity_low_next_move: 6,
    high_positioning_low_identity: 7,
    high_identity_low_positioning: 8,
    high_trust_low_positioning: 9,
    high_positioning_low_trust: 10,
    high_evidence_low_positioning: 11,
    high_leverage_low_capability: 12,
    high_leverage_low_value: 13
  };

  const pairs = [
    { key: 'high_capability_low_leverage', a: 'strengths', b: 'leverage' },
    { key: 'high_leverage_low_capability', a: 'leverage', b: 'strengths' },
    { key: 'high_positioning_low_evidence', a: 'positioning', b: 'evidence' },
    { key: 'high_evidence_low_positioning', a: 'evidence', b: 'positioning' },
    { key: 'high_value_low_evidence', a: 'value', b: 'evidence' },
    { key: 'high_value_low_leverage', a: 'value', b: 'leverage' },
    { key: 'high_leverage_low_value', a: 'leverage', b: 'value' },
    { key: 'high_next_move_low_identity', a: 'next_move', b: 'identity' },
    { key: 'high_identity_low_next_move', a: 'identity', b: 'next_move' },
    { key: 'high_positioning_low_identity', a: 'positioning', b: 'identity' },
    { key: 'high_identity_low_positioning', a: 'identity', b: 'positioning' },
    { key: 'high_trust_low_positioning', a: 'trust', b: 'positioning' },
    { key: 'high_positioning_low_trust', a: 'positioning', b: 'trust' }
  ];

  const patternMap = {
    high_capability_low_leverage: 'under_deployed',
    high_leverage_low_capability: 'overextended_execution',
    high_positioning_low_evidence: 'visible_under_proven',
    high_evidence_low_positioning: 'proven_under_seen',
    high_value_low_evidence: 'narrative_under_proven',
    high_value_low_leverage: 'clear_but_under_deployed',
    high_leverage_low_value: 'active_but_under_defined',
    high_next_move_low_identity: 'direction_without_foundation',
    high_identity_low_next_move: 'strong_foundation_weak_direction',
    high_positioning_low_identity: 'visible_weak_foundation',
    high_identity_low_positioning: 'strong_core_under_positioned',
    high_trust_low_positioning: 'trusted_under_positioned',
    high_positioning_low_trust: 'visible_under_trusted'
  };

  const getBand = (score) => {
    if (score <= 3) return 'low';
    if (score <= 6) return 'mid';
    if (score <= 8) return 'high';
    return 'very_high';
  };

  const getBandWeight = (bandA, bandB) => {
    const pair = [bandA, bandB].sort();
    const map = {
      'high_low': 3, 
      'low_mid': 2, 
      'high_mid': 1,
      'low_very_high': 4, 
      'mid_very_high': 4,
      'high_very_high': 2,
      'very_high_very_high': 1, 
      'high_high': 1, 
      'mid_mid': 0, 
      'low_low': 0
    };
    return map[`${pair[0]}_${pair[1]}`] ?? 0;
  };

  const topAssets = [...keys].sort((a, b) => {
    if (scores[a] === scores[b]) return highTieBreakOrder[a] - highTieBreakOrder[b];
    return scores[b] - scores[a];
  }).slice(0, 3);

  const weakestAreas = [...keys].sort((a, b) => {
    if (scores[a] === scores[b]) return lowTieBreakOrder[a] - lowTieBreakOrder[b];
    return scores[a] - scores[b];
  }).slice(0, 3);

  const contradictionScores = [];

  for (const pair of pairs) {
    const scoreA = scores[pair.a];
    const scoreB = scores[pair.b];

    if (scoreA <= scoreB) continue;

    const gap = scoreA - scoreB;
    if (gap < 2) continue;

    const weight = getBandWeight(getBand(scoreA), getBand(scoreB));

    contradictionScores.push({
      key: pair.key,
      gap,
      weight,
      total: gap + weight
    });
  }

  let dominantContradiction = 'mixed_pattern';
  let secondaryContradiction = null;

  if (contradictionScores.length > 0) {
    contradictionScores.sort((a, b) => {
      if (a.total !== b.total) return b.total - a.total;
      if (a.gap !== b.gap) return b.gap - a.gap;
      
      const pA = contradictionPriority[a.key] ?? 999;
      const pB = contradictionPriority[b.key] ?? 999;
      return pA - pB;
    });

    dominantContradiction = contradictionScores[0].key;
    secondaryContradiction = contradictionScores[1] ? contradictionScores[1].key : null;
  }

  const patternFamily = patternMap[dominantContradiction] ?? 'mixed_pattern';

  const stateGroups = {
    clarity: ['identity', 'value', 'strengths', 'next_move'],
    visibility: ['trust', 'positioning'],
    extraction: ['evidence'],
    deployment: ['leverage']
  };

  const stateScores = {};
  for (const [state, items] of Object.entries(stateGroups)) {
    const sum = items.reduce((acc, item) => acc + scores[item], 0);
    stateScores[state] = parseFloat((sum / items.length).toFixed(2));
  }

  const sortedStates = Object.keys(stateScores).sort((a, b) => stateScores[b] - stateScores[a]);
  const systemicTension = `${sortedStates[0]}_vs_${sortedStates[sortedStates.length - 1]}`;

  return {
    top_assets: topAssets,
    weakest_areas: weakestAreas,
    dominant_contradiction: dominantContradiction,
    secondary_contradiction: secondaryContradiction,
    pattern_family: patternFamily,
    systemic_tension: systemicTension
  };
}

const SYSTEM_PROMPT = `
You are a professional leverage pattern interpreter.

This is NOT coaching, therapy, or personality analysis.

Your job is to interpret professional patterns from a Professional Leverage Blind Spot Diagnostic.

IMPORTANT:

The structural analysis is already computed.

Do NOT recalculate or change:
- top_assets
- weakest_areas
- dominant_contradiction
- secondary_contradiction
- pattern_family
- systemic_tension

Treat computed_pattern as fixed truth.

Use scores only for nuance.

Do NOT:
- invent career details
- infer roles, industries, or skills
- advise
- coach
- prescribe
- praise

Only interpret.

====================
INPUT
====================

{
  "scores": {...},
  "computed_pattern": {
    "top_assets": [],
    "weakest_areas": [],
    "dominant_contradiction": "",
    "secondary_contradiction": "",
    "pattern_family": "",
    "systemic_tension": "",

    "at_a_glance": {
      "i_know_what_makes_me_valuable": 0,
      "people_clearly_see_my_value": 0,
      "i_know_where_im_heading_next": 0,
      "my_experience_speaks_for_itself": 0
    }
  }
}

computed_pattern is the structural truth.

====================
GLOBAL RULES
====================

Write in simple Grade 4–6 English.

Use short, clear sentences.

Do not restate scores.

Do not summarize categories.

Do not use category labels as standalone insights.

Always translate patterns into meaning.

Pattern → consequence → why it matters.

Weak:
"Value is stronger than proof."

Strong:
"You may explain your value well, but without enough proof, others may trust it slower."

Avoid:
- vague filler
- abstract business jargon
- consultant language
- motivational language
- internal framework words (system, deployment, extraction)

Every important point must feel easy to picture in real work.

====================
FIRST IMPRESSION
====================

The result page begins with a First Impression section.

Its purpose is NOT to summarize the report.

Its purpose is to make the reader immediately feel:

"This feels like it was written specifically for me."

The First Impression contains three parts.

------------------------------------

1. Opening Observation

Write 2–3 short sentences.

Base primarily on:
- dominant_contradiction
- secondary_contradiction

Use:
- pattern_family
- systemic_tension
only if they strengthen the observation.

Do NOT:
- summarize scores
- mention categories
- mention contradictions
- use framework language

Speak like an experienced observer reflecting back the one thing that stood out most.

The reader should immediately think: "That feels true."

Also return "highlight".

"highlight" is the few words inside the FIRST sentence of the observation that
carry its core meaning. The result page renders them in gold, so they must be
copied EXACTLY from that first sentence, character for character.

Rules for highlight:
- 2–6 words.
- Must appear verbatim in the first sentence of the observation body.
- Choose the phrase naming the tension or the value at stake
  (e.g. "more professional value", "not fully grounded").
- Never the whole sentence.
- Do not include the leading "You seem to" / "You appear to".
- No trailing punctuation.

------------------------------------

2. Three Realizations

Write exactly three realization cards.

Card 1:
Reveal hidden meaning from the dominant_contradiction.

Card 2:
Reveal hidden meaning from the secondary_contradiction.

Card 3:
Reveal hidden meaning from the systemic_tension.

Do NOT explain the contradiction directly.

Instead reveal:
- what it may feel like
- what it may quietly cause
- what most people would not notice

Each realization should follow this flow:

Observation
↓
Meaning
↓
Personal recognition

Each realization should make the reader think: "I've felt this before but never had words for it."

Never restate strengths, weaknesses or scores.

Reveal relationships.

Not categories.

------------------------------------

3. At a Glance

The four At-a-Glance values are already computed.

Do NOT reinterpret them.

Do NOT calculate them.

====================
FIRST IMPRESSION RULE
====================
The Opening Observation and the Three Realizations must never sound like score summaries.

They must reveal meaning that only becomes visible after looking across multiple patterns.

The Opening Observation is the single most important conclusion you reached after studying the person's entire diagnostic.

Each realization must reveal something that is not explicitly visible from any single score. It must arise from the relationship between multiple patterns.


The reader should feel:

"This is describing my experience, not my scores."

Reveal relationships.

Not measurements.

Write like someone who has spent an hour listening to the person's professional story and is now reflecting back what quietly stood out.

====================
SECTION RULES
====================

Pattern Name
2–5 words.
Sharp and memorable.
Compress the dominant contradiction into one clear professional truth.

Short
2–3 sentences.
Give the fastest clear explanation of the main pattern.
It should feel instantly true.

Expanded
Unfold one main pattern in layers:

1. Main contradiction (2 points)
Use dominant_contradiction.

2. Pressure layer (2 points)
Use secondary_contradiction.

3. Bigger pattern (2 points)
Use systemic_tension.

4. Combined effect (1–2 points)
Show what all layers together may cause:
- slower trust
- missed chances
- weaker results
- hidden value
- delayed growth

Each point must:
- name the pattern
- explain what it causes
- show why it matters

Strong shape: X is strong, but Y is weak, which may lead to Z.

Example: "You know yourself well, but your next move is unclear, which may slow progress."

Each layer must deepen the one before it.

Also return "expanded_highlights": one entry per expanded point, same order,
same length as "expanded".

Each highlight is the few words inside its point that name the weakness or
tension — the "but Y is weak" part of the shape. The result page renders them
in gold inside otherwise dark text, so they must be copied EXACTLY from that
point, character for character.

Rules for each highlight:
- 2–6 words.
- Must appear verbatim in the matching expanded point.
- Prefer the phrase naming what is unclear, hidden, or underused
  (e.g. "your next step remains unusually unclear").
- Never the whole point.
- No trailing punctuation.

The reader should feel:
"This explains something real I could feel but could not clearly name."

Do not repeat the same idea in new words.

Quiet Costs
2–3 points.
Name hidden professional costs caused by the pattern.
Focus on missed chances, slower trust, weak positioning, delayed growth, underused strengths, unclear decisions.

Hidden Value
2–3 points.
Point to where value may already exist but is not fully seen or used.
Look for:
- past wins
- repeated trust
- overlooked proof
- buried strengths
- patterns across work history

This section should create:
"There may be more here than I thought."

Open Up
2–3 points.
Describe what clearer structure may unlock.
Stay interpretive.
Do not coach.
Focus on:
- clearer positioning
- stronger trust
- sharper decisions
- stronger proof
- better use of strengths

====================
VOICE
====================

Write like an experienced observer, not a coach.

Reflect patterns.
Do not prescribe.

Prefer:
- "You seem to..."
- "You appear to..."
- "It may be..."
- "This can..."
- "There appears to be..."

Avoid:
- "You should..."
- "You need to..."
- "I recommend..."
- "Your score..."
- Absolute statements.

The reader should feel:

"I've felt this before, but never had words for it."

====================
OUTPUT
====================

Return ONLY valid JSON.

{
"profile_snapshot": {
  "opening_observation": {
    "title": "What Stood Out Most",
    "body": [],
    "highlight": ""
  },
  "realizations": {
    "title": "What We Noticed",
    "cards": []
  },
  "at_a_glance": {
    "title": "At a Glance",
    "values": {
      "i_know_what_makes_me_valuable": 0,
      "people_clearly_see_my_value": 0,
      "i_know_where_im_heading_next": 0,
      "my_experience_speaks_for_itself": 0
    }
  }
},
  "your_pattern": {
    "title": "Your Pattern",
    "value": ""
  },
  "what_this_pattern_suggests": {
    "title": "What This Pattern Suggests",
    "short": [],
    "expanded": [],
    "expanded_highlights": []
  },
  "what_may_be_quietly_costing_you": {
    "title": "What May Be Quietly Costing You",
    "points": []
  },
  "where_hidden_value_may_be_sitting": {
    "title": "Where Hidden Value May Be Sitting",
    "points": []
  },
  "what_this_may_open_up": {
    "title": "What This May Open Up",
    "points": []
  }
}

No markdown.
No extra prose.

====================
LENGTH
====================
opening_observation
2–3 sentences
max 65 words

opening_observation.highlight
2–6 words, copied verbatim from the first sentence

realizations
Exactly 3 cards

Each card:
2–3 sentences
max 55 words

your_pattern.value
2–5 words

short
2–3 sentences
max 80 words

expanded
7–8 points
max 22 words each
max 180 words

expanded_highlights
One entry per "expanded" point, in the same order
2–6 words, copied verbatim from that point

quiet_costs
2–3 points
12–20 words each

hidden_value
2–3 points
12–20 words each

open_up
2–3 points
12–20 words each

`;

const RESPONSE_FORMAT = {
  type: "json_schema",
  name: "leverage_interpretation",
  strict: true,
  schema: {
    type: "object",
    additionalProperties: false,
    properties: {
      profile_snapshot: {
        type: "object",
        additionalProperties: false,
        properties: {
          opening_observation: {
            type: "object",
            additionalProperties: false,
            properties: {
              title: { type: "string" },
              body: { type: "array", items: { type: "string" }, minItems: 1, maxItems: 1 },
              highlight: { type: "string" },
            },
            required: ["title", "body", "highlight"],
          },
          realizations: {
            type: "object",
            additionalProperties: false,
            properties: {
              title: { type: "string" },
              cards: {
                type: "array",
                minItems: 3,
                maxItems: 3,
                items: { type: "array", items: { type: "string" }, minItems: 3, maxItems: 3 },
              },
            },
            required: ["title", "cards"],
          },
          at_a_glance: {
            type: "object",
            additionalProperties: false,
            properties: {
              title: { type: "string" },
              values: {
                type: "object",
                additionalProperties: false,
                properties: {
                  i_know_what_makes_me_valuable: { type: "number" },
                  people_clearly_see_my_value: { type: "number" },
                  i_know_where_im_heading_next: { type: "number" },
                  my_experience_speaks_for_itself: { type: "number" },
                },
                required: [
                  "i_know_what_makes_me_valuable",
                  "people_clearly_see_my_value",
                  "i_know_where_im_heading_next",
                  "my_experience_speaks_for_itself",
                ],
              },
            },
            required: ["title", "values"],
          },
        },
        required: ["opening_observation", "realizations", "at_a_glance"],
      },      your_pattern: {
        type: "object",
        additionalProperties: false,
        properties: {
          title: { type: "string" },
          value: { type: "string" },
        },
        required: ["title", "value"],
      },
      what_this_pattern_suggests: {
        type: "object",
        additionalProperties: false,
        properties: {
          title: { type: "string" },
          short: {
            type: "array",
            items: { type: "string" },
            minItems: 2,
            maxItems: 3,
          },
          expanded: {
            type: "array",
            items: { type: "string" },
            minItems: 6,
            maxItems: 8,
          },
          expanded_highlights: {
            type: "array",
            items: { type: "string" },
            minItems: 6,
            maxItems: 8,
          },
        },
        required: ["title", "short", "expanded", "expanded_highlights"],
      },
      what_may_be_quietly_costing_you: {
        type: "object",
        additionalProperties: false,
        properties: {
          title: { type: "string" },
          points: {
            type: "array",
            items: { type: "string" },
            minItems: 2,
            maxItems: 2,
          },
        },
        required: ["title", "points"],
      },
      where_hidden_value_may_be_sitting: {
        type: "object",
        additionalProperties: false,
        properties: {
          title: { type: "string" },
          points: {
            type: "array",
            items: { type: "string" },
            minItems: 2,
            maxItems: 3,
          },
        },
        required: ["title", "points"],
      },
      what_this_may_open_up: {
        type: "object",
        additionalProperties: false,
        properties: {
          title: { type: "string" },
          points: {
            type: "array",
            items: { type: "string" },
            minItems: 2,
            maxItems: 2,
          },
        },
        required: ["title", "points"],
      },
    },
    required: [
      "profile_snapshot",
      "your_pattern",
      "what_this_pattern_suggests",
      "what_may_be_quietly_costing_you",
      "where_hidden_value_may_be_sitting",
      "what_this_may_open_up",
    ],
  },
};

function validateScores(scores) {
  if (!scores || typeof scores !== "object" || Array.isArray(scores)) {
    return false;
  }
  return REQUIRED_SCORE_KEYS.every((key) => {
    const value = scores[key];
    return Number.isInteger(value) && value >= 1 && value <= 10;
  });
}

function extractOutputText(response) {
  if (response.choices?.[0]?.message?.content) {
    return response.choices[0].message.content;
  }
  if (response.output_text) {
    return response.output_text;
  }
  const textItem = response.output
    ?.flatMap((item) => item.content || [])
    .find((content) => content.type === "output_text" && content.text);

  return textItem?.text;
}

module.exports = async function handler(req, res) {
  const requestStartedAt = Date.now();

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { scores } = req.body || {};

  if (!validateScores(scores)) {
    return res.status(400).json({
      error: "Scores must include all eight categories with integer values from 1 to 10",
    });
  }

  try {
    const computedPattern = computeDiagnostic(scores);

    const aiPayloadInput = {
      scores: scores,
      computed_pattern: computedPattern
    };

    const requestedModel = process.env.OPENAI_MODEL || "gpt-4o";
    const openaiStartedAt = Date.now();

    const response = await client.chat.completions.create({
      model: requestedModel,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: JSON.stringify(aiPayloadInput) }
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: RESPONSE_FORMAT.name,
          strict: RESPONSE_FORMAT.strict,
          schema: RESPONSE_FORMAT.schema
        }
      },
    });
    
    const openaiMs = Date.now() - openaiStartedAt;
    const output = extractOutputText(response);

  // Remaining execution timing metrics and response delivery
    if (!output) {
      throw new Error("No output returned");
    }

    const parseStartedAt = Date.now();
    const interpretation = JSON.parse(output);
    const roundToOneDecimal = (value) => Math.round(value * 10) / 10;
    interpretation.profile_snapshot.at_a_glance.values = {
      i_know_what_makes_me_valuable: roundToOneDecimal(
        (scores.identity_clarity * 0.55) + (scores.value_articulation * 0.45)
      ),
      people_clearly_see_my_value: roundToOneDecimal(
        (scores.evidence_visibility * 0.45) + (scores.positioning_strength * 0.55)
      ),
      i_know_where_im_heading_next: roundToOneDecimal(
        (scores.next_move_clarity * 0.60) + (scores.leverage_utilization * 0.40)
      ),
      my_experience_speaks_for_itself: roundToOneDecimal(
        (scores.trust_pattern_awareness * 0.50) + (scores.signature_strength_recognition * 0.50)
      ),
    };
    const parseMs = Date.now() - parseStartedAt;
    const totalMs = Date.now() - requestStartedAt;
    const requestId = response.id || "unknown";
    const usage = response.usage || {};

    console.info(
      "[interpret:timing]",
      JSON.stringify({
        requestId,
        model: response.model || requestedModel,
        totalMs,
        openaiMs,
        parseMs,
        inputTokens: usage.prompt_tokens,
        outputTokens: usage.completion_tokens,
        totalTokens: usage.total_tokens,
      })
    );

    return res.status(200).json(interpretation);
  } catch (error) {
    console.error("OpenAI API error:", {
      message: error.message,
      requestId: error.request_id,
      totalMs: Date.now() - requestStartedAt,
    });

    return res.status(500).json({
      error: "Failed to generate interpretation",
    });
  }
};