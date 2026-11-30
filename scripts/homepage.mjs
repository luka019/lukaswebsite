import {tr} from './portfolio-templates.mjs';
import {practiceGroups, sectors} from './practice-structure.mjs';
import {groupRoute} from './site-architecture.mjs';
import {finderTrigger} from './legal-finder.mjs';
import {internationalFeature} from './international.mjs';
import {clientToolsUpdates,clientToolsHome} from './client-tools.mjs';
import {transformationAssessmentFeature} from './advisory-content.mjs';

const shortPractice = {
  "ai": [
    "AI-ის რეგულირება, რისკები და მართვა",
    "AI regulation, risk and governance"
  ],
  "privacy": [
    "მონაცემთა დამუშავება, უსაფრთხოება და ინციდენტები",
    "Data processing, security and incidents"
  ],
  "contracts": [
    "SaaS, ლიცენზირება, IT შესყიდვები და გარიგებები",
    "SaaS, licensing, IT procurement and transactions"
  ],
  "products": [
    "ციფრული პროდუქტები, ელექტრონული კომერცია და IP",
    "Digital products, e-commerce and IP"
  ],
  "fintech": [
    "ფინანსური ტექნოლოგიები, გადახდები და ვირტუალური აქტივები",
    "Financial technology, payments and virtual assets"
  ],
  "corporate": [
    "კომპანიის დაფუძნება, ინვესტიციები და იურიდიული მხარდაჭერა",
    "Company formation, investment and ongoing counsel"
  ]
};

const arrow = '<span aria-hidden="true">↗</span>';
const link = (url, ka, en, cls = 'text-link') =>
  `<a class="${cls}" href="${url}">${tr(ka, en)} ${arrow}</a>`;

const advisoryOutcomes={"contracts":["ერთიანი რეესტრი და ხელშეკრულებების ვადების კონტროლი.","A central repository and renewal tracking."],"corporate":["მოწესრიგებული პროცესები და ნაკლები ხელით შესასრულებელი სამუშაო.","Clear workflows and fewer manual tasks."],"ai":["დანერგვის გეგმა და AI-ის გამოყენების წესები.","An adoption roadmap and rules for AI use."],"privacy":["შიდა პოლიტიკა, პასუხისმგებლობები და სამოქმედო გეგმა.","Internal policies, accountable owners and an action plan."]};
function featuredAdvisory() {
 const offers=[
 ['/advisory/contract-lifecycle-management/','ხელშეკრულებების მართვის სისტემის დანერგვა','Contract Lifecycle Management (CLM)','პლატფორმის შერჩევა, დანერგვა და სამუშაო პროცესების გამართვა.','Platform selection, implementation and workflow configuration.','contracts'],
 ['/advisory/legal-ai-automation/','იურიდიული პროცესების გაციფრულება და ავტომატიზაცია','Legal operations & digital transformation','დოკუმენტების ავტომატიზაცია და AI აგენტების გამოყენება.','Document automation and AI agents.','corporate'],
 ['/advisory/ai-governance-implementation/','AI-ის დანერგვა და მართვა','AI implementation & governance','AI ინსტრუმენტების შერჩევა და რისკების შეფასება.','AI tool selection and risk assessment.','ai'],
 ['/advisory/digital-compliance/','ციფრული ბიზნესის სამართლებრივი შესაბამისობა','Digital business compliance','მარეგულირებელი მოთხოვნებისა და არსებული კონტროლის შეფასება.','Review regulatory requirements and existing controls.','privacy']
 ];
 return `<section class="section dlg-commercial-offers" id="featured-advisory" aria-labelledby="featured-advisory-title">
  <div class="wrap dlg-advisory-layout">
    <div class="dlg-advisory-intro">
      ${tr('საკონსულტაციო მომსახურება','SPECIALIST ADVISORY','p','dlg-advisory-kicker')}
      <h2 id="featured-advisory-title">${tr('AI და ციფრული ტრანსფორმაცია','AI & digital transformation')}</h2>
      ${tr('იურიდიული პროცესების გაუმჯობესება, ტექნოლოგიების დანერგვა და სამართლებრივი რისკების მართვა.','Improve legal operations, implement technology and manage legal risk.','p','dlg-advisory-lead')}
      ${link('/advisory/','ყველა მიმართულება','All advisory services','dlg-advisory-all')}
    </div>
    ${transformationAssessmentFeature()}
    <div class="dlg-advisory-options">
      ${offers.map(([url,ka,en,descKa,descEn,key],i)=>`<a class="dlg-commercial-offer" href="${url}"><div class="dlg-advisory-option-top"><svg class="dlg-advisory-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${expertiseIcons[key]}</svg><span class="dlg-advisory-index" aria-hidden="true">0${i+1}</span></div>${tr(ka,en,'h3')}${tr(descKa,descEn,'p')}<div class="dlg-advisory-benefit">${tr('სამუშაოს შედეგი','Deliverable','strong')}${tr(...advisoryOutcomes[key])}</div><span class="dlg-advisory-option-more">${tr('მომსახურების შესახებ','Explore service')}<span class="dlg-advisory-option-arrow" aria-hidden="true">↗</span></span></a>`).join('')}
    </div>
    ${clientToolsHome()}
  </div>
 </section>`;
}

// Purpose-built, consistent editorial line illustrations for the six practices.
const expertiseIcons={
 ai:'<rect x="12" y="12" width="24" height="24" rx="3"/><path d="M18 4v8m12-8v8M18 36v8m12-8v8M4 18h8M4 30h8m24-12h8m-8 12h8M18 27l6-11 6 11m-10-4h8"/><circle cx="24" cy="32" r="1" fill="currentColor" stroke="none"/>',
 privacy:'<path d="M24 4 40 11v12c0 9-6 16-16 21C14 39 8 32 8 23V11Z"/><rect x="17" y="22" width="14" height="10" rx="2"/><path d="M20 22v-4a4 4 0 0 1 8 0v4m-4 4v2"/>',
 contracts:'<path d="M11 5h18l9 9v29H11Z"/><path d="M29 5v10h9M17 21h15m-15 6h9m-9 6h7m4 4 4 4 9-11"/>',
 products:'<path d="m24 5 19 10v18L24 43 5 33V15Zm0 19v19M5 15l19 9 19-9M14 10l19 10v8"/><path d="m24 12 5 3-5 3-5-3Z"/>',
 fintech:'<path d="M6 14 24 5l18 9H6Zm4 23h28M6 43h36M12 17v17m12-17v17m12-17v17"/><circle cx="24" cy="10" r="1" fill="currentColor" stroke="none"/>',
 corporate:'<rect x="19" y="4" width="10" height="10" rx="1"/><path d="M24 14v9M8 30v-7h32v7"/><rect x="3" y="30" width="10" height="10" rx="1"/><rect x="19" y="30" width="10" height="10" rx="1"/><rect x="35" y="30" width="10" height="10" rx="1"/><path d="M24 23v7"/>'
};

const practiceTopics={
 ai:[['AI-ის მარეგულირებელი მოთხოვნები','AI regulatory requirements'],['სამართლებრივი რისკების შეფასება','Legal risk assessment'],['AI-ის გამოყენების წესები და პოლიტიკა','AI use policies']],
 privacy:[['პერსონალურ მონაცემთა დამუშავება','Personal data processing'],['კონფიდენციალურობის პოლიტიკა','Privacy policies'],['უსაფრთხოება და ინციდენტებზე რეაგირება','Security and incident response']],
 contracts:[['SaaS და პროგრამული უზრუნველყოფა','SaaS and software agreements'],['ლიცენზირება და IT შესყიდვები','Licensing and IT procurement'],['ხელშეკრულებები და მოლაპარაკებები','Contracts and negotiations']],
 products:[['ციფრული პროდუქტების გაშვება','Digital product launches'],['ელექტრონული კომერცია','E-commerce'],['ინტელექტუალური საკუთრების დაცვა','Intellectual property protection']],
 fintech:[['საგადახდო მომსახურება','Payment services'],['ვირტუალური აქტივები','Virtual assets'],['მარეგულირებელი მოთხოვნების შეფასება','Regulatory assessments']],
 corporate:[['კომპანიის დაფუძნება','Company formation'],['კომერციული გარიგებები და ინვესტიციები','Commercial transactions and investment'],['მუდმივი იურიდიული მომსახურება','Ongoing legal counsel']]
};
function homePractices(){
 const cards=practiceGroups.map(group=>`<a class="dlg-practice-tile" data-practice="${group.key}" href="${groupRoute(group)}"><div class="dlg-practice-tile-top"><span class="dlg-practice-tile-icon"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${expertiseIcons[group.key]}</svg></span><span class="dlg-practice-tile-arrow" aria-hidden="true">↗</span></div><h3 class="dlg-practice-tile-title">${tr(group.name.ka,group.name.en)}</h3><ul class="dlg-practice-tile-topics">${practiceTopics[group.key].map(([ka,en])=>tr(ka,en,'li')).join('')}</ul><span class="dlg-practice-tile-more">${tr('მომსახურების შესახებ','Explore practice area')}</span></a>`).join('');
 return `<section class="section dlg-practice-showcase" id="expertise" aria-labelledby="expertise-title"><div class="wrap"><div class="section-head dlg-practice-section-head"><div>${tr('ჩვენი სპეციალიზაცია','OUR EXPERTISE','p','eyebrow')}<h2 id="expertise-title">${tr('იურიდიული მომსახურება','Legal practice areas')}</h2>${tr('სამართლებრივი მხარდაჭერა ბიზნესის ყოველდღიური საქმიანობისა და განვითარებისთვის.','Specialist legal support for business operations and growth.','p','dlg-section-description')}</div><div class="dlg-practice-head-actions">${finderTrigger('dlg-matter-finder','მომსახურების ძიება','Search services')}${link('/services/','ყველა მიმართულება','All practice areas')}</div></div><div class="dlg-practice-gallery">${cards}</div></div></section>`;
}

function audience() {
  const cards = sectors.map(sector => `<a class="home-sector-link" href="/business/sectors/${sector.slug}/">
    <figure class="home-sector-media"><img src="${sector.image}" alt="" width="1200" height="760" loading="lazy" decoding="async"></figure><div class="home-sector-copy">${tr(sector.name.ka, sector.name.en, 'h3')}</div>${arrow}
  </a>`).join('\n');
  return `<section class="section sectors" id="sectors" aria-labelledby="sectors-heading">
    <div class="wrap">
      <div class="section-head">
        <div><h2 id="sectors-heading">${tr('სექტორები','Sectors we advise')}</h2>${tr('თქვენი საქმიანობის სპეციფიკის გათვალისწინებით.','Advice informed by the nature of your business.','p','dlg-section-description')}</div>
        ${link('/business/', 'ყველა სექტორი', 'All sectors')}
      </div>
      <div class="home-sectors">${cards}</div>
    </div>
  </section>`;
}


function about(){
 return `<section class="section dlg-editorial-introduction dlg-firm-story" id="about" aria-labelledby="about-heading">
 <div class="wrap dlg-firm-story-grid">
  <div class="dlg-home-firm-copy">
   ${tr('Digital Law Georgia-ს შესახებ','ABOUT DIGITAL LAW GEORGIA','p','eyebrow')}
   <h2 id="about-heading">${tr('სამართლებრივი ცოდნა. ტექნოლოგიური ხედვა.','Legal expertise. Technology insight.')}</h2>
   ${tr('Digital Law Georgia ტექნოლოგიურ და კომერციულ სამართალში სპეციალიზებული იურიდიული ფირმაა. ვაერთიანებთ საქართველოს სამართლის პრაქტიკულ ცოდნას, საერთაშორისო განათლებასა და ტექნოლოგიების მუშაობის გაგებას, რათა ბიზნესმა სამართლებრივად გამართული გადაწყვეტილებები მიიღოს.','Digital Law Georgia is a specialist technology and commercial law firm. We combine practical knowledge of Georgian law, international education and an understanding of technology to help businesses make sound legal decisions.','p','dlg-editorial-firm-lead')}
   ${tr('ჩვენი ამოცანაა, სამართლებრივი მოთხოვნები ბიზნესისთვის გასაგებ და პრაქტიკულ გადაწყვეტილებებად ვაქციოთ. ვაფასებთ რისკებს, განვიხილავთ ალტერნატივებს და ვგეგმავთ კონკრეტულ ნაბიჯებს.','We turn legal requirements into practical decisions for businesses. We assess risks, explain alternatives and identify concrete next steps.','p','dlg-editorial-firm-body')}
   <div class="dlg-home-firm-principles" aria-label="ჩვენი მიდგომა" data-en-aria="Our approach">
     <a href="/services/">${tr('ტექნოლოგიური სპეციალიზაცია','Technology specialism','strong')}${arrow}</a>
     <a href="/how-we-work/">${tr('დამფუძნებლის უშუალო ჩართულობა','Direct founder involvement','strong')}${arrow}</a>
     <a href="/fees/">${tr('მკაფიო პირობები და პასუხისმგებლობები','Clear terms and responsibilities','strong')}${arrow}</a>
   </div>
   <div class="dlg-editorial-intro-footer">${link('/about/','ფირმის შესახებ','About the firm')}${tr('თბილისი · ქართულად და ინგლისურად','Tbilisi · Georgian and English','span','dlg-editorial-location')}</div>
  </div>
  <figure class="dlg-firm-story-photo"><img src="/assets/sectors/international.jpg" alt="" width="1200" height="760" loading="lazy" decoding="async"></figure>
 </div></section>`;
}

function founderShowcase(){
 return `<section class="section dlg-founder-showcase" id="founder" aria-label="დამფუძნებლის შესახებ" data-en-aria="Meet the founder"><div class="wrap home-founder-reference">
   <aside class="dlg-home-founder-card" aria-label="დამფუძნებელი" data-en-aria="Founder">
   <figure class="founder-feature"><img src="/assets/profile/founder-portrait.webp" alt="ლუკა შახყულაშვილი" data-en-alt="Luka Shakhkulashvili" width="900" height="900" loading="lazy" decoding="async"></figure>
   <div class="dlg-home-founder-copy">
    ${tr('დამფუძნებელი','FOUNDER','p','eyebrow')}
    <h3>${tr('ლუკა შახყულაშვილი','Luka Shakhkulashvili')}</h3>
    ${tr('ტექნოლოგიური და კომერციული სამართლის იურისტი','Technology and commercial lawyer','p','founder-role')}
    ${tr('ჩემი პროფესიული საქმიანობა აერთიანებს იურიდიულ პრაქტიკას, ხელოვნური ინტელექტის რეგულირების კვლევასა და სამართლის ტექნოლოგიების განვითარებას.','My professional work combines legal practice, research into AI regulation and the development of legal technology.','p','dlg-founder-statement')}
    <div class="founder-credentials">
     <div class="dlg-founder-fact"><strong>${tr('7 წელი','7 years')}</strong>${tr('იურიდიული გამოცდილება კერძო და საჯარო სექტორში, მათ შორის BDO Georgia-ში','Legal experience in the private and public sectors, including BDO Georgia','p')}</div>
     <div class="dlg-founder-fact"><strong>Queen Mary University of London</strong>${tr('ტექნოლოგიების, მედიისა და ტელეკომუნიკაციების სამართლის მაგისტრი','LLM in Technology, Media and Telecommunications Law','p')}</div>
     <div class="dlg-founder-fact"><strong>IAPP</strong>${tr('დასრულებული AI Governance Professional (AIGP) სასწავლო პროგრამა','Completed AI Governance Professional (AIGP) training','p')}</div>
    </div>
    ${link('/about/founder/','სრული პროფესიული პროფილი','Full professional profile')}
   </div>
  </aside>
 </div></section>`;
}

function insights(rows) {
  const articles = rows.filter(row => row.featured).slice(0, 3).map(row => `<a class="article" href="/resources/${row.slug}/">
    <figure class="home-article-media"><img src="${row.cover}" alt="" width="1200" height="800" loading="lazy" decoding="async"></figure>
    <div class="home-article-copy">
      <p class="article-meta">${tr('პრაქტიკული გზამკვლევი', 'Practical guide', 'span')} <span aria-hidden="true">·</span> <time datetime="${row.date}">${row.date.slice(0,4)}</time></p>
      ${tr(row.title, row.title_en, 'h3')}
      
    </div>
    ${arrow}
  </a>`).join('\n');
  if (!articles) return '';
  return `<section class="section" id="insights" aria-labelledby="insights-heading">
    <div class="wrap">
      <div class="section-head">
        <div><h2 id="insights-heading">${tr('კვლევები და ანალიტიკა','Insights and research')}</h2>${tr('პრაქტიკული სამართლებრივი გზამკვლევები და კვლევები.','Practical legal guides and research.','p','dlg-section-description')}</div>
        ${link('/resources/', 'ყველა სტატია', 'All insights')}
      </div>
      <div class="article-grid">${articles}</div><a class="home-research-note" href="https://arxiv.org/abs/2607.21345" target="_blank" rel="noopener noreferrer"><div>${tr('სამეცნიერო ნაშრომი · 2026', 'Research paper · 2026', 'p', 'eyebrow')}${tr('ავტონომიური და აგენტური AI-ის რეგულირება', 'Regulating Autonomous and Agentic AI', 'strong')}</div><span class="research-link-label">${tr('ნაშრომის ნახვა', 'Read the paper')} ${arrow}</span></a>${clientToolsUpdates()}
    </div>
  </section>`;
}


function clientJourney(){
 const steps=[
 ['01','გავეცნოთ თქვენს საკითხს','Understand your matter','პირველ შეხვედრაზე განვიხილავთ თქვენს მიზანს, სამართლებრივ საკითხებსა და ბიზნესის საჭიროებებს.','At the initial meeting, we discuss your objectives, legal issues and business needs.'],
 ['02','შევათანხმოთ სამუშაოს ფარგლები','Agree the scope','წინასწარ განვსაზღვრავთ სამუშაოს მოცულობას, მოსალოდნელ შედეგს, ვადებსა და ანაზღაურებას.','We agree the scope, expected deliverables, timing and fees before work begins.'],
 ['03','მივიღოთ პრაქტიკული გადაწყვეტილება','Move towards a practical solution','მიიღებთ სამართლებრივ ანალიზს, რისკების შეფასებას და თქვენი საკითხისთვის შესაბამის რეკომენდაციებს ან დოკუმენტებს.','You receive legal analysis, a risk assessment and recommendations or documents tailored to your matter.']
 ];
 return `<section class="section dlg-client-journey" id="client-journey" aria-labelledby="client-journey-title"><div class="wrap dlg-journey-layout"><div class="dlg-journey-intro">${tr('თანამშრომლობის პროცესი','WORKING WITH US','p','eyebrow')}<h2 id="client-journey-title">${tr('მკაფიო პროცესი. პრაქტიკული შედეგი.','A clear process. Practical outcomes.')}</h2>${tr('იცოდეთ, როგორ ვმუშაობთ, რაზე ვთანხმდებით და რა შედეგს უნდა ელოდოთ თანამშრომლობისგან.','Know how we work, what we agree and what you can expect from the engagement.','p','dlg-journey-lead')}${link('/how-we-work/','ჩვენი სამუშაო მიდგომა','How we work')}</div><ol class="dlg-journey-steps">${steps.map(([n,ka,en,descKa,descEn])=>`<li><span class="dlg-journey-number" aria-hidden="true">${n}</span><div>${tr(ka,en,'h3')}${tr(descKa,descEn,'p')}</div></li>`).join('')}</ol></div></section>`;
}

export function renderHomepage(source, rows) {
  return source.replace('<!-- home-practices -->', homePractices())
    .replace('<!-- international-feature -->', internationalFeature())
    .replace('<!-- home-sectors -->', audience())
    .replace('<!-- home-founder -->', about())
    .replace('<!-- home-engagement -->', featuredAdvisory()+founderShowcase())
    .replace('<!-- home-insights -->', insights(rows)+clientJourney());
}
