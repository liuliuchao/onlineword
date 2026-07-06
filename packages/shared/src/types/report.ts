export interface ReportGenerateRequest {
  templateId: string;
  datasourceId: string;
  mappingId: string;
}

export interface ReportGenerateResult {
  fileName: string;
  filePath: string;
}
