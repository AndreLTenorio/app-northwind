import { test, expect, type Page } from '@playwright/test';

const email=process.env.DEMO_EMAIL;
const password=process.env.DEMO_PASSWORD;
async function login(page: Page) {
  if (!email || !password) throw new Error('Set DEMO_EMAIL and DEMO_PASSWORD using the public consumer account shown by the training site.');
  await page.goto('/');
  await page.getByTestId('email-input').fill(email);
  await page.getByTestId('password-input').fill(password);
  await page.getByTestId('login-button').click();
  await expect(page.getByRole('button',{ name:'Sair', exact:true })).toBeVisible();
  await expect(page.getByRole('table')).toBeVisible();
  // Shared data changes: wait for a real row, not a fixed sleep.
  await expect(page.locator('tbody tr').first()).toBeVisible();
}
const search=(page:Page)=>page.getByRole('textbox',{name:'Digite o nome do produto...'});
const rows=(page:Page)=>page.locator('tbody tr');

test('NW-01 consumer sign-in and restricted controls', async ({page})=>{
  await login(page);
  await expect(page.getByText('consumer',{exact:true})).toBeVisible();
  for (const label of ['Adicionar Produto','Novo Fornecedor','Nova Categoria']) {
    await expect(page.getByRole('button',{name:label,exact:true})).toBeDisabled();
  }
});
test('NW-02 search by existing product returns only matching names',async({page})=>{
  await login(page);
  // Select a real product for which at least one initially visible row is a negative control.
  const initial=(await rows(page).locator('td:nth-child(2)').allTextContents()).map(name=>name.trim());
  const product=initial.find(name=>name!=='' && initial.some(other=>!other.toLowerCase().includes(name.toLowerCase())));
  test.skip(!product,'Shared catalog has no visible positive/negative contrast for this search.');
  if (!product) return;
  const initialNonmatch=initial.find(name=>!name.toLowerCase().includes(product.toLowerCase()))!;
  await search(page).fill(product);
  // A nonmatching row must disappear and every returned row must match the search.
  await expect.poll(async()=>{
    const names=(await rows(page).locator('td:nth-child(2)').allTextContents()).map(name=>name.trim());
    return names.length>0 && names.some(name=>name.toLowerCase()===product.toLowerCase())
      && names.every(name=>name.toLowerCase().includes(product.toLowerCase()))
      && !names.includes(initialNonmatch);
  }).toBe(true);
});
test('NW-03 unmatched search shows empty state; clearing restores products',async({page})=>{
  await login(page);
  await search(page).fill('qa-no-match-'+Date.now()+'-abc123');
  await expect(page.getByText('Nenhum produto encontrado.',{exact:false})).toBeVisible();
  await expect(rows(page)).toHaveCount(0);
  await search(page).fill('');
  await expect(rows(page).first()).toBeVisible();
});
test('NW-04 pagination changes the first product and returns to page one',async({page})=>{
  await login(page);
  const next=page.getByRole('button',{name:'Próxima',exact:true});
  test.skip(await next.isDisabled(),'Shared catalog has only one page.');
  const firstId=await rows(page).first().locator('td').first().innerText();
  await next.click();
  await expect(page.getByText(/Página 2 de \d+/)).toBeVisible();
  await expect(rows(page).first().locator('td').first()).not.toHaveText(firstId);
  await page.getByRole('button',{name:'Anterior',exact:true}).click();
  await expect(page.getByText(/Página 1 de \d+/)).toBeVisible();
  await expect(page.getByRole('button',{name:'Anterior',exact:true})).toBeDisabled();
});
test('NW-05 logout returns to sign-in and hides catalog',async({page})=>{
  await login(page);
  await page.getByRole('button',{name:'Sair',exact:true}).click();
  await expect(page.getByTestId('login-button')).toBeVisible();
  await expect(page.getByRole('table')).toHaveCount(0);
});
