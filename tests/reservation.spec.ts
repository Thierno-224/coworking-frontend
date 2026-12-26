import { randomUUID } from 'node:crypto';
import { expect, test, type Page } from '@playwright/test';

async function login(page: Page, username: string, password: string) {
  await page.goto('/auth/login');
  await page.locator('#username').fill(username);
  await page.locator('#password').fill(password);
  await page.locator('button[type=submit]').click();
  await expect(page).toHaveURL(/\/rooms$/);
}

function nextJuneMonday() {
  const day = new Date(Date.UTC(new Date().getFullYear() + 1, 5, 1));
  day.setUTCDate(1 + ((8 - day.getUTCDay()) % 7));
  return day.toISOString().slice(0, 10);
}

test('la réservation exige une connexion', async ({ page }) => {
  await page.goto('/rooms/1/reservation');
  await expect(page).toHaveURL(/\/auth\/login/);
  await expect(page.locator('#username')).toBeVisible();
});

test('création de salle, inscription, réservation sur mobile et contrôle des disponibilités', async ({
  page,
  request,
}) => {
  const adminPassword = process.env['E2E_ADMIN_PASSWORD'];
  if (!adminPassword) throw new Error('Démarrez le profil e2e et fournissez E2E_ADMIN_PASSWORD.');
  const name = 'Atlas ' + Date.now();
  const day = nextJuneMonday();
  await login(page, 'admin-e2e@example.test', adminPassword);
  await page.goto('/create');
  await page.locator('#name').fill(name);
  await page.locator('#description').fill('Salle de réunion');
  await page.locator('#pricePerMinutes').fill('0.25');
  const buffer = await page.locator('#name').screenshot();
  await page.locator('#image').setInputFiles({ name: 'salle.png', mimeType: 'image/png', buffer });
  const creation = page.waitForResponse(
    (r) => r.url().endsWith('/api/room') && r.request().method() === 'POST',
  );
  await page.locator('button[type=submit]').click();
  const created = await creation;
  expect(created.status()).toBe(201);
  const room = await created.json();
  expect(room.pricePerHour).toBe(15);
  expect((await request.get(room.image)).headers()['content-type']).toContain('image/');
  await page.getByRole('button', { name: 'Déconnexion' }).click();

  await expect(page).toHaveURL(/\/auth\/login$/);
  const username = randomUUID() + '@example.test';
  const password = randomUUID();
  await page.goto('/auth/register');
  await page.locator('#firstName').fill('Camille');
  await page.locator('#lastName').fill('Test');
  await page.locator('#username').fill(username);
  await page.locator('#password').fill(password);
  await page.locator('button[type=submit]').click();
  await expect(page).toHaveURL(/\/auth\/login$/);
  await login(page, username, password);
  await page.setViewportSize({ width: 390, height: 844 });
  await page
    .locator('app-room-card')
    .filter({ hasText: name })
    .getByRole('button', { name: 'Réserver' })
    .click();
  await page.locator('#day').fill(day);
  await page.getByRole('button', { name: '08:00 – 20:00' }).click();
  await page.locator('#start').fill('09:00');
  const confirm = page.getByRole('button', { name: 'Confirmer la réservation' });
  await expect(confirm).toBeDisabled();
  await page.locator('#end').fill('10:30');
  await expect(page.locator('aside')).toContainText('22,50');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  const booking = page.waitForResponse(
    (r) => r.url().endsWith('/api/reservation') && r.request().method() === 'POST',
  );
  await confirm.click();
  const response = await booking;
  expect(response.status()).toBe(201);
  const reservation = await response.json();
  expect(reservation.totalPrice).toBe(22.5);
  await expect(page).toHaveURL(/\/my-reservations$/);
  await expect(page.locator('article').filter({ hasText: name })).toContainText(
    reservation.reference,
  );

  await page.goto('/rooms/' + room.id + '/reservation');
  await page.locator('#day').fill(day);
  await expect(page.locator('.slot')).toHaveText(['08:00 – 09:00', '10:30 – 20:00']);
});

test('une seule confirmation pour deux demandes simultanées', async ({ request }) => {
  const password = process.env['E2E_ADMIN_PASSWORD'];
  if (!password) throw new Error('Fournissez E2E_ADMIN_PASSWORD pour le profil e2e.');
  const login = await request.post('/api/auth/login', {
    data: { username: 'admin-e2e@example.test', password },
  });
  expect(login.status()).toBe(200);
  const headers = { Authorization: 'Bearer ' + (await login.json()).token };
  const creation = await request.post('/api/room', {
    headers,
    multipart: {
      room: {
        name: 'room.json',
        mimeType: 'application/json',
        buffer: Buffer.from(
          JSON.stringify({
            name: 'Agora ' + Date.now(),
            description: 'Salle de test',
            pricePerMinutes: 0.25,
            available: true,
          }),
        ),
      },
      image: {
        name: 'salle.png',
        mimeType: 'image/png',
        buffer: Buffer.from(
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
          'base64',
        ),
      },
    },
  });
  expect(creation.status()).toBe(201);
  const roomId = (await creation.json()).id;
  const day = nextJuneMonday();
  const data = { roomId, startTime: day + 'T09:00:00', endTime: day + 'T10:00:00' };
  const book = () => request.post('/api/reservation', { headers, data });
  const results = await Promise.all([book(), book()]);
  expect(results.map((response) => response.status()).sort()).toEqual([201, 400]);
  const schedule = await request.get('/api/admin/reservation/room/' + roomId, {
    headers,
    params: { date: day },
  });
  expect(await schedule.json()).toHaveLength(1);
});
