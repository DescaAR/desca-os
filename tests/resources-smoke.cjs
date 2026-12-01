/* Fast checks for the standalone learning catalogue and build invariants. */
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const paths=['math-hub.js','sat-hub.js','psikotes-hub.js','english-resources.js','learning-library.js'];
const context=vm.createContext({URL,console});
context.globalThis=context;
for(const path of paths)vm.runInContext(fs.readFileSync(path,'utf8'),context,{filename:path});
const library=context.DescaLearningLibrary;
assert.ok(library&&typeof library.catalog==='function','Learning library API must be available');
const defaultState={settings:{},english:{sites:[]}};
const items=library.catalog(defaultState,context.DescaEnglishResources);
assert.ok(items.length>=60,'All existing subject catalogues should be retained');
for(const subject of ['math','english','sat','psikotes','research']){
 assert.ok(items.some(item=>item.category===subject),'Missing discipline '+subject);
}
assert.equal(context.DescaEnglishResources.length,37,'Preserve the entire English catalogue');
assert.ok(items.some(item=>item.url.includes('app.volingo.my.id')),'Preserve the configured Volingo website');
const first=items.find(item=>item.source==='math');
library.toggleFavorite(defaultState,first);
assert.ok(library.isFavorite(defaultState,first),'Favourite must be persisted in compatible settings');
assert.ok(library.filtered(defaultState,items,'saved').some(item=>item.id===first.id),'Saved filter should include favourites');
const personal={settings:{learningCustomResources:[{id:'test',title:'Personal Notes',url:'https://example.edu/math',category:'math'}]},english:{sites:[]}};
assert.ok(library.catalog(personal,context.DescaEnglishResources).some(x=>x.id==='custom:test'),'Personal links should remain available');
const ordered=library.filtered(defaultState,items,'all','','alphabetical');
assert.ok(ordered.every((x,i)=>i===0||ordered[i-1].title.localeCompare(x.title,'en',{sensitivity:'base'})<=0),'Alphabetical sorting should be stable');
assert.equal(library.normalizeUrl('javascript:alert(1)'),'','Unsafe resource URLs must be rejected');
const html=fs.readFileSync('index.html','utf8');
for(const file of ['resources.css?v=110','resources-app.js?v=110','english-resources.js?v=110','learning-library.js?v=110']){
 assert.ok(html.includes(file),'Missing learning-only asset: '+file);
}
for(const legacy of ['src="app.js?v=','Log Activity','Postgraduate Preparation','data-route="goals"','id="sideNav"']){
 assert.ok(!html.includes(legacy),'Retired productivity interface must not render: '+legacy);
}
const worker=fs.readFileSync('sw.js','utf8');
assert.ok(!worker.includes('checkReminderQueue')&&!worker.includes('showNotification'),'Legacy reminders must be disabled');
const version=JSON.parse(fs.readFileSync('version.json','utf8'));
assert.equal(version.build,110);
console.log('Learning Resources checks passed: '+items.length+' resources, '+context.DescaEnglishResources.length+' English sites, five disciplines, favourites and custom links.');
