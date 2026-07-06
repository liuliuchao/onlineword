export interface Template {
  id: string;
  name: string;
  originalName: string;
  filePath: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTemplateInput {
  name: string;
  originalName: string;
  filePath: string;
}
