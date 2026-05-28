import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class FreelancersPage extends BasePage {
  page: Page;
  inputSearch: Locator;
  cardSeller: Locator;
  nameCardSellerAfterSearch: Locator;
  allCategories: Locator;
  categoriesMarketing: Locator;
  seoInCardSeller: Locator;
  copyWriterInCardSeller: Locator;
  contentMarketologInCardSeller: Locator;
  firstCardNameSeller: Locator;
  lastCardNameSeller: Locator;
  defoltSort: Locator;
  btnAToZSort: Locator;
  defoltSortByPrice: Locator;
  lowToHeightPrice: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.inputSearch = page.getByTestId('freelancers__freelancers-filter-search');
    this.cardSeller = page.locator('.top-seller-card');
    this.nameCardSellerAfterSearch = page.getByRole('heading', { name: 'Виктория Романова' });
    this.allCategories = page.locator('span').filter({ hasText: 'Все категории' });
    this.categoriesMarketing = page
      .locator('[data-value="marketing"]')
      .filter({ hasText: 'Маркетинг' });
    this.seoInCardSeller = page.locator('p').filter({ hasText: 'SEO-специалист' });
    this.copyWriterInCardSeller = page.locator('p').filter({ hasText: 'Копирайтер' });
    this.contentMarketologInCardSeller = page
      .locator('p')
      .filter({ hasText: 'Контент-маркетолог' });
    this.firstCardNameSeller = page.locator('.fw-bold.relative').first();
    this.lastCardNameSeller = page.locator('.fw-bold.relative').last();
    this.defoltSort = page
      .locator('.custom-style-select.select-dropdown span.current')
      .filter({ hasText: 'По умолчанию' })
      .first();
    this.defoltSortByPrice = page
      .locator('.custom-style-select.select-dropdown span.current')
      .filter({ hasText: 'Цена (По умолчанию)' });

    this.btnAToZSort = page
      .locator('[data-value="a_to_z"]')
      .filter({ hasText: 'От А до Я (ВОЗР)' });
    this.lowToHeightPrice = page
      .locator('[data-value="low_to_high"]')
      .filter({ hasText: 'От низкой к высокой' });
  }
}
