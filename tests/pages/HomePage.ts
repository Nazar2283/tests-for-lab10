import { type Page, type Locator } from '@playwright/test';

export class HomePage {
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly projectCards: Locator;
  readonly themeToggleBtn: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.locator('h1');
    this.searchInput = page.getByPlaceholder('Пошук навичок або проєктів...');
    this.projectCards = page.locator('article:has(img)')
    this.themeToggleBtn = page.getByRole('button', { name: 'Тема' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async searchFor(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }
}