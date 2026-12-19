const $ = (id) => document.getElementById(id);

const CONTACT_INFO = {
  email: "salmaahmed5edu@gmail.com",
  phone: "+252612730334",
  instagram: "https://www.instagram.com/im_s4lm4?evlk=cHNiNHFtYXk3Ynkx"
};

function copyText(text, btn, doneLabel = "Copied ✓") {
  if (!text) return;
  navigator.clipboard?.writeText(text);
  if (!btn) return;
  const prev = btn.textContent;
  btn.textContent = doneLabel;
  setTimeout(() => {
    btn.textContent = prev;
  }, 1500);
}

const DATA = {
  it: {
    title: "IT & Cybersecurity",
    soTitle: "IT iyo Amniga Internetka",
    keywords: ["network", "security", "linux", "windows", "cisco", "packet tracer", "firewall", "dns", "ip", "help desk", "router", "switch"],
    employerQuestions: [
      {
        en: "What does a typical week look like for someone in this IT & cybersecurity role?",
        so: "Sidee u eg tahay toddobaad caadi ah qofka haya shaqadan IT-ga iyo amniga internetka?"
      },
      {
        en: "What tools, systems, or habits help new team members succeed in their first 90 days?",
        so: "Qalabkee, nidaamyo noocee ah, ama caadooyin sidee ah ayaa xubin cusub ka caawiya inuu ku guulaysto 90-ka maalmood ee ugu horreeya?"
      },
      {
        en: "How does the team handle urgent support requests or security incidents?",
        so: "Sidee ayay kooxdu u maamushaa codsiyada taageerada degdegga ah ama dhacdooyinka amniga?"
      }
    ],
    sets: [
      [
        {
          enQ: "1. Tell me about yourself and why you chose IT and cybersecurity.",
          soQ: "1. Isii wax kaa mid ah naftaada oo ii sheeg sababta aad u doortay IT iyo amniga internetka.",
          enA: "I recently studied IT and practiced {skills}. I want to protect digital systems and keep learning on the job.",
          soA: "Dhowaan waxaan bartay IT waxaana ku tababaray {skills}. Waxaan rabaa inaan ilaaliyo nidaamyada dijitaalka ah oo shaqada ku sii barto.",
          starEn: "STAR tip: State your study/training, mention {skills}, and connect it to protecting users.",
          starSo: "Talo STAR: Sheeg waxbarashadaada/tababarkaaga, xus {skills}, kuna xir ilaalinta dadka isticmaala."
        },
        {
          enQ: "2. How do you troubleshoot a user with no internet connection?",
          soQ: "2. Sidee u xallisaa qof aan haysan internet?",
          enA: "First I check cable or Wi-Fi and IP address, then test gateway ping, DNS, and switch ports step by step.",
          soA: "Marka hore waxaan hubiyaa xadhigga ama Wi-Fi-ga iyo cinwaanka IP-ga, kadibna waxaan tallaabo-tallaabo u tijaabiyaa gateway-ga, DNS-ka, iyo dekedaha.",
          starEn: "STAR tip: Show a logical order from physical connection to IP, gateway, and DNS.",
          starSo: "Talo STAR: Muuji hab-socod caqli-gal ah oo ka bilaabma xadhigga/Wi-Fi-ga ilaa IP, gateway, iyo DNS."
        },
        {
          enQ: "3. How do you protect an organisation from phishing and weak passwords?",
          soQ: "3. Sidee uga ilaalisaa hay'ad fariimaha phishing-ka iyo erayada sirta ah ee daciifka ah?",
          enA: "I support multi-factor authentication, strong unique passwords, email checking, and clear user awareness.",
          soA: "Waxaan taageeraa xaqiijin labo-waji ah (MFA), erayo sir ah oo adag, hubinta fariimaha, iyo wacyigelinta shaqaalaha.",
          starEn: "STAR tip: Pair technical controls (MFA/filtering) with simple user habits.",
          starSo: "Talo STAR: Isku dar xakamaynta farsamada (sida MFA iyo shaandhaynta) iyo caadooyin fudud oo qofku raaco."
        },
        {
          enQ: "4. Describe a time you solved a technical problem or learned a tool fast.",
          soQ: "4. Ka sheeg markii aad xallisay cillad farsamo ama aad dhaqso u baratay qalab cusub.",
          enA: "I broke the problem into small steps, tested carefully using {skills}, and documented the working solution.",
          soA: "Waxaan u qaybiyay cilladda tallaabooyin yaryar, si taxadar leh ayaan u tijaabiyay {skills}, waana qoray xalka shaqeeyay.",
          starEn: "STAR tip: Keep Situation brief, focus on the steps you took, and end with the result.",
          starSo: "Talo STAR: Xaaladda si kooban u sheeg, diiradda saar tallaabooyinkii aad qaadday, kuna soo xir natiijada."
        }
      ],
      [
        {
          enQ: "1. What is the difference between a router and a switch?",
          soQ: "1. Waa maxay farqiga u dhexeeya router iyo switch?",
          enA: "A switch connects devices within a local network, while a router connects different networks and routes traffic between them.",
          soA: "Switch-ku wuxuu isku xidhaa qalabka ku jira hal shabakad gudaha ah, halka router-ku uu isku xidho shabakado kala duwan.",
          starEn: "STAR tip: Give a clear one-line contrast (local devices vs. connecting networks).",
          starSo: "Talo STAR: Bixi farqi cad oo hal sadar ah (qalabka hal shabakad vs. isku-xidhka shabakado kala duwan)."
        },
        {
          enQ: "2. Why are regular backups important in cybersecurity?",
          soQ: "2. Maxay muhiim ugu yihiin kaydinta xogta (backups) ee joogtada ah amniga internetka?",
          enA: "Backups allow quick recovery if data is lost, corrupted, or affected by ransomware.",
          soA: "Kaydku wuxuu suurtageliyaa in xogta dhaqso loo soo celiyo haddii ay lunto, xumaato, ama uu saameeyo weerar.",
          starEn: "STAR tip: Highlight business continuity and fast recovery after data loss.",
          starSo: "Talo STAR: Iftiimi sii socoshada shaqada iyo soo celinta degdegga ah haddii xogtu lunto."
        },
        {
          enQ: "3. How do you explain a technical issue to a non-technical user?",
          soQ: "3. Sidee ugu sharraxdaa cillad farsamo qof aan aqoon farsamo lahayn?",
          enA: "I avoid heavy jargon, use simple everyday terms, and explain what happened and what I am doing to fix it.",
          soA: "Waxaan ka fogaadaa ereyo adag, waxaan adeegsadaa hadal fudud, waxaana u sheegaa waxa dhacay iyo sida aan u xallinayo.",
          starEn: "STAR tip: Show empathy, plain language, and clear next steps.",
          starSo: "Talo STAR: Muuji dabacsanaan, hadal fudud oo la fahmi karo, iyo waxa xiga ee la samaynayo."
        },
        {
          enQ: "4. How do you stay updated with new security threats?",
          soQ: "4. Sidee ula socotaa khataraha cusub ee amniga internetka?",
          enA: "I follow security advisories, practice in labs, and review common attack techniques regularly.",
          soA: "Waxaan la socdaa digniinaha amniga, waxaan ku tababartaa labs, waxaana si joogto ah u akhriyaa hababka weerarka.",
          starEn: "STAR tip: Mention consistent reading plus hands-on practice.",
          starSo: "Talo STAR: Xus akhriska joogtada ah iyo ku-tababarka gacanta ee shaybaadhka/labs-ka."
        }
      ],
      [
        {
          enQ: "1. What is the purpose of DNS in computer networking?",
          soQ: "1. Waa maxay faa'iidada DNS ee isgaarsiinta shabakadaha kombiyuutarrada?",
          enA: "DNS translates human-friendly domain names into IP addresses so devices can locate servers on the network.",
          soA: "DNS wuxuu u beddelaa magacyada websaydhada cinwaanno IP ah si qalabku u helo server-ka saxda ah.",
          starEn: "STAR tip: Explain domain name to IP address translation simply.",
          starSo: "Talo STAR: Si fudud u sharrax sida magaca domain-ku ugu beddelmo cinwaan IP ah."
        },
        {
          enQ: "2. How do you check if a network cable or port is faulty?",
          soQ: "2. Sidee u hubisaa in xadhigga shabakadda ama dekeddu (port) cillad leedahay?",
          enA: "I check link lights, swap the cable or move to another known-good port, and test connectivity again.",
          soA: "Waxaan fiiriyaa nalalka xiriirka, waxaan beddelaa xadhigga ama waxaan u wareejiyaa port kale oo fiican, kadibna waan tijaabiyaa.",
          starEn: "STAR tip: Show how swapping one component isolates the fault.",
          starSo: "Talo STAR: Muuji sida beddelidda hal qalab ay u kala saarto halka ay cilladdu ka jirto."
        },
        {
          enQ: "3. Why is the principle of least privilege important?",
          soQ: "3. Maxay muhiim u tahay mabda'a oggolaanshaha ugu yar (least privilege)?",
          enA: "Giving users only the access they need reduces accidental damage and limits what an attacker can reach.",
          soA: "In qofka la siiyo awoodda uu u baahan yahay oo keliya waxay yaraynaysaa khasaaraha shilka ah iyo haddii la jabsado.",
          starEn: "STAR tip: Connect minimal access to reduced risk and smaller impact.",
          starSo: "Talo STAR: Ku xir oggolaanshaha xaddidan yaraynta khatarta iyo saamaynta weerarka."
        },
        {
          enQ: "4. How do you stay calm when multiple users report an outage at once?",
          soQ: "4. Sidee u deganaataa markii dad badan ay isku mar soo sheegaan internet-ka ama nidaamka oo go'ay?",
          enA: "I check if it is a shared issue first, post a clear update, and resolve the root cause systematically.",
          soA: "Marka hore waxaan hubiyaa in cilladdu guud tahay, fariin cad ayaan bixiyaa, kadibna si nidaamsan ayaan u xalliyaa.",
          starEn: "STAR tip: Emphasise checking scope first, updating users, and fixing root cause.",
          starSo: "Talo STAR: Xooji hubinta in cilladdu guud tahay, la socodsiinta dadka, iyo xallinta asalka cilladda."
        }
      ],
      [
        {
          enQ: "1. What is a firewall and how does it help protect a network?",
          soQ: "1. Waa maxay firewall sideese ayuu uga caawiyaa shabakadda inay badbaaddo?",
          enA: "A firewall filters network traffic based on security rules, blocking unauthorised access while allowing trusted traffic.",
          soA: "Firewall-ku wuxuu shaandheeyaa xogta isgaarsiinta isagoo raacaya xeerar amni, wuxuuna joojiyaa gelitaanka aan la oggolayn.",
          starEn: "STAR tip: Focus on rule-based traffic filtering and access control.",
          starSo: "Talo STAR: Diiradda saar shaandhaynta xogta iyadoo la raacayo xeerar iyo xakamaynta gelitaanka."
        },
        {
          enQ: "2. What steps do you take when you suspect a computer has malware?",
          soQ: "2. Tallaabooyin noocee ah ayaad qaaddaa markaad ka shakido in kombiyuutar uu ku jiro malware?",
          enA: "I disconnect it from the network to stop spread, run a scan or escalate to security, and keep a clear note of symptoms.",
          soA: "Waxaan ka jaraa shabakadda si uusan u faafin, baaritaan ayaan ku sameeyaa ama waxaan u gudbiyaa amniga, calaamadahana waan qoraa.",
          starEn: "STAR tip: Contain first (disconnect), then investigate/escalate and log details.",
          starSo: "Talo STAR: Marka hore jooji faafidda (ka jar shabakadda), kadibna baar/gudbi oo qor faahfaahinta."
        },
        {
          enQ: "3. How do you document a support ticket or fix for your team?",
          soQ: "3. Sidee u diiwaangelisaa xallinta cillad si kooxdaadu uga faa'iidaysato?",
          enA: "I write the symptom, what I tested, the exact fix that worked, and how to prevent it next time.",
          soA: "Waxaan qoraa cilladda, waxa aan tijaabiyay, xalka shaqeeyay, iyo sida looga hortagi karo marka xigta.",
          starEn: "STAR tip: Include symptom, checks done, working fix, and prevention.",
          starSo: "Talo STAR: Ku dar calaamadda cilladda, baaritaankii la sameeyay, xalka shaqeeyay, iyo ka-hortagga."
        },
        {
          enQ: "4. Why should you join our organisation's IT team?",
          soQ: "4. Maxaad ugu biiri lahayd kooxda IT-ga ee hay'addeenna?",
          enA: "I bring strong learning habits, practical basics in {skills}, and reliability that helps the team every day.",
          soA: "Waxaan leeyahay karti degdeg ah oo wax-barasho, aasaas dhab ah oo {skills} ah, iyo isku-halayn maalinle ah.",
          starEn: "STAR tip: Match your {skills} strengths to what a support/security team needs.",
          starSo: "Talo STAR: Waafaji awooddaada {skills} waxa ay kooxda taageerada ama amnigu u baahan tahay."
        }
      ]
    ]
  },
  dev: {
    title: "Junior Web Developer",
    soTitle: "Horumariye Web oo Bilow Ah",
    keywords: ["html", "css", "javascript", "git", "github", "web", "project", "api", "react", "responsive", "debug"],
    employerQuestions: [
      {
        en: "What projects or features will the junior developer focus on first?",
        so: "Mashaariic ama qaybo noocee ah ayuu developer-ka bilowga ah marka hore xoogga saari doonaa?"
      },
      {
        en: "How does the team review code and support newer developers with feedback?",
        so: "Sidee ayay kooxdu u hubisaa koodhka oo u caawisaa horumariyayaasha cusub iyadoo la siinayo talooyin?"
      },
      {
        en: "What does success look like in this role during the first three months?",
        so: "Maxaa ka dhigan guul laga gaadho shaqadan saddexda bilood ee ugu horreeya?"
      }
    ],
    sets: [
      [
        {
          enQ: "1. Tell me about yourself and a web project you built.",
          soQ: "1. Isii wax kaa mid ah naftaada oo ii sheeg mashruuc web ah oo aad dhistay.",
          enA: "I am a junior developer building projects with {skills}. Building and debugging real pages taught me how to solve problems step by step.",
          soA: "Waxaan ahay developer bilow ah oo mashaariic ku dhisa {skills}. Dhisidda iyo saxista bogaggu waxay i bartay inaan tallaabo-tallaabo xal u helo.",
          starEn: "STAR tip: Name what you built with {skills} and what you learned from building it.",
          starSo: "Talo STAR: Sheeg waxa aad ku dhistay {skills} iyo casharka aad ka baratay dhisiddooda."
        },
        {
          enQ: "2. How do you debug when your code does not work as expected?",
          soQ: "2. Sidee u saxdaa koodhkaaga markuu u shaqayn waayo sidii aad filaysay?",
          enA: "I read the error message, check console logs or inspect elements, and test one small change at a time.",
          soA: "Waxaan akhriyaa fariinta khaladka, waxaan hubiyaa console-ka ama inspect-ka, waxaana hal isbeddel yar mar keliya tijaabiyaa.",
          starEn: "STAR tip: Show calm step-by-step testing rather than guessing randomly.",
          starSo: "Talo STAR: Muuji tijaabin tallaabo-tallaabo ah oo degan halkii aad si qiyaas ah wax u beddeli lahayd."
        },
        {
          enQ: "3. How do you make a website work well on mobile phones?",
          soQ: "3. Sidee uga dhigtaa mareeg mid si fiican ugu shaqaysa taleefannada gacanta?",
          enA: "I use flexible layouts, media queries, and test on smaller screens so text and buttons stay easy to use.",
          soA: "Waxaan adeegsadaa qaabab dabacsan, media queries, waxaana ku tijaabiyaa shaashado yaryar si qoraalka iyo badhannadu u fududaadaan.",
          starEn: "STAR tip: Mention responsive layout, readable sizing, and phone/small-screen testing.",
          starSo: "Talo STAR: Xus qaab-dhismeed dabacsan, qoraal si fudud loo akhrin karo, iyo tijaabinta shaashadaha yaryar."
        },
        {
          enQ: "4. How do you use Git or organise your project files?",
          soQ: "4. Sidee u isticmaashaa Git ama u nidaamisaa faylasha mashruucaaga?",
          enA: "I keep clean file names, save versions clearly, and track changes so I can roll back if needed.",
          soA: "Waxaan ilaaliyaa magacyo fayl oo nadiif ah, si cad ayaan u keydiyaa nuqullada, waxaana la socdaa isbeddellada.",
          starEn: "STAR tip: Highlight clear naming, clean structure, and safe version tracking.",
          starSo: "Talo STAR: Iftiimi magacyo cad, nidaam fayl oo nadiif ah, iyo la-socodka isbeddellada."
        }
      ],
      [
        {
          enQ: "1. What is the difference between HTML, CSS, and JavaScript?",
          soQ: "1. Waa maxay farqiga u dhexeeya HTML, CSS, iyo JavaScript?",
          enA: "HTML builds the structure, CSS styles the layout and colours, and JavaScript adds interactivity and logic.",
          soA: "HTML wuxuu dhisaa qaab-dhismeedka, CSS wuxuu qurxiyaa muuqaalka iyo midabka, JavaScript-na wuxuu ku daraa dhaqdhaqaaq iyo shaqayn.",
          starEn: "STAR tip: Use one clear role for each: structure, style, behaviour.",
          starSo: "Talo STAR: Mid walba hal shaqo oo cad u yeel: qaab-dhismeed, qurxin/midab, iyo dhaqdhaqaaq."
        },
        {
          enQ: "2. How do you handle feedback or code review from others?",
          soQ: "2. Sidee u qaabishaa talooyinka ama dib-u-eegista koodhka ee dadka kale?",
          enA: "I listen with an open mind, ask clarifying questions, and apply improvements to make the code cleaner.",
          soA: "Si furfuran ayaan u dhegaystaa, su'aalo caddeyn ah ayaan weydiiyaa, waxaana ku dabaqaa hagaajinta si koodhku u nadiifsanaado.",
          starEn: "STAR tip: Show openness, asking questions, and improving code quality.",
          starSo: "Talo STAR: Muuji dhegaysi furfuran, su'aalo caddeyn ah, iyo hagaajinta tayada koodhka."
        },
        {
          enQ: "3. How do you prevent broken links or missing images on a site?",
          soQ: "3. Sidee uga hortagtaa link-yo jabay ama sawirro maqan oo bogga ka dhaca?",
          enA: "I check file paths carefully, keep assets in clear folders, and test the site in the browser before finishing.",
          soA: "Si taxadar leh ayaan u hubiyaa waddada faylasha, folder-ro nadiif ah ayaan dhigaa, waana tijaabiyaa bogga ka hor intaanan dhammayn.",
          starEn: "STAR tip: Mention checking paths, folder organisation, and final browser check.",
          starSo: "Talo STAR: Xus hubinta waddada faylasha, nidaaminta folder-rada, iyo tijaabinta ugu dambaysa."
        },
        {
          enQ: "4. What new web skill are you currently improving?",
          soQ: "4. Xirfad web oo cusub oo noocee ah ayaad hadda horumarinaysaa?",
          enA: "I am improving my {skills} skills by building small practical projects and learning from mistakes.",
          soA: "Waxaan horumarinayaa xirfaddayda {skills} anigoo dhisaya mashaariic yaryar oo wax ku ool ah oo khaladaadka wax ka baranaya.",
          starEn: "STAR tip: Connect {skills} to a real small project you are practicing.",
          starSo: "Talo STAR: Ku xir {skills} mashruuc yar oo dhab ah oo aad hadda ku tababaranayso."
        }
      ],
      [
        {
          enQ: "1. What is the difference between class and id in HTML and CSS?",
          soQ: "1. Waa maxay farqiga u dhexeeya class iyo id ee HTML iyo CSS?",
          enA: "A class can be reused on many elements for shared styling, while an id is meant to identify a single unique element.",
          soA: "Class waxaa loo adeegsan karaa qalab badan oo qaab isku mid ah leh, halka id loogu talagalay hal shay oo gaar ah.",
          starEn: "STAR tip: Contrast reusability (class) with uniqueness (id).",
          starSo: "Talo STAR: Isbarbar-dhig dib-u-isticmaalka (class) iyo gaar-ahaanshaha hal shay (id)."
        },
        {
          enQ: "2. How do you test a web page across different screen sizes?",
          soQ: "2. Sidee ugu tijaabisaa bog web ah cabbirro shaashadeed oo kala duwan?",
          enA: "I resize the browser window or use developer tools device view to check spacing, overflow, and readability.",
          soA: "Waxaan yareeyaa/weynaynayaa daaqadda browser-ka ama waxaan adeegsadaa device view si aan u hubiyo kala-sarraynta iyo akhriska.",
          starEn: "STAR tip: Mention checking spacing, horizontal overflow, and readability.",
          starSo: "Talo STAR: Xus hubinta kala-sarraynta, inuusan qoraalku dhinac u dillaacin, iyo akhriska."
        },
        {
          enQ: "3. How do you keep user input safe in a basic form or app?",
          soQ: "3. Sidee u hubisaa in xogta uu qofku geliyo foom ama app ay si sax ah u shaqayso?",
          enA: "I trim spaces, check empty or invalid values, and show clear error messages before processing data.",
          soA: "Waxaan nadiifiyaa meelaha bannaan, waxaan hubiyaa xogta madhan ama khaldan, fariin cadna waan tusaa ka hor intaanan socodsiin.",
          starEn: "STAR tip: Focus on trimming input, checking empty/invalid values, and clear feedback.",
          starSo: "Talo STAR: Diiradda saar nadiifinta meelaha bannaan, hubinta xogta khaldan, iyo fariin cad."
        },
        {
          enQ: "4. How do you plan a small feature before writing code?",
          soQ: "4. Sidee u qorshaysaa qayb yar oo cusub ka hor intaadan koodhka qorin?",
          enA: "I list what the user should see, what happens on click, and edge cases, then build it step by step.",
          soA: "Waxaan qoraa waxa uu qofku arkayo, waxa dhacaya marka la gujiyo, iyo kiisaska gaarka ah, kadibna tallaabo-tallaabo ayaan u dhistaa.",
          starEn: "STAR tip: Break planning into UI view, user action, and edge cases.",
          starSo: "Talo STAR: U qaybi qorshaha muuqaalka, waxa uu qofku gujinayo, iyo xaaladaha gaarka ah."
        }
      ],
      [
        {
          enQ: "1. Why is clean and readable code important in a team?",
          soQ: "1. Maxay muhiim ugu tahay koodh nadiif ah oo la fahmi karo marka koox la wada shaqaynayo?",
          enA: "Clear naming and structure make it faster for teammates to understand, update, and fix issues later.",
          soA: "Magacyada cad iyo qaab-dhismeedka nadiifka ah waxay u fududeeyaan kooxda inay dhaqso u fahmaan oo wax uga beddelaan.",
          starEn: "STAR tip: Link readability to faster teamwork and easier maintenance.",
          starSo: "Talo STAR: Ku xir akhriska fudud wada-shaqayn degdeg ah iyo wax-ka-beddel sahlan."
        },
        {
          enQ: "2. What do you do when you get stuck on a bug for too long?",
          soQ: "2. Maxaad samaysaa markii ay kugu adkaato saxista cillad (bug) muddo dheer?",
          enA: "I step back, simplify the problem into a small test, check documentation, or ask a teammate with clear details.",
          soA: "Waxaan yara nasta, waxaan u soo koobaa tijaabo yar, dokumentiga ayaan eegaa, ama qof kooxda ah ayaan si cad u waydiiyaa.",
          starEn: "STAR tip: Show smart problem-shrinking and asking clear, specific questions.",
          starSo: "Talo STAR: Muuji yaraynta dhibaatada si caqli leh iyo weydiinta su'aalo cad oo gaar ah."
        },
        {
          enQ: "3. How do you make buttons and forms easy for everyday users?",
          soQ: "3. Sidee uga dhigtaa badhannada iyo foomamka kuwo u fudud dadka isticmaala?",
          enA: "I use clear labels, helpful placeholders, visible focus states, and immediate feedback after actions.",
          soA: "Waxaan adeegsadaa cinwaanno cad, tusaalooyin caawinaya, muujin cad marka la doorto, iyo jawaab degdeg ah marka la gujiyo.",
          starEn: "STAR tip: Focus on clear labels, visible focus, and instant feedback.",
          starSo: "Talo STAR: Diiradda saar cinwaanno cad, muujin marka la doorto, iyo jawaab degdeg ah."
        },
        {
          enQ: "4. What kind of junior developer role excites you most?",
          soQ: "4. Shaqo noocee ah oo junior developer ah ayaa kuugu xiiso badan?",
          enA: "A role where I can build practical user interfaces using {skills}, learn from experienced developers, and ship real work.",
          soA: "Shaqo aan ku dhisi karo muuqaallo waxtar leh anigoo adeegsanaya {skills}, waxna ka baran karo khubaro, oo aan natiijo dhab ah keeno.",
          starEn: "STAR tip: Combine building with {skills}, learning from mentors, and delivering features.",
          starSo: "Talo STAR: Isku dar dhisidda {skills}, ka-barashada khubarada, iyo soo saarista shaqo dhab ah."
        }
      ]
    ]
  },
  fin: {
    title: "Business & Finance",
    soTitle: "Ganacsiga iyo Maaliyadda",
    keywords: ["excel", "accounting", "finance", "customer", "cash", "budget", "report", "ledger", "invoice", "sales", "receipt"],
    employerQuestions: [
      {
        en: "What reporting or record-keeping priorities matter most in this role right now?",
        so: "Mudnaan noocee ah oo dhanka warbixinta ama kaydinta xisaabaadka ah ayaa hadda ugu muhiimsan shaqadan?"
      },
      {
        en: "How does the team coordinate between finance, sales, and customer support?",
        so: "Sidee ayay kooxdu isugu dubbaridaa maaliyadda, iibka, iyo adeegga macaamiisha?"
      },
      {
        en: "What makes someone stand out in this business & finance position during their first few months?",
        so: "Maxaa qof ka dhiga mid muuqda oo guulaysta booskan ganacsiga iyo maaliyadda bilaha ugu horreeya?"
      }
    ],
    sets: [
      [
        {
          enQ: "1. Tell me about yourself and why you enjoy finance or business work.",
          soQ: "1. Isii wax kaa mid ah naftaada oo ii sheeg sababta aad u jeceshahay shaqada maaliyadda ama ganacsiga.",
          enA: "I have a background in business and finance with strengths in {skills}. I value accuracy, clear records, and good customer service.",
          soA: "Waxaan leeyahay aqoon maaliyadeed iyo ganacsi oo aan ku xoogganahay {skills}. Waxaan qiimeeyaa saxnaanta, diiwaannada cad, iyo adeegga macaamiisha.",
          starEn: "STAR tip: Highlight accuracy, {skills}, and serving customers reliably.",
          starSo: "Talo STAR: Iftiimi saxnaanta, {skills}, iyo u adeegidda macaamiisha si la isku halayn karo."
        },
        {
          enQ: "2. How do you ensure your numbers and records are accurate?",
          soQ: "2. Sidee u hubisaa in tirooyinkaaga iyo diiwaannadaadu sax yihiin?",
          enA: "I double-check entries, reconcile records regularly, and verify totals before closing or submitting reports.",
          soA: "Waan labo-hubiyaa xogta la geliyay, joogto ayaan u isu-dheellitiraa diiwaannada, waxaana hubiyaa isugaynta ka hor intaanan gudbin.",
          starEn: "STAR tip: Show checking entries, reconciling, and verifying totals.",
          starSo: "Talo STAR: Muuji hubinta xogta la geliyay, isu-dheellitirka, iyo xaqiijinta isugaynta."
        },
        {
          enQ: "3. How do you handle a customer upset about a bill or payment?",
          soQ: "3. Sidee ula dhaqantaa macmiil ka carooday biil ama lacag bixin?",
          enA: "I stay calm, listen politely, check the receipt or record carefully, and explain the resolution clearly.",
          soA: "Si degan ayaan u joogaa, si xushmad leh ayaan u dhegaystaa, risiidhka ama diiwaanka ayaan hubiyaa, xalkana si cad ayaan u sharraxaa.",
          starEn: "STAR tip: Stay calm, verify the record/receipt, and explain clearly.",
          starSo: "Talo STAR: Deganaansho muuji, risiidhka/diiwaanka hubi, oo si cad u sharrax."
        },
        {
          enQ: "4. Tell me about a time you met a tight deadline with data or reports.",
          soQ: "4. Ka sheeg markii aad waqti adag ku dhammaystiray xog ama warbixin.",
          enA: "I prioritised the most important figures first, used {skills}, and reviewed the final numbers before sending.",
          soA: "Tirooyinka ugu muhiimsan ayaan marka hore mudnaanta siiyay, waxaan isticmaalay {skills}, waana hubiyay natiijada ka hor intaanan dirin.",
          starEn: "STAR tip: Explain how you prioritised and checked final numbers before submitting.",
          starSo: "Talo STAR: Sharrax sida aad mudnaanta u siisay iyo sida aad tirooyinka ugu dambayn u hubisay."
        }
      ],
      [
        {
          enQ: "1. Why is reconciliation important in accounting and cash handling?",
          soQ: "1. Maxay muhiim ugu tahay isu-dheellitirka xisaabuhu (reconciliation) xisaabaadka iyo lacag-haynta?",
          enA: "It catches mistakes or missing items early and ensures records match actual cash or statements.",
          soA: "Waxay goor hore qabataa khaladaadka ama waxa maqan waxayna hubisaa in diiwaanku la mid yahay lacagta dhabta ah.",
          starEn: "STAR tip: Connect early error detection to matching records with reality.",
          starSo: "Talo STAR: Ku xir qabashada khaladaadka goor hore iswaafajinta diiwaanka iyo xaqiiqda."
        },
        {
          enQ: "2. How do you keep cash and financial documents secure?",
          soQ: "2. Sidee u ilaalisaa lacagta caddaanka ah iyo dukumiintiyada maaliyadeed?",
          enA: "I follow access rules, keep documents organised and locked or logged, and never share sensitive details casually.",
          soA: "Waxaan raacaa xeerarka ogolaanshaha, dukumiintiyada si nidaamsan ayaan u hayaa, xogta xasaasigana si fudud uma bixiyo.",
          starEn: "STAR tip: Emphasise access discipline, organised records, and confidentiality.",
          starSo: "Talo STAR: Xooji raacista oggolaanshaha, nidaaminta dukumiintiyada, iyo ilaalinta sirta."
        },
        {
          enQ: "3. How do you prioritise tasks during a busy day?",
          soQ: "3. Sidee u kala horraysiisaa hawsha maalin mashquul badan?",
          enA: "I list urgent customer and deadline tasks first, stay focused, and complete one step before starting another.",
          soA: "Hawsha degdegga ah iyo kuwa waqtigoodu dhaw yahay ayaan marka hore qoraa, hal tallaabo ayaan dhammaystiraa intaanan mid kale u gudbin.",
          starEn: "STAR tip: Show urgency + deadline focus and finishing step by step.",
          starSo: "Talo STAR: Muuji mudnaanta degdegga ah iyo dhammaystirka tallaabo-tallaabo."
        },
        {
          enQ: "4. What spreadsheet or reporting habit helps you work faster?",
          soQ: "4. Caado noocee ah oo dhanka jadwalka xogta ama warbixinta ah ayaa kaa caawisa inaad dhaqso u shaqayso?",
          enA: "Using structured columns, formulas, and clear labels saves time and reduces manual calculation errors.",
          soA: "Isticmaalka tiirar nidaamsan, formulas, iyo magacyo cadcad waxay badbaadiyaan waqti waxayna yaraynayaan khaladka xisaabta.",
          starEn: "STAR tip: Highlight structure, formulas, and fewer manual mistakes.",
          starSo: "Talo STAR: Iftiimi nidaamka tiirarka, formulas-ka, iyo yaraynta khaladka gacanta."
        }
      ],
      [
        {
          enQ: "1. What is the difference between revenue and profit?",
          soQ: "1. Waa maxay farqiga u dhexeeya dakhliga guud (revenue) iyo faa'iidada (profit)?",
          enA: "Revenue is the total money brought in from sales or services, while profit is what remains after deducting expenses.",
          soA: "Revenue waa wadarta lacagta ka soo xaroota iibka ama adeegga, halka profit uu yahay waxa haraya markii kharashaadka laga jaro.",
          starEn: "STAR tip: Contrast total incoming money (revenue) with what remains after costs (profit).",
          starSo: "Talo STAR: Kala saar lacagta guud ee soo gasha (revenue) iyo waxa haraya kharashka kadib (profit)."
        },
        {
          enQ: "2. How do you avoid mixing up personal and business records?",
          soQ: "2. Sidee uga fogaataa in la isku qaso xisaabaha gaarka ah iyo kuwa ganacsiga?",
          enA: "I keep separate entries, clear dates and descriptions, and never mix cash or receipts without recording them properly.",
          soA: "Waxaan u kala soocaa si gaar ah, taariikh iyo sharraxaad cad ayaan qoraa, lacagna lama qaso iyadoo aan la diiwaangelin.",
          starEn: "STAR tip: Show strict separation, clear dates/notes, and proper logging.",
          starSo: "Talo STAR: Muuji kala-soocid cad, taariikh/faahfaahin sax ah, iyo diiwaangelin toosan."
        },
        {
          enQ: "3. How do you explain a fee or policy to a customer politely?",
          soQ: "3. Sidee ugu sharraxdaa macmiil si xushmad leh khidmad ama xeer jira?",
          enA: "I state the rule clearly and calmly, explain why it applies, and offer helpful options within policy.",
          soA: "Xeerka si cad oo degan ayaan u sheegaa, sababta uu u shaqaynayo waan sharraxaa, waxaana tusaa xalalka oggol.",
          starEn: "STAR tip: Be polite, state the reason clearly, and offer allowed options.",
          starSo: "Talo STAR: Xushmad muuji, sababta si cad u sheeg, oo soo bandhig xalalka oggol."
        },
        {
          enQ: "4. Describe a time you noticed a small error before it grew.",
          soQ: "4. Ka sheeg markii aad ogaatay khalad yar ka hor inta uusan weynaan.",
          enA: "Checking totals carefully helped me spot a mismatch early, fix it right away, and keep the record accurate.",
          soA: "Hubinta isugaynta waxay iga caawisay inaan goor hore arko farqiga, isla markiibana waan saxay si diiwaanku u saxnaado.",
          starEn: "STAR tip: Show early checking, quick correction, and accurate records.",
          starSo: "Talo STAR: Muuji hubinta hore, saxista degdegga ah, iyo ilaalinta diiwaanka saxda ah."
        }
      ],
      [
        {
          enQ: "1. Why are clear invoices and receipts important for a business?",
          soQ: "1. Maxay muhiim ugu yihiin biilasha (invoices) iyo risiidhada cadcad ganacsiga?",
          enA: "They provide proof of transactions, support accurate bookkeeping, and prevent disputes with customers or suppliers.",
          soA: "Waxay caddeyn u yihiin macaamilka, waxay caawiyaan xisaab-xidhka saxda ah, waxayna ka hortagaan muranka macaamiisha ama alaab-qaybiyayaasha.",
          starEn: "STAR tip: Connect clear records to proof, accurate books, and fewer disputes.",
          starSo: "Talo STAR: Ku xir diiwaanka cad caddeynta macaamilka, xisaab sax ah, iyo muran la'aan."
        },
        {
          enQ: "2. How do you stay organised when handling multiple customer requests?",
          soQ: "2. Sidee u nidaamsanaataa markaad wax ka qabanayso codsiyo badan oo macaamiisha ah?",
          enA: "I handle one request to completion, confirm details clearly, and keep notes so nothing is forgotten.",
          soA: "Hal codsi ayaan dhammaystiraa, faahfaahinta si cad ayaan u xaqiijiyaa, qoraalna waan dhigtaa si aan waxba loo illoobin.",
          starEn: "STAR tip: Emphasise finishing one item, confirming details, and keeping notes.",
          starSo: "Talo STAR: Xooji dhammaystirka hal codsi, xaqiijinta faahfaahinta, iyo qorista xusuusta."
        },
        {
          enQ: "3. How do you make sure a summary report is easy for managers to read?",
          soQ: "3. Sidee uga dhigtaa warbixin kooban mid ay maamulayaashu si fudud u akhrisan karaan?",
          enA: "I highlight key totals, use clean headings and short notes, and keep only relevant figures.",
          soA: "Waxa aan iftiimiyaa tirooyinka muhiimka ah, cinwaanno nadiif ah iyo qoraal gaaban ayaan adeegsadaa, xogta la xiriirta kaliya ayaan dhigaa.",
          starEn: "STAR tip: Keep summaries clean, focused on key totals, and easy to scan.",
          starSo: "Talo STAR: Ka dhig warbixinta mid nadiif ah, tirooyinka muhiimka ah muujinaysa, oo fudud."
        },
        {
          enQ: "4. What strength in {skills} will you bring to this role?",
          soQ: "4. Awood noocee ah oo {skills} ah ayaad ku soo kordhinaysaa shaqadan?",
          enA: "Careful attention to numbers, consistency in daily tasks, and helpful communication with colleagues and clients.",
          soA: "Taxadar badan oo tirooyinka ah, joogtayn shaqada maalinle ah, iyo wada-xiriir caawimaad leh oo lala yeesho asxaabta iyo macaamiisha.",
          starEn: "STAR tip: Tie {skills} to accuracy, reliability, and helpful teamwork.",
          starSo: "Talo STAR: Ku xir {skills} saxnaanta, isku-halaynta, iyo wada-shaqaynta caawimaadda leh."
        }
      ]
    ]
  }
};

const CUSTOM_SETS = [
  [
    {
      enQ: "1. Tell me about yourself and why you are applying for the {role} role.",
      soQ: "1. Isii wax kaa mid ah naftaada oo ii sheeg sababta aad u codsatay shaqada {role}.",
      enA: "I am motivated and reliable, with practical strengths in {skills}. I am excited to contribute to a {role} role and keep growing.",
      soA: "Waxaan ahay qof firfircoon oo la isku halayn karo, lehna xirfado la xiriira {skills}. Waxaan ku faraxsanahay inaan wax ku kordhiyo shaqada {role} oo aan sii barto.",
      starEn: "STAR tip: Give a short summary of your background, {skills}, and why {role} fits.",
      starSo: "Talo STAR: Bixi soo koobid gaaban oo khibraddaada ah, {skills}, iyo sababta ay {role} kuugu habboon tahay."
    },
    {
      enQ: "2. What skills or habits from your background help you succeed as a {role}?",
      soQ: "2. Xirfado ama caadooyin noocee ah oo khibraddaada ka mid ah ayaa kaa caawinaya inaad ku guulaysato {role}?",
      enA: "My experience with {skills} taught me discipline, clear communication, and steady performance every day.",
      soA: "Khibraddayda {skills} waxay i bartay anshax, wada-xiriir cad, iyo inaan maalin kasta si joogto ah u shaqeeyo.",
      starEn: "STAR tip: Link {skills} directly to daily habits required in {role}.",
      starSo: "Talo STAR: Si toos ah ugu xir {skills} caadooyinka maalinle ah ee {role} u baahan tahay."
    },
    {
      enQ: "3. How do you handle pressure, busy periods, or difficult situations at work?",
      soQ: "3. Sidee u maamushaa cadaadiska, waqtiyada mashquulka badan, ama xaaladaha adag ee shaqada?",
      enA: "I stay calm, focus on what needs to be done next, communicate clearly with my team, and solve issues step by step.",
      soA: "Si degan ayaan u joogaa, waxaan diiradda saaraa waxa xiga ee loo baahan yahay, kooxdana si cad ayaan ula xiriiraa.",
      starEn: "STAR tip: Show calm focus, clear communication, and step-by-step action.",
      starSo: "Talo STAR: Muuji deganaan, wada-xiriir cad, iyo tallaabo-tallaabo wax u xallin."
    },
    {
      enQ: "4. Describe a time you solved a problem or helped a team reach a goal.",
      soQ: "4. Ka sheeg markii aad xallisay dhibaato ama aad koox ka caawisay inay gaadho hadaf.",
      enA: "When a task needed extra effort, I took responsibility, used {skills}, and helped finish the work smoothly.",
      soA: "Markii hawl u baahatay dadaal dheeraad ah, mas'uuliyadda ayaan qaatay, waxaan adeegsaday {skills}, hawshiina si fiican ayay ku dhammaatay.",
      starEn: "STAR tip: State the situation briefly, your action with {skills}, and the positive outcome.",
      starSo: "Talo STAR: Si kooban u sheeg xaaladda, tallaabooyinkaaga {skills}, iyo natiijada wanaagsan."
    }
  ],
  [
    {
      enQ: "1. How do you maintain quality and attention to detail in a {role} position?",
      soQ: "1. Sidee u ilaalisaa tayada iyo taxadarka faahfaahinta markaad hayso shaqada {role}?",
      enA: "I follow clear steps, double-check my work before finishing, and learn quickly from feedback.",
      soA: "Waxaan raacaa tallaabooyin cad, shaqadayda ayaan dib u hubiyaa ka hor intaanan dhammayn, talooyinkana dhaqso ayaan uga faa'iidaystaa.",
      starEn: "STAR tip: Mention following steps, double-checking, and learning from feedback.",
      starSo: "Talo STAR: Xus raacista tallaabooyinka, dib-u-hubinta, iyo ka-faa'iidaysiga talooyinka."
    },
    {
      enQ: "2. How do you work with coworkers or customers from different backgrounds?",
      soQ: "2. Sidee ula shaqaysaa shaqaalaha kale ama macaamiisha ka kala yimid meelo kala duwan?",
      enA: "I treat everyone with respect, listen actively, and communicate clearly so everyone feels valued.",
      soA: "Qof walba si xushmad leh ayaan ula dhaqmaa, si fiican ayaan u dhegaystaa, si cadna waan ula hadlaa.",
      starEn: "STAR tip: Highlight respect, active listening, and clear communication.",
      starSo: "Talo STAR: Iftiimi xushmadda, dhegaysiga fiican, iyo hadalka cad."
    },
    {
      enQ: "3. What do you do when you are not sure how to complete a task?",
      soQ: "3. Maxaad samaysaa markii aadan hubin sida loo dhammaystiro hawl laguu diray?",
      enA: "I check available instructions first and ask for clear guidance early rather than guessing and making a mistake.",
      soA: "Marka hore waxaan hubiyaa tilmaamaha jira, kadibna goor hore ayaan waydiistaa sharraxaad halkii aan qiyaasi lahaa.",
      starEn: "STAR tip: Show initiative by checking resources and asking early before errors happen.",
      starSo: "Talo STAR: Muuji firfircooni adigoo hubinaya tilmaamaha oo goor hore waydiisanaya sharraxaad."
    },
    {
      enQ: "4. Where do you see yourself growing over the next year in this field?",
      soQ: "4. Sidee u aragtaa horumarkaaga sanadka soo socda ee qaybtan shaqada?",
      enA: "I aim to build stronger expertise in {skills}, take on more responsibility, and become a dependable team member.",
      soA: "Waxaan hiigsanayaa inaan xirfad dheeraad ah ka yeesho {skills}, mas'uuliyad badanna qaato, oo aan noqdo xubin la isku halayn karo.",
      starEn: "STAR tip: Pair skill growth in {skills} with becoming more dependable.",
      starSo: "Talo STAR: Ku xir horumarinta xirfadda {skills} inaad noqoto qof la isku halayn karo."
    }
  ],
  [
    {
      enQ: "1. How do you prepare at the start of a shift or workday for {role}?",
      soQ: "1. Sidee ugu diyaargarowdaa bilowga shaqada ama maalinta markaad qabanayso {role}?",
      enA: "I check priorities, prepare the tools or workspace I need, and review any urgent tasks or updates.",
      soA: "Waxaan hubiyaa mudnaanta, waxaan diyaariyaa qalabka ama goobta shaqada, waxaana eegaa hawlaha degdegga ah.",
      starEn: "STAR tip: Show readiness by checking priorities, tools, and urgent tasks first.",
      starSo: "Talo STAR: Muuji diyaargarow adigoo marka hore hubinaya mudnaanta, qalabka, iyo hawlaha degdegga ah."
    },
    {
      enQ: "2. How do you respond when a plan changes suddenly?",
      soQ: "2. Sidee uga falcelisaa markii qorshuhu si lama filaan ah isu beddelo?",
      enA: "I adapt calmly, ask what the new priority is, and adjust my steps without losing focus.",
      soA: "Si degan ayaan ula qabsadaa, waxaan waydiiyaa waxa cusub ee mudnaanta leh, tallaabooyinkana waan waafajiyaa.",
      starEn: "STAR tip: Highlight adaptability, confirming new priorities, and staying steady.",
      starSo: "Talo STAR: Iftiimi la-qabsiga, xaqiijinta mudnaanta cusub, iyo joogtaynta diiradda."
    },
    {
      enQ: "3. What makes a good teammate in a {role} environment?",
      soQ: "3. Maxaa ka dhiga qof wanaagsan oo kooxda la shaqeeya jawiga {role}?",
      enA: "Being reliable, sharing clear information, supporting others when busy, and owning mistakes honestly.",
      soA: "In la isku halayn karo, war cad la wadaago, la caawiyo kuwa mashquulsan, oo khaladka si daacad ah loo qaato.",
      starEn: "STAR tip: Focus on reliability, clear sharing, helping others, and honesty.",
      starSo: "Talo STAR: Diiradda saar isku-halaynta, wadaagista war cad, caawinta dadka, iyo daacadnimada."
    },
    {
      enQ: "4. How do you keep learning when working on {skills}?",
      soQ: "4. Sidee u sii waddaa barashada markaad ka shaqaynayso {skills}?",
      enA: "I practise regularly, ask for tips from experienced people, and apply lessons to real tasks.",
      soA: "Si joogto ah ayaan u tababartaa, khibrad-layaasha ayaan talo waydiiyaa, waana ku dabaqaa hawlaha dhabta ah.",
      starEn: "STAR tip: Show ongoing practice, seeking advice, and applying it on real work.",
      starSo: "Talo STAR: Muuji tababar joogto ah, talo-weydiin, iyo ku-dabaqidda shaqada dhabta ah."
    }
  ],
  [
    {
      enQ: "1. How do you measure whether you did a good job on a task?",
      soQ: "1. Sidee ku cabbirtaa inaad si fiican u qabatay hawl laguu dhiibay?",
      enA: "I check that it meets instructions, is accurate and on time, and satisfies the person or customer expecting it.",
      soA: "Waxaan hubiyaa inay waafaqsan tahay tilmaamaha, sax tahay oo waqtigeedii ku dhammaatay, qofkiina ku qancay.",
      starEn: "STAR tip: Mention meeting instructions, accuracy, timeliness, and satisfaction.",
      starSo: "Talo STAR: Xus raacista tilmaamaha, saxnaanta, waqtiga, iyo qanacsanaanta qofka."
    },
    {
      enQ: "2. How do you handle repetitive daily tasks without losing care?",
      soQ: "2. Sidee u maamushaa hawlo maalinle ah oo soo noqnoqda adigoon lumin taxadarka?",
      enA: "I use a simple checklist and steady pace so every item still gets proper attention.",
      soA: "Liis hubin fudud iyo xawaare deggan ayaan adeegsadaa si shay walba uu u helo taxadarka uu u baahan yahay.",
      starEn: "STAR tip: Show how a checklist and steady pace keep quality high.",
      starSo: "Talo STAR: Muuji sida liis hubin ah iyo xawaare deggan ay u ilaaliyaan tayada."
    },
    {
      enQ: "3. Tell me about a goal you worked hard to achieve.",
      soQ: "3. Ka sheeg hadaf aad si adag ugu shaqaysay si aad u gaadho.",
      enA: "I set a clear target, broke it into weekly steps, and stayed consistent until I finished.",
      soA: "Hadaf cad ayaan dejistay, tallaabooyin toddobaadle ah ayaan u qaybiyay, waana ku adkaystay ilaa aan gaadhay.",
      starEn: "STAR tip: State the goal, your weekly steps, and your consistent follow-through.",
      starSo: "Talo STAR: Sheeg hadafka, tallaabooyinka toddobaadlaha ah, iyo joogtayntaada ilaa dhammaadka."
    },
    {
      enQ: "4. Why should we choose you for this {role} position?",
      soQ: "4. Maxay tahay sababta ay tahay in lagaa doorto booskan {role}?",
      enA: "Because I bring strong work ethic, {skills}, and genuine readiness to learn and deliver results.",
      soA: "Sababtoo ah waxaan leeyahay dadaal shaqo oo xooggan, {skills}, iyo diyaar-garow dhab ah oo wax-qabad leh.",
      starEn: "STAR tip: End with a clear, confident value summary tied to {role} and {skills}.",
      starSo: "Talo STAR: Ku soo xir qiimahaaga cad oo ku xiran {role} iyo {skills}."
    }
  ]
];

const DEFAULT_EMPLOYER_QUESTIONS = [
  {
    en: "What are the main priorities for someone in this {role} role in the first 90 days?",
    so: "Waa maxay mudnaanta ugu weyn ee qofka haya shaqadan {role} 90-ka maalmood ee ugu horreeya?"
  },
  {
    en: "How does the team collaborate and share feedback day to day?",
    so: "Sidee ayay kooxdu u wada shaqaysaa oo u wadaagtaa talooyinka maalin kasta?"
  },
  {
    en: "What do you enjoy most about working with this team or organisation?",
    so: "Maxaad ugu jeceshahay la-shaqaynta kooxdan ama ururkan?"
  }
];

const SAMPLES = {
  it: { role: "it", cv: "IT student experienced with Windows, Linux, Cisco Packet Tracer, networking basics, and 2 months help desk internship supporting 25 users." },
  dev: { role: "dev", cv: "Junior developer building websites with HTML, CSS, JavaScript, and GitHub. Created 3 responsive projects and practiced debugging." },
  fin: { role: "fin", cv: "Business graduate skilled in Excel, basic accounting, customer service, and cash handling with 6 months shop experience." }
};

const CHECKLIST = [
  ["Research the organisation", "Baadh ururka iyo waxa uu qabto"],
  ["Prepare STAR examples", "Diyaari tusaalooyin STAR ah"],
  ["Arrive 15 minutes early", "15 daqiiqo ka hor gaadh goobta"],
  ["Prepare questions for the interviewer", "Diyaari su'aalo aad weydiiso wareystaha"]
];

const PITCH_UI = {
  formTitle: { en: "Build Your Elevator Pitch", so: "Samee Elevator Pitch-kaaga" },
  nameLabel: { en: "Your Name", so: "Magacaaga" },
  roleLabel: { en: "Your Role / Profession", so: "Xirfaddaada / Shaqadaada" },
  skillsLabel: { en: "Key Skills & Experience", so: "Xirfadaha & Khibradda Ugu Muhiimsan" },
  companyLabel: { en: "Target Company / Team", so: "Shirkadda / Kooxda Aad La Hadlayso" },
  generateBtn: { en: "Generate Elevator Pitch", so: "Soo Saar Elevator Pitch" },
  syncBtn: { en: "Use Role & Skills From CV Tab", so: "Ka Qaado Xogta Bogga CV-ga" },
  guideTitle: { en: "Why Elevator Pitch Matters Inside an Elevator (30–60 sec)", so: "Maxaa Looga Faa'iidaystaa Elevator Pitch Dhexda Wiishka (30–60 ilbiriqsi)" },
  guideLead: {
    en: "When you meet a manager, founder, or recruiter in an elevator, you have less than a minute to introduce who you are, how your skills help, and ask to stay in touch.",
    so: "Markaad qof maamule, aasaase, ama shaqaalayn ah kula kulanto wiishka (elevator), waxaad haysataa wax ka yar hal daqiiqo oo aad isku bartaan, xirfaddaada ku sharraxdo, oo aad codsato xiriir dambe."
  },
  steps: [
    { en: "1. Greeting & Who You Are: State your name and main role clearly.", so: "1. Salaan & Cidda Aad Tahay: Si cad u sheeg magacaaga iyo xirfaddaada." },
    { en: "2. Experience & Strength: Share your key skill, tool, or practical experience.", so: "2. Khibradda & Awooddaada: Sheeg xirfaddaada muhiimka ah, aaladda aad taqaanno, ama khibraddaada." },
    { en: "3. Value for Them: Connect what you do to helping their business, team, or customers.", so: "3. Faa'iidada Aad U Kordhinayso: Ku xir xirfaddaada sida aad shirkadda ama kooxda uga caawin karto." },
    { en: "4. Clear Next Step / Ask: End with a polite ask to share your CV or have a quick chat.", so: "4. Codsi Fudud / Tallaabada Xigta: Ku soo xir codsi xushmad leh sida inaad CV-ga dirto ama 5 daqiiqo wada hadashaan." }
  ],
  mainPitchTitle: { en: "Main Elevator Pitch (30–60 sec)", so: "Elevator Pitch-ka Guud (30–60 ilbiriqsi)" },
  promptsTitle: { en: "4 Clear Pitch Boxes (One Box at a Time — Spacious View)", so: "4 Sanduuq Oo Cadcad (Mid Walba Wuu Waasac Yahay)" },
  copyPitch: { en: "Copy Pitch", so: "Koobiye Pitch-ka" },
  copyAllPitch: { en: "Copy Full Pitch & 4 Boxes", so: "Koobiye Pitch-ka & 4-ta Sanduuq" }
};

// Illustration of two people inside an elevator where one pitches value to the other
const ELEVATOR_SCENE_SVG = `
<svg class="elevator-svg" viewBox="0 0 320 220" role="img" aria-label="Person pitching inside an elevator to another person">
  <rect x="0" y="0" width="320" height="220" rx="14" fill="#eef4fc"/>
  <rect x="44" y="20" width="232" height="172" rx="10" fill="#dbeafe" stroke="#1b5fc4" stroke-width="2.5"/>
  <rect x="56" y="32" width="208" height="148" rx="6" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>
  <rect x="122" y="8" width="76" height="20" rx="6" fill="#0f3d85"/>
  <text x="160" y="22" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">FLOOR 5 ▲</text>
  <circle cx="106" cy="96" r="13" fill="#1b5fc4"/>
  <path d="M84 156c0-15 10-25 22-25s22 10 22 25v22H84v-22z" fill="#1b5fc4"/>
  <path d="M126 136l22-10" stroke="#1b5fc4" stroke-width="4" stroke-linecap="round"/>
  <rect x="132" y="44" width="122" height="40" rx="10" fill="#1b5fc4"/>
  <polygon points="138,84 148,84 134,94" fill="#1b5fc4"/>
  <line x1="142" y1="57" x2="238" y2="57" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
  <line x1="142" y1="68" x2="216" y2="68" stroke="#bfdbfe" stroke-width="3" stroke-linecap="round"/>
  <circle cx="218" cy="102" r="13" fill="#0f3d85"/>
  <path d="M196 158c0-14 10-24 22-24s22 10 22 24v20h-44v-20z" fill="#0f3d85"/>
  <circle cx="164" cy="118" r="9" fill="#e4eefc" stroke="#1b5fc4" stroke-width="2"/>
  <text x="164" y="122" text-anchor="middle" fill="#1b5fc4" font-size="11" font-weight="800">★</text>
  <line x1="56" y1="178" x2="264" y2="178" stroke="#1b5fc4" stroke-width="2.5"/>
</svg>
`;

let currentLang = "both";
let currentTab = "coach";
let pitchPageOpen = true;
let setIndex = 0;
let wizardStep = 1;
let selectedGoal = "Improve my interview skills overall";
let lastScore = null;
let currentChallenge = "";

// ---------------------------------------------------------------------------
// Persistence now lives in the backend (Turso). Nothing is stored in the browser:
// `appState` is only an in-memory mirror of what the server returned.
// ---------------------------------------------------------------------------
const DEFAULT_STATE = () => ({
  signedIn: false,
  checked: [],
  name: "",
  email: "",
  goal: "Improve my interview skills overall",
  interviewType: "Standard Interview",
  timeline: "Interview in 2–4 weeks",
  role: "it",
  lang: "both",
  bilingual: true,
  saveProgress: true,
  wizardCompleted: false
});
let appState = DEFAULT_STATE();

async function api(method, path, body) {
  const res = await fetch(path, {
    method,
    credentials: "same-origin",
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined
  });
  let data = null;
  try { data = await res.json(); } catch { /* empty body */ }
  if (!res.ok) {
    const err = new Error((data && data.error) || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

// Saves are queued so they reach the server in the order the user made them.
let saveQueue = Promise.resolve();
function enqueueSave(fn) {
  saveQueue = saveQueue.then(fn).catch(showSaveError);
  return saveQueue;
}

function showSaveError(err) {
  console.error("Save failed:", err);
  if (err && err.status === 401) { // session expired
    appState.signedIn = false;
    $("appSection").classList.add("hidden");
    $("authSection").classList.remove("hidden");
    $("authMsg").textContent = "Fadlan mar kale gal. Session-kaagii wuu dhammaaday.";
    $("authMsg").className = "msg err";
    return;
  }
  let toast = $("saveErrorToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "saveErrorToast";
    toast.className = "msg err";
    toast.style.cssText = "position:fixed;bottom:16px;right:16px;z-index:9999;background:#fff;padding:10px 14px;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.2)";
    document.body.appendChild(toast);
  }
  toast.textContent = "Lama kaydin karin · Could not save. Check your connection.";
  toast.style.display = "block";
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { toast.style.display = "none"; }, 4000);
}

function loadSavedState() {
  return appState;
}

const PROFILE_KEYS = ["name", "goal", "interviewType", "timeline", "role", "lang", "bilingual", "saveProgress", "wizardCompleted"];

// Same contract as before: update state, persist unless "Save my progress" is off.
// `force` is used once, on wizard completion, so the "save" choice itself is stored.
function saveStatePatch(patch, { force = false } = {}) {
  Object.assign(appState, patch);
  if (!appState.signedIn) return;
  const saveToggle = $("wizSaveToggle");
  if (!force && saveToggle && !saveToggle.checked) return;

  const profilePatch = {};
  PROFILE_KEYS.forEach((k) => { if (k in patch) profilePatch[k] = patch[k]; });
  if (Object.keys(profilePatch).length) enqueueSave(() => api("PUT", "/api/profile", profilePatch));
  if (patch.checked) enqueueSave(() => api("PUT", "/api/checklist", { total: CHECKLIST.length, checked: patch.checked }));
}

function saveCvReport(cvText, score) {
  const saveToggle = $("wizSaveToggle");
  if (!appState.signedIn || (saveToggle && !saveToggle.checked)) return;
  const role = $("roleSelect").value;
  enqueueSave(() => api("POST", "/api/cv", {
    role,
    customRole: role === "custom" ? $("customRoleInput").value.trim() : "",
    cvText,
    score
  }));
}

// Fill the UI from a server bundle { user, profile, checklist, latestReport }
function hydrate(b) {
  const p = b.profile || {};
  const d = DEFAULT_STATE();
  appState = {
    signedIn: true,
    name: b.user.name,
    email: b.user.email,
    goal: p.goal || d.goal,
    interviewType: p.interviewType || d.interviewType,
    timeline: p.timeline || d.timeline,
    role: p.role || d.role,
    lang: p.lang || d.lang,
    bilingual: p.bilingual !== false,
    saveProgress: p.saveProgress !== false,
    wizardCompleted: !!p.wizardCompleted,
    checked: b.checklist || []
  };

  $("studentName").value = appState.name;
  $("studentEmail").value = appState.email;

  selectedGoal = appState.goal;
  document.querySelectorAll(".goal-card").forEach((c) => {
    c.classList.toggle("selected", c.dataset.goal === selectedGoal);
  });
  $("wizInterviewType").value = appState.interviewType;
  $("wizTimeline").value = appState.timeline;
  $("wizBilingualToggle").checked = appState.bilingual;
  $("wizSaveToggle").checked = appState.saveProgress;

  currentLang = appState.lang;
  $("langSelect").value = currentLang;

  const rep = b.latestReport;
  const role = rep ? rep.role : appState.role;
  $("roleSelect").value = role;
  $("wizRoleSelect").value = role;
  $("customRoleBox").classList.toggle("hidden", role !== "custom");
  $("customRoleInput").value = rep ? rep.customRole : "";
  $("cvInput").value = rep ? rep.cvText : "";
  setIndex = 0;
  lastScore = null;

  renderChecklist();
  if (rep) analyzeCV(); // re-renders the saved report; does not save again
  else updateKpis();
}

function showApp() {
  $("authSection").classList.add("hidden");
  $("appSection").classList.remove("hidden");
  if (appState.wizardCompleted) enterDashboard();
  else openWizard();
}

function resetClientState() {
  appState = DEFAULT_STATE();
  currentChallenge = "";
  lastScore = null;
  setIndex = 0;
  selectedGoal = appState.goal;
  ["studentName", "studentEmail", "cvInput", "customRoleInput", "otpInput",
   "pitchNameInput", "pitchRoleInput", "pitchSkillsInput", "pitchCompanyInput"].forEach((id) => {
    if ($(id)) $(id).value = "";
  });
  $("reportCard").innerHTML = "<p>Halkan waxaa ka soo bixi doonta natiijada CV-ga iyo 4 su'aalood oo wareysi ah.</p>";
  renderChecklist();
}

function setWizardStep(stepNum) {
  wizardStep = stepNum;
  [1, 2, 3, 4].forEach((n) => {
    $(`wizStep${n}`).classList.toggle("hidden", n !== stepNum);
    const ind = document.querySelector(`[data-step-indicator="${n}"]`);
    ind.classList.toggle("active", n === stepNum);
    ind.classList.toggle("done", n < stepNum);
  });
}

function openWizard() {
  $("wizardSection").classList.remove("hidden");
  $("dashboardShell").classList.add("hidden");
  const fullName = $("studentName").value.trim() || loadSavedState().name || "Salma Ahmed";
  const parts = fullName.split(/\s+/);
  $("wizFirstName").value = parts[0] || "Salma";
  $("wizLastName").value = parts.slice(1).join(" ") || "Ahmed";
  setWizardStep(1);
}

function enterDashboard() {
  $("wizardSection").classList.add("hidden");
  $("dashboardShell").classList.remove("hidden");
  updateDashboardHeaderSummary();
  switchTab("coach");
}

function updateDashboardHeaderSummary() {
  const fullName = $("studentName").value.trim() || loadSavedState().name || "Salma Ahmed";
  const parts = fullName.trim().split(/\s+/);
  const initials = ((parts[0]?.[0] || "S") + (parts[1]?.[0] || parts[0]?.[1] || "A")).toUpperCase();
  const intType = $("wizInterviewType").value || "Standard Interview";
  const timeline = $("wizTimeline").value || "Interview in 2–4 weeks";

  $("avatarInitials").textContent = initials;
  $("welcomeText").textContent = fullName;
  $("profileMetaText").textContent = `${intType} · ${timeline}`;
  $("sidebarGoalTitle").textContent = selectedGoal;
  $("sidebarTimelineSub").textContent = timeline;
  $("statInterviewType").textContent = intType.split(" ")[0];
  $("statLangMode").textContent = currentLang === "both" ? "Bilingual" : currentLang === "en" ? "English" : "Somali";
  updateKpis();
}

function updateKpis() {
  const sel = $("roleSelect").value;
  const roleLabel = sel === "custom" ? ($("customRoleInput").value.trim() || "Custom Role") : DATA[sel].title;
  const totalSets = sel === "custom" ? CUSTOM_SETS.length : DATA[sel].sets.length;
  const safeIdx = ((setIndex % totalSets) + totalSets) % totalSets;
  const totalChecks = document.querySelectorAll(".ck-input").length || 4;
  const doneChecks = document.querySelectorAll(".ck-input:checked").length || 0;

  $("kpiScoreVal").textContent = lastScore !== null ? `${lastScore} / 100` : "-- / 100";
  $("kpiRoleVal").textContent = roleLabel;
  $("kpiSetVal").textContent = `Set ${safeIdx + 1} / ${totalSets}`;
  $("kpiCheckVal").textContent = `${doneChecks} / ${totalChecks}`;
  $("statChecklistMini").textContent = `${doneChecks} / ${totalChecks}`;
}

function t(obj) {
  if (currentLang === "en") return obj.en;
  if (currentLang === "so") return obj.so;
  return `${obj.en} · ${obj.so}`;
}

function formatLang(en, so) {
  if (currentLang === "en") return `<div>${en}</div>`;
  if (currentLang === "so") return `<div>${so}</div>`;
  return `<div>${en}</div><div class="qa-so">${so}</div>`;
}

// Opens Elevator Pitch as its own clean page and hides dashboard overview bars
function switchTab(tabName) {
  currentTab = tabName;
  const isPitch = tabName === "pitch";
  if (isPitch) pitchPageOpen = true;

  $("coachPage").classList.toggle("hidden", isPitch);
  $("pitchPage").classList.toggle("hidden", !isPitch);

  document.querySelector(".top-bar")?.classList.toggle("hidden", isPitch);
  document.querySelector(".profile-banner")?.classList.toggle("hidden", isPitch);
  document.querySelector(".subtabs-bar")?.classList.toggle("hidden", isPitch);
  document.querySelector(".kpi-row")?.classList.toggle("hidden", isPitch);

  $("navDashBtn").classList.toggle("active", !isPitch);
  $("navPitchBtn").classList.toggle("active", isPitch);
  $("crumbCurrent").textContent = isPitch ? "Elevator Pitch" : "Dashboard";

  if (isPitch) {
    syncPitchDefaultsIfEmpty();
    renderPitchPage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function syncPitchDefaultsIfEmpty() {
  const fullName = $("studentName").value.trim() || loadSavedState().name || "Salma";
  if (!$("pitchNameInput").value.trim()) $("pitchNameInput").value = fullName.split(/\s+/)[0] || "Salma";
  if (!$("pitchRoleInput").value.trim()) {
    const sel = $("roleSelect").value;
    $("pitchRoleInput").value = sel === "custom"
      ? ($("customRoleInput").value.trim() || "Specialist")
      : (currentLang === "so" ? DATA[sel].soTitle : DATA[sel].title);
  }
  if (!$("pitchSkillsInput").value.trim()) {
    const cvVal = $("cvInput").value.trim();
    $("pitchSkillsInput").value = cvVal
      ? cvVal.slice(0, 140)
      : currentLang === "so"
        ? "xirfado farsamo, xallinta dhibaatooyinka, iyo wada-shaqayn kooxeed"
        : "practical skills, problem solving, and clear communication";
  }
  if (!$("pitchCompanyInput").value.trim()) {
    $("pitchCompanyInput").value = currentLang === "so" ? "shirkaddiinnu" : "your company";
  }
}

function syncFromCoachTab() {
  const fullName = $("studentName").value.trim() || loadSavedState().name || "Salma";
  const sel = $("roleSelect").value;
  $("pitchNameInput").value = fullName.split(/\s+/)[0] || "Salma";
  $("pitchRoleInput").value = sel === "custom"
    ? ($("customRoleInput").value.trim() || "Specialist")
    : (currentLang === "so" ? DATA[sel].soTitle : DATA[sel].title);
  const cvVal = $("cvInput").value.trim();
  if (cvVal) $("pitchSkillsInput").value = cvVal.slice(0, 160);
  renderPitchPage();
}

function buildPitchData() {
  const rawName = $("pitchNameInput").value.trim() || "Salma";
  const rawRole = $("pitchRoleInput").value.trim() || "Professional";
  const rawSkills = $("pitchSkillsInput").value.trim() || "problem solving and practical work";
  const rawCompany = $("pitchCompanyInput").value.trim() || "your company";

  const enPitch = `Hello, my name is ${rawName}. I work as a ${rawRole} with strengths in ${rawSkills}. I noticed ${rawCompany} is growing, and I would love to help improve efficiency and results. Could I share my CV with you or have a quick 5-minute chat?`;
  const soPitch = `Asc, magacaygu waa ${rawName}. Waxaan ahay ${rawRole} lehna khibrad iyo xirfado la xiriira ${rawSkills}. Waxaan arkay in ${rawCompany} ay hadda horumar waddo, waxaana jeclaan lahaa inaan idinka caawiyo kordhinta waxtarka iyo natiijooyinka. Ma heli karaa fursad aan kugu soo diro CV-gayga ama aan 5 daqiiqo ku kulanno?`;

  const angles = [
    {
      labelEn: "Box 1 · Quick Introduction",
      labelSo: "Sanduuqa 1aad · Is-barid Kooban",
      en: `Hi, I'm ${rawName}, a ${rawRole} focused on ${rawSkills}. I enjoy turning everyday challenges into clean, reliable work.`,
      so: `Salaan, magacaygu waa ${rawName}, waxaanan ahay ${rawRole} xoogga saara ${rawSkills}. Waxaan jecelahay inaan caqabadaha maalinle ah u beddelo shaqo nadiif ah oo la isku halayn karo.`
    },
    {
      labelEn: "Box 2 · Skill & Value",
      labelSo: "Sanduuqa 2aad · Xirfad & Faa'iido",
      en: `With my background in ${rawSkills}, I help teams work faster and avoid mistakes as a ${rawRole} for ${rawCompany}.`,
      so: `Anigoo adeegsanaya khibraddayda ${rawSkills}, waxaan ka caawiyaa kooxaha inay si dhaqso ah oo khalad la'aan ah u shaqeeyaan anigoo ah ${rawRole} u shaqeeya ${rawCompany}.`
    },
    {
      labelEn: "Box 3 · Problem Solving",
      labelSo: "Sanduuqa 3aad · Xallinta Caqabadaha",
      en: `When ${rawCompany} faces busy days or tricky tasks in ${rawRole}, I stay calm, apply ${rawSkills}, and deliver steady results.`,
      so: `Markii ${rawCompany} ay la kulanto maalmo mashquul ah ama hawlo adag oo ${rawRole} ah, si degan ayaan u shaqeeyaa, waxaan adeegsadaa ${rawSkills}, waxaana keenaa natiijo joogto ah.`
    },
    {
      labelEn: "Box 4 · Next Step / Ask",
      labelSo: "Sanduuqa 4aad · Codsi Kulanka / CV-ga",
      en: `Because I care about ${rawRole} quality and ${rawSkills}, I would love to send my CV or connect for 5 minutes this week.`,
      so: `Maadaama aan qiimeeyo tayada ${rawRole} iyo ${rawSkills}, waxaan jeclaan lahaa inaan kuu soo diro CV-gayga ama aan toddobaadkan 5 daqiiqo wada hadalno.`
    }
  ];

  return { rawName, rawRole, rawSkills, rawCompany, enPitch, soPitch, angles };
}

function renderPitchGuide() {
  const stepsHtml = PITCH_UI.steps
    .map((st) => `<div class="pitch-step">${formatLang(st.en, st.so)}</div>`)
    .join("");

  $("pitchGuideCard").innerHTML = `
    <div class="pitch-page-header">
      <div class="pitch-left-controls no-print">
        <button type="button" class="btn-ghost btn-small" id="togglePitchPageBtn">
          ${pitchPageOpen ? "✕ Xir Bogga · Close Page" : "↗ Fur Bogga · Open Page"}
        </button>
        <button type="button" class="btn-ghost btn-small" id="backToDashFromPitchBtn">← Dashboard</button>
      </div>
      <div>
        <h2 class="pitch-page-title">Elevator Pitch Page · Bogga Elevator Pitch</h2>
        <p class="pitch-page-sub">${t(PITCH_UI.guideLead)}</p>
      </div>
    </div>

    <div id="pitchCollapsibleBody" class="${pitchPageOpen ? "" : "hidden"}">
      <div class="elevator-hero-box">
        <div class="elevator-art-wrap">${ELEVATOR_SCENE_SVG}</div>
        <div>
          <h3>${t(PITCH_UI.guideTitle)}</h3>
          <div class="pitch-steps-grid">${stepsHtml}</div>
        </div>
      </div>
    </div>
  `;

  $("togglePitchPageBtn").onclick = () => {
    pitchPageOpen = !pitchPageOpen;
    renderPitchPage();
  };

  $("backToDashFromPitchBtn").onclick = () => switchTab("coach");
}

function renderPitchPage() {
  renderPitchGuide();

  const pitchPageEl = $("pitchPage");
  const gridEl = pitchPageEl.querySelector(".grid");
  gridEl.className = "pitch-workspace";
  gridEl.classList.toggle("hidden", !pitchPageOpen);

  $("pitchFormTitle").textContent = t(PITCH_UI.formTitle);
  $("pitchNameLabel").textContent = t(PITCH_UI.nameLabel);
  $("pitchRoleLabel").textContent = t(PITCH_UI.roleLabel);
  $("pitchSkillsLabel").textContent = t(PITCH_UI.skillsLabel);
  $("pitchCompanyLabel").textContent = t(PITCH_UI.companyLabel);
  $("generatePitchBtn").textContent = t(PITCH_UI.generateBtn);
  $("syncFromCoachBtn").textContent = t(PITCH_UI.syncBtn);

  const p = buildPitchData();
  const mainPitchHtml = formatLang(p.enPitch, p.soPitch);
  const mainCopyVal = currentLang === "en" ? p.enPitch : currentLang === "so" ? p.soPitch : `${p.enPitch}\n\n${p.soPitch}`;

  const boxesHtml = p.angles
    .map((ang) => {
      const angleCopy = currentLang === "en" ? ang.en : currentLang === "so" ? ang.so : `${ang.en}\n${ang.so}`;
      return `
        <div class="pitch-box-card">
          <div class="pitch-box-title">${t({ en: ang.labelEn, so: ang.labelSo })}</div>
          <div class="pitch-box-body">${formatLang(ang.en, ang.so)}</div>
          <div class="row no-print">
            <button type="button" class="btn-ghost btn-small copy-pitch-btn" data-copy="${angleCopy.replace(/"/g, "&quot;")}">${t(PITCH_UI.copyPitch)}</button>
          </div>
        </div>
      `;
    })
    .join("");

  const allBoxesText = p.angles
    .map((a) => `${t({ en: a.labelEn, so: a.labelSo })}\n${currentLang === "en" ? a.en : currentLang === "so" ? a.so : `${a.en}\n${a.so}`}`)
    .join("\n\n");
  const fullBundleText = `${t(PITCH_UI.mainPitchTitle)}\n${mainCopyVal}\n\n---\n\n${allBoxesText}`;

  $("pitchOutputCard").innerHTML = `
    <div class="q-head">
      <h3>${t(PITCH_UI.mainPitchTitle)}</h3>
      <span class="set-badge">${p.rawRole}</span>
    </div>

    <div class="pitch-box-card featured">
      <div class="pitch-box-body">${mainPitchHtml}</div>
      <div class="row no-print">
        <button type="button" class="btn-primary btn-small copy-pitch-btn" data-copy="${mainCopyVal.replace(/"/g, "&quot;")}">${t(PITCH_UI.copyPitch)}</button>
        <button type="button" class="btn-ghost btn-small" id="copyFullPitchBtn">${t(PITCH_UI.copyAllPitch)}</button>
      </div>
    </div>

    <hr>
    <h3>${t(PITCH_UI.promptsTitle)}</h3>
    <div class="pitch-boxes-stack">${boxesHtml}</div>
  `;

  document.querySelectorAll(".copy-pitch-btn").forEach((btn) => {
    btn.onclick = () => copyText(btn.dataset.copy, btn);
  });

  $("copyFullPitchBtn").onclick = () => copyText(fullBundleText, $("copyFullPitchBtn"));
}

// Wizard events
$("wizNext1").onclick = () => {
  const first = $("wizFirstName").value.trim() || "Salma";
  const last = $("wizLastName").value.trim();
  const full = `${first} ${last}`.trim();
  $("studentName").value = full;
  saveStatePatch({ name: full });
  setWizardStep(2);
};

document.querySelectorAll(".goal-card").forEach((card) => {
  card.onclick = () => {
    document.querySelectorAll(".goal-card").forEach((c) => c.classList.remove("selected"));
    card.classList.add("selected");
    selectedGoal = card.dataset.goal;
    saveStatePatch({ goal: selectedGoal });
  };
});

$("wizBack2").onclick = () => setWizardStep(1);
$("wizNext2").onclick = () => setWizardStep(3);
$("wizBack3").onclick = () => setWizardStep(2);
$("wizNext3").onclick = () => {
  $("roleSelect").value = $("wizRoleSelect").value;
  $("customRoleBox").classList.toggle("hidden", $("roleSelect").value !== "custom");
  saveStatePatch({
    role: $("wizRoleSelect").value,
    interviewType: $("wizInterviewType").value,
    timeline: $("wizTimeline").value
  });
  updateKpis();
  setWizardStep(4);
};
$("wizBack4").onclick = () => setWizardStep(3);

$("wizCompleteBtn").onclick = () => {
  if (!$("wizBilingualToggle").checked) {
    currentLang = "en";
    $("langSelect").value = "en";
  }
  saveStatePatch({
    wizardCompleted: true,
    bilingual: $("wizBilingualToggle").checked,
    saveProgress: $("wizSaveToggle").checked,
    lang: currentLang
  }, { force: true });
  enterDashboard();
};

$("reopenWizardBtn").onclick = () => openWizard();
$("editSetupQuickBtn").onclick = () => openWizard();
$("printReportBtn").onclick = () => window.print();

document.querySelectorAll(".subtab-btn").forEach((btn) => {
  btn.onclick = () => {
    const sub = btn.dataset.subtab;
    document.querySelectorAll(".subtab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    if (sub === "pitchTab") {
      switchTab("pitch");
    } else {
      switchTab("coach");
      if (sub === "star") {
        const starEl = document.querySelector(".qa-star");
        starEl?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };
});

$("footCoachLink").onclick = (e) => { e.preventDefault(); switchTab("coach"); $("coachPage").scrollIntoView({ behavior: "smooth" }); };
$("footPitchLink").onclick = (e) => { e.preventDefault(); switchTab("pitch"); $("pitchPage").scrollIntoView({ behavior: "smooth" }); };
$("footCheckLink").onclick = (e) => { e.preventDefault(); switchTab("coach"); $("checklistSection").scrollIntoView({ behavior: "smooth" }); };

$("themeBtn").onclick = () => document.body.classList.toggle("dark");
$("navDashBtn").onclick = () => switchTab("coach");
$("navPitchBtn").onclick = () => switchTab("pitch");
$("generatePitchBtn").onclick = () => renderPitchPage();
$("syncFromCoachBtn").onclick = () => syncFromCoachTab();

$("roleSelect").onchange = () => {
  const isCustom = $("roleSelect").value === "custom";
  $("customRoleBox").classList.toggle("hidden", !isCustom);
  setIndex = 0;
  saveStatePatch({ role: $("roleSelect").value });
  updateKpis();
};

$("langSelect").onchange = (e) => {
  currentLang = e.target.value;
  saveStatePatch({ lang: currentLang });
  updateDashboardHeaderSummary();
  if ($("cvInput").value.trim().split(/\s+/).filter(Boolean).length >= 5) analyzeCV();
  renderChecklist();
  if (currentTab === "pitch") renderPitchPage();
};

$("sendOtpBtn").onclick = async () => {
  const name = $("studentName").value.trim();
  const email = $("studentEmail").value.trim();
  if (name.length < 2 || !email.includes("@")) {
    $("authMsg").textContent = "Fadlan geli magac sax ah iyo iimayl.";
    $("authMsg").className = "msg err";
    return;
  }
  $("sendOtpBtn").disabled = true;
  try {
    const r = await api("POST", "/api/auth/request", { name, email });
    currentChallenge = r.challenge;
    $("demoCodeBox").textContent = r.demoCode || "";
    $("step1").classList.add("hidden");
    $("step2").classList.remove("hidden");
    $("authMsg").textContent = "Koodh tijaabo ah ayaa loo diray " + email;
    $("authMsg").className = "msg ok";
  } catch (err) {
    $("authMsg").textContent = err.status === 400
      ? "Fadlan geli magac sax ah iyo iimayl."
      : "Server-ka lama xiriiri karo. Fadlan mar kale isku day.";
    $("authMsg").className = "msg err";
  } finally {
    $("sendOtpBtn").disabled = false;
  }
};

$("verifyBtn").onclick = async () => {
  $("verifyBtn").disabled = true;
  try {
    const bundle = await api("POST", "/api/auth/verify", {
      name: $("studentName").value.trim(),
      email: $("studentEmail").value.trim(),
      code: $("otpInput").value.trim(),
      challenge: currentChallenge
    });
    hydrate(bundle);
    showApp();
  } catch (err) {
    $("authMsg").textContent = err.status === 400
      ? "Koodhku waa khaldan yahay. Mar kale isku day."
      : "Server-ka lama xiriiri karo. Fadlan mar kale isku day.";
    $("authMsg").className = "msg err";
  } finally {
    $("verifyBtn").disabled = false;
  }
};

$("logoutBtn").onclick = async () => {
  try { await saveQueue; await api("POST", "/api/auth/logout"); } catch (err) { console.error(err); }
  resetClientState();
  $("appSection").classList.add("hidden");
  $("authSection").classList.remove("hidden");
  $("step2").classList.add("hidden");
  $("step1").classList.remove("hidden");
  $("authMsg").textContent = "";
};

document.querySelectorAll(".chip").forEach((btn) => {
  btn.onclick = () => {
    const s = SAMPLES[btn.dataset.sample];
    $("roleSelect").value = s.role;
    $("customRoleBox").classList.add("hidden");
    $("cvInput").value = s.cv;
    setIndex = 0;
    analyzeCV({ persist: true });
  };
});

$("clearBtn").onclick = () => {
  $("cvInput").value = "";
  setIndex = 0;
  lastScore = null;
  updateKpis();
  $("reportCard").innerHTML = "<p>Halkan waxaa ka soo bixi doonta natiijada CV-ga iyo 4 su'aalood oo wareysi ah.</p>";
};

$("analyzeBtn").onclick = () => {
  setIndex = 0;
  analyzeCV({ persist: true });
};

function getRoleConfig(cvText) {
  const selected = $("roleSelect").value;
  if (selected === "custom") {
    const customName = $("customRoleInput").value.trim() || "Custom Role";
    const words = cvText
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 4 && !["with", "from", "that", "have", "this", "work", "team", "experience"].includes(w));
    const uniqueWords = [...new Set(words)].slice(0, 4);
    return {
      title: customName,
      keywords: uniqueWords.length ? uniqueWords : [customName.toLowerCase()],
      sets: CUSTOM_SETS,
      employerQuestions: DEFAULT_EMPLOYER_QUESTIONS.map((item) => ({
        en: item.en.replace(/\{role\}/g, customName),
        so: item.so.replace(/\{role\}/g, customName)
      })),
      isCustom: true
    };
  }
  return { ...DATA[selected], isCustom: false };
}

// persist: true only for a fresh analysis (button/sample), not set navigation or language switches
function analyzeCV({ persist = false } = {}) {
  const cvText = $("cvInput").value.trim();
  if (cvText.split(/\s+/).filter(Boolean).length < 5) {
    $("reportCard").innerHTML = `<p class="err">Fadlan qor ugu yaraan 5 erey oo ku saabsan CV-gaaga.</p>`;
    return;
  }

  const roleCfg = getRoleConfig(cvText);
  const lower = cvText.toLowerCase();
  const matched = roleCfg.keywords.filter((k) => lower.includes(k));
  const hasNumber = /\d/.test(cvText);

  let score = 38 + matched.length * 8 + (hasNumber ? 12 : 0) + Math.min(cvText.split(/\s+/).length, 20);
  score = Math.min(score, 98);
  lastScore = score;

  const skillsText = matched.length ? matched.slice(0, 3).join(", ") : roleCfg.title;
  const tipEn = matched.length
    ? `Good match for ${roleCfg.title} (${skillsText}). ${hasNumber ? "Numbers strengthen your CV." : "Add numbers or metrics."}`
    : `Add specific skills for ${roleCfg.title} and include numbers where possible.`;
  const tipSo = matched.length
    ? `Waxa ku jira xirfado la xiriira ${roleCfg.title} (${skillsText}). ${hasNumber ? "Tirooyinku way xoojiyaan CV-gaaga." : "Ku dar tirooyin sida tirada macaamiisha ama mashaariicda."}`
    : `Ku dar xirfado ku habboon ${roleCfg.title} iyo tirooyin muujinaya waxqabadkaaga.`;

  const totalSets = roleCfg.sets.length;
  const safeIdx = ((setIndex % totalSets) + totalSets) % totalSets;
  const currentQuestions = roleCfg.sets[safeIdx];

  const allCopyLines = [];

  const qaHtml = currentQuestions
    .map((q) => {
      const enQ = q.enQ.replace(/\{role\}/g, roleCfg.title);
      const soQ = q.soQ.replace(/\{role\}/g, roleCfg.title);
      const enAns = q.enA.replace(/\{skills\}/g, skillsText).replace(/\{role\}/g, roleCfg.title);
      const soAns = q.soA.replace(/\{skills\}/g, skillsText).replace(/\{role\}/g, roleCfg.title);
      const starEn = q.starEn.replace(/\{skills\}/g, skillsText).replace(/\{role\}/g, roleCfg.title);
      const starSo = q.starSo.replace(/\{skills\}/g, skillsText).replace(/\{role\}/g, roleCfg.title);

      allCopyLines.push(`${enQ}\n${soQ}\nAnswer (EN): ${enAns}\nJawaab (SO): ${soAns}\n${starEn}\n${starSo}`);

      return `
        <div class="qa-item">
          <div class="qa-q">${currentLang === "so" ? soQ : enQ}</div>
          ${currentLang === "both" ? `<div class="qa-so">${soQ}</div>` : ""}
          <div class="qa-ans">${formatLang(enAns, soAns)}</div>
          <div class="qa-star">${formatLang(starEn, starSo)}</div>
          <button type="button" class="btn-ghost btn-small copy-btn" data-copy="${(enAns + "\n" + soAns).replace(/"/g, "&quot;")}">Copy Answer</button>
        </div>
      `;
    })
    .join("");

  const askEmployerTitle = t({
    en: "Questions to Ask the Employer (End of Interview)",
    so: "Su'aalo Aad Weydiiso Loo-Shaqeeyaha (Dhammaadka Wareysiga)"
  });

  const employerHtml = roleCfg.employerQuestions
    .map((eq, i) => {
      const copyVal = currentLang === "en" ? eq.en : currentLang === "so" ? eq.so : `${eq.en}\n${eq.so}`;
      return `
        <div class="qa-item">
          <div class="qa-q">${i + 1}. ${currentLang === "so" ? eq.so : eq.en}</div>
          ${currentLang === "both" ? `<div class="qa-so">${eq.so}</div>` : ""}
          <button type="button" class="btn-ghost btn-small copy-btn" data-copy="${copyVal.replace(/"/g, "&quot;")}">Copy</button>
        </div>
      `;
    })
    .join("");

  const fullSetCopyText = `${roleCfg.title} — Readiness: ${score}/100\n\n${allCopyLines.join("\n\n---\n\n")}`;

  $("reportCard").innerHTML = `
    <div class="q-head">
      <h3>${roleCfg.title} — CV Readiness</h3>
    </div>
    <div class="score-box">
      <div class="score-num">${score}/100</div>
      <div>${formatLang(tipEn, tipSo)}</div>
    </div>
    <hr>
    <div class="q-head">
      <h3>Interview Questions (4)</h3>
      <span class="set-badge">Set ${safeIdx + 1} / ${totalSets}</span>
    </div>
    <div class="row no-print">
      <button type="button" class="btn-ghost btn-small" id="prevSetBtn" ${safeIdx === 0 ? "disabled" : ""}>← Kuwii Hore · Previous Set</button>
      <button type="button" class="btn-primary btn-small" id="nextSetBtn">Su'aalo Kale · New Set →</button>
      <button type="button" class="btn-ghost btn-small" id="copyAllBtn">📋 Copy All 4 Q&amp;A</button>
    </div>
    ${qaHtml}
    <hr>
    <h3>${askEmployerTitle}</h3>
    ${employerHtml}
  `;

  updateKpis();
  if (persist) saveCvReport(cvText, score);

  $("prevSetBtn").onclick = () => {
    if (setIndex > 0) {
      setIndex -= 1;
      analyzeCV();
    }
  };

  $("nextSetBtn").onclick = () => {
    setIndex += 1;
    analyzeCV();
  };

  $("copyAllBtn").onclick = () => copyText(fullSetCopyText, $("copyAllBtn"), "All 4 Copied ✓");

  document.querySelectorAll(".copy-btn").forEach((b) => {
    b.onclick = () => copyText(b.dataset.copy, b);
  });
}

function renderChecklist() {
  const saved = loadSavedState();
  const checkedSet = new Set(saved.checked || []);

  $("checklistBox").innerHTML = CHECKLIST.map(
    ([en, so], idx) => `
      <label class="check-item">
        <input type="checkbox" class="ck-input" data-idx="${idx}" ${checkedSet.has(idx) ? "checked" : ""}>
        <span>${currentLang === "so" ? so : currentLang === "en" ? en : `${en} · ${so}`}</span>
      </label>
    `
  ).join("");

  document.querySelectorAll(".ck-input").forEach((cb) => {
    cb.onchange = () => {
      const checkedIndices = [...document.querySelectorAll(".ck-input:checked")].map((x) => Number(x.dataset.idx));
      saveStatePatch({ checked: checkedIndices });
      updateProgress();
    };
  });
  updateProgress();
}

function updateProgress() {
  const total = document.querySelectorAll(".ck-input").length;
  const done = document.querySelectorAll(".ck-input:checked").length;
  $("checklistProgress").textContent = `Completed: ${done} / ${total}`;
  updateKpis();
}

renderChecklist();

// Restore an existing session (httpOnly cookie) from the server; otherwise stay on the sign-in screen.
(async function bootstrapSession() {
  try {
    hydrate(await api("GET", "/api/me"));
    showApp();
  } catch (err) {
    if (err.status !== 401) {
      $("authMsg").textContent = "Server-ka lama xiriiri karo. Fadlan mar kale isku day.";
      $("authMsg").className = "msg err";
    }
  }
})();
