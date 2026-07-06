import type { Template } from '@onlineword/shared';
import { apiClient } from './client.js';

export async function fetchTemplates(): Promise<Template[]> {
  const { data } = await apiClient.get<Template[]>('/templates');
  return data;
}

export async function uploadTemplate(file: File): Promise<Template> {
  const formData = new FormData();
  formData.append('file', file);
  const { data } = await apiClient.post<Template>('/templates', formData);
  return data;
}
