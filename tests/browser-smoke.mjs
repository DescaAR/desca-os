/* End-to-end smoke tests for Desca Learning Resources. */
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const origin=process.env.TEST_ORIGIN||'http://127.0.0.1:8765/';
const browser=await chromium.launch({headless:true});
const errors=[];
const context=await browser.newContext({viewport:{width:1360,height:900}});
const page=await context.newPage();
page.on('pageerror',error=>errors.push(error.message));
try{
 // The original user data survives untouched; existing favourites are imported on first use.
 await page.addInitScript(()=>{
  localStorage.setItem('desca-os-state-v1',JSON.stringify({
   settings:{mathFavorites:['hatcher'],learningCustomResources:[{id:'original',title:'Existing Personal Resource',url:'https://example.edu/notes',category:'math'}],learningFavorites:['custom:original']},
   english:{sites:[{id:'english_volingo',title:'Volingo',url:'https://app.volingo.my.id/',tier:'core'}]}
  }));
 });
 await page.goto(origin+'#library',{waitUntil:'domcontentloaded'});
 await page.locator('.resource-card').first().waitFor();
 assert.equal(await page.locator('html').getAttribute('lang'),'en');
 assert.equal(await page.locator('.discipline-card').count(),6,'Six learning disciplines should be available');
 const typography=await page.evaluate(()=>({body:getComputedStyle(document.body).fontFamily,hero:getComputedStyle(document.querySelector('.hero h1')).fontFamily,card:getComputedStyle(document.querySelector('.resource-card h3')).fontFamily,nav:getComputedStyle(document.querySelector('.subject-nav-link')).fontFamily,button:getComputedStyle(document.querySelector('.add-small')).fontFamily}));
 for(const [part,font] of Object.entries(typography))assert.ok(font.includes('Plus Jakarta Sans')&&!font.includes('Manrope')&&!font.includes('DM Sans'),'DMath typography mismatch for '+part+': '+font);
 assert.equal(await page.locator('.hero-panel .discipline-card').count(),6,'Homepage index should expose all six subjects');
 assert.equal(await page.locator('.catalogue-sidebar').count(),1);
 assert.equal(await page.locator('.resource-grid').evaluate(el=>getComputedStyle(el).display),'block','Catalogue should use the editorial list layout');
 assert.equal(await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(243, 247, 251)','DMath active light background');

 assert.equal(await page.locator('#subjectNav .subject-nav-link').count(),8,'Navigation must expose home, six subjects and saved resources');
 await page.locator('#subjectNav [data-filter="music"]').click();
 assert.ok((await page.locator('#resourceGrid').innerText()).includes('Chordify'));
 await page.locator('#subjectNav [data-filter="english"]').click();
 for(const title of ['Test-English','IELTS Practice Online'])assert.ok((await page.locator('#resourceGrid').innerText()).includes(title),'Missing resource with migrated state: '+title);
 await page.locator('#subjectNav [data-filter="all"]').click();
 const daily=await page.locator('#dailyResource h3').innerText();
 assert.ok(daily.length>0,'Daily discovery should display a curated resource');
 assert.ok((await page.locator('#dailyDate').innerText()).length>0);
 await page.reload({waitUntil:'domcontentloaded'});
 await page.locator('#dailyResource h3').waitFor();
 assert.equal(await page.locator('#dailyResource h3').innerText(),daily,'Daily resource should remain stable on the same date');
 await page.locator('#subjectNav [data-filter="math"]').click();
 assert.equal(await page.locator('#subjectNav [data-filter="math"]').getAttribute('aria-pressed'),'true');
 const stages=await page.locator('#stageFilter option').evaluateAll(els=>els.map(el=>el.value).filter(Boolean));
 assert.ok(stages.length>0,'Mathematics must expose real academic stage metadata');
 await page.locator('#stageFilter').selectOption(stages[0]);
 assert.ok(await page.locator('.resource-card').count()>0,'Stage filter should return resources');
 await page.locator('.resource-card .resource-title').first().click();
 assert.equal(await page.locator('#resourceDetails').evaluate(el=>el.open),true);
 assert.ok((await page.locator('#detailsBody').innerText()).includes(stages[0]));
 await page.locator('#resourceDetails [data-action="close-details"]').click();
 await page.locator('#resetFacets').click();
 const topics=await page.locator('#topicFilter option').evaluateAll(els=>els.map(el=>el.value).filter(Boolean));
 await page.locator('#topicFilter').selectOption(topics[0]);
 assert.ok(await page.locator('.resource-card').count()>0);
 assert.ok((await page.locator('.resource-card .resource-tag.muted').allTextContents()).every(t=>t===topics[0]));
 await page.locator('#resetFacets').click();
 await page.locator('#subjectNav [data-filter="all"]').click();
 assert.ok((await page.locator('.companion-link').getAttribute('href')).includes('dmath-learning.vercel.app'));

 assert.ok(await page.locator('.resource-card').count()>=30,'The catalog should contain educational resources');
 assert.equal(await page.locator('#sideNav').count(),0,'Old sidebar must not appear');
 assert.equal(await page.locator('#quickAdd').count(),0,'Activity logging must not appear');
 assert.equal(await page.locator('#addDialog').count(),1);
 assert.ok((await page.locator('body').innerText()).includes('Discover more.'));
 assert.equal(await page.locator('#heroSearch').count(),1,'The hero must have a primary search field');
 assert.equal(await page.locator('.hero-panel').count(),1,'The redesigned hero panel should render');
 assert.equal(await page.locator('.resource-monogram').count(),await page.locator('.resource-card').count(),'Cards should have identifiable monograms');
 await page.locator('#heroSearch').fill('Hatcher');
 assert.equal(await page.locator('#resourceSearch').inputValue(),'Hatcher','The hero search must synchronise with the resource explorer');
 assert.ok((await page.locator('#resourceGrid').innerText()).includes('Hatcher'),'Hero search must filter results immediately');
 await page.locator('#heroSearch').fill('');
 await page.locator('#heroSearchSubmit').click();
 assert.ok(await page.locator('.resource-card').count()>10,'Hero search button should lead to a populated directory');
 assert.ok((await page.locator('#headerSavedCount').innerText())!=='0','Legacy favourites should migrate');
 // All filters remain immediately usable with a single click.
 await page.locator('.discipline-card[data-filter="math"]').click();
 assert.equal(await page.locator('.filter-chip[data-filter="math"]').getAttribute('aria-pressed'),'true');
 assert.ok(await page.locator('.resource-card').count()>=10,'Mathematics catalogue must not be empty');
 await page.locator('#resourceSearch').fill('Hatcher');
 assert.ok((await page.locator('#resourceGrid').innerText()).includes('Hatcher'),'Search should find mathematical references');
 await page.locator('#resourceSearch').fill('no-match-synthetic-string-xyz');
 assert.ok((await page.locator('#resourceGrid').innerText()).includes('No matching resources'));
 await page.locator('[data-action="reset"]').click();
 assert.equal(await page.locator('#resourceSearch').inputValue(),'');
 // Existing personal resources are imported read-only from previous app state.
 await page.locator('.filter-chip[data-filter="mine"]').click();
 assert.ok((await page.locator('#resourceGrid').innerText()).includes('Existing Personal Resource'));
 // Add new resource with minimal manual fields.
 await page.locator('#resources [data-action="add"]').click();
 await page.locator('#addDialog [name="title"]').fill('New Mathematics Collection');
 await page.locator('#addDialog [name="url"]').fill('https://example.org/learning');
 await page.locator('#addDialog select').selectOption('math');
 await page.locator('#addDialog .dialog-save').click();
 assert.ok((await page.locator('#resourceGrid').innerText()).includes('New Mathematics Collection'));
 assert.equal(await page.locator('#addDialog').evaluate(el=>el.open),false);
 const local=await page.evaluate(()=>JSON.parse(localStorage.getItem('desca-learning-resources-v1')));
 assert.ok(local.settings.learningCustomResources.some(x=>x.title==='New Mathematics Collection'));
 const legacy=await page.evaluate(()=>JSON.parse(localStorage.getItem('desca-os-state-v1')));
 assert.ok(!legacy.settings.learningCustomResources.some(x=>x.title==='New Mathematics Collection'),'Original application state must never be overwritten');
 // Switching themes should update document styling and persist.
 await page.locator('#themeToggle').click();
 assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
 await page.reload();
 assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
 assert.ok((await page.locator('body').innerText()).includes('New Mathematics Collection'));
 // Favourite controls and recents stay functional.
 await page.locator('.filter-chip[data-filter="all"]').click();
 const first=page.locator('.resource-card').first();
 await first.locator('.favourite-button').click();
 assert.equal(await page.locator('.resource-card').first().locator('.favourite-button').getAttribute('aria-pressed'),'true');
 const firstLink=page.locator('.resource-card').first().locator('[data-action="open"]');
 const openedId=await firstLink.getAttribute('data-id');
 await firstLink.dispatchEvent('click'); // external tab is not required for validating recent history.
 const recent=await page.evaluate(()=>JSON.parse(localStorage.getItem('desca-learning-resources-v1')).settings.quickResourceRecent);
 assert.ok(recent.includes(openedId),'Recent resource opens should be persisted');
 await page.locator('.filter-chip[data-filter="recent"]').click();
 assert.ok(await page.locator('.resource-card').count()>=1);
 // Mobile viewport: no horizontal overflow, search, filters and resources remain usable.
 for(const width of [768,390,360]){
  await page.setViewportSize({width,height:844});
  await page.locator('#brandLink').scrollIntoViewIfNeeded();
  const delta=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
  assert.ok(delta<=2,'Page must not overflow horizontally at '+width+'px: '+delta);
 }
 await page.setViewportSize({width:390,height:844});
 await page.locator('#brandLink').scrollIntoViewIfNeeded();
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
 assert.ok(overflow<=2,'Mobile page must not overflow horizontally: '+overflow);
 await page.locator('#resourceSearch').fill('Volingo');
 assert.ok((await page.locator('#resourceGrid').innerText()).includes('Volingo')||await page.locator('.resource-card').count()===0,'Mobile search must remain interactive');
 assert.equal(errors.length,0,'Unhandled browser errors: '+errors.join('; '));
 console.log('Browser smoke passed: six subjects, legacy migration, search, filtering, personal links, favourites, recents, themes and mobile layout.');
}finally{
 await browser.close();
}
