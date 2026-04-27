import { expect, test } from '@playwright/test';

/*test('Поиск вакансии по тексту "ios"', async ({ page }) => {
  await page.goto('https://freelance.quality-academy.ru/job-posts');
  await page.getByRole('heading', { name: 'Вакансии' }).waitFor();
  await page.getByPlaceholder('Название вакансии или ключевые слова').fill('ios');
  await page.getByRole('button', { name: 'Найти работу' }).click();
  await expect(page.getByTestId('job_posts__job-link-1')).toHaveText(' iOS-разработчик (Swift) ');
});

test('При выборе категории  "Разработка и IT" в фильтре отображается карточка с вакансией iOS разработчик', async ({
  page,
}) => {
  await page.goto('https://freelance.quality-academy.ru/job-posts');
  await page.getByRole('heading', { name: 'Вакансии' }).waitFor();
  await page.getByTestId('job_posts__job-filter-category').click();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.getByRole('button', { name: 'Найти работу' }).click();
  await expect(page.getByTestId('job_posts__job-link-1')).toHaveText(' iOS-разработчик (Swift) ');
});


test('При выборе города "Удалённо" в фильтре отображается карточка с вакансией iOS разработчик', async ({
  page,
}) => {
  await page.goto('https://freelance.quality-academy.ru/job-posts');
  await page.getByRole('heading', { name: 'Вакансии' }).waitFor();
  await page.getByTestId('job_posts__job-filter-city').click();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'Найти работу' }).click();
  //await page.getByText('Удалённо').click();  не понимаю почему не кликает
  await page.locator('.custom-page-link.page-link').nth(3).click();
  await expect(page.getByTestId('job_posts__job-link-1')).toHaveText(' iOS-разработчик (Swift) ');
});


test('Поиск вакансии по тексту "1001918"', async ({ page }) => {
  await page.goto('https://freelance.quality-academy.ru/job-posts');
  await page.getByRole('heading', { name: 'Вакансии' }).waitFor();
  await page.getByPlaceholder('Название вакансии или ключевые слова').fill('1001918');
  await page.getByRole('button', { name: 'Найти работу' }).click();
  await expect(page.locator('.img-fluid').first()).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Извините!! Вакансия не найдена', level: 2 }),
  ).toBeVisible();
  await expect(page.getByText('Упс... эта информация временно недоступна').first()).toBeVisible();
});
*/
test('Поиск вакансии по тексту "=-=-)(*&"', async ({ page }) => {
  await page.goto('https://freelance.quality-academy.ru/job-posts');
  await page.getByRole('heading', { name: 'Вакансии' }).waitFor();
  await page.getByPlaceholder('Название вакансии или ключевые слова').fill('=-=-)(*&');
  await page.getByRole('button', { name: 'Найти работу' }).click();
  await expect(page.locator('.img-fluid').first()).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Извините!! Вакансия не найдена', level: 2 }),
  ).toBeVisible();
  await expect(page.getByText('Упс... эта информация временно недоступна').first()).toBeVisible();
});

test("Поиск вакансии по тексту 'SELECT * FROM users WHERE username = '' OR '1'='1';\"", async ({
  page,
}) => {
  await page.goto('https://freelance.quality-academy.ru/job-posts');
  await page.getByRole('heading', { name: 'Вакансии' }).waitFor();
  await page
    .getByPlaceholder('Название вакансии или ключевые слова')
    .fill("'SELECT * FROM users WHERE username = '' OR '1'='1';");
  await page.getByRole('button', { name: 'Найти работу' }).click();
  await expect(page.locator('.img-fluid').first()).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Извините!! Вакансия не найдена', level: 2 }),
  ).toBeVisible();
  await expect(page.getByText('Упс... эта информация временно недоступна').first()).toBeVisible();
});
