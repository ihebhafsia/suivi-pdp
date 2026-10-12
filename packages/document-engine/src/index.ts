export type SupportedDocumentFormat =
  | 'application/pdf'
  | 'application/msword'
  | 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

export interface DocumentEngineCapabilities {
  convertLegacyWord: boolean;
  extractPdfText: boolean;
  extractDocxText: boolean;
  ocrScannedPdf: boolean;
}

export interface DocumentEngine {
  capabilities(): DocumentEngineCapabilities;
}

export class PhaseOneDocumentEngine implements DocumentEngine {
  capabilities(): DocumentEngineCapabilities {
    return {
      convertLegacyWord: false,
      extractPdfText: false,
      extractDocxText: false,
      ocrScannedPdf: false,
    };
  }
}
