const FILLER_SINGLE_WORDS = ['um', 'uh', 'umm', 'uhh', 'like', 'basically', 'actually', 'literally', 'so'];
const FILLER_PHRASES = ['you know', 'kind of', 'sort of', 'i mean'];

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'that', 'with', 'your', 'you', 'are', 'was', 'were',
  'have', 'has', 'had', 'this', 'from', 'they', 'them', 'their', 'what',
  'when', 'where', 'which', 'who', 'will', 'would', 'could', 'should',
  'about', 'into', 'over', 'one', 'out', 'all', 'can', 'not', 'but', 'its',
  'just', 'get', 'got', 'make', 'more', 'some', 'very', 'also', 'than',
  'then', 'ever', 'there', 'here', 'been', 'only',
]);

export interface SpeakingEstimates {
  durationSeconds: number;
  wordCount: number;
  wordsPerMinute: number;
  fillerCount: number;
  fillerMatches: string[];
  fluencyEstimate: 'Low data' | 'Steady' | 'Uneven' | 'Too brief';
  topicRelevanceEstimate: 'Low data' | 'On topic' | 'Partially related' | 'Off topic';
  hasTranscript: boolean;
}

export function analyzeTranscript(
  transcript: string,
  topic: string,
  durationSeconds: number,
): SpeakingEstimates {
  const safeDuration = Math.max(1, Math.round(durationSeconds));
  const cleaned = transcript.trim();

  if (!cleaned) {
    return {
      durationSeconds: safeDuration,
      wordCount: 0,
      wordsPerMinute: 0,
      fillerCount: 0,
      fillerMatches: [],
      fluencyEstimate: 'Low data',
      topicRelevanceEstimate: 'Low data',
      hasTranscript: false,
    };
  }

  const lower = cleaned.toLowerCase();
  const words = lower.match(/[a-z']+/g) ?? [];
  const wordCount = words.length;
  const wordsPerMinute = Math.round((wordCount / safeDuration) * 60);

  const fillerMatches: string[] = [];
  for (const phrase of FILLER_PHRASES) {
    const regex = new RegExp(`\\b${phrase}\\b`, 'g');
    const hits = lower.match(regex);
    if (hits) {
      for (const hit of hits) {
        fillerMatches.push(hit);
      }
    }
  }
  for (const word of words) {
    if (FILLER_SINGLE_WORDS.includes(word)) {
      fillerMatches.push(word);
    }
  }
  const fillerCount = fillerMatches.length;

  let fluencyEstimate: SpeakingEstimates['fluencyEstimate'] = 'Too brief';
  if (wordCount >= 12) {
    const fillerRatio = fillerCount / Math.max(1, wordCount);
    if (wordsPerMinute >= 95 && wordsPerMinute <= 175 && fillerRatio <= 0.08) {
      fluencyEstimate = 'Steady';
    } else {
      fluencyEstimate = 'Uneven';
    }
  }

  const topicTokens = (topic.toLowerCase().match(/[a-z']+/g) ?? []).filter(
    (w) => w.length >= 4 && !STOP_WORDS.has(w),
  );
  const spokenSet = new Set(words.filter((w) => w.length >= 4 && !STOP_WORDS.has(w)));

  let topicRelevanceEstimate: SpeakingEstimates['topicRelevanceEstimate'] = 'Low data';
  if (topicTokens.length > 0 && wordCount >= 8) {
    let overlap = 0;
    for (const token of topicTokens) {
      if (spokenSet.has(token)) {
        overlap += 1;
      } else {
        // Simple prefix overlap for singular/plural forms
        for (const spoken of spokenSet) {
          if (spoken.slice(0, 4) === token.slice(0, 4)) {
            overlap += 1;
            break;
          }
        }
      }
    }
    const ratio = overlap / topicTokens.length;
    if (ratio >= 0.34) {
      topicRelevanceEstimate = 'On topic';
    } else if (ratio > 0) {
      topicRelevanceEstimate = 'Partially related';
    } else {
      topicRelevanceEstimate = 'Off topic';
    }
  }

  return {
    durationSeconds: safeDuration,
    wordCount,
    wordsPerMinute,
    fillerCount,
    fillerMatches,
    fluencyEstimate,
    topicRelevanceEstimate,
    hasTranscript: true,
  };
}

export function buildSpeakerShareUrl(
  topic: string,
  estimates: SpeakingEstimates,
): string {
  const lines = [
    'I just took the 30-second stage on InteractUp.',
    `Topic: "${topic}"`,
    `Time spoken: ${estimates.durationSeconds} seconds`,
  ];

  if (estimates.hasTranscript) {
    lines.push(
      `Estimated pace: ${estimates.wordsPerMinute} words/min (rough estimate)`,
      `Estimated filler words: ${estimates.fillerCount}`,
      `Fluency estimate: ${estimates.fluencyEstimate}`,
      `Topic relevance estimate: ${estimates.topicRelevanceEstimate}`,
    );
  }

  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}
