import {Page, Locator, expect} from '@playwright/test';

export class DashboardPage{
    readonly page: Page;
    readonly dashboardLink: Locator;

    constructor(page: Page){
        this.page = page;
        this.dashboardLink = page.getByRole('link', {name: 'Dashboard'});
    }

    async verifyDashboard(){
        await expect(this.dashboardLink).toBeVisible();
    }
    
}