export interface FieldMapping {
  id: string;
  placeholder: string;
  xpath?: string;
  jsonPath?: string;
  defaultValue?: string;
}

export interface TableMapping {
  id: string;
  tableId: string;
  rowXPath?: string;
  columnMappings: FieldMapping[];
}

export interface Mapping {
  id: string;
  templateId: string;
  datasourceId: string;
  fieldMappings: FieldMapping[];
  tableMappings: TableMapping[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateMappingInput {
  templateId: string;
  datasourceId: string;
  fieldMappings: FieldMapping[];
  tableMappings: TableMapping[];
}
