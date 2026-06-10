import { test, expect } from '@playwright/test';


///AAA - Arrange, Act, Assert
test('Deve consultar um pedido aprovado', async ({ page }) => {
  //Arrange
  await page.goto('http://localhost:5173/')
  await expect(page.getByTestId('hero-section')
  .getByRole('heading', { name: 'Velô Sprint' })).toBeVisible();
  await expect(page.getByTestId('hero-section').
  getByRole('heading')).toContainText('Velô Sprint');
  
  //Act
  await page.getByRole('link', { name: 'Consultar Pedido' }).click()
  await expect(page.getByRole('heading', { name: 'Consultar Pedido' }))
  .toContainText('Consultar Pedido')
  await page.getByTestId('search-order-id').fill('VLO-MTE91F')
  await page.getByTestId('search-order-button').click()
  
  //Assert
  await expect(page.getByTestId('order-result-id')).
  toContainText('VLO-MTE91F')
  await expect(page.getByTestId('order-result-status'))
  .toContainText('APROVADO');
});