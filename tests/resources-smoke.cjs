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
for(const subject of ['math','english','sat','psikotes','research','music']){
 assert.ok(items.some(item=>item.category===subject),'Missing discipline '+subject);
}
assert.equal(context.DescaEnglishResources.length,37,'Preserve the entire English catalogue');
assert.ok(items.some(item=>item.url.includes('app.volingo.my.id')),'Preserve the configured Volingo website');
for(const [host,category] of [['chordify.net','music'],['test-english.com','english'],['ieltspracticeonline.com','english']]){
 const match=items.filter(x=>new URL(x.url).hostname===host);
 assert.equal(match.length,1,'New website must appear once: '+host);
 assert.equal(match[0].category,category);
 const personalised=library.catalog({settings:{},english:{sites:[{id:'existing',title:'Existing English Site',url:'https://example.edu/',tier:'core'}]}},context.DescaEnglishResources);
 assert.ok(personalised.some(x=>new URL(x.url).hostname===host),'New resource must remain visible with personalised English sites');
}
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
for(const file of ['resources.css?v=114','resources-app.js?v=114','english-resources.js?v=114','learning-library.js?v=114']){
 assert.ok(html.includes(file),'Missing learning-only asset: '+file);
}
for(const legacy of ['src="app.js?v=','Log Activity','Postgraduate Preparation','data-route="goals"','id="sideNav"']){
 assert.ok(!html.includes(legacy),'Retired productivity interface must not render: '+legacy);
}
const worker=fs.readFileSync('sw.js','utf8');
assert.ok(!worker.includes('checkReminderQueue')&&!worker.includes('showNotification'),'Legacy reminders must be disabled');
const version=JSON.parse(fs.readFileSync('version.json','utf8'));
assert.equal(version.build,114);
console.log('Learning Resources checks passed: '+items.length+' resources, '+context.DescaEnglishResources.length+' English sites, six disciplines, favourites and custom links.');
