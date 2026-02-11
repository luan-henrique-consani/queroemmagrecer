/**
 * Extrai texto de um arquivo .docx (Office Open XML).
 * O .docx é um ZIP que contém word/document.xml com o conteúdo.
 * Lógica isolada em utils (sem UI).
 */

import JSZip from 'jszip';
import type { CustomPlanContent } from '../types';

const DOCX_WORD_DOCUMENT = 'word/document.xml';

/**
 * Decodifica entidades XML comuns no texto extraído.
 */
function decodeXmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

/**
 * Extrai o texto puro do XML do document.xml do Word.
 * Parágrafos são separados por quebra de linha.
 */
function extractTextFromWordXml(xmlString: string): string {
  // Cada <w:p> é um parágrafo. Dentro, <w:t> contém o texto (pode haver vários por parágrafo).
  const paragraphRegex = /<w:p[^>]*>([\s\S]*?)<\/w:p>/gi;
  const textRunRegex = /<w:t[^>]*>([\s\S]*?)<\/w:t>/gi;

  const paragraphs: string[] = [];
  let pMatch;
  while ((pMatch = paragraphRegex.exec(xmlString)) !== null) {
    const block = pMatch[1];
    const parts: string[] = [];
    let tMatch;
    textRunRegex.lastIndex = 0;
    while ((tMatch = textRunRegex.exec(block)) !== null) {
      parts.push(tMatch[1]);
    }
    const line = decodeXmlEntities(parts.join('').trim());
    if (line) paragraphs.push(line);
  }

  return paragraphs.join('\n');
}

/**
 * Divide o texto completo em seções conforme os títulos no documento.
 * Aceita linhas que *começam* com "Alimentação", "Treino" ou "Regras" (case insensitive),
 * ex.: "TREINO (4x por semana)", "Alimentação:", "Regras" — assim o conteúdo não fica tudo em uma aba.
 */
export function splitIntoPlanSections(fullText: string): CustomPlanContent {
  const sections: CustomPlanContent = {
    alimentacao: '',
    treino: '',
    regras: '',
  };

  // Linha que *começa* com o título (case insensitive), ex.: "TREINO (4x por semana)"
  const sectionTitles = [
    { key: 'alimentacao' as const, pattern: /^\s*Alimentação\s*:?\s*/im },
    { key: 'treino' as const, pattern: /^\s*Treino\s*:?\s*/im },
    { key: 'regras' as const, pattern: /^\s*Regras\s*:?\s*/im },
  ];

  const lines = fullText.split(/\r?\n/);
  let currentSection: keyof CustomPlanContent | null = null;
  const currentContent: string[] = [];

  function flushSection() {
    if (currentSection) {
      const text = currentContent.join('\n').trim();
      if (text) sections[currentSection] = text;
      currentContent.length = 0;
    }
  }

  for (const line of lines) {
    const matched = sectionTitles.find(({ pattern }) => pattern.test(line));
    if (matched) {
      flushSection();
      currentSection = matched.key;
      continue;
    }
    if (currentSection) {
      currentContent.push(line);
    } else {
      // Texto antes do primeiro título: coloca em Alimentação
      if (line.trim()) {
        currentSection = 'alimentacao';
        currentContent.push(line);
      }
    }
  }
  flushSection();

  return sections;
}

/**
 * Dado o conteúdo binário do .docx (ArrayBuffer ou base64), extrai o texto e divide nas seções do plano.
 * Preferir ArrayBuffer para evitar dependência de EncodingType no expo-file-system.
 */
export async function parseDocxToPlan(data: ArrayBuffer | string): Promise<CustomPlanContent> {
  const zip = await JSZip.loadAsync(
    typeof data === 'string' ? data : data,
    typeof data === 'string' ? { base64: true } : undefined
  );
  const docXml = zip.file(DOCX_WORD_DOCUMENT);
  if (!docXml) {
    throw new Error('Arquivo .docx inválido: não contém word/document.xml');
  }
  const xmlString = await docXml.async('string');
  const fullText = extractTextFromWordXml(xmlString);
  return splitIntoPlanSections(fullText);
}
