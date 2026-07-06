export type DatasourceType = 'xml' | 'json' | 'api';

export interface Datasource {
  id: string;
  name: string;
  type: DatasourceType;
  content?: string;
  url?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateDatasourceInput {
  name: string;
  type: DatasourceType;
  content?: string;
  url?: string;
}
