/* DLG public-site checks: approved editorial technology-law homepage and complete specialist pages. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
const root=process.env.SITE_OUTPUT||'dist';
let total=0;
function assert(ok,message){total++;if(!ok)throw new Error('DLG smoke check failed: '+message)}
function file(p){const full=path.join(root,p);assert(fs.existsSync(full),'Missing '+p);return fs.readFileSync(full,'utf8')}
const home=file('index.html'),englishHome=file('en/index.html'),visibleHome=home.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
const hybridCss=file('dlg-hybrid.css'),hybridJs=file('dlg-hybrid.js');
new vm.Script(hybridJs,{filename:'dlg-hybrid.js'});total++;
assert(!hybridJs.includes('dlg-hero-layer')&&!hybridJs.includes('dlg-hero-controls'),'Signature hero must remain static and unobstructed');
assert(!hybridJs.includes('fetch(')&&!hybridJs.includes('localStorage')&&!hybridJs.includes('sessionStorage'),'Homepage must not send or retain enquiry data');
assert(!home.includes('id="enquiry-form"')&&!englishHome.includes('id="enquiry-form"')&&file('contact/index.html').includes('id="contact-page-mailto"'),'One dedicated enquiry composer required');
assert(hybridCss.includes('prefers-reduced-motion')&&hybridCss.includes('#28568c')&&hybridCss.includes('#f3f7fb'),'Modern blue and white design missing');
for(const [page,lang] of [[home,'ka'],[englishHome,'en']]){
 assert(page.includes('<html lang="'+lang+'"'),'Homepage language is not static');
 assert(page.includes('class="masthead"')&&page.includes('class="hero"'),'Approved masthead and hero missing');
 assert((page.match(/<h1\b/g)||[]).length===1,'One H1 required');
 assert((page.match(/class="dlg-practice-tile"/g)||[]).length===6&&(page.match(/class="dlg-practice-tile-icon"/g)||[]).length===6,'Six editorial legal practice cards and icons required');
 assert(!page.includes('class="advisory-tabs"')&&!page.includes('id="advisory-heading"'),'Retired homepage AI module is still present');

 assert((page.match(/class="home-sector-link"/g)||[]).length===6,'Six visible sector routes required');
 assert((page.match(/class="home-sector-media"/g)||[]).length===6,'Six editorial sector images required');
 assert((page.match(/class="home-article-media"/g)||[]).length===3,'Three editorial insight images required');
 assert(page.includes('class="founder-credentials"')&&page.includes('class="dlg-home-firm-copy"')&&page.includes('class="dlg-home-founder-card"'),'Firm and founder must be clearly distinguished');
 assert(page.includes('class="dlg-practice-gallery"')&&!page.includes('class="dlg-practice-stage"')&&page.includes('class="hero-content"')&&!page.includes('class="dlg-hero-foot"'),'Signature hero and editorial expertise grid required');
 assert(page.includes('/dlg-atlas.css?v=20261127-preferred-finish-v4')&&page.includes('/dlg-legal-experience.css?v=20261130-editorial11')&&page.includes('/dlg-legal-experience.js?v=20261130-audit10'),'Preferred identity and interactive assets required');
 assert(page.includes('id="dlg-legal-finder"')&&page.includes('id="dlg-finder-title"')&&page.includes('class="dlg-brand-legal"')&&(page.match(/class="dlg-finder-result"/g)||[]).length===26,'Bilingual local legal finder and explicit law-firm identity required');
 assert(page.includes('dlg-home-firm-principles')&&page.includes('/dlg-polish.css?v=20261127-v1')&&page.includes('/dlg-polish.js?v=20261127-v1'),'Shared polish layer and firm approach missing');
 assert(page.includes('class="hero-photo"')&&page.includes('src="/assets/editorial/human-machine.webp"')&&page.includes('human-machine-small.webp 640w')&&page.includes('fetchpriority="high"'),'Responsive human and technology hero artwork required');
 assert(page.includes(lang==='ka'?'სპეციალიზებული იურიდიული ფირმა':'SPECIALIST LAW FIRM'),'Specialist positioning must be rendered');
 assert((page.match(/class="dlg-practice-tile-arrow"/g)||[]).length===6&&!page.includes('class="dlg-practice-entry"'),'Six direct-link editorial practice cards required');
 assert(!/founder-hologram|founder-dialog|data-founder-open/.test(page),'Removed founder presentation is still present');
 assert((page.match(/class="article"/g)||[]).length===3,'Three featured research links required');
 assert(!page.includes('class="matter-nav"')&&page.includes('dlg-matter-finder')&&!page.includes('id="engagement"')&&!page.includes('class="engagement-steps"')&&page.includes('href="'+(lang==='en'?'/en':'')+'/how-we-work/"'),'Client entry points and approach link required; standalone engagement block removed');
 assert(page.includes('class="dlg-home-contact-actions"')&&!page.includes('id="enquiry-form"'),'Homepage must direct visitors to the dedicated contact flow');
 assert(!page.includes('/assets/editorial/architectural-interior.webp')&&!page.includes('/assets/editorial/legal-technology-workspace.webp'),'Synthetic office imagery must not appear on homepage');
 assert(page.includes('src="/assets/profile/founder-portrait.webp"'),'Authentic founder portrait required');
 assert(!page.includes('images.pexels.com')&&!page.includes('r0lodtw2w'),'No external preview or stock-image dependency');
 assert(page.includes('href="/" data-language-link="ka"')||page.includes('data-language-link="ka"'),'Georgian language link required');
 assert(page.includes('href="/en/"'),'Static English language link required');
 const ordered=['id="about"','id="expertise"','id="featured-advisory"','id="business-tools"','id="sectors"','id="georgia-business"','id="insights"','id="contact"'];assert(ordered.every((id,i)=>page.indexOf(id)>=0&&(!i||page.indexOf(ordered[i-1])<page.indexOf(id))),'Approved homepage order missing');
 assert(page.includes('href="https://arxiv.org/abs/2607.21345"'),'Research link missing');
 assert(page.includes('href="mailto:digitallawgeorgia@gmail.com"')&&page.includes('https://wa.me/995598451132'),'Contact links missing');
}
for(const slug of ['practice-collaboration','legal-technology-review']){const photo=fs.readFileSync(path.join(root,'assets/editorial/'+slug+'.jpg'));assert(photo.length>10000&&photo[0]===255&&photo[1]===216,'Invalid editorial photograph '+slug);}
assert(englishHome.includes('id="hero-heading"')&&englishHome.includes('>Law</span>')&&englishHome.includes('for digital businesses.')&&englishHome.includes('We help Georgian and international companies grow and manage legal risk.'),'Short English hero must be server rendered');
assert(home.includes('id="hero-heading"')&&home.includes('>სამართალი</span>')&&home.includes('ციფრული ბიზნესისთვის.'),'Short Georgian hero must be server rendered');
assert(home.includes('უსაფრთხო არხის შეთანხმებამდე'),'Default advice and enquiry privacy instructions missing');
assert(!home.includes('LegalStepy')&&!home.includes('Sopho'),'Independent brand required');
for(const p of [
  'styles.css','firm.css','dlg-signature.css','dlg-photographic.css','dlg-refinement.css','dlg-boutique-ui.css','dlg-hero-carousel.js','dlg-service-discovery.js','dlg-signature.js','script.js','favicon.svg','services/index.html',
  'services/contracts/index.html','services/data-protection/index.html',
  'services/ai/index.html','services/fintech/index.html','services/ongoing-legal-support/index.html','services/georgia-market-entry/index.html','services/intellectual-property/index.html',
  'resources/index.html','privacy/index.html'
])file(p);
for(const p of ['services/index.html','services/contracts/index.html','resources/index.html']){
  const h=fs.readFileSync(path.join(root,p),'utf8');
  assert(h.includes('firm.css'),'Shared public design missing on '+p);
  assert(!h.includes('law-client-shortcut'),'Redundant desktop header shortcut on '+p);
}
const directory=fs.readFileSync(path.join(root,'services/index.html'),'utf8');
assert(directory.includes('law-directory-feature'),'Ongoing legal counsel needs a featured directory entry');
const businessDirectory=file('business/index.html');
assert((businessDirectory.match(/class="dlg-sector-card"/g)||[]).length===6,'Six sector entry points required');
const directoryEn=file('en/services/index.html');
const topRoutes={"ai":"/services/ai/","privacy":"/services/privacy-and-cybersecurity/","contracts":"/services/contracts/","products":"/services/digital-products-and-ip/","fintech":"/services/fintech-and-financial-regulation/","corporate":"/services/corporate-and-commercial/"};
for(const [key,route] of Object.entries(topRoutes)){
 assert(directory.includes('id="area-'+key+'" href="'+route+'"'),'Directory must link directly to '+key);
 assert(home.includes('href="'+route+'"')&&englishHome.includes('href="/en'+route+'"'),'Direct bilingual homepage route missing '+key);
 assert(!home.includes('/services/#area-'+key)&&!englishHome.includes('/services/#area-'+key),'Homepage anchor detour remains '+key);
 for(const prefix of ['','en/']){const page=file(prefix+route.slice(1)+'index.html');assert(page.includes('class="dlg-breadcrumb container"')&&page.includes('href="mailto:digitallawgeorgia@gmail.com'),'Practice breadcrumb/contact missing '+route);}
}
for(const page of [directory,directoryEn])assert((page.match(/class="dlg-area-card"/g)||[]).length===6&&!page.includes('class="dlg-practice-group"'),'Concise six-card practice directory required');
const specialist=['contracts','data-protection','ai','digital-products','legal-operations','ongoing-legal-support','fintech','virtual-assets','ecommerce','cyber-digital-risk','georgia-market-entry','intellectual-property','startups-investment'];
const hubMap={'data-protection':'privacy-and-cybersecurity','cyber-digital-risk':'privacy-and-cybersecurity','digital-products':'digital-products-and-ip','ecommerce':'digital-products-and-ip','intellectual-property':'digital-products-and-ip','fintech':'fintech-and-financial-regulation','virtual-assets':'fintech-and-financial-regulation','startups-investment':'corporate-and-commercial','georgia-market-entry':'corporate-and-commercial','ongoing-legal-support':'corporate-and-commercial','legal-operations':'corporate-and-commercial'};
for(const slug of specialist){
 for(const prefix of ['','en/']){
  const page=file(prefix+'services/'+slug+'/index.html');
  const parent=file(prefix+'services/'+(hubMap[slug]?hubMap[slug]+'/':'')+'index.html');
  assert(parent.includes('href="/'+prefix+'services/'+slug+'/"'),'Specialist route unreachable '+prefix+slug);
  assert(page.includes('class="dlg-breadcrumb container"')&&page.includes('/contact/?area='),'Missing specialist navigation or tailored contact '+prefix+slug);
 }
}
for(const slug of ['technology','financial-services','commerce','startups-investors','international','legal-teams']){const route='/business/sectors/'+slug+'/';assert(home.includes('href="'+route+'"')&&businessDirectory.includes('href="'+route+'"'),'Sector discoverability missing '+slug);const ka=file(route.slice(1)+'index.html'),en=file('en'+route+'index.html');assert(ka.includes('class="deliverable-card dlg-sector-detail"')&&ka.includes('class="practice-card"'),'Sector content missing '+slug);assert(en.includes('<html lang="en"')&&en.includes('class="practice-card"'),'English sector missing '+slug);assert(en.includes('href="/en/services/'),'English specialist links missing in '+slug);}

const advisoryDirectory=file('advisory/index.html');
const legalAi=file('advisory/legal-ai-automation/index.html'),legalAiEn=file('en/advisory/legal-ai-automation/index.html');
const advisoryDirectoryEn=file('en/advisory/index.html');
for(const page of [advisoryDirectory,file('business/sectors/legal-teams/index.html')])assert(page.includes('href="/advisory/legal-ai-automation/"'),'Legal AI service discoverability missing');
assert(advisoryDirectoryEn.includes('href="/en/advisory/legal-ai-automation/"'),'English legal AI link missing');
assert(advisoryDirectory.includes('ხელშეკრულებების მართვის სამუშაო პროცესის სქემა')&&advisoryDirectoryEn.includes('Contract workflow map'),'Advisory outcomes should be visible in both languages');
for(const page of [legalAi,legalAiEn]){assert((page.match(/class="dlg-legal-ai-row"/g)||[]).length===10,'Six illustrative use cases and four steps required');assert(page.includes('class="digital-section digital-wash dlg-legal-ai-safeguards"'),'Safeguards required');}
assert(legalAi.includes('სამართლებრივი გადაწყვეტილების მიღება იურისტის მიერ'),'Human legal review required');
assert(legalAiEn.includes('AI use does not guarantee error-free output or full regulatory compliance'),'Service limitations required');

assert((advisoryDirectory.match(/class="dlg-advisory-card"/g)||[]).length===4,'Advisory directory must contain four directions');
assert(home.includes('href="/advisory/"'),'Advisory navigation missing');
for(const slug of ['ai-readiness','ai-governance-implementation','external-ai-technology-counsel','legal-ai-automation']){const ka=file('advisory/'+slug+'/index.html'),en=file('en/advisory/'+slug+'/index.html');assert(ka.includes('mailto:digitallawgeorgia@gmail.com?subject='),'Service-specific enquiry missing: '+slug);assert(en.includes('<html lang="en"'),'English advisory page missing: '+slug);}
for(const route of ['index.html','en/index.html','advisory/index.html','en/advisory/index.html',...['ai-readiness','ai-governance-implementation','external-ai-technology-counsel','legal-ai-automation'].flatMap(slug=>['advisory/'+slug+'/index.html','en/advisory/'+slug+'/index.html'])]){const page=file(route);assert(!/dlg-advisory-price|₾|\bGEL\s*[\d,]+|Indicative starting fee/i.test(page),'Public advisory fee leaked: '+route);}
const solutionsDirectory=file('solutions/index.html');
assert(solutionsDirectory.includes('class="solution-card"'),'Dedicated legal solutions catalogue must remain available');
assert(home.includes('href="/services/"'),'Homepage must link to the full services directory');

assert(directory.includes('ფინტექი')&&file('services/corporate-and-commercial/index.html').includes('სტარტაპ'),'FinTech and startups must be discoverable through the practice hierarchy');
assert((/ქართულ და (?:უცხოურ|საერთაშორისო) კომპანიებს/.test(home)),'Homepage must address Georgian and international businesses');

assert(!fs.existsSync(path.join(root,'client')),'Retired client portal must not be deployed');
assert(!fs.existsSync(path.join(root,'admin','inbox')),'Retired inbox must not be deployed');
new vm.Script(file('script.js'),{filename:'script.js'});total++;
assert(file('script.js').includes('setMenuState'),'Accessible header menu state missing');
const publicHtml=[];
function visit(dir){for(const x of fs.readdirSync(dir,{withFileTypes:true})){if(x.name==='admin')continue;const location=path.join(dir,x.name);if(x.isDirectory())visit(location);else if(location.endsWith('.html'))publicHtml.push(location)}}
visit(root);
for(const name of publicHtml){const content=fs.readFileSync(name,'utf8');assert(!content.includes('/client/'),'Legacy client route in '+name);assert(!content.includes('კლიენტის სივრცე'),'Legacy client copy in '+name)}
assert(home.includes('AI და ტექნოლოგიები')&&home.includes('href="/advisory/"'),'AI practice must remain discoverable');
assert(file('services/digital-products-and-ip/index.html').includes('href="/services/digital-products/"'),'Digital product support must remain accessible from its own practice page');
assert(home.includes('https://wa.me/995598451132'),'WhatsApp channel missing');
assert(home.includes('mailto:digitallawgeorgia@gmail.com'),'Email channel missing');
assert(home.includes('data-en="Contact the firm"')&&englishHome.includes('Contact the firm')&&home.includes('დაუკავშირდით ფირმას'),'Dedicated contact CTA must be bilingual');

const broken=[];
for(const name of publicHtml){const content=fs.readFileSync(name,'utf8');for(const m of content.matchAll(/href="(\/[^"]*)"/g)){
 const href=m[1];if(href.startsWith('//'))continue;const pathname=href.split(/[?#]/)[0];if(!pathname||pathname==='/')continue;
 let destination=path.join(root,pathname);
 if(pathname.endsWith('/'))destination=path.join(root,pathname,'index.html');
 else if(!fs.existsSync(destination)&&!path.extname(pathname))destination=path.join(root,pathname,'index.html');
 if(!fs.existsSync(destination))broken.push(name+' -> '+pathname);
}}
assert(broken.length===0,'Broken local links: '+broken.slice(0,12).join('; '));
for(const name of publicHtml){
 if(name.endsWith('404.html'))continue;
 const content=fs.readFileSync(name,'utf8');
 assert((content.match(/<h1\b/g)||[]).length===1,'One h1 required: '+name);
 assert((content.match(/rel="canonical"/g)||[]).length===1,'One canonical required: '+name);
 assert(content.includes('hreflang="ka"')&&content.includes('hreflang="en"'),'Language alternates missing: '+name);
 const ids=[...content.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert(new Set(ids).size===ids.length,'Duplicate element IDs: '+name);
 for(const m of content.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))JSON.parse(m[1]);
 if(name.includes(path.sep+'en'+path.sep))assert(content.includes('<html lang="en"'),'English document language missing: '+name);
}
for(const p of ['business/','business/georgia/','business/international/','business/growing-business/','about/','services/legal-operations/'])file(p+'index.html');
const firmAbout=file('about/index.html'),firmAboutEn=file('en/about/index.html');
const aboutProfile=file('about/founder/index.html');
const aboutEn=file('en/about/founder/index.html');
for(const [page,prefix] of [[firmAbout,''],[firmAboutEn,'/en']]){assert(page.includes('class="dlg-about-hero"')&&page.includes('class="dlg-firm-principles"')&&page.includes('href="'+prefix+'/about/founder/"'),'Firm-first about page missing');const visible=page.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');assert(!visible.includes('LegalTech Georgia')&&!visible.includes('LegalStepy')&&!visible.includes('Chevening'),'Firm page must not reproduce the founder CV');assert((page.match(/<h1\b/g)||[]).length===1,'One about-page H1 required');}
for(const page of [aboutProfile,aboutEn]){assert(page.includes('LegalTech Georgia')&&page.includes('LegalStepy'),'Founder initiatives missing');assert(page.includes('https://legaltechgeorgia.com/about'),'Public LTG profile reference missing');assert(page.includes('/assets/profile/founder-portrait.webp'),'Authentic founder portrait missing');}
assert(aboutProfile.includes('თანადამფუძნებელი და აღმასრულებელი დირექტორი')&&aboutEn.includes('Co-Founder &amp; Executive Director'),'LTG role missing');
assert(aboutProfile.includes('იურიდიული მიმართულების ხელმძღვანელი')&&aboutEn.includes('Head of Legal'),'LegalStepy role missing');
for(const p of ['founder-portrait','london-tech-week-2026','chevening-conference-2026']){const b=fs.readFileSync(path.join(root,'assets/profile/'+p+'.webp'));assert(b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP','Invalid portrait asset '+p);}
assert(!fs.existsSync(path.join(root,'assets/audio/founder-en.mp3'))&&!fs.existsSync(path.join(root,'assets/audio/founder-ka.mp3')),'Removed founder audio is public');
assert(home.includes('class="wrap home-founder-reference"')&&englishHome.includes('class="wrap home-founder-reference"'),'Homepage founder missing');
for(const page of [home,englishHome,file('business/georgia/index.html'),file('en/business/georgia/index.html')]){
 assert(!page.includes('Jan Stępień')&&!page.includes('tbilisi-panorama.webp'),'Retired photo attribution remains visible');
}

assert(directory.includes('id="engagement-fees"')&&directoryEn.includes('id="engagement-fees"'),'Fee arrangements missing');
const fees=file('fees/index.html'),feesEn=file('en/fees/index.html');assert((fees.match(/class="dlg-fee-model"/g)||[]).length===3&&(feesEn.match(/class="dlg-fee-model"/g)||[]).length===3,'Three fee models required on dedicated fee pages');
assert([directory,directoryEn,fees,feesEn].every(p=>!/₾|\bGEL\s*[\d,]+/.test(p)),'No numerical fees until approved');
assert(home.includes('href="/about/founder/"')&&englishHome.includes('href="/en/about/founder/"'),'Selected experience must be discoverable in both languages');
assert(aboutProfile.includes('id="selected-experience"')&&aboutEn.includes('id="selected-experience"'),'Selected experience missing');
assert(home.includes('class="home-research-note"')&&englishHome.includes('class="home-research-note"'),'Published research link missing');
assert(file('contact/index.html').includes('id="contact-page-copy"')&&file('en/contact/index.html').includes('id="contact-page-copy"'),'Local enquiry copy control missing');
assert(home.includes('href="tel:+995598451132"'),'Direct telephone link missing');
assert(home.includes('href="/fees/"')&&englishHome.includes('href="/en/fees/"'),'Fee information discoverability missing');
for(const prefix of ['','en/']){const contact=file(prefix+'contact/index.html');assert(contact.includes('id="contact-page-form"')&&contact.includes('id="contact-page-mailto"')&&contact.includes('id="contact-page-copy"')&&contact.includes('href="tel:+995598451132"'),'Contact form missing '+prefix);}
assert(aboutProfile.includes('Queen Mary')&&aboutProfile.includes('Chevening')&&aboutProfile.includes('LLM with Distinction')&&!aboutProfile.includes('<strong>IAPP · AIGP</strong>'),'Founder credentials must remain on the profile');

assert(!visibleHome.includes('LLM · Distinction')&&!visibleHome.includes('Chevening'),'Distinction and Chevening remain on the professional profile');
assert(aboutProfile.includes('https://arxiv.org/abs/2607.21345'),'Verified research missing from profile');

for(const name of publicHtml){if(name.endsWith('404.html'))continue;const page=fs.readFileSync(name,'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');if(!page.includes('<html lang="ka"'))continue;assert(!/მომსახურებ(?:ები|ების|ებს)/.test(page),'Georgian plural service wording in '+name);}
assert(home.includes('სპეციალიზებული იურიდიული ფირმა')&&home.includes('დაგვიკავშირდით'),'Natural Georgian positioning and CTA missing');
assert(!visibleHome.includes('ბუტიკური იურიდიული პრაქტიკა')&&!visibleHome.includes('AI-ის მმართველობა'),'Retired literal translations must not return');
assert(file('services/data-protection/index.html').includes('მონაცემთა დაცვაზე ზეგავლენის შეფასება'),'Statutory data protection terminology missing');
assert(file('services/virtual-assets/index.html').includes('ვირტუალური აქტივის მომსახურების პროვაიდერი'),'Statutory VASP terminology missing');
assert(file('advisory/ai-governance-implementation/index.html').includes('პრობლემის შესახებ პასუხისმგებელი პირის ინფორმირების წესი'),'Localised AI governance procedure missing');
assert(!file('advisory/ai-governance-implementation/index.html').includes('პრობლემების ესკალაცია'),'Retired translation must not return');
for(const [slug,cover] of [['ai-pilot-at-work','insight-ai-adoption.jpg'],['technology-contract-review','insight-contract-review.jpg'],['supplier-data-review','insight-data-protection.jpg']]){for(const lang of ['','en/']){const article=file(lang+'resources/'+slug+'/index.html');assert(article.includes('/assets/resources/'+cover),'Article editorial image missing: '+lang+slug);}}

assert(file('en/business/international/index.html').includes('International Expansion &amp; Client Readiness'),'English must be pre-rendered');
const pagesByPath=new Map(publicHtml.map(name=>[path.resolve(name),fs.readFileSync(name,'utf8')]));
const missingFragments=[],badAssets=[];
for(const [name,html] of pagesByPath){
 const route='/'+path.relative(root,path.dirname(name)).split(path.sep).filter(Boolean).join('/')+(path.dirname(name)===path.resolve(root)?'':'/');
 for(const m of html.matchAll(/href="([^"]+)"/g)){
  const href=m[1];if(!href.startsWith('/')&&!href.startsWith('#')||href.startsWith('//')||!href.includes('#'))continue;
  const u=new URL(href.replace(/&amp;/g,'&'),'https://audit.invalid'+route);if(!u.hash||u.hash==='#')continue;
  let destination=path.resolve(root,'.'+u.pathname);if(fs.existsSync(destination)&&fs.statSync(destination).isDirectory())destination=path.join(destination,'index.html');
  const target=pagesByPath.get(destination);if(!target)continue;
  const id=decodeURIComponent(u.hash.slice(1));if(!target.includes('id="'+id+'"')&&!target.includes('name="'+id+'"'))missingFragments.push(route+' -> '+href);
 }
 for(const m of html.matchAll(/(?:src|href)="(\/assets\/[^"?#]+)[^"]*"/g)){if(!fs.existsSync(path.join(root,m[1])))badAssets.push(route+' -> '+m[1]);}
 if(!name.endsWith('404.html')&&!['/','/en/'].includes(route)){assert(html.includes('class="dlg-breadcrumb container"'),'Missing visible breadcrumb '+route);assert(html.includes('href="'+(route.startsWith('/en/')?'/en/contact/':'/contact/')+'"'),'Missing contact navigation '+route);}
}
assert(badAssets.length===0,'Missing local assets: '+badAssets.slice(0,10).join('; '));
assert(missingFragments.length===0,'Broken local fragments: '+missingFragments.slice(0,15).join('; '));
new vm.Script(file('dlg-legal-experience.js'),{filename:'dlg-legal-experience.js'});total++;
for(const [page,prefix] of [[home,''],[englishHome,'/en'],[directory,''],[directoryEn,'/en']]){
 assert(page.includes('id="dlg-legal-finder"')&&page.includes('id="dlg-finder-title"')&&page.includes('href="'+prefix+'/services/virtual-assets/"'),'Search must include the real bilingual VASP route');
 assert((page.match(/class="dlg-finder-result"/g)||[]).length===26,'Search index must contain 26 catalogue entries');
}
console.log('DLG public site smoke checks passed: '+total+' checks across '+publicHtml.length+' public HTML pages.');

for(const slug of ["technology","financial-services","commerce","startups-investors","international","legal-teams"]){const imagePath='/assets/sectors/'+slug+'.jpg';assert(businessDirectory.includes('src="'+imagePath+'"'),'Sector directory photograph missing '+slug);assert(fs.existsSync(root+imagePath),'Local sector photograph missing '+slug);}

for(const p of ['assets/editorial/consultation.webp','assets/editorial/contract-work.webp']){assert(!fs.existsSync(path.join(root,p)),'Superseded human image must not be deployed: '+p);assert(!home.includes(p)&&!englishHome.includes(p),'Superseded image reference');}

new vm.Script(file('dlg-polish.js'),{filename:'dlg-polish.js'});assert(file('dlg-polish.css').includes('prefers-reduced-motion')&&file('dlg-polish.js').includes('prefers-reduced-motion'),'Motion accessibility is required');

new vm.Script(file('dlg-atlas.js'),{filename:'dlg-atlas.js'});assert(file('dlg-atlas.css').includes('prefers-reduced-motion'),'Editorial motion must respect user settings');

// Client tools and commercial conversion checks.
new vm.Script(file('dlg-client-tools.js'),{filename:'dlg-client-tools.js'});
for(const prefix of ['','en/']){
 const base=prefix?'/en':'';
 const landing=file(prefix+'index.html');
 const assessment=file(prefix+'advisory/assessment/index.html');
 const consultation=file(prefix+'contact/consultation/index.html');
 const updates=file(prefix+'resources/legal-updates/index.html');
 assert((assessment.match(/class="dlg-readiness-question"/g)||[]).length===8,'Eight assessment dimensions required');
 assert(assessment.includes('id="dlg-readiness-result"')&&assessment.includes('id="dlg-readiness-form"'),'Assessment results and inputs missing');
 assert(consultation.includes('id="dlg-consultation-form"')&&consultation.includes('id="dlg-consultation-email"'),'Local consultation request missing');
 assert(updates.includes('/legal-updates.xml')&&updates.includes('/legal-updates-en.xml'),'RSS links missing');
 for(const route of ['/advisory/assessment/','/contact/','/resources/legal-updates/'])assert(landing.includes('href="'+base+route+'"'),'Client tool route absent '+base+route);
 assert(file(prefix+'contact/index.html').includes('href="'+base+'/contact/consultation/"'),'Dedicated contact must offer meeting request');
 assert((landing.match(/class="dlg-commercial-offer"/g)||[]).length===4,'Four distinct specialist advisory offers required');
 assert(landing.indexOf('id="business-tools"')>landing.indexOf('id="featured-advisory"')&&landing.indexOf('id="business-tools"')<landing.indexOf('id="georgia-business"'),'AI assessment must be contextual to advisory services');
 assert(landing.includes('class="dlg-assessment-feature dlg-assessment-inline"')&&!landing.includes('class="dlg-tool-consult"'),'Contextual assessment feature; no duplicate consultation block');
 assert(landing.includes('class="dlg-insight-subscribe"')&&!landing.includes('id="dlg-readiness-prompt"'),'Contextual news and dismissible prompt required');
 assert(landing.includes('href="'+base+'/business/georgia/"'),'International desk must remain discoverable');
 assert(assessment.includes('id="dlg-readiness-progress"')&&assessment.includes('id="dlg-readiness-back"')&&assessment.includes('id="dlg-readiness-next"')&&assessment.includes('id="dlg-readiness-finish"'),'Guided assessment navigation missing');
 assert((assessment.match(/class="dlg-readiness-choice"/g)||[]).length===32&&(assessment.match(/data-answer-count="/g)||[]).length===4,'Assessment answer options or result breakdown missing');
 assert(assessment.includes('id="dlg-readiness-review"')&&assessment.includes('id="dlg-readiness-restart"'),'Assessment review and restart missing');
 const featured=landing.match(/<section class="section dlg-commercial-offers"[\s\S]*?<\/section>/)?.[0]||'';
 assert(featured.includes('class="dlg-advisory-options"')&&featured.includes('id="business-tools"')&&!featured.includes('href="'+base+'/services/georgia-market-entry/"'),'Distinct advisory composition and contextual assessment required');
 assert((featured.match(/class="dlg-advisory-icon"/g)||[]).length===4,'Four advisory line icons required');
 for(const route of ['/advisory/contract-lifecycle-management/','/advisory/legal-ai-automation/','/advisory/ai-governance-implementation/','/advisory/digital-compliance/'])assert(featured.includes('href="'+base+route+'"'),'Advisory service link missing '+base+route);
 
}
for(const feed of ['legal-updates.xml','legal-updates-en.xml'])assert(file(feed).includes('<rss version="2.0">'),'RSS feed missing '+feed);
assert(!/\bfetch\s*\(|localStorage|sessionStorage/.test(file('dlg-client-tools.js')),'Client tools must not transmit or retain form data');
console.log('Extended commercial and client-tool checks passed; '+total+' total assertions.');

// Editorial photography must be local, valid JPEGs and present in both language homepages.
for(const p of ['assets/resources/insight-ai-adoption.jpg','assets/resources/insight-contract-review.jpg','assets/resources/insight-data-protection.jpg']){const bytes=fs.readFileSync(path.join(root,p));assert(bytes.length>10000&&bytes[0]===255&&bytes[1]===216,'Invalid editorial image '+p);assert(home.includes('/'+p)&&englishHome.includes('/'+p),'Bilingual editorial photo missing '+p);}
console.log('Editorial image checks passed; '+total+' total assertions.');

for(const p of ['assets/editorial/human-machine.webp','assets/editorial/human-machine-small.webp']){const b=fs.readFileSync(path.join(root,p));assert(b.length>1000&&b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP','Invalid responsive hero image '+p);assert(home.includes('/'+p)&&englishHome.includes('/'+p),'Responsive hero image missing '+p);}
console.log('Responsive hero checks passed; '+total+' total assertions.');

new vm.Script(file('dlg-resource-prompt.js'),{filename:'dlg-resource-prompt.js'});
assert(!/\bfetch\s*\(|localStorage|document\.cookie/.test(file('dlg-resource-prompt.js')),'The prompt must not track visitors or transmit data');
assert(file('dlg-resource-prompt.js').includes('dlg-readiness-prompt-shown-v1')&&file('dlg-resource-prompt.js').includes("sessionStorage.setItem(key,'1')"),'Only the session display flag may be stored');
console.log('Prominent resource and assessment wizard checks passed; '+total+' total assertions.');

const georgianAssessment=file('advisory/assessment/index.html');
assert(!home.includes('თვითშეფას')&&!georgianAssessment.includes('თვითშეფას'),'Retired Georgian assessment term must not appear');
assert(home.includes('დაიწყეთ შეფასება')&&georgianAssessment.includes('კომპანიის მზადყოფნა AI-ის გამოსაყენებლად')&&georgianAssessment.includes('შეფასების შედეგები'),'Natural Georgian assessment labels missing');
assert(file('dlg-client-tools.js').includes('პასუხები: '),'Georgian live progress label missing');
console.log('Georgian client-tool wording checks passed; '+total+' total assertions.');

for(const prefix of ['','en/']){const landing=file(prefix+'index.html'),resources=file(prefix+'resources/index.html'),profile=file(prefix+'about/founder/index.html'),privacy=file(prefix+'privacy/index.html');assert(resources.includes('class="dlg-resource-research"')&&resources.includes('https://arxiv.org/abs/2607.21345'),'Verified research must be visible in resources');assert(profile.includes('class="dlg-profile-facts dlg-experience-facts dlg-profile-timeline"'),'Professional experience must be distinguishable from firm engagements');assert(!privacy.includes(prefix?'session flag':'მიმდინარე სესიის განმავლობაში'),'Retired prompt must not be described as active');assert(!landing.includes('class="contact-form-disclosure"'),'Duplicate home form returned');}
console.log('Final editorial hierarchy and contact checks passed; '+total+' total assertions.');

for(const prefix of ['','en/']){const landing=file(prefix+'index.html'),news=file(prefix+'resources/legal-updates/index.html'),assessment=file(prefix+'advisory/assessment/index.html');assert((landing.match(/class="dlg-georgia-card"/g)||[]).length===4&&(landing.match(/class="dlg-georgia-card-description"/g)||[]).length===4,'Four readable Georgian market-entry cards required');assert(landing.includes('class="dlg-news-actions"')&&landing.includes('href="'+(prefix?'/en':'')+'/resources/legal-updates/#rss-subscribe"'),'Clear update and RSS routes missing');assert(news.includes('id="rss-subscribe"')&&(news.match(/data-dlg-copy-feed="/g)||[]).length===2&&news.includes('class="dlg-update-cards"'),'News page needs publication list and both copyable feeds');assert(assessment.includes('id="dlg-readiness-save"')&&assessment.includes('id="dlg-readiness-save-status"'),'Local result download required');assert((landing.match(/data-dlg-finder-suggestion="/g)||[]).length===4,'Suggested legal searches missing');}
assert(file('dlg-legal-experience.css').includes('.dlg-georgia-card .dlg-georgia-card-title{font-size:14px;font-weight:650;line-height:1.55;color:#19384c!important}'),'Georgia link colour regression');
assert(file('dlg-client-tools.js').includes("URL.createObjectURL(new Blob")&&file('dlg-client-tools.js').includes('data-dlg-copy-feed'),'Local download and feed copy logic missing');
console.log('Readable Georgia cards, news, search and download checks passed; '+total+' total assertions.');

// Four search-focused service landing pages, with a distinct scope and enquiry option in both languages.
for(const prefix of ['','en/']){const landing=file(prefix+'index.html'),directory=file(prefix+'advisory/index.html'),contact=file(prefix+'contact/index.html'),ops=file(prefix+'services/legal-operations/index.html');const titles=new Set();for(const slug of ['contract-lifecycle-management','legal-ai-automation','ai-governance-implementation','digital-compliance']){const url=(prefix?'/en':'')+'/advisory/'+slug+'/',page=file(prefix+'advisory/'+slug+'/index.html');assert(landing.includes('href="'+url+'"')&&directory.includes('href="'+url+'"'),'Missing featured service link '+url);assert(page.includes('class="deliverable-card dlg-advisory-detail"')&&page.includes('"@type":"Service"'),'Scope/deliverables and Service structured data required '+url);assert(page.includes('href="'+(prefix?'/en':'')+'/contact/?area='+slug+'"')&&contact.includes('value="'+slug+'"'),'Prefilled enquiry route missing '+url);assert(file('sitemap.xml').includes(url),'Sitemap missing '+url);assert(!/dlg-advisory-price|₾|\bGEL\s*[\d,]+/.test(page),'Unapproved public price');titles.add(page.match(/<title>([^<]+)<\/title>/)?.[1]);}assert(titles.size===4,'Distinct advisory SEO titles required');assert(ops.includes('contract-lifecycle-management/')&&ops.includes('legal-ai-automation/'),'Legal operations service must link to implementation packages');const clm=file(prefix+'advisory/contract-lifecycle-management/index.html');assert(clm.includes('LegalStepy')&&clm.includes(prefix?'Clients are free to choose another platform':'კლიენტი თავისუფალია სხვა პლატფორმის არჩევაში'),'Platform relationship and client choice required');}
console.log('Four advisory packages, CLM disclosures and SEO checks passed; '+total+' total assertions.');

for(const prefix of ['','en/']){
 const base=prefix?'/en':'',home=file(prefix+'index.html'),directory=file(prefix+'advisory/index.html');
 for(const page of [home,directory]){
  assert(page.includes('class="dlg-advisory-nav"')&&page.includes('aria-controls="dlg-advisory-nav-panel"')&&page.includes('id="dlg-advisory-nav-panel"'),'Accessible advisory header missing');
  assert((page.match(/class="dlg-advisory-nav-item"/g)||[]).length===4,'Four direct service links required in header');
  for(const slug of ['contract-lifecycle-management','legal-ai-automation','ai-governance-implementation','digital-compliance'])assert(page.includes('href="'+base+'/advisory/'+slug+'/"'),'Missing advisory route '+slug);
 }
 assert(!home.includes('class="dlg-prompt-service"'),'No automatic advisory popup');
 assert((home.match(/class="dlg-advisory-benefit"/g)||[]).length===4,'Advisory benefits must be clear');
 assert(!home.includes('id="dlg-readiness-prompt"'),'No intrusive first-visit suggestion');
}
assert(file('dlg-legal-experience.js').includes('[data-dlg-advisory-toggle]'),'Disclosure interaction missing');
console.log('Advisory discovery and editorial service checks passed; '+total+' total assertions.');

for(const prefix of ['','en/']){
 const root=prefix?'/en':'',url=root+'/advisory/legal-ai-transformation-assessment/',landing=file(prefix+'index.html'),directory=file(prefix+'advisory/index.html'),page=file(prefix+'advisory/legal-ai-transformation-assessment/index.html'),contact=file(prefix+'contact/index.html'),consult=file(prefix+'contact/consultation/index.html');
 assert(landing.includes('class="dlg-transformation-feature"')&&landing.indexOf('class="dlg-transformation-feature"')<landing.indexOf('class="dlg-advisory-options"'),'Transformation assessment must precede implementation services');
 assert(directory.includes('class="dlg-transformation-feature"')&&directory.indexOf('class="dlg-transformation-feature"')<directory.indexOf('class="dlg-advisory-grid"'),'Directory assessment must precede four service cards');
 for(const source of [landing,directory])assert(source.includes('class="dlg-advisory-nav-assessment" href="'+url+'"')&&source.includes('href="'+url+'"'),'Direct transformation assessment route missing');
 assert(page.includes('class="deliverable-card dlg-advisory-detail"')&&page.includes('"@type":"Service"'),'Assessment professional service and deliverables missing');
 assert(page.includes('href="'+root+'/contact/?area=legal-ai-transformation-assessment"')&&contact.includes('value="legal-ai-transformation-assessment"')&&consult.includes('value="legal-ai-transformation-assessment"'),'Assessment enquiry and meeting options missing');
 assert(file('sitemap.xml').includes(url),'Assessment not indexed in sitemap');
 assert(!/dlg-advisory-price|₾|\bGEL\s*[\d,]+/i.test(page),'Unapproved public price');
 assert(page.includes(prefix?'separate paid advisory engagement':'დამოუკიდებელი ფასიანი საკონსულტაციო მომსახურება'),'Paid engagement boundary missing');
 assert(landing.includes('href="'+root+'/advisory/assessment/"'),'Free AI questionnaire must remain separate');
}
console.log('Integrated transformation assessment, SEO, enquiry and separation checks passed; '+total+' total assertions.');

for(const prefix of ['','en/']){
 const base=prefix?'/en':'',home=file(prefix+'index.html'),directory=file(prefix+'services/index.html'),contact=file(prefix+'contact/index.html'),assessment=file(prefix+'advisory/legal-ai-transformation-assessment/index.html');
 for(const page of [home,directory,contact,assessment]){
  assert(page.includes('data-dlg-practice-nav')&&page.includes('aria-controls="dlg-practice-nav-panel"')&&page.includes('id="dlg-practice-nav-panel"'),'Practice navigation is not accessible');
  assert((page.match(/class="dlg-practice-nav-item"/g)||[]).length===6,'Six distinct legal practice menu links required');
  for(const slug of ['ai','contracts','privacy-and-cybersecurity','digital-products-and-ip','fintech-and-financial-regulation','corporate-and-commercial'])assert(page.includes('href="'+base+'/services/'+slug+'/"'),'Practice menu route missing '+slug);
 }
 assert(!home.includes('class="dlg-firm-trust"')&&home.indexOf('id="about"')<home.indexOf('id="expertise"')&&home.includes('Queen Mary University of London')&&home.includes(prefix?'7 years':'7 წელი'),'Founder credentials must be integrated in the early firm introduction');
 assert(home.includes('class="primary" href="'+base+'/contact/"'),'Primary consultation CTA missing');
 for(const page of [contact,assessment,file(prefix+'services/contracts/index.html'),file(prefix+'services/corporate-and-commercial/index.html')])assert((page.match(/class="dlg-faq-item"/g)||[]).length===4,'Four accessible engagement FAQs required');
 assert(assessment.includes('class="dlg-service-process-grid"')&&assessment.includes('class="dlg-engagement-faq"')===false&&assessment.includes('digital-section dlg-engagement-faq'),'Advisory workflow and FAQ missing');
}
console.log('Boutique firm navigation, content hierarchy, practice details and engagement FAQ passed; '+total+' total assertions.');

for(const prefix of ['','en/']){
 const page=file(prefix+'index.html');
 assert(!page.includes('class="hero-location"')&&page.includes(prefix?'Tbilisi · Georgian and English':'თბილისი · ქართულად და ინგლისურად'),'Location must remain readable in firm credentials, not on photo');
 assert((page.match(/class="dlg-advisory-benefit"/g)||[]).length===4,'Keep service outcomes after layout refinement');
}
assert(file('dlg-legal-experience.js').includes("dialog.addEventListener('keydown'")&&file('dlg-resource-prompt.js').includes('max-width:1100px'),'Finder keyboard handling and small-screen popup protection required');
console.log('Visual audit follow-up, contrast, content and keyboard safeguards passed; '+total+' total assertions.');

assert(!file('dlg-legal-experience.js').includes("document.addEventListener('pointerdown'")&&file('dlg-legal-experience.js').includes("document.addEventListener('click'"),'Mobile disclosure must not move a target before click');
console.log('Mobile disclosure switching regression guard passed; '+total+' total assertions.');

for(const prefix of ['','en/']){const landing=file(prefix+'index.html');assert((landing.match(/class="dlg-practice-tile-topics"/g)||[]).length===6,'Every practice tile has concrete scope');assert(!landing.includes('id="client-matters"')&&!landing.includes('class="dlg-firm-trust"'),'Remove consecutive strips under hero');assert((landing.match(/class="dlg-founder-fact"/g)||[]).length===3,'Three verified founder credentials');assert(!landing.includes('dlg-resource-prompt.js?v='),'No automatic popup script on homepage');}
console.log('Editorial homepage architecture, concrete service scope and no duplicated strips passed; '+total+' total assertions.');

for(const prefix of ['','en/']){const landing=file(prefix+'index.html'),profile=file(prefix+'about/founder/index.html');assert((landing.match(/class="dlg-firm-positioning"/g)||[]).length===1&&!landing.includes('class="dlg-client-confidence"'),'One firm positioning band');const positioning=landing.match(/<section class="dlg-firm-positioning"[\s\S]*?<\/section>/)?.[0]||'';assert(positioning.includes('Georgian legal expertise. International perspective. Technology specialism.')&&!positioning.includes('Queen Mary')&&!positioning.includes('7 years')&&!positioning.includes('7 წელი'),'Firm positioning must remain separate from founder credentials');assert(landing.includes('id="client-journey"')&&landing.indexOf('id="client-journey"')<landing.indexOf('id="contact"'),'Clear engagement process before contact');assert(profile.includes('class="dlg-profile-key-facts"')&&profile.includes('BDO Georgia')&&profile.includes('class="dlg-profile-period"'),'Founder career and credentials must be concrete');assert(profile.includes('id="research"')&&profile.includes('https://arxiv.org/abs/2607.21345'),'Research must have a verifiable link');assert(profile.includes('AI Governance Professional (AIGP)')&&!profile.includes('AIGP Certified'),'Training is not certification');}
console.log('Firm positioning, founder profile and client journey checks passed; '+total+' total assertions.');

/* Shared design system and real internal navigation, not screenshot-only placeholders. */
const editorialCSS=file('dlg-design-system.css');
assert(editorialCSS.includes('--dl-font:')&&editorialCSS.includes('noto-georgian.woff2')&&editorialCSS.includes('--dl-navy:#17374e'),'Shared bilingual typography and brand tokens required');
assert(editorialCSS.includes('prefers-reduced-motion:reduce')&&editorialCSS.includes('focus-visible'),'Keyboard focus and reduced-motion support required');
const templatePaths=['index.html','about/index.html','about/founder/index.html','services/index.html','resources/index.html','contact/index.html'];
const serviceExamples=['services/contracts/index.html','services/ai/index.html','services/data-protection/index.html','services/corporate-and-commercial/index.html','services/ongoing-legal-support/index.html','advisory/ai-governance-implementation/index.html','advisory/contract-lifecycle-management/index.html','advisory/legal-ai-transformation-assessment/index.html'];
for(const prefix of ['','en/']){
 for(const p of [...templatePaths,...serviceExamples]){
  const page=file(prefix+p);
  assert(page.includes('/dlg-design-system.css?v=20261201-premium02'),'Shared design system missing '+prefix+p);
 }
 for(const p of serviceExamples){
  const page=file(prefix+p);
  assert(page.includes('class="dlg-detail-contents"')&&page.includes('class="dlg-detail-article"')&&page.includes('dlg-detail-layout'),'Editorial service page layout missing '+prefix+p);
  const toc=page.match(/<nav class="dlg-detail-contents"[\s\S]*?<\/nav>/)?.[0]||'';
  const anchors=[...toc.matchAll(/href="#([^"]+)"/g)].map(m=>m[1]);
  assert(anchors.length>=2&&new Set(anchors).size===anchors.length,'Service contents must link to unique real sections '+prefix+p);
  for(const id of anchors)assert(page.includes('id="'+id+'"'),'Broken service contents anchor '+prefix+p+'#'+id);
  assert(page.includes('class="dlg-detail-hero-action"')&&page.includes('class="dlg-detail-action"'),'Visible consultation routes missing '+prefix+p);
  const image=page.match(/class="digital-page-hero dlg-detail-hero" data-photo="([^"]+)"/)?.[1]||page.match(/data-photo="(technology|financial-services|commerce|startups-investors|international|legal-teams)"/)?.[1];
  assert(image&&fs.existsSync(path.join(root,'assets/sectors',image+'.jpg'))&&editorialCSS.includes('[data-photo="'+image+'"]'),'Contextual banner photograph missing '+prefix+p);
 }
}
console.log('Shared design system, service page navigation and contextual photography checks passed; '+total+' total assertions.');

for(const prefix of ['','en/']){const landing=file(prefix+'index.html');const offers=[...landing.matchAll(/<div class="dlg-advisory-benefit">([\s\S]*?)<\/div>/g)];assert(offers.length===4&&offers.every(m=>!m[1].includes('<strong')),'Each homepage advisory card should communicate one outcome without a repeated label');}
console.log('Concise homepage card content checks passed; '+total+' total assertions.');

assert(fs.existsSync(path.join(root,"assets/noto-serif-georgian.ttf"))&&fs.existsSync(path.join(root,"assets/noto-serif-georgian-OFL.txt")),"Local Georgian display font and open licence required");
assert(editorialCSS.includes("DLGDisplayGeo")&&editorialCSS.includes("noto-serif-georgian.ttf"),"Editorial display font must be wired");
console.log("Georgian display typography passed; "+total+" total assertions.");
