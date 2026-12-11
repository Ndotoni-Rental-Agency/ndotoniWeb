// Blog content for ndotoni.com (Swahili-first). Inline text supports **bold** and [link text](/href).
// Keep claims practical and checkable: no invented market prices, rankings or legal guarantees.

export type Block =
  | { p: string }
  | { list: string[]; ordered?: boolean }
  | { checklist: string[] }
  | { tip: string; title?: string }
  | { warn: string; title?: string }
  | { table: { head: string[]; rows: string[][]; caption?: string } };

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  updated?: string;
  /** Index into ./photography; posts without a photo get a typographic cover. */
  photo?: number;
  intro: string;
  takeaways: string[];
  sections: { title: string; blocks: Block[] }[];
  faqs: { q: string; a: string }[];
  cta: { label: string; href: string };
}

const DAR = '/search?region=Dar%20es%20Salaam';

export const blogPosts: BlogPost[] = [
  {
    "slug": "gharama-za-kupanga-nyumba",
    "title": "Gharama za kupanga nyumba: utahitaji kiasi gani kuhamia?",
    "description": "Tenganisha kodi ya awali, amana, ada na gharama za kila mwezi ili ujue fedha unazohitaji kabla ya kuhamia.",
    "category": "Bajeti",
    "date": "2026-11-07",
    "photo": 1,
    "intro": "Nyumba mbili zinaweza kuwa na kodi ileile ya mwezi lakini zikahitaji fedha tofauti kabisa siku ya kuhamia. Tofauti inaweza kuwa miezi ya kulipa mapema, amana au huduma zinazolipwa kando. Omba orodha ya gharama kabla ya kupanga safari ya kuiona.",
    "takeaways": [
      "Andika fedha ya kuanzia na gharama ya kila mwezi kando.",
      "Usijumlishe kodi ya mwezi mara mbili ikiwa tayari imo kwenye kodi ya awali.",
      "Uliza kila ada inalipia nini, inalipwa kwa nani na lini.",
      "Tumia kiasi ulichothibitishiwa kwa nyumba husika."
    ],
    "sections": [
      {
        "title": "Hesabu ya kwanza: fedha ya kuanzia",
        "blocks": [
          {
            "p": "Andika kodi ya mwezi na miezi inayotakiwa kulipwa kabla ya kuhamia. Zidisha hizo namba, kisha ongeza amana, ada ulizokubaliana na gharama ya kuhamisha mizigo."
          },
          {
            "table": {
              "head": [
                "Kipengele",
                "Mfano wa hesabu"
              ],
              "rows": [
                [
                  "Kodi ya TZS 400,000 × miezi 6",
                  "TZS 2,400,000"
                ],
                [
                  "Amana",
                  "TZS 400,000"
                ],
                [
                  "Usafiri wa mizigo",
                  "TZS 150,000"
                ],
                [
                  "Akiba ya kuanza maisha",
                  "TZS 200,000"
                ],
                [
                  "Jumla kabla ya ada nyingine",
                  "TZS 3,150,000"
                ]
              ],
              "caption": "Huu ni mfano wa hesabu, si bei ya soko wala masharti ya nyumba zote."
            }
          },
          {
            "p": "Kodi ya mwezi katika mfano huu tayari imo kwenye TZS 2,400,000. Usiiongeze tena kwenye jumla ya kuanzia. Uliza pia kama kuna gharama nyingine kabla ya kuamua."
          }
        ]
      },
      {
        "title": "Hesabu ya pili: mwezi wa kawaida",
        "blocks": [
          {
            "p": "Baada ya kulipa kodi ya awali, bado utahitaji fedha za maisha ya kila siku. Kwa kulinganisha nyumba, andika kodi ya mwezi pamoja na huduma na safari zako."
          },
          {
            "checklist": [
              "LUKU: mita yako au mita inayogawanywa, na utaratibu wa kuchangia",
              "Maji: bili, mchango au ununuzi mwingine unaohitajika",
              "Ulinzi, taka na usafi wa maeneo ya pamoja",
              "Nauli au mafuta kwa ratiba yako halisi",
              "Intaneti na huduma nyingine unazotumia"
            ]
          },
          {
            "p": "Kodi ndogo inaweza kuja na safari ghali. Linganisha nyumba mbili kwa jumla hizi zote, si kwa bei ya tangazo pekee."
          }
        ]
      },
      {
        "title": "Uliza kuhusu malipo kabla ya kwenda kuona",
        "blocks": [
          {
            "title": "Ujumbe mfupi",
            "tip": "“Kodi ni TZS [kiasi] kwa mwezi. Naomba mnithibitishie miezi ya kulipa mapema, amana, ada nyingine na huduma ninazolipia kila mwezi. Jumla ninayohitaji kabla ya kuhamia ni kiasi gani?”"
          },
          {
            "p": "Ukiona ada usiyoielewa, uliza inalipia huduma gani na itatozwa wakati gani. Hifadhi jibu hilo pamoja na tangazo."
          }
        ]
      },
      {
        "title": "Weka kiasi unachoweza kutumia",
        "blocks": [
          {
            "p": "Toa chakula, usafiri, mahitaji ya familia na matumizi mengine ya lazima kwenye mapato yako. Kiasi kinachobaki kikusaidie kupanga kikomo cha kodi na huduma, huku ukiweka nafasi ya matumizi yasiyotarajiwa."
          },
          {
            "p": "Kabla ya kulipa, tumia [maswali ya kutembelea nyumba](/blog/maswali-kabla-ya-kupanga-nyumba) kuthibitisha hali, upatikanaji na anayehusika na nyumba."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Kodi ya awali na amana ni kitu kimoja?",
        "a": "Uliza kila kiasi kimeandikwa kama nini. Kodi ya awali hulipia kipindi kilichotajwa; kwa amana, omba maelezo ya matumizi yake na masharti ya kurejeshwa kwenye makubaliano."
      },
      {
        "q": "Nilinganishe nini ikiwa nyumba zina miezi tofauti ya kulipa mapema?",
        "a": "Linganisha kiasi cha kuanzia na gharama ya mwezi kando. Nyumba inaweza kufaa bajeti yako ya kila mwezi lakini ikahitaji fedha nyingi zaidi kuliko ulizonazo sasa."
      }
    ],
    "cta": {
      "label": "Linganisha nyumba Dar es Salaam",
      "href": "/search?region=Dar%20es%20Salaam"
    },
    "updated": "2026-12-10"
  },
  {
    "slug": "maswali-kabla-ya-kupanga-nyumba",
    "title": "Maswali ya kuuliza unapotembelea nyumba ya kupanga",
    "description": "Nini cha kuuliza kabla ya safari, nini cha kujaribu ndani ya nyumba na majibu ya kuhifadhi kabla ya kulipa.",
    "category": "Vidokezo",
    "date": "2026-11-07",
    "intro": "Unapofika kuona nyumba, ni rahisi kuangalia vyumba na kusahau kuuliza kuhusu mita, geti au matengenezo. Gawa ukaguzi katika sehemu tatu: maswali ya kabla ya safari, mambo ya kujaribu ukiwa ndani na makubaliano ya kuhifadhi baadaye.",
    "takeaways": [
      "Thibitisha bei, pin na upatikanaji kabla ya kuanza safari.",
      "Jaribu huduma mwenyewe badala ya kutegemea maelezo pekee.",
      "Andika kasoro na nani atazirekebisha.",
      "Tumia maswali yaleyale kwa nyumba unazolinganisha."
    ],
    "sections": [
      {
        "title": "Kabla ya safari: hii nyumba inakufaa?",
        "blocks": [
          {
            "checklist": [
              "Je, nyumba bado inapatikana, na nitaona nyumba ileile iliyo kwenye picha?",
              "Pin na maelekezo ya kufika ni yapi, na nitakutana na nani?",
              "Kodi, miezi ya awali, amana na ada nyingine ni kiasi gani?",
              "Ninaweza kuhamia tarehe ninayohitaji?"
            ]
          },
          {
            "p": "Majibu haya yanaweza kukuondolea safari ya kwenda kwenye nyumba ambayo tayari imechukuliwa au inayozidi bajeti yako. Soma pia [hesabu ya gharama za kuhamia](/blog/gharama-za-kupanga-nyumba)."
          }
        ]
      },
      {
        "title": "Ukiwa ndani: jaribu, kisha uliza",
        "blocks": [
          {
            "table": {
              "head": [
                "Cha kuangalia",
                "Swali la kufuatilia"
              ],
              "rows": [
                [
                  "Bomba na choo",
                  "Maji yanapatikana kwa utaratibu gani, na kuna akiba?"
                ],
                [
                  "Mita na soketi",
                  "LUKU ni ya nyumba hii au inagawanywa? Tatizo liripotiwe kwa nani?"
                ],
                [
                  "Milango na madirisha",
                  "Funguo ngapi zitatolewa, na ni kasoro zipi zitarekebishwa?"
                ],
                [
                  "Ukuta na dari",
                  "Madoa au uvujaji huu umeshughulikiwa? Naweza kuona sehemu iliyoathirika?"
                ],
                [
                  "Simu na intaneti",
                  "Mtandao wangu unafanya kazi ndani ya chumba ninachotaka kutumia?"
                ]
              ]
            }
          },
          {
            "p": "Usijaribu nyaya au kifaa chenye dalili ya hitilafu. Omba mwenye nyumba alete mtu anayefaa kukagua tatizo."
          }
        ]
      },
      {
        "title": "Nje ya nyumba: pita njia utakayotumia",
        "blocks": [
          {
            "p": "Tembea hadi kituo cha usafiri, angalia maegesho na uliza utaratibu wa geti. Kama utarudi jioni, panga kutembelea wakati unaokusaidia kuona njia bila kujiweka hatarini."
          },
          {
            "checklist": [
              "Gharama na utaratibu wa maji, taka, usafi na ulinzi",
              "Kanuni za wageni, wanyama au kazi ya nyumbani",
              "Mahali pa maegesho na nani anatumia nafasi hiyo",
              "Mtu wa kuwasiliana naye kwa hitilafu baada ya kuhamia"
            ]
          }
        ]
      },
      {
        "title": "Baada ya kutembelea: tuma ulichokubaliana",
        "blocks": [
          {
            "title": "Mfano wa ujumbe",
            "tip": "“Nimeiona nyumba leo. Kabla ya kuhamia tumekubaliana [matengenezo], kodi [kiasi] kwa [kipindi], na gharama nyingine [orodha]. Naomba mnithibitishie na tarehe ya kukabidhi funguo.”"
          },
          {
            "p": "Hifadhi picha za kasoro pamoja na majibu. Kama kuna jambo linalobadili uamuzi wako, usiliachie kwenye mazungumzo ya mdomo pekee. Tumia [orodha ya kuhamia](/blog/orodha-ya-kuhamia-nyumba-mpya) siku ya kupokea nyumba."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Ninaweza kutuma maswali kwa WhatsApp?",
        "a": "Ndiyo. Anza na bei, upatikanaji, pin na tarehe ya kuhamia. Kisha thibitisha hali ya nyumba wakati wa kutembelea."
      },
      {
        "q": "Nikiona kasoro ndogo nifanye nini?",
        "a": "Iandike, piga picha na uliza kama itarekebishwa, na lini. Jibu hilo likusaidie kulinganisha nyumba na kupanga hatua inayofuata."
      }
    ],
    "cta": {
      "label": "Tafuta nyumba za kutembelea",
      "href": "/search?region=Dar%20es%20Salaam"
    },
    "updated": "2026-12-10"
  },
  {
    "slug": "nyumba-karibu-na-udsm",
    "title": "Nyumba karibu na UDSM: linganisha safari, kodi na maisha ya pamoja",
    "description": "Chagua nyumba kwa ratiba ya darasa, gharama zako na makubaliano na wenzako, badala ya jina la eneo pekee.",
    "category": "Wanafunzi",
    "date": "2026-11-07",
    "photo": 2,
    "intro": "“Karibu na UDSM” kwenye tangazo haimaanishi karibu na darasa lako. Anza na kampasi, lango au jengo unalotumia zaidi. Kisha fuata safari kutoka kwenye nyumba hadi hapo, ukiweka pamoja muda wa kutembea, kusubiri usafiri na kufika darasani.",
    "takeaways": [
      "Tumia mahali unaposomea na ratiba yako kupima safari.",
      "Linganisha fungu lako la kodi pamoja na bili na nauli.",
      "Andikeni utaratibu wa kugawana gharama kabla ya kupanga pamoja.",
      "Kagua nafasi ya kusoma na mtandao ndani ya chumba."
    ],
    "sections": [
      {
        "title": "Jaribu safari ya siku ya masomo",
        "blocks": [
          {
            "p": "Omba pin ya nyumba na ulinganishe na sehemu unayosomea. Ikiwezekana, fanya safari wakati unaofanana na ratiba yako ya asubuhi. Jina la eneo haliwezi kukuambia umbali wa nyumba kutoka kituoni au muda wa kutoka langoni hadi darasani."
          },
          {
            "p": "Ubungo, Sinza, Mabibo, Survey, Makongo na Mwenge zinaweza kuingia kwenye utafutaji wako, lakini tathmini kila nyumba kwa pin yake. Usichague kwa orodha ya maeneo pekee."
          }
        ]
      },
      {
        "title": "Linganisha unacholipa wewe",
        "blocks": [
          {
            "table": {
              "head": [
                "Gharama",
                "Andika kwa kila nyumba"
              ],
              "rows": [
                [
                  "Kodi na amana",
                  "Fungu lako na kiasi kinachohitajika kabla ya kuhamia"
                ],
                [
                  "Huduma",
                  "Jinsi LUKU, maji na taka zitakavyogawanywa"
                ],
                [
                  "Usafiri",
                  "Nauli kwa siku × siku utakazokwenda chuoni"
                ],
                [
                  "Vifaa",
                  "Meza, godoro au vifaa ambavyo utahitaji kuleta"
                ]
              ]
            }
          },
          {
            "p": "Nyumba ya kutembea hadi darasani inaweza kupunguza nauli, lakini hesabu gharama zote kabla ya kuamua. Tumia [mwongozo wa bajeti](/blog/gharama-za-kupanga-nyumba) kwa fedha za kuanzia."
          }
        ]
      },
      {
        "title": "Mkipanga pamoja, kubalianeni kabla ya malipo",
        "blocks": [
          {
            "p": "Andikeni majina ya watakaokaa, fungu la kila mmoja na nani atakusanya bili. Zungumzieni pia jambo lisilopendeza lakini muhimu: mmoja akiondoka au kuchelewa kulipa, waliobaki watafanya nini?"
          },
          {
            "checklist": [
              "Fungu la kodi, amana na tarehe za malipo",
              "Kanuni za wageni, kelele na matumizi ya sehemu za pamoja",
              "Usafi na jinsi ya kugawana vifaa",
              "Jina au majina yatakayoonekana kwenye makubaliano"
            ]
          }
        ]
      },
      {
        "title": "Angalia chumba kama sehemu ya kusoma",
        "blocks": [
          {
            "p": "Kaa mahali utakaposomea. Jaribu mtandao wa simu, angalia mwanga na soketi, na sikiliza kelele. Omba kuonyeshwa taa za njia na utaratibu wa geti ikiwa ratiba yako itakulazimu kurudi jioni."
          },
          {
            "p": "[Angalia nyumba za Ubungo](/search?region=Dar%20es%20Salaam&district=Ubungo) na uthibitishe pin, upatikanaji na masharti kwa kila tangazo."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Nyumba iliyo kwenye eneo linalotajwa na wanafunzi inatosha?",
        "a": "Hapana. Angalia safari kutoka nyumba yenyewe hadi mahali unaposomea, pamoja na gharama na mazingira ya kuishi."
      },
      {
        "q": "Nitafute kabla ya kufika Dar?",
        "a": "Unaweza kuanza kukusanya matangazo, pin na majibu kwa mbali. Panga namna ya kuthibitisha nyumba yenyewe kabla ya kufanya uamuzi au kutuma fedha."
      }
    ],
    "cta": {
      "label": "Angalia nyumba za Ubungo",
      "href": "/search?region=Dar%20es%20Salaam&district=Ubungo"
    },
    "updated": "2026-12-10"
  },
  {
    slug: 'nyumba-za-kupanga-dar-es-salaam-2026',
    title: 'Maeneo ya kupanga nyumba Dar es Salaam: mwongozo wa 2026',
    description: 'Linganisha wilaya na mitaa ya Dar es Salaam kwa safari, aina ya makazi na mtindo wa maisha — kisha angalia nyumba zinazopatikana sasa.',
    category: 'Maeneo',
    date: '2026-05-25',
    updated: '2026-12-10',
    photo: 0,
    intro: 'Nyumba yenye kodi unayoweza kulipa inaweza kuwa mbali na kazi kiasi cha kuongeza gharama zako za kila siku. Kabla ya kuchagua mtaa Dar es Salaam, linganisha safari, fedha za kuhamia na huduma za nyumba. Anza na maeneo yaliyo kwenye njia zako, kisha panga kutembelea nyumba zinazokufaa.',
    takeaways: [
      'Chagua eneo kwa safari yako ya kila siku kwanza, kisha bajeti.',
      'Bei hubadilika kwa nyumba, si kwa jina la mtaa pekee — angalia matangazo ya sasa.',
      'Pwani na peninsula huwa na kodi za juu; maeneo ya pembezoni hutoa nafasi zaidi kwa bei ya chini, lakini safari ndefu.',
      'Tembelea saa za asubuhi na jioni kabla ya kuamua.',
    ],
    sections: [
      {
        "title": "Anza na safari zako za kila siku",
        "blocks": [
          {
            "p": "Andika sehemu unazohitaji kufika mara nyingi: kazini, chuoni, shuleni au kwenye biashara. Kisha linganisha njia ya kufika huko kutoka kila nyumba. Jina la wilaya pekee halitoshi; omba pin ya nyumba na ujue utatembea umbali gani hadi kituoni."
          },
          {
            "table": {
              "head": [
                "Kabla ya kuchagua",
                "Cha kuthibitisha"
              ],
              "rows": [
                [
                  "Safari ya asubuhi",
                  "Jaribu njia wakati ambao utakuwa unasafiri, si mchana pekee."
                ],
                [
                  "Bajeti ya mwezi",
                  "Jumlisha kodi, usafiri na huduma ulizoambiwa utalipia."
                ],
                [
                  "Fedha ya kuhamia",
                  "Uliza miezi ya kodi ya awali, amana na ada zozote kando."
                ],
                [
                  "Nyumba uliyoiona mtandaoni",
                  "Thibitisha kuwa bado inapatikana na ni nyumba ileile utakayotembelea."
                ]
              ]
            }
          },
          {
            "p": "Kwa hesabu ya fedha za kuanzia, soma [gharama za kupanga nyumba](/blog/gharama-za-kupanga-nyumba). Tumia kiasi ulichothibitishiwa kwa nyumba husika, badala ya kudhani nyumba zote za eneo moja zina masharti sawa."
          }
        ]
      },
      {
        "title": "Ujumbe wa kuanza nao unapotafuta nyumba",
        "blocks": [
          {
            "tip": "“Habari, natafuta nyumba ya [vyumba] karibu na [eneo/kituo]. Bajeti yangu ya kodi ni TZS [kiasi] kwa mwezi, na ninahitaji kuhamia [tarehe]. Naomba pin, picha za sasa, miezi ya kulipa mapema na gharama nyingine kabla ya kupanga kutembelea.”",
            "title": "Badilisha sehemu zilizo kwenye mabano"
          },
          {
            "p": "Ukipata tangazo linalokufaa, tuma kiungo chake pamoja na maswali yako. Hii inapunguza kuchanganya nyumba zenye bei au maelezo yanayofanana."
          }
        ]
      },

      {
        title: 'Jinsi ya kutumia mwongozo huu',
        blocks: [
          { p: 'Maelezo hapa chini ni ya jumla, yanayolenga kukusaidia kuchagua maeneo ya kutembelea. Hayabadilishi ukaguzi wako mwenyewe. Kwa bei halisi, fungua utafutaji wa kila wilaya — unaonyesha nyumba zinazopatikana sasa.' },
        ],
      },
      {
        title: 'Kinondoni: pwani, familia na huduma nyingi',
        blocks: [
          { p: 'Kinondoni inajumuisha maeneo mengi yanayotafutwa sana: **Masaki** na **Oyster Bay** kwenye peninsula, **Mikocheni** na **Kawe**, na upande wa kaskazini **Mbezi Beach**, **Tegeta**, **Madale** na **Bunju**.' },
          { list: [
            '**Peninsula (Masaki, Oyster Bay):** karibu na ofisi, balozi na migahawa; kodi kwa kawaida ni za juu.',
            '**Mikocheni, Kawe, Mwenge:** katikati ya jiji na kaskazini; mchanganyiko wa nyumba na apartments.',
            '**Mbezi Beach, Tegeta, Madale, Bunju:** nyumba zenye viwanja na nafasi zaidi; safari ya kwenda mjini inaweza kuwa ndefu saa za foleni.',
          ] },
          { p: '[Angalia nyumba za Kinondoni →](/search?region=Dar%20es%20Salaam&district=Kinondoni)' },
        ],
      },
      {
        title: 'Ubungo: wanafunzi, barabara ya Morogoro na bei mbalimbali',
        blocks: [
          { p: 'Ubungo inajumuisha maeneo kama **Ubungo**, **Sinza**, **Mabibo**, **Kimara** na **Mbezi (Louis)**. Ni karibu na Chuo Kikuu cha Dar es Salaam na kando ya barabara ya Morogoro, ambayo ina njia ya mabasi ya mwendo kasi (BRT).' },
          { list: [
            'Inafaa wanafunzi na wanaofanya kazi katikati ya jiji wanaotaka bei za wastani.',
            'Kimara na Mbezi hutoa nyumba nyingi zaidi kwa ukubwa, mbali kidogo na mjini.',
          ] },
          { p: '[Angalia nyumba za Ubungo →](/search?region=Dar%20es%20Salaam&district=Ubungo) · [Mwongozo wa wanafunzi wa UDSM](/blog/nyumba-karibu-na-udsm)' },
        ],
      },
      {
        title: 'Ilala: katikati ya jiji na biashara',
        blocks: [
          { p: 'Ilala ina katikati ya jiji (City Centre, Kariakoo, Upanga) pamoja na maeneo ya makazi upande wa magharibi kama Kinyerezi na Ukonga. Inafaa wanaofanya kazi mjini au karibu na uwanja wa ndege.' },
          { p: '[Angalia nyumba za Ilala →](/search?region=Dar%20es%20Salaam&district=Ilala)' },
        ],
      },
      {
        title: 'Kigamboni na Temeke: nafasi zaidi, safari ya kuzingatia',
        blocks: [
          { p: '**Kigamboni** iko ng’ambo ya bandari, inafikika kwa daraja la Nyerere au kivuko. Ina mazingira tulivu na fukwe, lakini hesabu safari yako ya kila siku vizuri. **Temeke** (ikiwemo Mbagala na Kurasini) ina makazi mengi ya bei mbalimbali karibu na bandari na barabara ya Kilwa.' },
          { p: '[Angalia nyumba za Kigamboni →](/search?region=Dar%20es%20Salaam&district=Kigamboni)' },
        ],
      },
      {
        title: 'Linganisha maeneo kwa vigezo vyako',
        blocks: [
          { table: {
            head: ['Unachohitaji zaidi', 'Anza kuangalia'],
            rows: [
              ['Karibu na ofisi za mjini', 'Ilala, Upanga, peninsula ya Kinondoni'],
              ['Karibu na UDSM', 'Ubungo, Sinza, Mabibo, Mwenge'],
              ['Nafasi na kiwanja kwa familia', 'Mbezi Beach, Tegeta, Madale, Kimara, Kigamboni'],
              ['Usafiri wa BRT', 'Maeneo kando ya barabara ya Morogoro'],
              ['Bajeti ndogo zaidi', 'Linganisha matangazo ya Ubungo, Ilala na Temeke'],
            ],
          } },
          { tip: 'Kabla ya kuamua, tembelea eneo saa 12 asubuhi na saa 12 jioni. Foleni, kelele na mwanga wa njia hubadilika sana kati ya mchana na nyakati hizo.', title: 'Jaribu saa za foleni' },
        ],
      },
    ],
    faqs: [
      { q: 'Eneo gani lina nyumba za bei nafuu zaidi Dar es Salaam?', a: 'Bei hutegemea nyumba yenyewe, ukubwa na huduma, si eneo pekee. Tumia utafutaji wa Ndotoni kwa kila wilaya na weka kiwango cha juu cha bei ili kulinganisha nyumba zinazopatikana sasa.' },
      { q: 'Je, maeneo haya yote yana nyumba kwenye Ndotoni?', a: 'Upatikanaji hubadilika kila siku. Fungua utafutaji wa wilaya husika kuona matangazo ya sasa, kisha thibitisha na mwenye nyumba.' },
    ],
    cta: { label: 'Tafuta nyumba Dar es Salaam', href: DAR },
  },
  {
    "slug": "jinsi-ya-kupata-nyumba-bei-nafuu",
    "title": "Nyumba ya bei nafuu: punguza gharama bila kupuuza mahitaji yako",
    "description": "Linganisha kodi, usafiri, fedha ya kuanzia na hali ya nyumba ili uchague unachoweza kumudu.",
    "category": "Bajeti",
    "date": "2026-05-20",
    "updated": "2026-12-10",
    "intro": "Tangazo lenye kodi ndogo si lazima liwe chaguo la gharama ndogo kwako. Nauli, huduma na matengenezo unayotarajia kulipia vinaweza kubadili hesabu. Anza na fedha ulizonazo sasa na matumizi unayoweza kubeba kila mwezi.",
    "takeaways": [
      "Weka kikomo cha fedha ya kuanzia na cha kila mwezi.",
      "Panua utafutaji kufuata njia zako za kila siku.",
      "Tenganisha mahitaji ya lazima na vitu unavyoweza kuacha.",
      "Linganisha masharti pamoja na kodi."
    ],
    "sections": [
      {
        "title": "Taja bajeti kwa viwango viwili",
        "blocks": [
          {
            "p": "Andika kiasi cha juu unachoweza kutumia kuhamia, kisha kiasi cha kila mwezi kwa kodi, huduma na usafiri. Ukiona tangazo, uliza miezi ya kulipa mapema mapema kwenye mazungumzo."
          },
          {
            "p": "Nyumba inayokufaa kwa mwezi inaweza kuhitaji kodi ya awali usiyokuwa nayo. [Hesabu ya gharama za kupanga](/blog/gharama-za-kupanga-nyumba) inakusaidia kutenganisha mambo hayo."
          }
        ]
      },
      {
        "title": "Panua eneo bila kuongeza safari usiyoimudu",
        "blocks": [
          {
            "p": "Badala ya kutafuta mtaa mmoja tu, fuata barabara au njia ya usafiri inayokufikisha kazini au chuoni. Omba pin kwa nyumba unazozingatia na angalia sehemu ya kutembea hadi kituoni."
          },
          {
            "p": "Kwa Dar, tumia [mwongozo wa maeneo](/blog/nyumba-za-kupanga-dar-es-salaam-2026) kuanza utafutaji, kisha jaribu safari halisi kabla ya kuchagua."
          }
        ]
      },
      {
        "title": "Amua vitu unavyoweza kubadilisha",
        "blocks": [
          {
            "table": {
              "head": [
                "Mahitaji yako",
                "Swali la kujisaidia"
              ],
              "rows": [
                [
                  "Nafasi",
                  "Nahitaji vyumba vingapi, na kila kimoja kitatumika kwa nini?"
                ],
                [
                  "Huduma",
                  "Ni zipi lazima ziwepo, na zipi naweza kupanga mwenyewe?"
                ],
                [
                  "Safari",
                  "Muda na gharama ya juu ninayoweza kuvumilia ni kiasi gani?"
                ],
                [
                  "Muonekano",
                  "Ni mapambo gani ninaweza kuacha bila kuathiri maisha yangu?"
                ]
              ]
            }
          },
          {
            "p": "Usichukulie hitilafu ya umeme, mlango usiofungika au uvujaji kama punguzo zuri bila kujua hatua ya kurekebisha na nani atawajibika."
          }
        ]
      },
      {
        "title": "Linganisha kabla ya kujadiliana",
        "blocks": [
          {
            "p": "Hifadhi bei, pin, picha na masharti ya nyumba kadhaa zinazokidhi mahitaji yako. Unapozungumza na mwenye nyumba, taja jambo unalohitaji kubadilishwa: miezi ya awali, tarehe ya kuanza au matengenezo. Usidhani punguzo litakubaliwa."
          },
          {
            "title": "Swali la wazi",
            "tip": "“Nyumba inanifaa, lakini ninaweza kulipa [kiasi] kabla ya kuhamia. Je, kuna mpangilio mwingine wa malipo mnaoweza kukubali? Naomba masharti yake kwa maandishi.”"
          },
          {
            "p": "Hakikisha nyumba na anayepokea fedha vimethibitishwa. Soma [mambo ya kuchunguza kabla ya malipo](/blog/kuepuka-matapeli-wa-nyumba) ikiwa unashinikizwa kuamua haraka."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Ndotoni inanisaidiaje kulinganisha?",
        "a": "Tumia utafutaji kulinganisha eneo, bei na aina ya nyumba. Tuma kiungo cha tangazo unalotaka kuulizia ili timu ijue nyumba unayoizungumzia."
      },
      {
        "q": "Nianze na kodi au fedha ya kuanzia?",
        "a": "Angalia zote mbili. Moja inaonyesha uwezo wa kuendelea kuishi; nyingine inaonyesha kama unaweza kuhamia kwa masharti yanayotolewa."
      }
    ],
    "cta": {
      "label": "Tafuta nyumba kwa bajeti yako",
      "href": "/search"
    }
  },
  {
    "slug": "maeneo-salama-kuishi-dar-es-salaam",
    "title": "Kuchagua nyumba ya familia Dar: kagua nyumba na njia zake",
    "description": "Mambo ya kuangalia wakati wa kutembelea nyumba: milango, geti, njia za kila siku, ngazi na huduma za karibu.",
    "category": "Familia",
    "date": "2026-05-15",
    "updated": "2026-12-10",
    "intro": "Sifa ya mtaa haiwezi kueleza hali ya kila nyumba ndani yake. Kwa familia, ukaguzi unaanza mlangoni na unaendelea hadi kwenye njia za shule, kazi na usafiri. Tembelea ukiwa na orodha ya mambo muhimu kwa watu watakaoishi hapo.",
    "takeaways": [
      "Kagua nyumba na njia zake badala ya kutegemea jina la mtaa.",
      "Uliza utaratibu wa funguo, geti na wageni.",
      "Angalia sehemu ambazo watoto wanaweza kufikia.",
      "Linganisha safari ya shule au kazi kwa wakati halisi."
    ],
    "sections": [
      {
        "title": "Anza na kuingia na kutoka",
        "blocks": [
          {
            "checklist": [
              "Milango na madirisha vinafungika vizuri?",
              "Ni nani ana funguo, na utapewa seti ngapi?",
              "Geti linafungwa kwa utaratibu gani, hasa ukirudi jioni?",
              "Taa za njia na sehemu za pamoja zinafanya kazi?"
            ]
          },
          {
            "p": "Uliza nani wa kuwasiliana naye ukikuta geti limefungwa au kufuli limeharibika. Kauli ya “kuna ulinzi” haielezi utaratibu huo."
          }
        ]
      },
      {
        "title": "Tembea njia ambazo familia itatumia",
        "blocks": [
          {
            "p": "Pita kutoka nyumba hadi kituo cha usafiri au mahali pa kupandia gari la shule. Angalia sehemu za kuvuka barabara, mwanga na maeneo yanayohitaji tahadhari. Panga ziara ya wakati unaofaa, ukiwa na mtu mwingine kama unahitaji."
          },
          {
            "p": "Uliza wakazi maswali maalumu: geti hufungwa saa ngapi, taa zikitika nani hushughulikia, na maji yana utaratibu gani? Linganisha majibu na unachoweza kuona mwenyewe."
          }
        ]
      },
      {
        "title": "Angalia nyumba kwa umri na mahitaji ya watoto",
        "blocks": [
          {
            "table": {
              "head": [
                "Sehemu",
                "Cha kuangalia"
              ],
              "rows": [
                [
                  "Ngazi na balcony",
                  "Reli na mianya, na kama watoto wanaweza kufikia bila mtu mzima"
                ],
                [
                  "Maji na maeneo ya nje",
                  "Mabwawa, matanki, mashimo na namna ya kuzuia ufikiaji"
                ],
                [
                  "Geti na barabara",
                  "Uwezekano wa mtoto kutoka moja kwa moja kwenye magari"
                ],
                [
                  "Ndani ya nyumba",
                  "Vifaa, nyaya au sehemu zenye hitilafu zinazohitaji kukaguliwa"
                ]
              ]
            }
          },
          {
            "p": "Ukiona tatizo, uliza hatua ya kulirekebisha na muda wake. Usihesabu ahadi isiyothibitishwa kama jambo lililokwisha."
          }
        ]
      },
      {
        "title": "Pima maisha ya siku ya kawaida",
        "blocks": [
          {
            "p": "Angalia mahali pa kununua mahitaji, huduma za afya unazotumia na safari ya shule. Ikiwezekana, jaribu njia wakati wa ratiba yenu badala ya kutegemea umbali kwenye ramani pekee."
          },
          {
            "p": "Tumia [mwongozo wa maeneo ya Dar](/blog/nyumba-za-kupanga-dar-es-salaam-2026) kulinganisha chaguo za safari. Hakuna eneo katika mwongozo huo linalotolewa kama dhamana ya usalama."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Je, Ndotoni inahakikisha usalama wa eneo?",
        "a": "Hapana. Tathmini nyumba, njia na utaratibu wa kuishi kwa mahitaji yako. Uliza kuhusu hali unazojali na fanya ukaguzi unaofaa kabla ya kuchagua."
      },
      {
        "q": "Nihifadhi nini baada ya kutembelea?",
        "a": "Andika maswali ambayo hayajajibiwa, picha za kasoro na ahadi za matengenezo. Hifadhi pia pin ili usichanganye nyumba ulizotembelea."
      }
    ],
    "cta": {
      "label": "Tafuta nyumba za familia",
      "href": "/search?region=Dar%20es%20Salaam&district=Kinondoni"
    }
  },
  {
    "slug": "mkataba-wa-kupanga-nyumba",
    "title": "Kabla ya kusaini mkataba wa nyumba: maswali ya kupitia",
    "description": "Pitia majina, nyumba, malipo, huduma na ahadi za matengenezo; uliza kuhusu sehemu usiyoielewa kabla ya kusaini.",
    "category": "Vidokezo",
    "date": "2026-11-07",
    "intro": "Umeona nyumba na kuzungumza kuhusu bei. Kabla ya kusaini, linganisha karatasi uliyopewa na mazungumzo hayo. Je, ni nyumba ileile, kiasi kilekile na tarehe zilezile? Orodha hii ni ya kukusaidia kuuliza maswali, si uamuzi kuhusu uhalali wa mkataba wako.",
    "takeaways": [
      "Linganisha maelezo ya mkataba na nyumba uliyoiona.",
      "Tenganisha kodi, amana na gharama nyingine.",
      "Omba ahadi muhimu za matengenezo ziwekwe wazi.",
      "Uliza mtaalamu wa sheria kuhusu kipengele usichoelewa."
    ],
    "sections": [
      {
        "title": "Hakikisha unajua unakubaliana na nani na kuhusu nyumba ipi",
        "blocks": [
          {
            "p": "Pitia majina na mawasiliano ya pande zinazohusika. Ikiwa unazungumza na wakala, uliza anawakilisha nani na ni uthibitisho gani wa mamlaka yake utakaotolewa."
          },
          {
            "checklist": [
              "Anwani, unit au sehemu ya nyumba inayohusika",
              "Tarehe ya kuanza na kipindi kilichoandikwa",
              "Majina na mawasiliano yanayolingana na mazungumzo",
              "Nani atapokea fedha na kutoa kumbukumbu ya malipo"
            ]
          }
        ]
      },
      {
        "title": "Soma kila kiasi kama kipengele tofauti",
        "blocks": [
          {
            "table": {
              "head": [
                "Kiasi",
                "Cha kuuliza"
              ],
              "rows": [
                [
                  "Kodi",
                  "Ni kwa kipindi gani, sarafu gani, na inalipwa lini?"
                ],
                [
                  "Kodi ya awali",
                  "Inalipia miezi ipi kuanzia tarehe gani?"
                ],
                [
                  "Amana",
                  "Inatumika kwa nini na masharti ya kurejeshwa yameelezwa wapi?"
                ],
                [
                  "Huduma na ada",
                  "Ni zipi zimo ndani ya kodi na zipi zinalipwa kando?"
                ]
              ]
            }
          },
          {
            "p": "Kama namba au tarehe inatofautiana na ulivyoambiwa, omba ufafanuzi kabla ya kusaini. Tumia [hesabu ya gharama](/blog/gharama-za-kupanga-nyumba) kukagua jumla."
          }
        ]
      },
      {
        "title": "Rudia ahadi zilizokufanya uchague nyumba",
        "blocks": [
          {
            "p": "Kama ulikubali nyumba kwa sharti bomba litengenezwe, rangi ipakwe au kufuli libadilishwe, uliza kazi hiyo imeelezwa vipi na itakamilika lini. Tenganisha kasoro ulizoona na hali unayotarajia wakati wa kukabidhiwa."
          },
          {
            "p": "Pitia pia maelezo kuhusu kuripoti hitilafu, huduma za pamoja, mabadiliko ya kodi na kuondoka kabla ya kipindi kuisha. Usibashiri maana ya kipengele kisicho wazi."
          }
        ]
      },
      {
        "title": "Usaini baada ya kuelewa, kisha hifadhi kumbukumbu",
        "blocks": [
          {
            "p": "Soma kurasa zote na omba ufafanuzi wa sehemu usiyoielewa. Kwa maswali kuhusu haki, wajibu au athari za masharti, pata ushauri wa mtaalamu wa sheria anayefahamu mazingira yako."
          },
          {
            "p": "Hifadhi nakala ya makubaliano, kumbukumbu za malipo na mawasiliano muhimu. Wakati wa kukabidhiwa nyumba, tumia [orodha ya kuhamia](/blog/orodha-ya-kuhamia-nyumba-mpya) kurekodi hali unayoikuta."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Nikiona kipengele sielewi nifanye nini?",
        "a": "Omba kielezwe kabla ya kusaini. Ikiwa swali ni kuhusu maana ya kisheria au matokeo yake, tafuta ushauri unaohusu mkataba wako."
      },
      {
        "q": "Ahadi ya kutengeneza kitu haijaandikwa; niulize nini?",
        "a": "Uliza kazi inayokusudiwa, nani ataifanya na tarehe inayotarajiwa. Omba maelezo hayo yaonekane kwenye kumbukumbu za makubaliano."
      }
    ],
    "cta": {
      "label": "Tafuta nyumba",
      "href": "/search"
    },
    "updated": "2026-12-10"
  },
  {
    "slug": "kuepuka-matapeli-wa-nyumba",
    "title": "Tangazo la nyumba linatia shaka? Mambo ya kuthibitisha kabla ya malipo",
    "description": "Chunguza nyumba, anayekupangisha na maelezo ya malipo; hifadhi kumbukumbu ikiwa kuna jambo lisiloeleweka.",
    "category": "Usalama",
    "date": "2026-11-07",
    "intro": "Unaambiwa nyumba inapatikana, lakini lazima utume fedha sasa ili isichukuliwe. Kabla ya kuamua, rudi kwenye maswali matatu: nimeithibitisha nyumba yenyewe, ninajua anayehusika nayo, na ninaelewa ninacholipia? Haraka ya mtu mwingine isichukue nafasi ya majibu hayo.",
    "takeaways": [
      "Thibitisha nyumba yenyewe na anayewakilisha mmiliki.",
      "Jina, pin au picha zinazokinzana zinahitaji ufafanuzi.",
      "Usitoe taarifa za siri za benki au pesa za simu.",
      "Hifadhi tangazo, ujumbe na kumbukumbu za malipo."
    ],
    "sections": [
      {
        "title": "Linganisha tangazo na unachoonyeshwa",
        "blocks": [
          {
            "p": "Omba pin na upange namna ya kuona nyumba ndani, si nje pekee. Linganisha vyumba, milango na mazingira na picha za tangazo. Ikiwa picha au anwani inabadilika, uliza sababu kabla ya kuendelea."
          },
          {
            "table": {
              "head": [
                "Jambo lisiloeleweka",
                "Hatua ya kufuatilia"
              ],
              "rows": [
                [
                  "Bei tofauti katika ujumbe na tangazo",
                  "Omba kiasi na kipindi cha malipo vithibitishwe"
                ],
                [
                  "Picha zilezile kwa anwani tofauti",
                  "Uliza ni nyumba ipi inapatikana na ithibitishwe"
                ],
                [
                  "Huwezi kuonyeshwa ndani",
                  "Usichukulie picha kama uthibitisho wa upatikanaji"
                ],
                [
                  "Unakutana na mtu mpya kila hatua",
                  "Uliza kila mmoja anahusika kwa nafasi gani"
                ]
              ]
            }
          }
        ]
      },
      {
        "title": "Jua nani anahusika na nyumba na malipo",
        "blocks": [
          {
            "p": "Uliza unazungumza na mmiliki au mwakilishi, na uthibitisho wa mamlaka yake ni upi. Maelezo ya mlinzi au jirani yanaweza kusaidia kuuliza maswali zaidi, lakini usiyachukulie peke yake kama uthibitisho kamili."
          },
          {
            "p": "Ikiwa jina la anayepokea fedha linatofautiana na maelezo uliyopewa, simama uombe ufafanuzi. Usishiriki PIN, nenosiri au msimbo wa uthibitisho ili mtu “akusaidie” kufanya malipo."
          }
        ]
      },
      {
        "title": "Uliza kila ada inalipia nini",
        "blocks": [
          {
            "p": "Ada ya huduma, malipo ya kushikilia nyumba na kodi si kitu kimoja. Omba maelezo ya huduma, kiasi, mpokeaji na masharti kabla ya kukubali. Hakuna neno moja kwenye ujumbe linalothibitisha kuwa mpango ni salama au ni utapeli."
          },
          {
            "title": "Jibu la kutumia ukishinikizwa",
            "tip": "“Nahitaji kuthibitisha nyumba, anayehusika na maelezo ya malipo kwanza. Tafadhali nitumie hayo kwa maandishi; sitaendelea kwa maelezo yanayokinzana.”"
          },
          {
            "p": "Ukishindwa kuthibitisha jambo muhimu, usiendelee kwa sababu tu unaambiwa kuna mteja mwingine."
          }
        ]
      },
      {
        "title": "Ikiwa tayari umetuma fedha",
        "blocks": [
          {
            "p": "Wasiliana na benki au mtoa huduma wa pesa uliyotumia kupitia njia zake rasmi na ueleze kilichotokea. Hifadhi namba ya muamala, ujumbe na tangazo. Usiamini mtu anayekuomba ada au taarifa za siri ili “akurudishie” fedha."
          },
          {
            "p": "Ikiwa unashuku udanganyifu, toa taarifa kwa mamlaka husika. Kama tangazo liko Ndotoni, tuma kiungo chake na maelezo kwa timu kupitia WhatsApp ili lichunguzwe. Usichapishe taarifa binafsi za wahusika hadharani."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Bei ya chini inaonyesha utapeli?",
        "a": "Bei pekee haitoshi kuamua. Linganisha na nyumba nyingine, uliza kinachojumuishwa na thibitisha nyumba na anayehusika kabla ya malipo."
      },
      {
        "q": "Niripoti vipi tangazo la Ndotoni?",
        "a": "Tuma kiungo cha tangazo na eleza maelezo yanayokinzana au kilichotokea. Hifadhi mawasiliano na kumbukumbu za malipo zinazohusiana."
      }
    ],
    "cta": {
      "label": "Tafuta nyumba",
      "href": "/search"
    },
    "updated": "2026-12-10"
  },
  {
    "slug": "orodha-ya-kuhamia-nyumba-mpya",
    "title": "Siku ya kuhamia: funguo, mita na hali ya nyumba",
    "description": "Jiandae kwa kukabidhiwa nyumba, rekodi hali kabla ya mizigo kuingia na fuatilia mambo yaliyobaki wiki ya kwanza.",
    "category": "Kuhamia",
    "date": "2026-11-07",
    "intro": "Kabla gari la mizigo halijafika, unahitaji kujua nani atakupa funguo na kama nyumba iko tayari. Tenga muda wa kuipitia ikiwa tupu: baada ya makabati na vitanda kuingia, ni vigumu kuona na kurekodi kila kasoro.",
    "takeaways": [
      "Thibitisha muda wa funguo na ufikiaji wa gari la mizigo.",
      "Rekodi hali ya vyumba kabla ya kuingiza vitu.",
      "Pitia funguo, mita na huduma pamoja na anayekukabidhi.",
      "Tuma mambo yaliyobaki kwa maandishi."
    ],
    "sections": [
      {
        "title": "Kabla ya siku ya kuhamia",
        "blocks": [
          {
            "checklist": [
              "Thibitisha tarehe, muda na mtu wa kukabidhi funguo",
              "Uliza kama matengenezo mliyokubaliana yamekamilika",
              "Panga gari na hakikisha njia na geti vinaruhusu ufikiaji",
              "Weka kumbukumbu za makubaliano na malipo mahali pa kuzifikia",
              "Tenga begi la mahitaji ya usiku wa kwanza"
            ]
          },
          {
            "p": "Kama hujapata uthibitisho wa kazi muhimu, uliza kabla ya kuagiza gari. Picha ya kazi iliyokamilika inaweza kusaidia kupanga, lakini ipakague pia unapofika."
          }
        ]
      },
      {
        "title": "Pitia nyumba ikiwa bado tupu",
        "blocks": [
          {
            "table": {
              "head": [
                "Sehemu",
                "Kumbukumbu ya kuchukua"
              ],
              "rows": [
                [
                  "Vyumba, dari na sakafu",
                  "Picha za hali ya kila chumba na kasoro ulizoona"
                ],
                [
                  "Maji",
                  "Bomba, choo, uvujaji na usomaji wa mita ikiwa upo"
                ],
                [
                  "Umeme",
                  "Namba ya mita, hali ya vifaa na hitilafu za kuripoti"
                ],
                [
                  "Milango na geti",
                  "Funguo ulizopewa na kufuli zinazohitaji kushughulikiwa"
                ]
              ]
            }
          },
          {
            "p": "Piga picha pana kuonyesha chumba na picha ya karibu ya kasoro. Tuma maelezo ya kilichopo kwa mwenye nyumba au mwakilishi na uhifadhi majibu; picha pekee haiwezi kueleza kila jambo."
          }
        ]
      },
      {
        "title": "Kubalianeni kuhusu vitu vilivyobaki",
        "blocks": [
          {
            "title": "Ujumbe wa kukabidhiwa",
            "tip": "“Nimepokea funguo leo [tarehe]. Nimeona [kasoro] kwenye [sehemu], picha zimeambatishwa. Naomba mnithibitishie hatua inayofuata na muda wa kushughulikia.”"
          },
          {
            "p": "Uliza utaratibu wa funguo za ziada na ruhusa inayohitajika kabla ya kubadilisha kufuli. Kwa tatizo la umeme au kifaa kisicho salama, usikijaribu kukirekebisha mwenyewe."
          }
        ]
      },
      {
        "title": "Wiki ya kwanza: jifunze utaratibu wa nyumba",
        "blocks": [
          {
            "p": "Hifadhi mawasiliano ya mwenye nyumba, anayesimamia geti na mtu wa kuripoti hitilafu. Uliza ratiba ya taka, utaratibu wa maji na namna ya kulipia huduma za pamoja."
          },
          {
            "p": "Ukigundua jambo jipya baada ya kuhamia, liandike na ulitume mapema. Hifadhi mawasiliano pamoja na [makubaliano yako ya kupanga](/blog/mkataba-wa-kupanga-nyumba) ili kumbukumbu zisipotee kati ya picha na ujumbe wa kila siku."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Nipige picha kabla au baada ya kuingiza mizigo?",
        "a": "Ikiwezekana, kabla. Utapata picha zinazoonyesha hali bila vitu vyako kufunika sakafu, kuta au vifaa."
      },
      {
        "q": "Nikikuta matengenezo hayajakamilika?",
        "a": "Andika yaliyobaki na omba hatua na muda wa kuyashughulikia vithibitishwe. Kama jambo linazuia kuhamia, eleza hilo kabla ya kuendelea na mizigo."
      }
    ],
    "cta": {
      "label": "Bado unatafuta? Angalia nyumba",
      "href": "/search"
    },
    "updated": "2026-12-10"
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(p => p.slug === slug);
}

const blockText = (b: Block): string =>
  'p' in b ? b.p : 'list' in b ? b.list.join(' ') : 'checklist' in b ? b.checklist.join(' ')
  : 'tip' in b ? b.tip : 'warn' in b ? b.warn : b.table.rows.flat().join(' ');

export function readingMinutes(post: BlogPost): number {
  const text = [post.intro, ...post.sections.flatMap(s => s.blocks.map(blockText)), ...post.faqs.map(f => f.a)].join(' ');
  return Math.max(2, Math.round(text.split(/\s+/).length / 180));
}
