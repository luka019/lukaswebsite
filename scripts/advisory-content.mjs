import {practiceGroups} from './practice-structure.mjs';
import {groupRoute} from './site-architecture.mjs';
export const advisoryPackages = [
  {
    "id": "ai-readiness",
    "code": "01",
    "name": {
      "ka": "AI-ის დანერგვისა და გამოყენების შეფასება",
      "en": "AI Readiness Assessment"
    },
    "intro": {
      "ka": "ვაფასებთ, როგორ იყენებს თქვენი ორგანიზაცია AI სისტემებს, რა სამართლებრივ და ორგანიზაციულ რისკებს უკავშირდება მათი გამოყენება და რომელი საკითხები მოითხოვს პირველ რიგში რეაგირებას.",
      "en": "We assess how your organisation uses AI systems, identify legal and organisational risks, and prioritise the actions needed."
    },
    "timing": {
      "ka": "დაახლოებით 10 სამუშაო დღე",
      "en": "Approx. 10 working days"
    },
    "scope": {
      "ka": [
        "შეთანხმებული მომსახურების ფარგლებში AI სისტემებისა და მათი გამოყენების მიზნების აღწერა",
        "პასუხისმგებელ პირებთან გასაუბრება და არსებული დოკუმენტების შესწავლა",
        "სამართლებრივი და ორგანიზაციული რისკების, მათ შორის მონაცემთა დაცვასთან დაკავშირებული რისკების პირველადი შეფასება",
        "არსებული კონტროლის მექანიზმების შეფასება და ხარვეზების გამოვლენა"
      ],
      "en": [
        "Identify agreed AI systems and use cases",
        "Interview relevant stakeholders and review available documentation",
        "Initial legal, data protection and organisational risk assessment",
        "Review existing controls and identify gaps"
      ]
    },
    "outputs": {
      "ka": [
        "AI სისტემების საწყისი რეესტრი",
        "რისკების ჩამონათვალი პრიორიტეტების მიხედვით",
        "ხელმძღვანელობისთვის მომზადებული ანგარიში",
        "90-დღიანი სამოქმედო გეგმა"
      ],
      "en": [
        "Initial AI systems inventory",
        "Prioritised risk register",
        "Management report",
        "90-day action plan"
      ]
    },
    "boundary": {
      "ka": "შეფასება ეფუძნება შეთანხმებულ სამუშაოს მოცულობასა და თქვენ მიერ მოწოდებულ ინფორმაციას. მომსახურება არ მოიცავს შეღწევადობის ტესტირებას ან სერტიფიცირებას და არ გულისხმობს კანონმდებლობასთან სრული შესაბამისობის გარანტიას.",
      "en": "The assessment is limited to the agreed scope and supplied information. It does not include penetration testing, certification or a guarantee of compliance."
    }
  },
  {
    "id": "ai-governance-implementation",
    "code": "03",
    "name": {
      "ka": "AI-ის დანერგვა და მართვა",
      "en": "AI implementation & governance"
    },
    "intro": {
      "ka": "კომპანიებს ვეხმარებით ხელოვნური ინტელექტის გამოყენების დაგეგმვაში, ინსტრუმენტების შეფასებასა და დანერგვაში, სამართლებრივი რისკების მართვასა და შიდა წესების შემუშავებაში.",
      "en": "We help businesses plan AI adoption, assess and implement tools, manage legal risks and develop internal policies."
    },
    "timing": {
      "ka": "დაახლოებით 4–6 კვირა",
      "en": "Approx. 4–6 weeks"
    },
    "scope": {
      "ka": [
        "AI-ის გამოყენების მიზნების, შესაძლო ინსტრუმენტების, სამართლებრივი რისკებისა და დანერგვის პრიორიტეტების განსაზღვრა.",
        "AI-ის გამოყენების პოლიტიკის შემუშავება",
        "ახალი AI სისტემების შეფასებისა და დამტკიცების პროცედურა",
        "პასუხისმგებლობების განაწილება, ადამიანის მიერ ზედამხედველობა და პრობლემის შესახებ პასუხისმგებელი პირის ინფორმირების წესი",
        "AI მომსახურების მომწოდებლებისა და მათთან გასაფორმებელი ხელშეკრულებების შეფასების წესები",
        "თანამშრომელთა პრაქტიკული ტრენინგი",
        "საპილოტე დანერგვის, შედეგების შეფასებისა და შემდგომი მონიტორინგის გეგმის შემუშავება."
      ],
      "en": [
        "Define AI use cases, candidate tools, legal risks and implementation priorities.",
        "Develop an AI use policy",
        "Design procedures to assess and approve new AI systems",
        "Define responsibilities, human oversight and escalation",
        "Establish AI supplier assessment and contracting controls",
        "Provide practical staff training",
        "Plan a pilot, evaluation and ongoing monitoring."
      ]
    },
    "outputs": {
      "ka": [
        "AI-ის დანერგვის გეგმა და ინსტრუმენტების შერჩევის კრიტერიუმები.",
        "შიდა პოლიტიკა და სამუშაო პროცედურები",
        "რისკების შეფასების ფორმები და AI სისტემების რეესტრის შაბლონი",
        "პასუხისმგებლობების განაწილების ცხრილი და მომწოდებლის შეფასების კითხვარი",
        "ტრენინგი და განხორციელების გეგმა"
      ],
      "en": [
        "AI adoption roadmap and tool selection criteria.",
        "Internal policy and operating procedures",
        "Risk assessment and AI inventory templates",
        "Responsibility matrix and supplier questionnaire",
        "Training and implementation plan"
      ]
    },
    "boundary": {
      "ka": "ტექნიკური ინტეგრაციის, პროგრამული უზრუნველყოფის შემუშავების, დამოუკიდებელი ტექნიკური ტესტირებისა და სხვა ქვეყნების სამართლის საკითხებზე მომსახურების პირობებს ცალკე ვათანხმებთ.",
      "en": "Technical integration, software development, independent technical testing and advice on additional jurisdictions are agreed separately."
    }
  },
  {
    "id": "external-ai-technology-counsel",
    "code": "03",
    "name": {
      "ka": "მუდმივი იურიდიული მომსახურება AI-ისა და ტექნოლოგიების საკითხებზე",
      "en": "External AI & Technology Counsel"
    },
    "intro": {
      "ka": "ორგანიზაციის მიმდინარე საქმიანობისთვის გთავაზობთ მუდმივ იურიდიულ მხარდაჭერას AI-ის, პერსონალურ მონაცემთა დაცვის, ტექნოლოგიური ხელშეკრულებებისა და ციფრული პროდუქტების საკითხებზე.",
      "en": "Ongoing specialist legal support on AI, data protection, technology contracts and digital products."
    },
    "timing": {
      "ka": "ყოველთვიური თანამშრომლობა",
      "en": "Monthly engagement"
    },
    "scope": {
      "ka": [
        "AI-ის გამოყენებასა და პერსონალურ მონაცემთა დაცვასთან დაკავშირებული მიმდინარე საკითხების შეფასება",
        "SaaS, IT და AI ხელშეკრულებების განხილვა შეთანხმებულ ფარგლებში",
        "ახალი პროდუქტებისა და მომწოდებლების სამართლებრივი შეფასება",
        "პრიორიტეტული საკითხების, რისკებისა და საკანონმდებლო ცვლილებების პერიოდული განხილვა"
      ],
      "en": [
        "Review ongoing AI and privacy matters",
        "Review SaaS, IT and AI agreements within scope",
        "Assess legal issues affecting new products and suppliers",
        "Periodically review agreed priorities, risks and regulatory developments"
      ]
    },
    "outputs": {
      "ka": [
        "შეთანხმებული ყოველთვიური სამუშაო გეგმა",
        "სამართლებრივი შეფასებები და დოკუმენტები",
        "საკონსულტაციო შეხვედრები შეთანხმებული პირობებით",
        "მიმდინარე საკითხების მიმოხილვა და შემდგომი ნაბიჯების განსაზღვრა"
      ],
      "en": [
        "Agreed monthly work plan",
        "Legal assessments and documents",
        "Advisory meetings on agreed terms",
        "Summary of outstanding issues and next steps"
      ]
    },
    "boundary": {
      "ka": "წინასწარ ვათანხმებთ სამუშაოს მოცულობას, პასუხის გაცემის ვადასა და თანამშრომლობის სხვა პირობებს. მომსახურება არ გულისხმობს სამუშაოს შეუზღუდავ მოცულობას ან დღე-ღამის ნებისმიერ დროს კონსულტაციას.",
      "en": "Scope, availability and engagement terms are agreed in advance. This is not unlimited support or a 24-hour service."
    }
  },
  {
    "id": "legal-ai-automation",
    "code": "02",
    "name": {
      "ka": "იურიდიული პროცესების გაციფრულება და ავტომატიზაცია",
      "en": "Legal operations & digital transformation"
    },
    "intro": {
      "ka": "იურიდიულ გუნდებსა და კომპანიებს ვეხმარებით სამუშაო პროცესების მოწესრიგებაში, გაციფრულებასა და ავტომატიზაციაში, მათ შორის დოკუმენტების მართვაში, მოთხოვნების დამუშავებასა და AI აგენტების გამოყენებაში.",
      "en": "We help businesses and legal teams redesign, digitise and automate their workflows, including legal intake, document management, approvals and AI agents."
    },
    "timing": {
      "ka": "პროექტის მოცულობის მიხედვით",
      "en": "Timeline based on project scope"
    },
    "scope": {
      "ka": [
        "არსებული იურიდიული პროცესების აღწერა, შეფერხებების გამოვლენა, სამუშაოს მოცულობისა და შედეგების შეფასების მაჩვენებლების განსაზღვრა.",
        "იურიდიული მოთხოვნების მიღების, დოკუმენტების მომზადების, შეთანხმებისა და ვადების კონტროლის ციფრული პროცესების შემუშავება.",
        "AI-ის დანერგვის სტრატეგიისა და სამოქმედო გეგმის შემუშავება",
        "AI ინსტრუმენტების შერჩევა, შეფასება და დანერგვაში დახმარება",
        "ინდივიდუალური AI აგენტების მოთხოვნების განსაზღვრა და საპილოტე გამოცდა",
        "იურისტების პრაქტიკული ტრენინგი და დანერგვის შემდგომი მხარდაჭერის დაგეგმვა"
      ],
      "en": [
        "Map current legal processes, identify bottlenecks and agree baseline measures and success criteria.",
        "Design digital legal intake, document generation, approvals and deadline tracking workflows.",
        "Develop an AI adoption strategy and roadmap",
        "Select and assess AI tools and support implementation",
        "Define requirements for customised AI agents and pilot the agreed solution",
        "Provide practical training and plan post-implementation support"
      ]
    },
    "outputs": {
      "ka": [
        "არსებული და გაუმჯობესებული პროცესების სქემები, პასუხისმგებლობების განაწილება და პრიორიტეტები.",
        "დანერგვის გეგმა და ტექნიკური მოთხოვნები",
        "შეთანხმებული საპილოტე გადაწყვეტა, თუ ტექნიკური დანერგვა პროექტის ფარგლებშია გათვალისწინებული",
        "გამოყენების ინსტრუქცია, ტესტირების კრიტერიუმები და გადამოწმების პროცედურები"
      ],
      "en": [
        "Current and redesigned workflows, responsibility matrix and priorities.",
        "Implementation roadmap and technical requirements",
        "Agreed pilot where technical delivery is in scope",
        "Operating guidance, test criteria and review procedures"
      ]
    },
    "boundary": {
      "ka": "ტექნიკური დანერგვის მოცულობას, ინტეგრაციებსა და მხარდაჭერის პირობებს ცალკე ვათანხმებთ. სამართლებრივი შეფასების საბოლოო შედეგს იურისტი ამოწმებს. AI-ის გამოყენება არ იძლევა უშეცდომო შედეგის ან კანონმდებლობასთან სრული შესაბამისობის გარანტიას.",
      "en": "Technical implementation, integrations and support are agreed separately. A lawyer reviews the final legal assessment. AI use does not guarantee error-free output or full regulatory compliance."
    }
  },
  {
    "id": "contract-lifecycle-management",
    "code": "01",
    "name": {
      "ka": "ხელშეკრულებების მართვის სისტემის დანერგვა (CLM)",
      "en": "Contract Lifecycle Management (CLM) implementation"
    },
    "intro": {
      "ka": "კომპანიებს ვეხმარებით ხელშეკრულებების მართვის პლატფორმის შერჩევაში, მოთხოვნების განსაზღვრასა და დანერგვაში. ვაწესრიგებთ ხელშეკრულების სრულ ციკლს: მოთხოვნის მიღებიდან ხელმოწერამდე, ვალდებულებების შესრულებისა და მოქმედების ვადის კონტროლამდე.",
      "en": "We help businesses select and implement contract lifecycle management (CLM) software, from contract requests and approvals to signing, obligation tracking and renewals."
    },
    "timing": {
      "ka": "ვადას ვათანხმებთ სისტემისა და სამუშაოს მოცულობის მიხედვით",
      "en": "Timeline agreed according to platform and project scope"
    },
    "scope": {
      "ka": [
        "არსებული ხელშეკრულებებისა და სამუშაო პროცესების შეფასება; მოთხოვნების, ვადებისა და დამტკიცების ეტაპების განსაზღვრა.",
        "ხელშეკრულებების ერთიანი ციფრული რეესტრის სტრუქტურა, კატეგორიები, საძიებო მონაცემები და დოკუმენტების გადატანის გეგმა.",
        "შაბლონები, სტანდარტული სახელშეკრულებო პირობები და გამონაკლისების შეთანხმების წესი.",
        "პლატფორმის შერჩევა, წვდომის უფლებები, დამტკიცების პროცედურები, ვალდებულებებისა და ვადების შეხსენებები; შესაბამისი ფუნქციების კონფიგურაციაში მხარდაჭერა.",
        "AI-ის გამოყენების შემთხვევაში ხელშეკრულებების ანალიზის მოთხოვნები, რისკების გადამოწმება და ადამიანის ზედამხედველობა.",
        "საპილოტე დანერგვა, შეთანხმებული სცენარებით გამოცდა, თანამშრომელთა სწავლება და შემდგომი მხარდაჭერის დაგეგმვა."
      ],
      "en": [
        "Assess the existing contracting process, requirements, deadlines and approval stages.",
        "Design a central digital contract repository, taxonomy, metadata and migration plan.",
        "Develop templates, standard contract positions and exception approval rules.",
        "Select a platform and support configuration of access permissions, approvals, obligations and renewal reminders where available.",
        "Define requirements for AI-assisted contract analysis, risk review and human oversight where AI is used.",
        "Support a pilot, scenario-based testing, staff training and planning for ongoing support."
      ]
    },
    "outputs": {
      "ka": [
        "ხელშეკრულებების მართვის სამუშაო პროცესის სქემა და პლატფორმის ფუნქციური მოთხოვნები.",
        "ციფრული რეესტრის სტრუქტურა, შაბლონები და დამტკიცების წესები.",
        "პლატფორმის შერჩევის რეკომენდაცია და ეტაპობრივი დანერგვის გეგმა.",
        "შეთანხმებული საპილოტე კონფიგურაცია და მომხმარებლებისთვის განკუთვნილი ინსტრუქცია, თუ ტექნიკური სამუშაო პროექტის ფარგლებშია."
      ],
      "en": [
        "Contract workflow map and functional platform requirements.",
        "Repository structure, templates and approval rules.",
        "Platform recommendation and phased implementation roadmap.",
        "Agreed pilot configuration and user guidance where technical delivery is in scope."
      ]
    },
    "boundary": {
      "ka": "პლატფორმას ვარჩევთ კლიენტის მოთხოვნების მიხედვით. ერთ-ერთი შესაძლო გადაწყვეტაა LegalStepy, რომლის განვითარებაშიც ფირმის დამფუძნებელი მონაწილეობს. კლიენტი თავისუფალია სხვა პლატფორმის არჩევაში. პროგრამული ლიცენზია, მონაცემების გადატანა, ტექნიკური ინტეგრაცია და მხარდაჭერა ცალკე შეთანხმებას ექვემდებარება; კონკრეტული ფუნქციები დამოკიდებულია შერჩეულ სისტემაზე.",
      "en": "Platform selection depends on the client's needs. LegalStepy is one option; the firm's founder is involved in its development. Clients are free to choose another platform. Software licensing, data migration, technical integrations and support are agreed separately; functionality depends on the selected platform."
    }
  },
  {
    "id": "digital-compliance",
    "code": "04",
    "name": {
      "ka": "ციფრული ბიზნესის სამართლებრივი შესაბამისობა",
      "en": "Digital business compliance & policies"
    },
    "intro": {
      "ka": "ვაფასებთ კომპანიის ციფრულ პროცესებს, პროდუქტებსა და ტექნოლოგიების გამოყენებას შესაბამისი სამართლებრივი მოთხოვნების გათვალისწინებით. ვამზადებთ შიდა პოლიტიკას, პროცედურებსა და მათი შესრულების კონტროლის მექანიზმებს.",
      "en": "We assess digital business processes, products and technology use against applicable legal requirements and develop internal policies, operating procedures and compliance controls."
    },
    "timing": {
      "ka": "პროექტის მოცულობის მიხედვით",
      "en": "Timeline based on project scope"
    },
    "scope": {
      "ka": [
        "კომპანიის ბიზნესმოდელის, ციფრული პროდუქტის, მონაცემთა მოძრაობისა და მომწოდებლებთან ურთიერთობის აღწერა.",
        "შესაბამისი სამართლებრივი მოთხოვნების განსაზღვრა და არსებული პროცესების შეფასება, მათ შორის მონაცემთა დაცვა, AI, ელექტრონული კომერცია, მომხმარებელთა უფლებები და ტექნოლოგიური ხელშეკრულებები, რამდენადაც რელევანტურია.",
        "კონფიდენციალურობის, მონაცემთა დაცვის, AI-ის გამოყენების, მომწოდებლების შეფასებისა და ინციდენტებზე რეაგირების შიდა პოლიტიკისა და პროცედურების შემუშავება.",
        "პასუხისმგებლობების, დამტკიცების წესების, კონტროლის მექანიზმებისა და დოკუმენტირების მოთხოვნების განსაზღვრა.",
        "თანამშრომელთა სწავლება, ხარვეზების გამოსწორების გეგმა და შესაბამისობის პერიოდული გადახედვის წესები."
      ],
      "en": [
        "Map the business model, digital products, data flows and supplier relationships.",
        "Identify applicable legal requirements and assess current processes, covering privacy, AI, e-commerce, consumer protection and technology contracting where relevant.",
        "Develop internal policies and procedures for privacy, data protection, AI use, supplier assessment and incident response.",
        "Define responsibilities, approvals, controls and documentation requirements.",
        "Train relevant staff and develop a remediation plan and periodic compliance review procedures."
      ]
    },
    "outputs": {
      "ka": [
        "სამართლებრივი მოთხოვნებისა და არსებული ხარვეზების შეფასება.",
        "რისკებისა და მოსაწესრიგებელი საკითხების პრიორიტეტული ჩამონათვალი.",
        "კომპანიაზე მორგებული შიდა პოლიტიკა, პროცედურები და კონტროლის ფორმები.",
        "პასუხისმგებლობების განაწილება და განხორციელების გეგმა."
      ],
      "en": [
        "Assessment of applicable legal requirements and gaps.",
        "Prioritised risk and remediation register.",
        "Tailored internal policies, procedures and control templates.",
        "Responsibility matrix and implementation roadmap."
      ]
    },
    "boundary": {
      "ka": "შეფასება ეფუძნება შეთანხმებულ ფარგლებს, საქმიანობის სპეციფიკასა და მოწოდებულ ინფორმაციას. ის არ გულისხმობს სერტიფიცირებას, დამოუკიდებელ ტექნიკურ აუდიტს ან კანონმდებლობასთან სრული შესაბამისობის გარანტიას. უცხო ქვეყნის სამართლისა და ტექნიკური ექსპერტიზის საკითხებზე საჭიროების შემთხვევაში ცალკე ვთანხმდებით.",
      "en": "The assessment is limited to the agreed scope, business context and information supplied. It is not certification, an independent technical audit or a guarantee of full legal compliance. Advice on foreign law and technical expertise are agreed separately where needed."
    }
  },
  {
    "id": "legal-ai-transformation-assessment",
    "code": "00",
    "name": {
      "ka": "იურიდიული პროცესებისა და ტექნოლოგიების გამოყენების შეფასება",
      "en": "Legal & AI Transformation Assessment"
    },
    "intro": {
      "ka": "ვაფასებთ კომპანიის იურიდიულ პროცესებს, ხელშეკრულებების მართვასა და ტექნოლოგიების გამოყენების პრაქტიკას. ვავლენთ გაუმჯობესების შესაძლებლობებს, სამართლებრივ რისკებსა და ავტომატიზაციის პრიორიტეტებს, რათა დანერგვამდე მკაფიოდ განსაზღვროთ საჭირო ცვლილებები.",
      "en": "We assess your legal operations, contract management and use of technology. We identify improvement opportunities, legal risks and automation priorities so that you can make informed decisions before implementation."
    },
    "timing": {
      "ka": "საორიენტაციო ვადა: 5–10 სამუშაო დღე",
      "en": "Indicative timeline: 5–10 working days"
    },
    "scope": {
      "ka": [
        "იურიდიული პროცესების შესწავლა: პასუხისმგებელ პირებთან გასაუბრება, სამუშაოს ეტაპების, დოკუმენტებისა და არსებული შეფერხებების ანალიზი.",
        "ხელშეკრულებების მართვის პრაქტიკის შეფასება: რეესტრი, შაბლონები, შეთანხმება, ხელმოწერა, ვალდებულებები და მოქმედების ვადები.",
        "გაციფრულებისა და ავტომატიზაციის შესაძლებლობების გამოვლენა: დოკუმენტების მართვა, იურიდიული მოთხოვნები, დამტკიცების პროცედურები და განმეორებადი სამუშაო.",
        "AI-ის გამოყენებასთან დაკავშირებული სამართლებრივი და ორგანიზაციული რისკების შეფასება, მათ შორის მონაცემთა დაცვა, კონფიდენციალურობა, მომწოდებლები და ადამიანის ზედამხედველობა.",
        "არსებული შიდა პოლიტიკისა და კონტროლის მექანიზმების გადახედვა, საჭირო ცვლილებებისა და მათი პრიორიტეტების განსაზღვრა.",
        "შესაბამისი ტექნოლოგიური გადაწყვეტების შედარება, არსებული მონაცემების საფუძველზე ხარჯებისა და მოსალოდნელი სარგებლის წინასწარი შეფასება და დანერგვის ეტაპების დაგეგმვა."
      ],
      "en": [
        "Review legal operations through stakeholder interviews, workflow mapping, document review and identification of bottlenecks.",
        "Assess contract management practices, including repositories, templates, approvals, signing, obligations and renewals.",
        "Identify digitisation and automation opportunities across document management, legal intake, approvals and repetitive tasks.",
        "Assess legal and organisational risks arising from AI use, including data protection, confidentiality, suppliers and human oversight.",
        "Review existing internal policies and controls, identify gaps and prioritise remediation.",
        "Compare suitable technology solutions, estimate indicative costs and benefits based on available information, and plan implementation."
      ]
    },
    "outputs": {
      "ka": [
        "არსებული პროცესების, პრობლემებისა და გაუმჯობესების შესაძლებლობების ანალიზი.",
        "სამართლებრივი, ორგანიზაციული და ტექნოლოგიური რისკების პრიორიტეტული ჩამონათვალი.",
        "რეკომენდაციები ავტომატიზაციის, პლატფორმების შერჩევისა და შიდა პოლიტიკის გაუმჯობესებისთვის.",
        "ხარჯებისა და მოსალოდნელი სარგებლის წინასწარი შეფასება, მკაფიო დაშვებებითა და შეზღუდვებით.",
        "დანერგვის ეტაპობრივი სამოქმედო გეგმა, პრიორიტეტები და პასუხისმგებლობების განაწილების რეკომენდაციები.",
        "ხელმძღვანელობისთვის განკუთვნილი წერილობითი ანგარიში და შედეგების განხილვა."
      ],
      "en": [
        "Analysis of current processes, bottlenecks and improvement opportunities.",
        "Prioritised register of legal, organisational and technology-related risks.",
        "Recommendations for automation, platform selection and improvements to internal policies.",
        "Indicative costs and benefits, with explicit assumptions and limitations.",
        "Phased implementation roadmap, priorities and recommended allocation of responsibilities.",
        "Written management report and discussion of findings."
      ]
    },
    "boundary": {
      "ka": "ეს არის დამოუკიდებელი ფასიანი საკონსულტაციო მომსახურება. ვადა და ანაზღაურება დამოკიდებულია პროცესების რაოდენობაზე, სამუშაოს შეთანხმებულ მოცულობასა და საჭირო ინფორმაციის ხელმისაწვდომობაზე. ტექნიკური დანერგვა, პროგრამული ლიცენზიები, დამოუკიდებელი ტექნიკური აუდიტი და სერტიფიცირება ამ მომსახურებაში არ შედის. შეფასება არ გულისხმობს შესაბამისობის გარანტიას. რეკომენდებული ცვლილებების განხორციელება შესაძლებელია ცალკე შეთანხმებით; შეფასების შემდეგ დამატებითი მომსახურების შეძენა სავალდებულო არ არის.",
      "en": "This is a separate paid advisory engagement. Timing and fees depend on the number of processes, agreed scope and availability of information. Technical implementation, software licences, independent technical audits and certification are excluded. The assessment is not a guarantee of compliance. Implementation may be agreed separately; clients are not required to purchase further services."
    }
  }
];
const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const bi=(tag,value,cls='')=>'<'+tag+(cls?' class="'+cls+'"':'')+' data-en="'+escapeHtml(value.en)+'">'+escapeHtml(value.ka)+'</'+tag+'>';
export const advisoryIntro = {
  ka: 'კომპანიებსა და იურიდიულ გუნდებს ვეხმარებით ხელშეკრულებების მართვაში, პროცესების გაციფრულებასა და ავტომატიზაციაში, ხელოვნური ინტელექტის დანერგვასა და სამართლებრივი შესაბამისობის უზრუნველყოფისთვის საჭირო მექანიზმების შემუშავებაში.',
  en: 'We help businesses and legal teams implement contract management, digitise and automate workflows, adopt AI and develop legal compliance controls.',
};

export function advisoryCards() {
  const order = ['contract-lifecycle-management', 'legal-ai-automation', 'ai-governance-implementation', 'digital-compliance'];
  return `<div class="dlg-advisory-grid">${order.map(id => {
    const service = advisoryPackages.find(item => item.id === id);
    const outcomes = service.outputs.ka.slice(0, 2).map((ka, index) =>
      bi('li', {ka, en: service.outputs.en[index]})).join('');
    return `<article class="dlg-advisory-card">
      <div class="dlg-advisory-overview"><span class="dlg-advisory-number" aria-hidden="true">${service.code}</span>${bi('h3', service.name)}${bi('p', service.intro, 'dlg-advisory-summary')}</div>
      <div class="dlg-advisory-outcomes">${bi('p', {ka:'სამუშაოს შედეგები', en:'Deliverables'})}<ul>${outcomes}</ul>
        <a class="dlg-advisory-link" data-site-link href="/advisory/${service.id}/">
          <span data-en="Explore this service">მომსახურების შესახებ</span><span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>`;
  }).join('')}</div>`;
}

/* Shared concise service discovery labels for the header and first-visit suggestion. */
export const advisoryDiscovery = [
 {id:'contract-lifecycle-management',ka:'ხელშეკრულებების მართვა (CLM)',en:'Contract lifecycle management',descKa:'პლატფორმის შერჩევა და დანერგვა',descEn:'Platform selection and implementation'},
 {id:'legal-ai-automation',ka:'იურიდიული პროცესების ავტომატიზაცია',en:'Legal process automation',descKa:'პროცესების გაციფრულება და AI აგენტები',descEn:'Digital workflows and AI agents'},
 {id:'ai-governance-implementation',ka:'AI-ის დანერგვა და მართვა',en:'AI implementation and governance',descKa:'დანერგვის გეგმა, პოლიტიკა და რისკები',descEn:'Adoption roadmap, policies and risks'},
 {id:'digital-compliance',ka:'სამართლებრივი შესაბამისობა',en:'Digital compliance',descKa:'ციფრული რეგულირება და შიდა პროცედურები',descEn:'Digital regulation and internal procedures'}
];
export function advisoryNavigation(){
 const items=advisoryDiscovery.map(s=>`<a class="dlg-advisory-nav-item" href="/advisory/${s.id}/"><span>${bi('strong',s)}${bi('small',{ka:s.descKa,en:s.descEn})}</span><span aria-hidden="true">↗</span></a>`).join('');
 return `<div class="dlg-advisory-nav" data-dlg-advisory-nav><div class="dlg-advisory-nav-main"><a class="dlg-advisory-nav-root" href="/advisory/" data-site-link data-route="/advisory/">${bi('span',{ka:'AI და ტექნოლოგიები',en:'AI & technology'})}</a><button class="dlg-advisory-nav-toggle" type="button" hidden data-dlg-advisory-toggle aria-expanded="false" aria-controls="dlg-advisory-nav-panel" aria-label="საკონსულტაციო მიმართულებების ნახვა" data-en-aria="Show advisory services"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></button></div><div id="dlg-advisory-nav-panel" class="dlg-advisory-nav-panel" hidden>${bi('p',{ka:'საკონსულტაციო მომსახურება',en:'Specialist advisory services'},'dlg-advisory-nav-label')}<a class="dlg-advisory-nav-assessment" href="/advisory/legal-ai-transformation-assessment/"><span>${bi('strong',{ka:'იურიდიული პროცესებისა და ტექნოლოგიების შეფასება',en:'Legal & AI Transformation Assessment'})}${bi('small',{ka:'საწყისი შეფასება და დანერგვის გეგმა',en:'Initial assessment and roadmap'})}</span><span aria-hidden="true">↗</span></a>${items}<a class="dlg-advisory-nav-all" href="/advisory/">${bi('span',{ka:'ყველა საკონსულტაციო მიმართულება',en:'All advisory services'})} <span aria-hidden="true">↗</span></a></div></div>`;
}

export function transformationAssessmentFeature(){
 const featurePoints=[
  {ka:'იურიდიული პროცესები და ხელშეკრულებების მართვა',en:'Legal workflows and contract management'},
  {ka:'ავტომატიზაციის შესაძლებლობები და AI-ის რისკები',en:'Automation opportunities and AI risks'},
  {ka:'რეკომენდაციები და დანერგვის სამოქმედო გეგმა',en:'Recommendations and implementation roadmap'}
 ];
 return `<div class="dlg-transformation-feature"><div class="dlg-transformation-main"><span class="dlg-transformation-kicker">${bi('span',{ka:'თანამშრომლობის საწყისი ეტაპი',en:'A starting point for your project'})}</span><h3>${bi('span',{"ka":"იურიდიული პროცესებისა და ტექნოლოგიების გამოყენების შეფასება","en":"Legal & AI Transformation Assessment"})}</h3>${bi('p',{ka:'თუ ჯერ არ იცით, რომელი სისტემის დანერგვა ან პროცესის გაუმჯობესება გჭირდებათ, დაიწყეთ კომპანიის არსებული მდგომარეობის შეფასებით.',en:'If you are not yet sure which systems to implement or workflows to improve, start by assessing your current operations.'})}<a class="dlg-transformation-cta" href="/advisory/legal-ai-transformation-assessment/">${bi('span',{ka:'გაეცანით შეფასების მომსახურებას',en:'Explore the assessment'})}<span aria-hidden="true">↗</span></a></div><div class="dlg-transformation-side"><svg viewBox="0 0 48 48" width="42" height="42" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="9" y="8" width="30" height="34" rx="2"/><path d="M18 5h12v7H18zM16 22l3 3 5-6m4 4h5M16 32l3 3 5-6m4 4h5"/></svg>${bi('strong',{ka:'შეფასების ძირითადი მიმართულებები',en:'Key areas of assessment'})}<ul>${featurePoints.map(p=>bi('li',p)).join('')}</ul>${bi('p',{ka:'ფასიანი კონსულტაცია · ვადა და ანაზღაურება შეთანხმებით',en:'Paid advisory engagement · Timing and fees agreed individually'},'dlg-transformation-note')}</div></div>`;
}

/* Legal services remain separate from implementation and technology advisory. */
export function practiceNavigation(){
 const order=['corporate','contracts','privacy','ai','fintech','products'];
 const items=order.map(key=>{const g=practiceGroups.find(p=>p.key===key);return `<a class="dlg-practice-nav-item" href="${groupRoute(g)}">${bi('strong',g.name)}<span aria-hidden="true">↗</span></a>`;}).join('');
 return `<div class="dlg-practice-nav" data-dlg-practice-nav><div class="dlg-advisory-nav-main"><a class="dlg-practice-nav-root" href="/services/" data-site-link data-route="/services/">${bi('span',{ka:'მომსახურება',en:'Services'})}</a><button class="dlg-advisory-nav-toggle" type="button" hidden data-dlg-practice-toggle aria-expanded="false" aria-controls="dlg-practice-nav-panel" aria-label="იურიდიული მომსახურების მიმართულებების ნახვა" data-en-aria="Show legal practice areas"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></button></div><div id="dlg-practice-nav-panel" class="dlg-advisory-nav-panel" hidden>${bi('p',{ka:'იურიდიული მომსახურება',en:'Legal practice areas'},'dlg-advisory-nav-label')}${items}<div class="dlg-practice-nav-secondary"><a href="/services/ongoing-legal-support/">${bi('span',{ka:'მუდმივი იურიდიული მომსახურება',en:'Ongoing legal counsel'})}<span aria-hidden="true">↗</span></a><a href="/business/georgia/">${bi('span',{ka:'საქართველოში ბიზნესის დაწყება',en:'Doing business in Georgia'})}<span aria-hidden="true">↗</span></a></div><a class="dlg-advisory-nav-all" href="/services/">${bi('span',{ka:'ყველა მიმართულება',en:'All practice areas'})}<span aria-hidden="true">↗</span></a></div></div>`;
}
