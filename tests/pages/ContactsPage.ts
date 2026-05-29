import { type Page, type Locator } from '@playwright/test';

export class ContactsPage {
  readonly heading: Locator;
  readonly emailLink: Locator;
  readonly githubLink: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Зв\'язатися зі мною' });
    this.emailLink = page.getByRole('link', { name: 'nazar@email.com' });
    this.githubLink = page.getByRole('link', { name: 'github.com/nazar' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/contacts');
  }

  async getEmailHref(): Promise<string | null> {
    return await this.emailLink.getAttribute('href');
  }
}