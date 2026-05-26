import { expect, test } from '@playwright/test';
import { MainPage } from './pages/MainPage.js';
import { MarketingPage } from './pages/MarketingPage.js';

//не тратится время на повтор успешной проверки всех тестов
//подходит для временных сбоев (сеть, база данных)
test.describe('Проверка поиска услуг', () => {
  test.describe.configure({ retries: 2 });
  const url = 'https://freelance.quality-academy.ru/services?category=marketing';
  let marketingPage: MarketingPage;
  let mainPage: MainPage;

  test.beforeEach(async ({ page }) => {
    await page.goto(url);
    marketingPage = new MarketingPage(page);
    mainPage = new MainPage(page);
  });

  test('При поиске "Проектирование офисов и коворкингов", нет такой услуги', async ({ page }) => {
    const text = 'Проектирование офисов и коворкингов';
    await mainPage.mainTitle.waitFor();
    await mainPage.fillSearchInput(text);
    await page.keyboard.press('Enter');
    await expect(marketingPage.serviceNotFound).toBeVisible();
    await expect(marketingPage.serviceNotFoundParagraph).toHaveText(
      'Упс... эта информация временно недоступна',
    );
    await expect(marketingPage.imageServiceNotFound).toBeVisible();
  });

  test('Позитивная проверка поиска услуги Маркетинг', async ({ page }) => {
    const text = 'Маркетинг';
    await mainPage.mainTitle.waitFor();
    await mainPage.fillSearchInput(text);
    await page.keyboard.press('Enter');
    await expect(mainPage.serviceCard).toHaveCount(4);
    await expect(marketingPage.cardPromotionInSearch).toBeVisible();
    await expect(marketingPage.cardTextForWebsite).toBeVisible();
    await expect(marketingPage.cardContentPlanAndBlog).toBeVisible();
    await expect(marketingPage.cardWritingArticlesForBlog).toBeVisible();
  });

  test('Поиск услуги Маркетинг и сортировка по возрастанию', async ({ page }) => {
    const inputText = 'Маркетинг';
    const text = 'Продвижение в поисковых системах';
    const firstTextAfterSort = 'Контентный план и статьи для блога';

    await mainPage.mainTitle.waitFor();
    await mainPage.fillSearchInput(inputText);
    await page.keyboard.press('Enter');

    await expect(mainPage.textInServiceCardFirst).toHaveText(text);
    await mainPage.sortDropdown.click();
    await marketingPage.sortButtonSelectAToB.click();
    await expect(mainPage.textInServiceCardFirst).toHaveText(firstTextAfterSort);
  });
});

test.describe('Список категорий и список карточек', () => {
  const url = 'https://freelance.quality-academy.ru/services?category=marketing';
  let marketingPage: MarketingPage;
  let mainPage: MainPage;

  test.beforeEach(async ({ page }) => {
    await page.goto(url);
    marketingPage = new MarketingPage(page);
    mainPage = new MainPage(page);
  });
  test('Проверка списка категорий', async ({ page }) => {
    const categories =
      'Маркетинг (6)Все категорииМаркетинг (6)Архитектура (5)Дизайн (8)Нейросети (8)Бизнес (4)Разработка и IT (15)Фотография (4)Креативный дизайн (6)Программирование (6)Анимации (7)Маркетинг (4)Графический дизайн (4)';
    await mainPage.mainTitle.waitFor();
    await mainPage.categories.click();
    await expect(marketingPage.listOfCategories).toHaveText(categories);
  });

  test('Проверка карточек при выбранной категории "Маркетинг"', async ({ page }) => {
    await mainPage.mainTitle.waitFor();
    await expect(marketingPage.categoriesCurrent).toHaveText('Маркетинг (6)');
    await expect(mainPage.serviceCard).toHaveCount(6);
    await expect(marketingPage.cardTextForWebsite).toBeVisible();
    await expect(marketingPage.cardContentPlanAndBlog).toBeVisible();
    await expect(marketingPage.cardWritingArticlesForBlog).toBeVisible();
    await expect(marketingPage.cardWritingArticlesForBlog).toBeVisible();
    await expect(marketingPage.cardSeoAudit).toBeVisible();
    await expect(marketingPage.cardMaintainingSocialNetwork).toBeVisible();
  });

  test('Элементы карточки', async ({ page }) => {
    await mainPage.mainTitle.waitFor();
    await expect(marketingPage.cardImage).toBeVisible();
    await expect(mainPage.cardImageBtnFavorite).toBeVisible();
    await expect(marketingPage.cardPrice).toBeVisible();
    await expect(marketingPage.cardTitle).toBeVisible();
    await expect(marketingPage.cardRating).toBeVisible();
    await expect(mainPage.cardFirstPhotoAuth).toBeVisible();
    await expect(marketingPage.cardNameAuthor).toBeVisible();
  });

  test('Переход в карточку', async ({ page }) => {
    await mainPage.mainTitle.waitFor();
    await marketingPage.cardTextForWebsite.click();
    await expect(page.url()).toBe('https://freelance.quality-academy.ru/service/teksty-dlya-sajta');
  });

  test('Ошибка при клике на иконку Добавить в Избранное, если пользователь неавторизован', async ({
    page,
  }) => {
    await mainPage.mainTitle.waitFor();
    await mainPage.cardImageBtnFavorite.click();
    await expect(marketingPage.toastErrorIcon).toBeVisible();
    await expect(marketingPage.toastErrorText).toHaveText('Пожалуйста, войдите сначала');
  });
});
