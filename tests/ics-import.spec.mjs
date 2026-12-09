import { test, expect } from '@playwright/test';
import { newTeam } from './helpers.mjs';

const ics = (uid, title, date) => `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
UID:${uid}
SUMMARY:${title}
DTSTART:${date}T090000
DTEND:${date}T100000
END:VEVENT
END:VCALENDAR
`;

test('several .ics files add up in one list and are registered together', async ({ page }) => {
  const errors = await newTeam(page);
  const [d1, d2] = await page.evaluate(() => [
    iso(todayN() + 10).replace(/-/g, ''),
    iso(todayN() + 20).replace(/-/g, ''),
  ]);
  await page.evaluate(() => openImportICS());
  // two files at once…
  await page.setInputFiles('#iF', [
    { name: 'a.ics', mimeType: 'text/calendar', buffer: Buffer.from(ics('u1', 'Reunión A', d1)) },
    { name: 'b.ics', mimeType: 'text/calendar', buffer: Buffer.from(ics('u2', 'Reunión B', d2)) },
  ]);
  await expect(page.locator('#iList input[data-i]')).toHaveCount(2);
  // …and one more later: it is added, not replaced; the same file again adds nothing
  await page.setInputFiles('#iF', [
    { name: 'c.ics', mimeType: 'text/calendar', buffer: Buffer.from(ics('u3', 'Reunión C', d2)) },
    { name: 'a.ics', mimeType: 'text/calendar', buffer: Buffer.from(ics('u1', 'Reunión A', d1)) },
  ]);
  await expect(page.locator('#iList input[data-i]')).toHaveCount(3);
  await expect(page.locator('#iN')).toHaveText('3 marcada(s)');
  await page.locator('#iList tr', { hasText: 'Reunión B' }).locator('input').uncheck();
  await expect(page.locator('#iN')).toHaveText('2 marcada(s)');
  await page.click('#iGo');
  await page.waitForFunction(() => arr('meetings').filter((m) => m.source === 'ics').length === 2);
  const titles = await page.evaluate(() =>
    arr('meetings')
      .filter((m) => m.source === 'ics')
      .map((m) => m.title)
      .sort(),
  );
  expect(titles).toEqual(['Reunión A', 'Reunión C']);
  // emptying the list
  await page.evaluate(() => openImportICS());
  await page.setInputFiles('#iF', [
    { name: 'b.ics', mimeType: 'text/calendar', buffer: Buffer.from(ics('u2', 'Reunión B', d2)) },
  ]);
  await expect(page.locator('#iList input[data-i]')).toHaveCount(1);
  await page.click('#iClr');
  await expect(page.locator('#iList input[data-i]')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('moving the progress above 0 sets a pending task to «En curso»', async ({ page }) => {
  const errors = await newTeam(page);
  const id = await page.evaluate(async () => {
    const t = arr('tasks').find((t) => !(t.deps || []).length);
    await saveTask('tz', { ...t, name: 'Prueba avance', status: 'pending', progress: 0, deps: [] });
    openTask('tz');
    return 'tz';
  });
  await page.locator('#tP').fill('20');
  await expect(page.locator('#tSt')).toHaveValue('doing');
  // back to 0: it stays «En curso» (the task has started)
  await page.locator('#tP').fill('0');
  await expect(page.locator('#tSt')).toHaveValue('doing');
  expect(errors).toEqual([]);
  expect(id).toBeTruthy();
});
