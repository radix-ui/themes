import { expect, test } from '@playwright/test';

test('a tap keeps a non-modal menu open inside a popover', async ({ page }) => {
  await page.goto('/test/dropdown-menu');
  await page.getByRole('button', { name: 'Open popover' }).click();
  const trigger = page.getByRole('button', { name: 'Open menu' });
  await trigger.dispatchEvent('pointerdown', { pointerType: 'touch', button: 0 });
  const menu = page.getByRole('menu');
  await expect(menu).toBeVisible();

  // iOS can still send a compatibility mouse event after a canceled pointerdown.
  const canceled = await trigger.evaluate((button) => {
    const event = new MouseEvent('mousedown', { bubbles: true, cancelable: true });
    return !button.dispatchEvent(event);
  });
  expect(canceled).toBe(true);
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
});
