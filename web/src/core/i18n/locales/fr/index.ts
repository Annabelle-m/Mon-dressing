import type { Labels, LegalDocuments } from '../../types';
import { labels } from './labels';
import { legal } from './legal';
import { ui, type Ui } from './ui';

export interface Locale {
  ui: Ui;
  labels: Labels;
  legal: LegalDocuments;
}

export const fr: Locale = { ui, labels, legal };
