import type { Locator, Page } from '@playwright/test';
import { MainPage } from './MainPage.js';

export class ArchitecturePage extends MainPage {
  page: Page;
  dropDownSubCategories: Locator;
  dropDownCommercialDesign: Locator;
  dropDownLandscapeArchitecture: Locator;
  dropDownInteriorDesign: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.dropDownSubCategories = page.locator('li').filter({ hasText: 'Подкатегории' });
    this.dropDownCommercialDesign = page
      .locator('li')
      .filter({ hasText: 'Коммерческий дизайн (2)' });
    this.dropDownLandscapeArchitecture = page
      .locator('li')
      .filter({ hasText: 'Ландшафтная архитектура (2)' });
    this.dropDownInteriorDesign = page.locator('li').filter({ hasText: 'Дизайн интерьеров (1)' });
  }
}
