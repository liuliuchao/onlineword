import { describe, expect, it } from 'vitest';
import TemplateManageView from '../src/views/TemplateManageView.vue';

describe('smoke', () => {
  it('TemplateManageView compiles and is importable', () => {
    expect(TemplateManageView).toBeTruthy();
  });
});
