import type { Page } from '@playwright/test';
import { MainPage } from './MainPage.js';

export class ArchitecturePage extends MainPage {
  constructor(page: Page) {
    super();
  }
}
