export class LoginPage {
    constructor(page) {
      this.page = page;
      this.username = page.locator('//input[@name="username"]');
      this.password = page.locator('//input[@name="password"]');
      this.loginButton = page.locator('//button[@type="submit"]');
    }
  
    async goto() {
      await this.page.goto('/web/index.php/auth/login');
    }
  
    async login(username, password) {
      await this.username.fill(username);
      await this.password.fill(password);
      await this.loginButton.click();
    }
  }