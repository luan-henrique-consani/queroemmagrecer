/**
 * Serviço: importar plano a partir de um arquivo .docx.
 * Usa expo-document-picker e expo-file-system (nova API File + arrayBuffer).
 */

import * as DocumentPicker from 'expo-document-picker';
import { File } from 'expo-file-system';
import { setCustomPlanContent } from '../storage/planContentStorage';
import { parseDocxToPlan } from '../utils/docxParser';

const DOCX_MIME = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

export type ImportResult = { ok: true } | { ok: false; message: string };

/**
 * Abre o seletor de documentos, lê o .docx escolhido, extrai o texto,
 * divide em Alimentação / Treino / Regras e salva no armazenamento local.
 * O documento deve ter linhas que sejam exatamente "Alimentação", "Treino" e "Regras"
 * (ou "Alimentação:", etc.) como títulos de seção; o texto abaixo de cada um
 * é colocado na aba correspondente.
 */
export async function importPlanFromDocx(): Promise<ImportResult> {
  try {
    const result = await DocumentPicker.getDocumentAsync({
      type: DOCX_MIME,
      copyToCacheDirectory: true,
    });

    if (result.canceled) {
      return { ok: false, message: 'Nenhum arquivo selecionado.' };
    }

    const uri = result.assets[0]?.uri;
    if (!uri) {
      return { ok: false, message: 'Arquivo não disponível.' };
    }

    // Nova API expo-file-system: File + arrayBuffer (evita EncodingType.Base64 removido)
    const file = new File(uri);
    const arrayBuffer = await file.arrayBuffer();
    const planContent = await parseDocxToPlan(arrayBuffer);
    await setCustomPlanContent(planContent);
    return { ok: true };
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Erro ao ler o documento.';
    return { ok: false, message };
  }
}
