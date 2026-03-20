import { test, expect } from '@playwright/test';

test('agregar categoría y crear libro con categoría', async ({ page }) => {
  await page.goto('/books');

  const categoryName = `Categoría prueba ${Date.now()}`;
  await page.fill('input[placeholder="Nombre de categoría"]', categoryName);
  await page.click('button:has-text("Agregar")');

  await expect(page.locator('text=• ' + categoryName)).toBeVisible();

  const title = `Libro prueba ${Date.now()}`;
  const author = 'Autor de prueba';
  const isbn = '1234567890';

  await page.fill('#title', title);
  await page.fill('#author', author);
  await page.fill('#isbn', isbn);
  await page.selectOption('#categoryId', { label: categoryName });
  await page.click('button:has-text("Crear libro")');

  await expect(page.locator('h1:text("CRUD Libros y Categorías")')).toBeVisible();
  await expect(page.locator('table')).toContainText(title);
  await expect(page.locator('table')).toContainText(categoryName);
});

test('editar libro y comprobar categoría', async ({ page }) => {
  await page.goto('/books');

  const categoryName = `EditarCat ${Date.now()}`;
  await page.fill('input[placeholder="Nombre de categoría"]', categoryName);
  await page.click('button:has-text("Agregar")');

  const title = `Libro editar ${Date.now()}`;
  const author = 'Autor editar';
  const isbn = '9876543210';
  await page.fill('#title', title);
  await page.fill('#author', author);
  await page.fill('#isbn', isbn);
  await page.selectOption('#categoryId', { label: categoryName });
  await page.click('button:has-text("Crear libro")');

  await expect(page.locator('table')).toContainText(title);

  // Click edit for the last inserted row by title
  const row = page.locator('table tbody tr', { hasText: title }).first();
  await row.locator('a:has-text("Editar")').click();

  await expect(page.locator('h1')).toContainText('Editar libro');
  const updatedTitle = `${title} UPDATED`;
  await page.fill('#title', updatedTitle);
  await page.click('button:has-text("Guardar cambios")');

  await expect(page.locator('table')).toContainText(updatedTitle);
  await expect(page.locator('table')).toContainText(categoryName);
});
