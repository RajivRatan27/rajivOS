/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

// Named things worth catching the eye on: tools, platforms, companies, clients.
// Kept to proper nouns on purpose; generic words ("pipelines", "APIs") stay plain
// so the text doesn't turn into a wall of bold.
const KEYWORDS = [
  // Companies, clients, venues
  'Cliperact', 'Vegrow', 'Kalahari Resorts & Conventions', 'Rockerbox', 'IEEE Xplore', 'IEEE',
  'Stackwright Labs', 'OmniTools', 'MediScan',
  // AI-assisted tools
  'Lovable', 'Bolt', 'Claude Code', 'Cursor',
  // Frontend / backend
  'React', 'TypeScript', 'JavaScript', 'Node.js', 'Express.js', 'Express', 'FastAPI', 'Tailwind CSS', 'Vite',
  'REST APIs',
  // Data
  'MongoDB', 'MySQL', 'ClickHouse', 'SQL', 'Tableau',
  // Cloud
  'Microsoft Azure', 'Azure', 'AWS', 'GCP', 'Google Cloud', 'Docker', 'GitHub Actions', 'Cisco', 'CCNAv7',
  // AI / ML
  'LLaMA', 'Llama 3', 'QLoRA', 'LLMs', 'LLM', 'BLIP', 'EasyOCR', 'Tesseract OCR', 'OpenCV', 'DistilBERT', 'BERT',
  'LSTM', 'YOLOv8', 'StrongSORT', 'PyTorch', 'LangChain', 'FAISS', 'Whisper', 'Python', 'Java'
];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Longest first so "Microsoft Azure" wins over "Azure", "Express.js" over "Express".
const KEYWORD_SRC = [...KEYWORDS].sort((a, b) => b.length - a.length).map(escape).join('|');
// Metrics: 70%, +70%, -35%, 10M+, 4.3GB
const METRIC_SRC = String.raw`[+\-–]?\d+(?:\.\d+)?(?:%|M\+|\+|GB|x\b)`;

const TOKEN = new RegExp(
  `(${METRIC_SRC})|(?<![A-Za-z0-9])(${KEYWORD_SRC})(?![A-Za-z0-9])`,
  'g'
);

export default function Highlight({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(TOKEN)) {
    const start = m.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(
      <span key={key++} className={m[1] ? 'kw-metric' : 'kw'}>
        {m[0]}
      </span>
    );
    last = start + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
