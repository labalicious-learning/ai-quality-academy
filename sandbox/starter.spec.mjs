// Optional Playwright exercise. Install @playwright/test only in your learner copy.
// Start npm start first. Run: npx playwright test sandbox/starter.spec.mjs
import {test,expect} from '@playwright/test';
test('allocation loads a reserved record', async ({page}) => {
  // #crm opens the Allocations screen (the Allocation dashboard).
  await page.goto('http://127.0.0.1:'+(process.env.ACADEMY_PORT || '4178')+'/#crm');
  await page.getByLabel('Candidate').selectOption(process.env.CANDIDATE || 'buggy');
  await page.getByRole('button',{name:'Load allocation',exact:true}).click();
  // Student: replace this weak assertion with one that detects the defect.
  await expect(page.getByRole('heading',{name:'Allocation dashboard'})).toBeVisible();
});
