import { BasePage } from './BasePage.js';
import { Footer } from './components/Footer.js';
import { Header } from './components/Header.js';

export class MainPage extends BasePage {
  header = new Header(this.page);
  footer = new Footer(this.page);
}
