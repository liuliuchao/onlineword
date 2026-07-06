export interface ParseResult {
  placeholders: string[];
  tables: Array<{ id: string; rows: number; columns: number }>;
}

export function parseTemplate(_buffer: Buffer): ParseResult {
  // TODO: integrate mammoth/docx to parse .docx templates
  return { placeholders: [], tables: [] };
}

export function renderDocument(
  _templateBuffer: Buffer,
  _data: Record<string, unknown>
): Buffer {
  // TODO: generate final docx from template + data
  return Buffer.alloc(0);
}
