import { Article, Battle, TimelineEvent, GlossaryItem } from '../types';

export const ARTICLES: Article[] = [
  {
    id: 'aksum-empire',
    slug: 'aksum-empire',
    title: 'The Kingdom of Aksum',
    subtitle: 'A Global Trade Powerhouse of the Ancient World',
    era: 'ancient',
    dateString: '100 BCE – 940 CE',
    readingTime: '6 min read',
    summary: 'Standing alongside Rome, Persia, and China, the Aksumite Empire controlled the Red Sea trade routes, minted its own currency, and erected the tallest single-stone stelae on earth.',
    mainImage: 'https://images.unsplash.com/photo-1547127796-06bb04e4b315?auto=format&fit=crop&q=80&w=1200', // Aksumite obelisk lookalike
    mainImageCredit: 'Lalibela & Aksum Heritage Registry',
    sections: [
      {
        id: 'aksum-sec-1',
        title: 'The Red Sea Trade Nexus',
        content: 'From its capital city in the Tigray highlands, Aksum commanded a vast commercial network that stretched from the Roman Empire to India. Through its main port city of Adulis, Aksum exported ivory, gold, emeralds, frankincense, and spices. In return, Roman glassware, Egyptian silk, and Indian iron flowed into the highlands. By the 3rd century CE, Mani—the Persian philosopher—declared Aksum one of the four greatest empires of the world, on par with Rome, Persia, and China.',
        pullQuote: {
          text: 'Aksum was the gatekeeper of the East, a kingdom of merchants and monumental builders whose coins were found as far as South China.',
          author: 'Dr. Tedros Kassaye, Historical Archeologist'
        }
      },
      {
        id: 'aksum-sec-2',
        title: 'The Obelisks of Giants',
        content: 'To honor their rulers, Aksumite architects designed and erected massive stone obelisks, known as stelae. Unlike Egyptian obelisks, which are smooth, Aksumite stelae are carved with exquisite detail to look like multi-story skyscrapers—complete with doors, windows, beams, and decorative locks. The Great Stele, which collapsed during or shortly after erection, stood at 33 meters tall and weighed over 500 tons, representing the largest single block of stone humanity ever attempted to quarry, carve, and stand upright.'
      },
      {
        id: 'aksum-sec-3',
        title: 'King Ezana and the Spiritual Pivot',
        content: 'In the mid-4th century CE, King Ezana ascended the throne. Tutored by Frumentius, a shipwrecked Syrian Christian scholar, Ezana converted to Christianity. In doing so, he made Aksum one of the earliest sovereign nations to adopt the faith, even pre-dating most of Europe. Ezana replaced the pagan sun-and-moon symbols on his silver and gold coins with the Christian cross, creating some of the earliest numismatic Christian artifacts in existence. Under his rule, the Ge\'ez script was fully vocalized, becoming the literary engine of Ethiopian liturgy.'
      }
    ],
    keyFigures: [
      {
        id: 'ezana',
        name: 'King Ezana',
        amharicName: 'ንጉሥ እዛና',
        role: 'Emperor of Aksum',
        lifetime: 'c. 320s – 360s CE',
        bio: 'The most famous monarch of Aksum who established Christianity as the state religion, expanded Aksum\'s borders into modern-day Yemen and Sudan, and pioneered vocalized Ge\'ez literature.',
        legacy: 'Recognized as a Saint by the Ethiopian Orthodox Tewahedo Church for his spiritual reforms.'
      },
      {
        id: 'frumentius',
        name: 'Frumentius (Abba Selama)',
        amharicName: 'አባ ሰላማ ከሣቴ ብርሃን',
        role: 'First Bishop of Aksum',
        lifetime: 'c. 300 – 383 CE',
        bio: 'A Syrian Greek philosopher shipwrecked on the Red Sea coast who became the royal tutor to young Ezana. He traveled to Alexandria, where he was consecrated as Bishop by St. Athanasius, returning to illuminate Aksum with Christian teachings.',
        legacy: 'Revered as the "Revealer of Light" (Kesate Birhan) for introducing literary and religious reforms.'
      }
    ],
    legacy: 'The legacy of Aksum survives in the Ge\'ez language and script, the liturgical calendar, the monumental stone-carving traditions, and the sacred storage of the Ark of the Covenant, which tradition holds resides in the Chapel of the Tablet next to the Church of Our Lady Mary of Zion in Aksum.',
    didYouKnow: [
      'Aksum was the first sub-Saharan African empire to mint its own gold, silver, and bronze coinage.',
      'The Aksumites developed a sophisticated water-management system with large reservoirs, such as the Mai Shum (Queen of Sheba\'s bath), which is still used during Timkat (Epiphany) celebrations today.',
      'Unlike Roman monuments which were constructed by slaves, Aksumite monuments show structural evidence of paid artisan labor.'
    ]
  },
  {
    id: 'yeha-temple',
    slug: 'yeha-temple',
    title: 'The Great Temple of Yeha',
    subtitle: 'Ethiopia\'s Oldest Standing Structure',
    era: 'ancient',
    dateString: 'c. 800 – 500 BCE',
    readingTime: '4 min read',
    summary: 'Predating Aksum by centuries, the colossal dry-stone Temple of Yeha stands as a testament to the early urban civilization and architectural mastery of the pre-Aksumite D\'mt kingdom.',
    mainImage: 'https://images.unsplash.com/photo-1566121318536-e04f028b3ffb?auto=format&fit=crop&q=80&w=1200', // Ruins lookalike
    mainImageCredit: 'D\'mt Archaeological Survey',
    sections: [
      {
        id: 'yeha-sec-1',
        title: 'A Marvel of Symmetrical Dry-Stone Masonry',
        content: 'Nestled in a dramatic valley of volcanic necks in central Tigray, the Great Temple of Yeha stands almost completely intact after more than 2,500 years. Built without a single drop of mortar or cement, the temple is constructed from massive, finely polished limestone blocks, some measuring up to three meters in length. These blocks fit together so snugly that even a knife-blade cannot slide between them. Its symmetrical towering walls rise 14 meters high, built on a double-stepped podium.',
        pullQuote: {
          text: 'Yeha is a silent, towering witness to the high-level bronze-age engineering and complex societal structures that flourished in the Ethiopian highlands centuries before the rise of Aksum.',
          author: 'Professor Alula Yohannes'
        }
      },
      {
        id: 'yeha-sec-2',
        title: 'The Legacy of the D\'mt Kingdom',
        content: 'Yeha served as the religious and administrative center of the Kingdom of D\'mt (Da\'amat). This enigmatic early civilization maintained close contacts with the South Arabian Sabaean kingdom across the Red Sea. Inscriptions found at Yeha, written in South Arabian Musnad (Sabaean script) alongside early proto-Ge\'ez letters, praise the god Almaqah. Bronze tools, sophisticated pottery, and elaborate ibex carvings found on the temple premises prove that Yeha was an advanced smelting and artisan hub.'
      }
    ],
    keyFigures: [
      {
        id: 'w\'rn-hyw',
        name: 'King W\'rn Hyw',
        role: 'Ruler of D\'mt',
        lifetime: 'c. 7th Century BCE',
        bio: 'One of the few recorded kings of the D\'mt polity mentioned in ancient stone inscriptions at Yeha, during whose reign the temple functioned as a major diplomatic and religious epicenter.',
        legacy: 'He fostered early intercontinental trade that joined the Horn of Africa with the Near East.'
      }
    ],
    legacy: 'The Temple of Yeha survived destruction across millennia in part because it was converted into a Christian church during the Aksumite era. Today, it stands adjacent to an ancient monastery founded by Abba Aftse, one of the legendary Nine Saints who arrived in Ethiopia in the 5th century.',
    didYouKnow: [
      'The limestone blocks used to build Yeha were sourced from quarries several kilometers away and transported across rugged volcanic cliffs without modern draft machinery.',
      'The ibex, a sacred wild mountain goat with long curved horns, is the dominant artistic motif carved on Yeha\'s sacrificial altars and friezes.'
    ]
  },
  {
    id: 'lalibela-churches',
    slug: 'lalibela-churches',
    title: 'Lalibela: The Rock-Hewn Jerusalem',
    subtitle: 'The Zagwe Dynasty\'s Monument to Faith and Stone',
    era: 'medieval',
    dateString: '1137 – 1270 CE',
    readingTime: '7 min read',
    summary: 'When Jerusalem fell to Saladin in 1187, King Lalibela set out to construct a "New Jerusalem" in the mountainous heart of Ethiopia—not by building upward, but by carving monolithic churches downward into solid volcanic basalt.',
    mainImage: 'https://images.unsplash.com/photo-1601574901248-ad528dec0d84?auto=format&fit=crop&q=80&w=1200', // Lalibela lookalike rock church
    mainImageCredit: 'UNESCO World Heritage Archive',
    sections: [
      {
        id: 'lali-sec-1',
        title: 'The Monolithic Concept',
        content: 'In the rugged mountains of Lasta, 11 medieval churches represent the absolute pinnacle of rock-cut architecture. Unlike typical rock caves which are hollowed out of cliffs, these churches are fully monolithic. Artisans first trenched deep into the pink volcanic tuff, isolating massive block pillars. From there, they carved inward, chiseling out magnificent colonnades, domes, arches, windows, bas-reliefs, and drainage systems. Everything—from the roof arches to the altar steps—is sculpted out of a single continuous piece of the earth\'s crust.',
        pullQuote: {
          text: 'I am weary of writing more of these churches, because it seems to me that I shall not be believed if I write more... for their beauty and perfection there is nothing like them in the world.',
          author: 'Father Francisco Álvares, Portuguese explorer, 1520'
        }
      },
      {
        id: 'lali-sec-2',
        title: 'Bete Giyorgis: The Crown Jewel',
        content: 'The most iconic of the structures is Bete Giyorgis (The Church of St. George). Carved in the shape of a perfect Greek cross, it sits inside a deep pit 12 meters deep. The roof is decorated with nested relief crosses that channel rainwater through beautifully engineered gargoyles. Its interior is hollowed out with absolute precision, housing a dome, an elevated sanctuary, and three-tiered stone windows that filter amber light into the solemn, quiet inner chambers.'
      },
      {
        id: 'lali-sec-3',
        title: 'The Angelic Covenant',
        content: 'Ethiopic hagiographies describe that King Lalibela, poisoned by his brother in a royal rivalry, was carried by angels to the heavens. There, God showed him the design of the celestial churches and commanded him to recreate them on earth. Upon his return, Lalibela gathered thousands of stonemasons. Local legend holds that while human laborers worked diligently during the day, legions of angels descended under the cover of night, double-speeding the excavation and carving of the stone.'
      }
    ],
    keyFigures: [
      {
        id: 'king-lalibela',
        name: 'Emperor Gebre Meskel Lalibela',
        amharicName: 'ቅዱስ ላሊበላ',
        role: 'Emperor of Ethiopia',
        lifetime: '1189 – 1229 CE',
        bio: 'The saint-emperor of the Zagwe Dynasty who dedicated his 40-year reign to constructing the monolithic church complex of Roha (later renamed Lalibela). He was a highly spiritual ruler who combined imperial power with ascetic humility.',
        legacy: 'Canonized as a saint, his tomb in Bete Golgotha remains one of the holiest pilgrimage sites in Africa.'
      },
      {
        id: 'empress-masqal-kibra',
        name: 'Empress Masqal Kibra',
        amharicName: 'መስቀል ክብራ',
        role: 'Empress Consort & Politician',
        lifetime: 'c. 12th – 13th Century CE',
        bio: 'The highly influential wife of King Lalibela who actively participated in state administration. She funded the excavation of several churches and famously intervened in church councils to appoint bishops.',
        legacy: 'Credited as a co-patron and administrative force behind the architectural Renaissance of the Zagwe era.'
      }
    ],
    legacy: 'Lalibela remains an active, breathing religious sanctuary rather than a dead museum. Every year during Ganna (Ethiopian Christmas) and Timkat, over 100,000 white-robed pilgrims converge on the rocky cliffs, singing ancient chants to the rhythmic beat of the kebero drum.',
    didYouKnow: [
      'The 11 churches are connected by an intricate, pitch-black labyrinth of underground tunnels, trenches, and footbridges designed to protect pilgrims and guard the sanctuary during medieval conflicts.',
      'A subterranean stream flowing through the site was redirected and renamed the "Jordan River," physically reinforcing the site\'s design as a domestic proxy for the Holy Land.',
      'The tools used to carve these monolithic feats were incredibly simple: primitive iron chisels, picks, and wooden wedges soaked in water to split rock layers.'
    ]
  },
  {
    id: 'gondar-castles',
    slug: 'gondar-castles',
    title: 'Gondar: The African Camelot',
    subtitle: 'The Imperial Fortress City of Fasil Ghebbi',
    era: 'medieval',
    dateString: '1636 – 1855 CE',
    readingTime: '5 min read',
    summary: 'Breaking with the centuries-old tradition of mobile royal tent camps, Emperor Fasilides established a permanent capital at Gondar, constructing a majestic stone castle district that blended Axumite, Portuguese, and Islamic architectural styles.',
    mainImage: 'https://images.unsplash.com/photo-1544085311-11a028465b03?auto=format&fit=crop&q=80&w=1200', // Castle turret lookalike
    mainImageCredit: 'Gondar Heritage Preservation Project',
    sections: [
      {
        id: 'gondar-sec-1',
        title: 'Fasil Ghebbi: The Royal Enclosure',
        content: 'For hundreds of years, Ethiopian emperors ruled from nomadic royal camps, packing up thousands of tents to move when firewood and resources depleted. In 1636, Emperor Fasilides ended this cycle by declaring Gondar his permanent capital. Inside a 900-meter-long stone wall, he and his successors erected a spectacular imperial compound known as Fasil Ghebbi. The crowning jewel is Fasilides\' Castle, a three-story stone fortress equipped with circular corner turrets, battlements, a flat roof deck, and soaring wooden balconies.',
        pullQuote: {
          text: 'Gondar\'s architecture was a cultural melting pot where local highland masonry met European Renaissance engineering and Indo-Islamic decorative arts.',
          author: 'Dr. Elizabeth Woldemariam'
        }
      },
      {
        id: 'gondar-sec-2',
        title: 'The Bathing Palace and Timkat Splendor',
        content: 'Just outside the main palace compound lies the Bathing Palace of Fasilides. It features a beautiful two-story pavilion sitting inside a large stone sunken pool, fed by a nearby river. Giant, ancient banyan tree roots now drape like skeletal fingers over the castle walls, locking the stones in place. Once a year, the pool is filled with water for the spectacular celebration of Timkat. Priests bless the waters, and hundreds of faithful dive into the cool pool to renew their baptismal vows in a joyful explosion of chants and splashes.'
      },
      {
        id: 'gondar-sec-3',
        title: 'The Ceiling of Cherubs',
        content: 'Gondar was also a center of fine arts, music, and painting. The nearby church of Debre Birhan Selassie (Trinity Mountain of Light) houses Ethiopia\'s most famous ecclesiastical paintings. Looking up at the wooden ceiling, visitors are greeted by 135 unique, wide-eyed hand-painted Ethiopian cherubs staring down from a sky-blue backdrop. The walls are covered in detailed murals depicting biblical stories, painted with vivid organic pigments made from ground soil, leaves, and egg-whites.'
      }
    ],
    keyFigures: [
      {
        id: 'fasilides',
        name: 'Emperor Fasilides',
        amharicName: 'ዓፄ ፋሲለደስ',
        role: 'Emperor of Ethiopia',
        lifetime: '1603 – 1667 CE',
        bio: 'The visionary monarch who consolidated imperial power, expelled the Jesuit missionaries after a bloody civil war, established Gondar as the permanent capital, and initiated the "Gondarine Period" of artistic and architectural renewal.',
        legacy: 'Pioneered dry-stone castle engineering and consolidated orthodox theology.'
      },
      {
        id: 'mentewab',
        name: 'Empress Mentewab',
        amharicName: 'እቴጌ ምንትዋብ',
        role: 'Empress Regent & Writer',
        lifetime: 'c. 1706 – 1773 CE',
        bio: 'A powerhouse empress who ruled as co-regent for her son and grandson. She built her own elaborate palace compound at Qusquam, commissioned magnificent illuminated manuscripts, and was a major patron of literature, painting, and philosophy.',
        legacy: 'Widely regarded as one of the most intellectually accomplished female rulers in pre-modern history.'
      }
    ],
    legacy: 'Gondar\'s ruins remain the premier architectural monument of the Solomonic restoration period, showcasing how Ethiopian rulers absorbed foreign technical influences while retaining an unmistakable highland identity.',
    didYouKnow: [
      'The cement used to bond Gondar\'s castles was a local secret formula called "chika-malka," made of lime, sand, volcanic ash, and fermented egg whites to create a waterproof bond.',
      'Gondar was home to the "Afe Negus" (Mouth of the King), a high-court system that evaluated legal arguments based on a rich codex of traditional law called the Fetha Negest.'
    ]
  },
  {
    id: 'tewodros-unification',
    slug: 'tewodros-unification',
    title: 'Tewodros II: The Architect of Modernity',
    subtitle: 'Breaking the Age of Princes and Unifying the Fractured Empire',
    era: 'modern',
    dateString: '1855 – 1868 CE',
    readingTime: '6 min read',
    summary: 'Born a humble provincial nobleman, Kassa Hailu rose to smash the decentralized rule of warring feudal lords, crowning himself Emperor Tewodros II and initiating the modern era of central state-building.',
    mainImage: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&q=80&w=1200', // Portrait oil-painting lookalike
    mainImageCredit: 'National Archives of Ethiopia',
    sections: [
      {
        id: 'tew-sec-1',
        title: 'Smasher of the Zemene Mesafint',
        content: 'For over 80 years, Ethiopia was trapped in the Zemene Mesafint (Age of Princes)—a dark era where weak puppet-emperors sat on the throne while powerful regional warlords fought bloody civil wars for control. Born in Qwara as Kassa Hailu, he started as a leader of a band of frontier warriors. Through sheer tactical genius and charisma, he systematically defeated every regional prince in battle. In 1855, having brought the country under a single authority, he refused to place a puppet on the throne; instead, he crowned himself Negusa Nagast (King of Kings), taking the throne name Tewodros II.',
        pullQuote: {
          text: 'I will make the spear into a plowshare, and unified under one law, my people shall flourish from coast to coast.',
          author: 'Emperor Tewodros II, Coronation Pledge'
        }
      },
      {
        id: 'tew-sec-2',
        title: 'The Great Cannon "Sebastopol"',
        content: 'Tewodros realized that to protect Ethiopia\'s independence from expanding Ottoman and European powers, he needed a modern, industrialized army. He founded a military-industrial complex at Gafat, gathering European missionary blacksmiths and forcing them to teach local apprentices how to cast modern artillery. Under his personal supervision, they cast "Sebastopol," a colossal 7-ton bronze cannon capable of firing massive mortar shells, a technological wonder that required hundreds of men to pull up the steep cliffs of Maqdala.'
      },
      {
        id: 'tew-sec-3',
        title: 'The Tragic Stand of Maqdala',
        content: 'Tewodros\' administrative reforms angered conservative clergy and regional chiefs, leading to domestic rebellions. Desperate to form a security alliance with Britain, he wrote a letter to Queen Victoria. The letter went unanswered, sitting in a diplomatic drawer for years. Insulted, Tewodros detained several British diplomats. In response, Britain launched a massive military expedition of 13,000 troops led by Sir Robert Napier. Retreating to his mountaintop fortress of Maqdala, Tewodros fought bravely. Outgunned and unwilling to surrender, Tewodros drew a pistol—gifted to him by Queen Victoria—and ended his own life.'
      }
    ],
    keyFigures: [
      {
        id: 'tewodros-ii',
        name: 'Emperor Tewodros II',
        amharicName: 'ዓፄ ቴዎድሮስ',
        role: 'Emperor of Ethiopia',
        lifetime: '1818 – 1868 CE',
        bio: 'Born Kassa Hailu, he unified a fractured empire, reformed the tax system, created the first standing national army, and died by his own hand rather than surrender to British captors.',
        legacy: 'Remembered as a tragic national hero and the ultimate symbol of Ethiopian unity and patriotic pride.'
      }
    ],
    legacy: 'Tewodros\' sacrifice at Maqdala sent a shockwave through Ethiopian history, establishing a precedent that the Emperor represents the physical sovereignty of the land. His death paved the way for subsequent modernizers, including Yohannes IV and Menelik II, to build upon his centralized framework.',
    didYouKnow: [
      'The British expedition looted thousands of precious crowns, crosses, and hand-written manuscripts from Maqdala, many of which remain in the British Museum and are still actively petitioned for return by Ethiopia.',
      'Tewodros was the first emperor to write royal decrees and administrative records in Amharic instead of Ge\'ez, making the operations of state accessible to ordinary citizens.'
    ]
  },
  {
    id: 'taytu-betul',
    slug: 'taytu-betul',
    title: 'Empress Taytu Betul: The Strategic Light',
    subtitle: 'The Diplomatic Force and Military Mastermind of the Adwa Victory',
    era: 'modern',
    dateString: '1889 – 1913 CE',
    readingTime: '5 min read',
    summary: 'An unyielding patriot, skilled diplomat, and brilliant military strategist, Empress Taytu Betul stood firm against Italian colonial deception and personally commanded troops on the frontlines of Adwa.',
    mainImage: 'https://images.unsplash.com/photo-1544924405-b1ea00d8d011?auto=format&fit=crop&q=80&w=1200', // Powerful woman portrait vibe
    mainImageCredit: 'Adwa National Archive',
    sections: [
      {
        id: 'taytu-sec-1',
        title: 'The Battle of the Treaty',
        content: 'When Italy and Ethiopia signed the Treaty of Wuchale in 1889, Article XVII was written with two different meanings. The Amharic version stated Ethiopia *could* choose to use Italy\'s diplomatic channels for foreign relations, while the Italian version made this *mandatory*, effectively turning Ethiopia into an Italian protectorate. When the deception was discovered, Emperor Menelik tried to negotiate. Empress Taytu, however, refused to compromise, famously stating that she would rather die than accept any restriction on Ethiopian sovereignty.',
        pullQuote: {
          text: 'You wish Ethiopia to be represented before the other powers as your protectorate, but this shall never be... I am a woman. I do not like war. But I would rather die than accept your treaty.',
          author: 'Empress Taytu Betul to the Italian Ambassador, 1890'
        }
      },
      {
        id: 'taytu-sec-2',
        title: 'The Siege of Mekelle',
        content: 'Taytu was not merely an advisor; she was a hands-on commander. During the march to Adwa, Italian forces fortified themselves in a fort at Mekelle, which had access to a fresh spring. Recognizing that a direct assault would result in heavy casualties, Taytu analyzed the terrain and ordered her personal troops to seize the water supply. Her blockade forced the Italians to surrender the fort within days, a massive tactical victory that demoralized the enemy and replenished Ethiopian supplies before the final clash.'
      },
      {
        id: 'taytu-sec-3',
        title: 'Founder of Addis Ababa',
        content: 'Taytu was also a builder. Standing on the cold hills of Entoto, she noticed smoke rising from the hot spring-valleys below. She rode down and fell in love with the thermal waters of Filwoha, persuading Menelik to move the capital from the cold windy peak of Entoto down to the warm valley. She named the new settlement Addis Ababa, which translates from Amharic as "New Flower," planning its early streets, markets, and royal palaces.'
      }
    ],
    keyFigures: [
      {
        id: 'taytu-betul-fig',
        name: 'Empress Taytu Betul',
        amharicName: 'እቴጌ ጣይቱ ብጡል',
        role: 'Empress Consort of Ethiopia',
        lifetime: 'c. 1851 – 1918 CE',
        bio: 'Born to a noble family in Gondar, Taytu was highly educated in literature, politics, chess, and music. As wife to Menelik II, she served as a formidable co-ruler who designed the defense strategy against Italian colonization.',
        legacy: 'Celebrated globally as one of the greatest anti-colonial military strategists and female icons in history.'
      }
    ],
    legacy: 'Taytu\'s legacy is one of absolute, uncompromising independence. Her swift intuition and courage secured Ethiopia\'s position as the only African nation to defend itself successfully against the "Scramble for Africa."',
    didYouKnow: [
      'Taytu was an avid chess player (Senterej), and she frequently defeated top generals and foreign diplomats, using the game to sharpen her geopolitical defense maneuvers.',
      'At the Battle of Adwa, she rode onto the field at the head of 3,000 infantry and 1,000 cavalry, directing the auxiliary forces and tending to wounded soldiers on the front line.'
    ]
  }
];

export const BATTLES: Battle[] = [
  {
    id: 'battle-of-adwa',
    name: 'The Battle of Adwa',
    amharicName: 'የዓድዋ ጦርነት',
    date: 'March 1, 1896',
    location: 'Adwa, Tigray Highlands, Ethiopia',
    overview: 'The defining battle of modern African history. Emperor Menelik II led a united force of over 100,000 Ethiopian warriors to soundly defeat an invading Italian colonial army, permanently securing Ethiopia\'s independence and igniting the light of pan-Africanism worldwide.',
    forces: {
      ethiopia: {
        name: 'Ethiopian Empire',
        commander: 'Emperor Menelik II & Empress Taytu Betul',
        strength: '100,000 - 120,000 warriors (equipped with ~80,000 rifles, swords, spears, and 40 artillery pieces)',
        casualties: 'c. 4,000 - 5,000 killed, 8,000 wounded',
        details: [
          'Unified tribal forces from all corners of Ethiopia: Amhara, Oromo, Tigrayan, Gurage, Sidama, Wolayta, and Afar.',
          'Familiarity with the high-altitude, craggy volcanic terrain.',
          'High morale fueled by defense of ancestral land and faith.'
        ]
      },
      opponent: {
        name: 'Kingdom of Italy',
        commander: 'General Oreste Baratieri',
        strength: '17,700 highly trained soldiers (equipped with modern repeating rifles, heavy artillery, and machine guns)',
        casualties: 'c. 6,000 - 7,000 killed, 1,500 wounded, 3,000 captured',
        details: [
          'Consisted of Italian elite regiments and native Eritrean Askari auxiliary units.',
          'Suffered from highly inaccurate maps, poor communication, and heavy gear.',
          'Underestimated Ethiopian intelligence, coordination, and firepower.'
        ]
      }
    },
    phases: [
      {
        time: 'Feb 29, 9:00 PM',
        title: 'The Italian Advance',
        description: 'Facing a severe supply shortage and goaded by telegrams from Rome demanding a decisive victory, General Baratieri orders a surprise night march. Three Italian brigades advance along separate mountain passes toward Adwa, hoping to seize the high ground before sunrise.',
        status: 'info'
      },
      {
        time: 'March 1, 5:00 AM',
        title: 'The Trap is Sprung at Kidane Mehret',
        description: 'Ras Alula\'s scouts detect the isolated advance of Albertone\'s brigade. Warned of the threat, Menelik, who was attending Sunday morning mass, orders immediate mobilization. Albertone\'s brigade, guided by inaccurate maps, advances too far forward and is surrounded by Oromo and Tigrayan infantry charging down the cliffs.',
        status: 'warning'
      },
      {
        time: 'March 1, 9:00 AM',
        title: 'The Center Crumbles',
        description: 'As Albertone\'s brigade is decimated, General Arimondi\'s brigade advances to support but is met with accurate fire from Ethiopian artillery units. Empress Taytu\'s personal guard and Ras Makonnen\'s Harar forces charge into the gap, dividing the Italian columns.',
        status: 'danger'
      },
      {
        time: 'March 1, 12:00 PM',
        title: 'The General Retreat',
        description: 'With all coordination lost, General Baratieri orders a retreat. The retreat routes turn into narrow bottleneck canyons, where the pursuing Ethiopian cavalry route the remaining invading forces. The battle is won.',
        status: 'success'
      }
    ],
    tacticalMap: [
      {
        id: 'point-1',
        title: 'Mount Aba Garima',
        x: 25,
        y: 35,
        type: 'key-location',
        description: 'High peak occupied by Ras Alula\'s scouts, giving the Ethiopians a perfect vantage point to monitor Italian movements.'
      },
      {
        id: 'point-2',
        title: 'Albertone\'s Over-advance',
        x: 45,
        y: 60,
        type: 'italian',
        description: 'Albertone\'s brigade advanced along incorrect paths, isolating itself from Arimondi\'s support and facing the brunt of the Ethiopian vanguard.'
      },
      {
        id: 'point-3',
        title: 'Menelik\'s Imperial Camp',
        x: 15,
        y: 50,
        type: 'ethiopian',
        description: 'Emperor Menelik\'s command center, where he rapidly dispatched cavalry and infantry reserves into the fray.'
      },
      {
        id: 'point-4',
        title: 'Taytu\'s Water Blockade',
        x: 75,
        y: 40,
        type: 'ethiopian',
        description: 'The critical strategic choke point where the Empress\'s reserves blocked Italian access to fresh springs.'
      }
    ],
    outcome: 'Italy was forced to sign the Treaty of Addis Ababa (October 1896), which completely repealed the Treaty of Wuchale and forced Italy to recognize the absolute, unconditional sovereignty of Ethiopia. Baratieri was court-martialed, and riots broke out in Rome in protest of the colonial debacle.',
    legacy: 'Adwa became the first major victory of an African nation over a modern European empire. It shattered the myth of European military invincibility, inspired civil rights leaders like W.E.B. Du Bois, Marcus Garvey, and Nelson Mandela, and established green, yellow, and red as the global colors of pan-African liberation.',
    mythVsFact: [
      {
        myth: 'Ethiopia won purely through overwhelming numbers charging with spears and shields.',
        fact: 'While numbers were significant, Menelik II had brilliantly stockpiled over 80,000 modern repeating rifles and heavy artillery through strategic diplomacy. The battle was won through superior intelligence, coordinated artillery fire, and sound alpine tactical maneuvering.'
      },
      {
        myth: 'The Italians marched on Adwa with full tactical confidence.',
        fact: 'General Baratieri wanted to withdraw or wait, but the Italian Prime Minister Francesco Crispi sent him insulting telegrams calling him "cowardly," forcing him into a suicidal alpine charge.'
      }
    ]
  },
  {
    id: 'battle-of-gundet',
    name: 'The Battle of Gundet',
    amharicName: 'የጉንደት ውጊያ',
    date: 'November 16, 1875',
    location: 'Gundet, Eritrea/Northern Ethiopia Border',
    overview: 'Emperor Yohannes IV and his brilliant general Ras Alula Engida executed a textbook valley ambush, completely annihilating an invading Egyptian army led by European and American mercenary officers.',
    forces: {
      ethiopia: {
        name: 'Ethiopian Empire',
        commander: 'Emperor Yohannes IV & Ras Alula Engida',
        strength: 'c. 15,000 infantry (armed with muskets and sabers)',
        casualties: 'Minimal (less than 500)',
        details: [
          'Concealed themselves perfectly in the thick canyon brushes overlooking the Mareb river valley.',
          'Coordinated by Ras Alula, who divided forces into two pincers.'
        ]
      },
      opponent: {
        name: 'Khedivate of Egypt',
        commander: 'Colonel Soren Adolph Arendrup (Danish officer)',
        strength: '3,000 elite soldiers armed with modern Remington rifles and Krupp artillery',
        casualties: 'Nearly 100% (almost all killed or captured, including the commander)',
        details: [
          'Backed by Ottoman finances and staffed by veteran American Civil War and European officers.',
          'Stuck in a single-file line along a narrow, steep mountain path.'
        ]
      }
    },
    phases: [
      {
        time: 'Nov 15, Evening',
        title: 'Egyptian Descent',
        description: 'Colonel Arendrup leads his columns down into the narrow, steep basin of Gundet, unaware that Yohannes IV has tracked his movements for days.',
        status: 'info'
      },
      {
        time: 'Nov 16, 4:00 AM',
        title: 'The Double Pincer Ambush',
        description: 'As the Egyptian troops march in a narrow column, Ras Alula triggers the ambush. Ethiopian warriors pour down the canyon walls, cutting off the front and rear of the Egyptian line simultaneously.',
        status: 'danger'
      },
      {
        time: 'Nov 16, 8:00 AM',
        title: 'Absolute Route',
        description: 'Unable to deploy their heavy Krupp artillery in the narrow, rocky valley, the Egyptian forces panic. The entire force is routed in a matter of hours.',
        status: 'success'
      }
    ],
    tacticalMap: [
      {
        id: 'gundet-p1',
        title: 'Mareb Valley Choke',
        x: 50,
        y: 50,
        type: 'key-location',
        description: 'The narrow rocky pass where Arendrup\'s forces were compressed in single-file.'
      },
      {
        id: 'gundet-p2',
        title: 'Ras Alula\'s Left Pincer',
        x: 30,
        y: 40,
        type: 'ethiopian',
        description: 'Tigrayan musketeers who swept around to cut off the Egyptian retreat.'
      }
    ],
    outcome: 'The victory secured Yohannes IV\'s throne, captured thousands of modern Remington rifles, and dealt a death blow to the Khedive\'s ambitions of annexing the Horn of Africa.',
    legacy: 'The Battle of Gundet demonstrated that traditional African forces, utilizing terrain and synchronized maneuvers, could decisively out-strategize armies led by Western military academies.',
    mythVsFact: [
      {
        myth: 'The Egyptian invasion was a minor border dispute.',
        fact: 'It was a highly financed imperial expansion backed by the Ottoman Empire, aimed at controlling the entire Nile basin and building an African-Islamic empire.'
      }
    ]
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 't-lucy',
    year: -3200000,
    yearDisplay: '3.2 Million BCE',
    title: 'Dinknesh (Lucy) Walks the Earth',
    era: 'prehistoric',
    category: 'cultural',
    shortDescription: 'The fossilized remains of Australopithecus afarensis, known locally as "Dinknesh" ("You are marvelous"), are discovered in Hadar, Afar.',
    detailedDescription: 'Discovered in 1974, Dinknesh provided the first concrete evidence of upright bipedalism, establishing the Rift Valley of Ethiopia as one of the definitive cradles of human evolution.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600', // Prehistoric/Evolution/Earth look
    location: 'Hadar, Afar Region'
  },
  {
    id: 't-yeha',
    year: -800,
    yearDisplay: 'c. 800 BCE',
    title: 'The Founding of Yeha',
    era: 'ancient',
    category: 'cultural',
    shortDescription: 'The Kingdom of D\'mt establishes its capital at Yeha, constructing the majestic dry-stone Great Temple.',
    detailedDescription: 'The Temple of Yeha becomes a hub of Sabaean-style writing, metallurgy, and sun worship, setting the stage for centralized stone masonry in the highlands.',
    location: 'Yeha, Tigray'
  },
  {
    id: 't-aksum-rise',
    year: 100,
    yearDisplay: 'c. 100 CE',
    title: 'The Emergence of Aksum',
    era: 'ancient',
    category: 'political',
    shortDescription: 'Aksum consolidates power, constructing its major ports and minting the first sub-Saharan gold coins.',
    detailedDescription: 'Under early rulers like Zoskales, Aksum unites the agricultural highlands with the Red Sea trade ports, developing a global commercial empire with connections from Rome to India.',
    location: 'Aksum, Tigray'
  },
  {
    id: 't-christianity',
    year: 330,
    yearDisplay: 'c. 330 CE',
    title: 'Aksum Adopts Christianity',
    era: 'ancient',
    category: 'religious',
    shortDescription: 'King Ezana declares Christianity the state religion, minting the cross on coins and vocalizing the Ge\'Es script.',
    detailedDescription: 'Led by Syrian Greek teacher Frumentius, King Ezana converts to Christianity. The empire adopts the faith, placing Ethiopia among the first nations globally to make Christianity an official religion.',
    keyFigures: ['King Ezana', 'Frumentius'],
    location: 'Aksum Cathedral'
  },
  {
    id: 't-lalibela',
    year: 1200,
    yearDisplay: 'c. 1200 CE',
    title: 'Carving of the Rock-Hewn Churches',
    era: 'medieval',
    category: 'cultural',
    shortDescription: 'King Lalibela of the Zagwe Dynasty commissions the excavation of 11 monolithic stone churches in Roha.',
    detailedDescription: 'To build a "New Jerusalem" in the wake of Jerusalem\'s capture by Saladin, over ten thousand stone artisans carve legendary temples like Bete Giyorgis directly into mountain basalt.',
    keyFigures: ['Emperor Gebre Meskel Lalibela', 'Empress Masqal Kibra'],
    location: 'Lalibela (Roha), Lasta'
  },
  {
    id: 't-solomonic',
    year: 1270,
    yearDisplay: '1270 CE',
    title: 'The Solomonic Restoration',
    era: 'medieval',
    category: 'political',
    shortDescription: 'Yekuno Amlak overthrows the Zagwe Dynasty, claiming direct lineage to King Solomon and the Queen of Sheba.',
    detailedDescription: 'Yekuno Amlak ascends the throne, drafting the Kebra Nagast ("Glory of the Kings") to codify the sacred Solomonic dynastic lineage, a line that would persist until 1974.',
    keyFigures: ['Yekuno Amlak'],
    location: 'Shewa Province'
  },
  {
    id: 't-gondar',
    year: 1636,
    yearDisplay: '1636 CE',
    title: 'Gondar Declared Permanent Capital',
    era: 'medieval',
    category: 'political',
    shortDescription: 'Emperor Fasilides builds the stone fortress district of Fasil Ghebbi, ending the era of mobile royal camps.',
    detailedDescription: 'The founding of Gondar initiates a 200-year Renaissance of Ethiopian architecture, fine arts, and liturgical music, creating the "Camelot of Africa."',
    keyFigures: ['Emperor Fasilides'],
    location: 'Gondar, Begemder'
  },
  {
    id: 't-tewodros',
    year: 1855,
    yearDisplay: '1855 CE',
    title: 'The Coronation of Tewodros II',
    era: 'modern',
    category: 'political',
    shortDescription: 'Kassa Hailu crushes regional warlords and crowns himself Emperor, launching the modern unified state.',
    detailedDescription: 'Tewodros II breaks the Zemene Mesafint (Age of Princes), modernizes the army, and consolidates administrative control under a central authority, ending decades of civil strife.',
    keyFigures: ['Emperor Tewodros II'],
    location: 'Dergege, Amhara'
  },
  {
    id: 't-adwa',
    year: 1896,
    yearDisplay: 'March 1, 1896',
    title: 'The Victory of Adwa',
    era: 'modern',
    category: 'military',
    shortDescription: 'United under Menelik II and Taytu Betul, Ethiopian warriors crush the Italian colonial army.',
    detailedDescription: 'The decisive defeat of General Baratieri\'s forces at Adwa forces Italy to recognize Ethiopia\'s absolute independence, making Ethiopia a global symbol of Black sovereignty and anti-colonial resistance.',
    keyFigures: ['Emperor Menelik II', 'Empress Taytu Betul', 'Ras Alula Engida'],
    location: 'Adwa, Tigray'
  },
  {
    id: 't-selassie',
    year: 1930,
    yearDisplay: 'Nov 2, 1930',
    title: 'Coronation of Haile Selassie I',
    era: 'modern',
    category: 'political',
    shortDescription: 'Ras Tafari Makonnen is crowned Emperor, initiating a long reign focused on global diplomacy and modernization.',
    detailedDescription: 'Haile Selassie I introduces Ethiopia\'s first written constitution, opens modern schools and airports, and becomes a global icon of the League of Nations and the Pan-African movement.',
    keyFigures: ['Emperor Haile Selassie I'],
    location: 'Addis Ababa'
  },
  {
    id: 't-invasion',
    year: 1935,
    yearDisplay: '1935 – 1941 CE',
    title: 'The Fascist Invasion & Patriots Resistance',
    era: 'modern',
    category: 'military',
    shortDescription: 'Mussolini\'s fascist Italy invades with chemical weapons. Ethiopian "Arbegnoch" (Patriots) wage a guerrilla war.',
    detailedDescription: 'Despite the use of mustard gas, the Ethiopian patriots (Arbegnoch), alongside Black volunteers globally, mount an unyielding five-year guerrilla campaign, liberating the country in 1941.',
    keyFigures: ['Ras Abebe Aregai', 'Patriot Belay Zeleke'],
    location: 'Various mountains and caves'
  }
];

export const GLOSSARY: GlossaryItem[] = [
  {
    id: 'g-negus',
    term: 'Negus',
    amharic: 'ንጉሥ',
    phonetic: 'neh-goos',
    category: 'title',
    definition: 'A sovereign king of a specific province (e.g., King of Shewa, King of Gojjam) who answered to the high Emperor.',
    example: 'Ras Tafari ruled as Negus before being crowned Emperor.'
  },
  {
    id: 'g-negusa-nagast',
    term: 'Negusa Nagast',
    amharic: 'ንጉሠ ነገሥት',
    phonetic: 'neh-goo-suh nah-gahst',
    category: 'title',
    definition: 'The King of Kings; the supreme Emperor of Ethiopia, representing the ultimate secular authority of the nation.',
    example: 'Menelik II was the Negusa Nagast during the Battle of Adwa.'
  },
  {
    id: 'g-itege',
    term: 'Itege',
    amharic: 'እቴጌ',
    phonetic: 'ee-teh-geh',
    category: 'title',
    definition: 'The official title of the reigning Empress consort of Ethiopia, who frequently held substantial political and military power.',
    example: 'Itege Taytu Betul co-ruled the empire with her husband.'
  },
  {
    id: 'g-ras',
    term: 'Ras',
    amharic: 'ራስ',
    phonetic: 'rahs',
    category: 'title',
    definition: 'Literally meaning "Head"; the highest military and noble rank below the King, equivalent to a Duke or General.',
    example: 'Ras Alula Engida was the legendary general of Yohannes IV and Menelik II.'
  },
  {
    id: 'g-fitawrari',
    term: 'Fitawrari',
    amharic: 'ፊታውራሪ',
    phonetic: 'fee-tao-rah-ree',
    category: 'military',
    definition: 'Commander of the Vanguard; a high military rank responsible for leading the scouting parties and spearheading the battle charge.',
    example: 'At Adwa, the Fitawrari led the initial charge against the Italian left wing.'
  },
  {
    id: 'g-dejazmach',
    term: 'Dejazmach',
    amharic: 'ደጃዝማች',
    phonetic: 'deh-jaz-mahch',
    category: 'military',
    definition: 'Commander of the Threshold/Door; equivalent to a Count, a military governor who commanded the center-front of the provincial army.',
    example: 'Dejazmach Balcha Safo was a legendary commander who operated the artillery batteries at Adwa.'
  },
  {
    id: 'g-abuna',
    term: 'Abuna',
    amharic: 'አቡነ',
    phonetic: 'ah-boo-nuh',
    category: 'religious',
    definition: 'Our Father; the official title of the Metropolitan Bishop of the Ethiopian Orthodox Tewahedo Church.',
    example: 'The Abuna blessed the imperial flags before the soldiers marched to war.'
  },
  {
    id: 'g-kebero',
    term: 'Kebero',
    amharic: 'ከበሮ',
    phonetic: 'keh-beh-roh',
    category: 'cultural',
    definition: 'A large, double-headed conical hand-drum used extensively in traditional Ethiopian liturgical ceremonies and festivals.',
    example: 'The priests at Lalibela chanted to the slow, deep rhythmic beat of the sacred kebero.'
  },
  {
    id: 'g-fetha-negest',
    term: 'Fetha Negest',
    amharic: 'ፍትሐ ነገሥት',
    phonetic: 'feet-huh neh-gehst',
    category: 'administrative',
    definition: 'The Laws of the Kings; a medieval legal code that served as the supreme legislative document for civil and religious matters in Ethiopia.',
    example: 'Gondarine courts settled land and inheritance disputes strictly using the Fetha Negest.'
  },
  {
    id: 'g-arbegnoch',
    term: 'Arbegnoch',
    amharic: 'አርበኞች',
    phonetic: 'ahr-beg-nyoch',
    category: 'military',
    definition: 'Patriots; the civilian and military resistance fighters who waged a fierce guerrilla campaign against the fascist Italian occupation (1935-1941).',
    example: 'The Arbegnoch lived in caves and remote mountain fortresses, ambushing fascist convoys.'
  }
];
