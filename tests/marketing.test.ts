import { expect, test } from '@playwright/test';
import { MarketingPage } from './pages/MarketingPage.js';

test.describe('Проверка поиска услуг', () => {
  const url = 'https://freelance.quality-academy.ru/services?category=marketing';

  test('Проверка поиска "Проектирование офисов и коворкингов", нет такой услуги', async ({
    page,
  }) => {
    const text = 'Проектирование офисов и коворкингов';

    await page.goto(url);
    const marketingPage = new MarketingPage(page);

    await marketingPage.mainTitle.waitFor();
    await expect(marketingPage.ourServices).toBeVisible();
    await marketingPage.fillSearchInput(text);
    await page.keyboard.press('Enter');
    await expect(marketingPage.serviceNotFound).toBeVisible();
    await expect(marketingPage.serviceNotFoundParagraph).toHaveText(
      'Упс... эта информация временно недоступна',
    );
    await expect(marketingPage.imageServiceNotFound).toBeVisible();
  });

  test('Позитивная проверка поиска услуги Маркетинг', async ({ page }) => {
    const text = 'Маркетинг';

    await page.goto(url);
    const marketingPage = new MarketingPage(page);

    await marketingPage.mainTitle.waitFor();
    await expect(marketingPage.ourServices).toBeVisible();
    await marketingPage.fillSearchInput(text);
    await page.keyboard.press('Enter');
    await expect(marketingPage.serviceCard).toHaveCount(4);
    await expect(marketingPage.cardPromotionInSearch).toBeVisible();
    await expect(marketingPage.cardTextForWebsite).toBeVisible();
    await expect(marketingPage.cardContentPlanAndBlog).toBeVisible();
    await expect(marketingPage.cardWritingArticlesForBlog).toBeVisible();
  });

  test('Проверка поиска услуги Маркетинг и сортировка по возрастанию и убыванию', async ({
    page,
  }) => {
    const text = 'Маркетинг';
    const firstText = 'Продвижение в поисковых системах';
    const firstTextAfterSort = 'Контентный план и статьи для блога';
    const firstTextAfterSortBToA = 'Тексты для сайта и лендингов';

    await page.goto(url);
    const marketingPage = new MarketingPage(page);

    await marketingPage.mainTitle.waitFor();
    await expect(marketingPage.ourServices).toBeVisible();
    await marketingPage.fillSearchInput(text);
    await page.keyboard.press('Enter');
    await marketingPage.checkTextFirstCard(firstText);

    await marketingPage.sortDropdown.click();
    await marketingPage.sortButtonSelectAToB.click();
    await marketingPage.checkTextFirstCard(firstTextAfterSort);

    await marketingPage.sortDropdown.click();
    await marketingPage.sortButtonSelectBToA.click();
    await marketingPage.checkTextFirstCard(firstTextAfterSortBToA);
  });
});

test.describe('Проверка списка категорий и список карточек', () => {
  const url = 'https://freelance.quality-academy.ru/services?category=marketing';
  test('Проверка списка категорий', async ({ page }) => {
    const categories =
      'Маркетинг (6)Все категорииМаркетинг (6)Архитектура (5)Дизайн (8)Нейросети (8)Бизнес (4)Разработка и IT (15)Фотография (4)Креативный дизайн (6)Программирование (6)Анимации (7)Маркетинг (4)Графический дизайн (4)';
    page.goto(url);
    const marketingPage = new MarketingPage(page);
    await marketingPage.mainTitle.waitFor();
    await marketingPage.categories.click();
    await marketingPage.checkAllCategories(categories);
  });

  test('Проверка карточек', async ({ page }) => {
    page.goto(url);
    const marketingPage = new MarketingPage(page);
    await marketingPage.mainTitle.waitFor();
    await expect(marketingPage.categoriesCurrent).toHaveText('Маркетинг (6)');
    await expect(marketingPage.serviceCard).toHaveCount(6);
    await expect(marketingPage.cardTextForWebsite).toBeVisible();
    await expect(marketingPage.cardContentPlanAndBlog).toBeVisible();
    await expect(marketingPage.cardWritingArticlesForBlog).toBeVisible();
    await expect(marketingPage.cardWritingArticlesForBlog).toBeVisible();
    await expect(marketingPage.cardSeoAudit).toBeVisible();
    await expect(marketingPage.cardMaintainingSocialNetwork).toBeVisible();
  });

  test('Проверка элементов карточки', async ({ page }) => {
    page.goto(url);
    const marketingPage = new MarketingPage(page);
    await marketingPage.mainTitle.waitFor();
    await expect(marketingPage.cardImage).toBeVisible();
    await expect(marketingPage.cardImageBtnFavorite).toBeVisible();
    await expect(marketingPage.cardPrice).toBeVisible();
    await expect(marketingPage.cardTitle).toBeVisible();
    await expect(marketingPage.cardRating).toBeVisible();
    await expect(marketingPage.cardPhotoAuth).toBeVisible();
    await expect(marketingPage.cardNameAuthor).toBeVisible();
  });

  test('Проверка перехода в карточку', async ({ page }) => {
    page.goto(url);
    const marketingPage = new MarketingPage(page);
    await marketingPage.mainTitle.waitFor();
    await marketingPage.cardTextForWebsite.click();
    await expect(page.url()).toBe('https://freelance.quality-academy.ru/service/teksty-dlya-sajta');
  });

  test('Проверка ошибки при клике на иконку Добавить в Избранное, если пользователь неавторизован', async ({
    page,
  }) => {
    page.goto(url);
    const marketingPage = new MarketingPage(page);
    await marketingPage.mainTitle.waitFor();
    await marketingPage.cardImageBtnFavorite.click();
    await expect(marketingPage.toastErrorIcon).toBeVisible();
    await expect(marketingPage.toastErrorText).toHaveText('Пожалуйста, войдите сначала');
  });
});
