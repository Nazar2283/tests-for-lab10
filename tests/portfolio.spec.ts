import { test, expect } from '@playwright/test';
import { HomePage } from './pages/HomePage';
import { ContactsPage } from './pages/ContactsPage';

test.describe('Портфоліо E2E тести', () => {

  test('Головна сторінка має правильний заголовок і відображає картки', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    await expect(page).toHaveTitle(/lab9/);
    
    await expect(homePage.projectCards).toHaveCount(2);
  });

  test('Пошук коректно фільтрує проєкти', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    await homePage.searchFor('Консольна програма');

    await expect(homePage.projectCards).toHaveCount(1);
    await expect(homePage.projectCards.first()).toContainText('C++');
  });

  test('Сторінка контактів містить правильні атрибути посилань', async ({ page }) => {
    const contactsPage = new ContactsPage(page);
    await contactsPage.goto();

    await expect(contactsPage.heading).toBeVisible();

    const emailHref = await contactsPage.getEmailHref();
    expect(emailHref).toBe('mailto:nazar@email.com');
  });

});