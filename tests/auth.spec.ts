import { test, expect } from '@playwright/test';

test("Un utilisateur peut se connecter", async ({page}) => {
  await page.goto('/auth/login')
  await page.getByLabel('Email').fill('test@gmail.com');
  await page.getByLabel('Mot de passe').fill('usertest');
  await page.getByRole('button', {name: 'Se connecter'}).click();
  await expect(page).toHaveURL('/rooms');
  await expect(page.getByRole('button', {name: 'Déconnexion'})).toBeVisible();
});
