/* =====================================================================
   Broo app · Layer 5: screens and experiences
   Uses only BRODS components (ds/ui.js) and tokens (ds/tokens.css).
   Business logic, flows and saved data (localStorage "bro-v1") are
   unchanged from the pre-design-system version.
   ===================================================================== */
(function(){
'use strict';
const {UI,BRO,icon,esc,Theme}=window.BRODS;
const $=s=>document.querySelector(s);
const km=n=>String(n).replace('.',',');
const lst=a=>a.length<2?(a[0]||''):a.slice(0,-1).join(', ')+' ja '+a[a.length-1];

/* ---------- content data ---------- */
const T={treeni:['Treenibro','Joku, joka ei anna luovuttaa.'],kahvi:['Kahvibro','Pitkät jutut, kolmas kuppi.'],peli:['Pelibro','Lauta, konsoli tai molemmat.'],seikkailu:['Seikkailubro','Telttaan perjantaina, kotiin sunnuntaina.'],kulttuuri:['Kulttuuribro','Keikat, leffat, näyttelyt.'],bestis:['Paras kaveri','Se, jolle soitat ensimmäisenä.']};
const INTS=['Kahvi','Sauna','Avantouinti','Frisbeegolf','Maastopyöräily','Kiipeily','Juoksu','Sali','Ultimate','Lautapelit','Videopelit','Anime','Kirjat','Podcastit','Leffat','Keikat','Synat','Valokuvaus','Ruoanlaitto','Ramen','Keramiikka','Kalastus','Koodaus','Retkeily','Stand up'];
const AX=[['Introvertti','Ekstrovertti','introvertteja','ekstrovertteja'],['Suunnittelija','Spontaani','suunnittelijoita','spontaaneja'],['Sohvaperuna','Seikkailija','sohvaperunoita','seikkailijoita']];
const CITIES=['Helsinki','Espoo','Vantaa','Tampere','Turku','Oulu','Jyväskylä'];
const Q={Kahvi:'Paras kahvila tässä kaupungissa – ja miksi?',Sauna:'Puu- vai sähkökiuas? Tähän on vain yksi oikea vastaus.',Avantouinti:'Missä on lempiavantosi?',Frisbeegolf:'Mikä rata on mielestäsi yliarvostettu?',Maastopyöräily:'Mikä on paras polku, jonka tiedät lähellä?',Kiipeily:'Boulder vai köysi? Ja mikä sali?',Juoksu:'Juoksetko yksin vai musiikin kanssa?',Ultimate:'Pelaatko jossain porukassa vai pickup-pelejä?',Lautapelit:'Mikä lautapeli on aliarvostettu?',Videopelit:'Mitä pelaat nyt – ja onko se hyvä?',Anime:'Mikä anime pitäisi katsoa seuraavaksi?',Kirjat:'Mikä kirja on muuttanut ajatteluasi?',Podcastit:'Yksi podcast, jota suosittelet kaikille?',Leffat:'Viimeisin leffa, josta et päässyt yli?',Keikat:'Paras keikka, jolla olet ikinä ollut?',Synat:'Analogi vai softa? Mitä sinulla on studiossa?',Valokuvaus:'Filmi vai digi? Näytä paras kuva!',Ruoanlaitto:'Mikä on nimikkoruokasi?',Ramen:'Missä on kaupungin paras ramen?',Keramiikka:'Mitä teit viimeksi dreijalla?',Kalastus:'Heittäen vai pilkkien?',Koodaus:'Mitä koodaat huvikseen?',Retkeily:'Kansallispuisto, jossa pitää käydä?','Stand up':'Kuka on Suomen hauskin koomikko nyt?',Sali:'Aamu- vai iltatreenaaja?'};

const P=[
{id:'aino',n:'ReipasKuikka',a:29,hk:{min:20,max:45},ar:'Kallio',km:1.8,v:1,ty:['treeni','kahvi'],in:['Frisbeegolf','Kahvi','Synat','Keikat','Avantouinti'],pe:[70,75,60],bio:'Muutin Oulusta Helsinkiin vuosi sitten, ja kaikki kaverit on edelleen Oulussa. Etsin jonkun, jonka kanssa heitetään frisbeegolfia sateella ja valitetaan siitä kahvilla.',pr:[['Täydellinen sunnuntai','Avanto, pulla, rata Malmilla.'],['Opetan sinulle','Rystyheiton, jolla on oikeasti suunta.'],['Punainen lippu','Jos kuittaat viestin vasta kolmen päivän päästä.']],ac:['Frisbeegolfkierros Malmilla','Kahvit Kalliossa','Keikka Tavastialla'],art:{bg:'sun',c2:'tomato',sk:'skin-2',h:'bun',hc:'clay',sh:'cobalt'}},
{id:'jere',n:'SitkeäMäyrä',a:34,hk:{min:25,max:55},ar:'Leppävaara, Espoo',km:6.4,v:1,ty:['seikkailu','peli'],in:['Maastopyöräily','Lautapelit','Retkeily','Sauna','Ruoanlaitto'],pe:[45,30,85],bio:'Kaksi lasta, yksi koira ja kolme maastopyörää. Kaverit katosivat ruuhkavuosiin. Haen porukkaa Nuuksion poluille ja tiistain lautapeli-iltoihin.',pr:[['Täydellinen sunnuntai','Aamulenkki pyörällä ennen kuin muut herää.'],['Opetan sinulle','Ketjun vaihdon metsässä ilman kiroilua. Melkein.'],['Punainen lippu','Laskee lautapelissä vuoroja ääneen.']],ac:['Polkuajo Nuuksiossa','Lautapeli-ilta','Saunailta Löylyssä'],art:{bg:'sky',c2:'ink',sk:'skin-4',h:'short',hc:'bark',sh:'tomato',acc:'gl'}},
{id:'tuan',n:'UteliasKettu',a:30,hk:{min:20,max:45},ar:'Kamppi',km:0.9,v:0,ty:['kahvi','seikkailu'],in:['Valokuvaus','Ramen','Kiipeily','Keikat','Retkeily'],pe:[65,85,75],bio:'Kuvaan filmille ja syön ramenia vähintään kerran viikossa. Haluan kaverin, joka sanoo “joo” ennen kuin kysymys on loppunut.',pr:[['Täydellinen sunnuntai','Filmirulla, metro päätepysäkille ja katsotaan mitä löytyy.'],['Opetan sinulle','Miten kuvataan ihmisiä niin, ettei se ole kiusallista.'],['Punainen lippu','“Mä en oikein tykkää kokeilla uusia ruokia.”']],ac:['Ramen-kierros keskustassa','Kuvauskävely Suomenlinnassa','Boulderointi'],art:{bg:'tomato',c2:'blush',sk:'skin-6',h:'curly',hc:'ink',sh:'ink'}},
{id:'fatima',n:'SinnikäsPeura',a:33,hk:{min:20,max:50},ar:'Itäkeskus',km:8.1,v:1,ty:['treeni','kahvi'],in:['Juoksu','Ruoanlaitto','Podcastit','Retkeily','Kirjat'],pe:[60,25,55],bio:'Juoksen puolimaratonin keväällä ja tarvitsen jonkun, joka ei anna luovuttaa. Palkinnoksi kokkaan sulle maailman parhaat samosat.',pr:[['Täydellinen sunnuntai','Pitkä lenkki, iso brunssi, podcast ja päiväunet.'],['Opetan sinulle','Mausteiden paahtamisen. Elämäsi muuttuu.'],['Punainen lippu','Peruu treenit viisi minuuttia ennen.']],ac:['Lenkki Vuosaaren rannassa','Kokkausilta','Kirjastokahvit Oodissa'],art:{bg:'cobalt',c2:'sun',sk:'skin-8',h:'hijab',hc:'ink',sh:'sun'}},
{id:'oskari',n:'NokkelaOrava',a:23,ph:0,hk:{min:18,max:35},ar:'Otaniemi, Espoo',km:9.7,v:0,ty:['peli','treeni'],in:['Koodaus','Videopelit','Ultimate','Anime','Lautapelit'],pe:[40,55,50],bio:'Teekkari, joka on yllättävän hyvä ultimatessa. Etsin co-op-kaveria ja jonkun, joka lähtee tiistain pickup-peleihin.',pr:[['Täydellinen sunnuntai','Game jam, pizzaa ja liian monta tuntia.'],['Opetan sinulle','Frisbeen heittämisen niin, että se lentää eikä putoa.'],['Punainen lippu','Konsolisota-argumentit vuonna 2026.']],ac:['Ultimate-pickup Otaniemessä','Co-op-ilta','Anime-maraton'],art:{bg:'lilac',c2:'cobalt',sk:'skin-1',h:'cap',hc:'rust',sh:'ink'}},
{id:'mikko',n:'LupsakkaHauki',a:41,hk:{min:25,max:60},ar:'Herttoniemi',km:5.3,v:1,ty:['seikkailu','bestis'],in:['Kalastus','Sauna','Avantouinti','Stand up','Ruoanlaitto'],pe:[55,50,70],bio:'Eronnut, kaksi teiniä ja liikaa vapaa-aikaa joka toinen viikonloppu. Kaipaan porukkaa, jonka kanssa nauretaan ihan kunnolla.',pr:[['Täydellinen sunnuntai','Pilkkimässä aamulla, savusaunassa illalla.'],['Opetan sinulle','Ahvenen fileoinnin kahdessa minuutissa.'],['Punainen lippu','Ei osaa nauraa itselleen.']],ac:['Pilkkireissu','Stand up -klubi','Saunailta'],art:{bg:'mint',c2:'tomato',sk:'skin-3',h:'buzz',hc:'ash',sh:'cobalt',acc:'gl'}},
{id:'hanna',n:'RaikasHylje',a:38,hk:{min:25,max:60},ar:'Lauttasaari',km:4.0,v:1,ty:['kulttuuri','treeni'],in:['Avantouinti','Kirjat','Juoksu','Keikat','Stand up'],pe:[75,60,65],bio:'Avantouimari, kirjahullu ja ikuinen keikkojen eturivissä seisoja. Etsin jonkun, jolle voi laittaa viestin “lähdetkö tänään?”.',pr:[['Täydellinen sunnuntai','Avanto seitsemältä, dekkari puoleenpäivään.'],['Opetan sinulle','Avantouinnin ilman kiljumista.'],['Punainen lippu','Spoilaa kirjojen loppuja.']],ac:['Avantouinti Lauttasaaressa','Kirjakerho','Keikka'],art:{bg:'blush',c2:'cobalt',sk:'skin-2',h:'long',hc:'wheat',sh:'ink'}},
{id:'noa',n:'HiljainenPöllö',a:31,hk:{min:20,max:45},ar:'Vallila',km:3.2,v:1,ty:['kulttuuri','bestis'],in:['Leffat','Kirjat','Keramiikka','Podcastit','Kahvi'],pe:[30,60,40],bio:'Introvertti, joka tykkää ihmisistä pieninä annoksina. Pidän kirjakerhoa, johon tarvitaan kipeästi joku, joka oikeasti lukee kirjan.',pr:[['Täydellinen sunnuntai','Leffa yksin, keskustelu siitä kaksin.'],['Opetan sinulle','Kupin dreijaamisen. Ensimmäinen on ruma, ja se on ok.'],['Punainen lippu','Puhuu leffateatterissa.']],ac:['Elokuvateatteri Orion','Keramiikkakurssi','Kirjakerho'],art:{bg:'lemon',c2:'tomato',sk:'skin-5',h:'short',hc:'cobalt',sh:'ink',acc:'gl'}},
{id:'leila',n:'KetteräNäätä',a:26,hk:{min:20,max:40},ar:'Sörnäinen',km:2.5,v:1,ty:['seikkailu','kulttuuri'],in:['Kiipeily','Keramiikka','Anime','Synat','Ramen'],pe:[60,70,70],bio:'Kiipeilen, dreijaan ja teen synamusiikkia liian myöhään yöllä.',pr:[['Täydellinen sunnuntai','Boulderia, ramenia, studio.'],['Opetan sinulle','Heel hookin.'],['Punainen lippu','“En mä oo luova.” Kaikki on.']],ac:['Boulderointi','Ramen','Synajami'],art:{bg:'ink',c2:'tomato',sk:'skin-7',h:'long',hc:'ink',sh:'sun'}}
];
/* more sample people: adults 19–61 and a few 16–17 (shown only to 16–17) */
P.push(...[{"id": "elias", "n": "VikkeläJänis", "a": 27, "ar": "Töölö", "km": 2.1, "v": 1, "ty": ["treeni", "kahvi"], "in": ["Juoksu", "Kahvi", "Podcastit", "Kirjat", "Leffat"], "pe": [45, 70, 60], "bio": "Juoksen Töölönlahden ympäri joka aamu ja kuuntelen samalla liikaa podcasteja. Etsin lenkkikaveria, jonka kanssa voi jatkaa juttua kahvilla.", "pr": [["Täydellinen sunnuntai", "Pitkä lenkki, kanelipulla ja hyvä kirja."], ["Opetan sinulle", "Intervallit, jotka eivät tunnu kidutukselta."], ["Punainen lippu", "Lopettaa lenkin kesken ja sanoo sitä palauttavaksi."]], "ac": ["Aamulenkki Töölönlahdella", "Kahvit Kampissa", "Podcast-ilta"], "art": {"bg": "mint", "c2": "cobalt", "sk": "skin-2", "h": "short", "hc": "wheat", "sh": "ink"}}, {"id": "sanni", "n": "LempeäSiili", "a": 31, "ar": "Vallila", "km": 3.4, "v": 1, "ty": ["kulttuuri", "kahvi"], "in": ["Keramiikka", "Ruoanlaitto", "Retkeily", "Kahvi", "Kirjat"], "pe": [40, 35, 55], "bio": "Dreijaan kulhoja, joista ainakin puolet ovat käyttökelpoisia. Haluaisin porukan, jonka kanssa kokataan kerran kuussa jotain uutta.", "pr": [["Täydellinen sunnuntai", "Kirpputorikierros ja iso brunssi."], ["Opetan sinulle", "Kulhon sorvaamisen alusta loppuun."], ["Punainen lippu", "Ei syö mitään vihreää."]], "ac": ["Keramiikkailta", "Kokkausilta", "Retki Sipoonkorpeen"], "art": {"bg": "rose", "c2": "sun", "sk": "skin-1", "h": "bun", "hc": "rust", "sh": "cobalt"}}, {"id": "pekka", "n": "RentoAhven", "a": 52, "ar": "Malmi", "km": 7.2, "v": 1, "ty": ["seikkailu", "bestis"], "in": ["Kalastus", "Sauna", "Retkeily", "Frisbeegolf", "Ruoanlaitto"], "pe": [55, 40, 65], "bio": "Lapset muuttivat pois ja huomasin, että kaverit ovat hajonneet ympäri Suomea. Kaipaan saunaseuraa ja jonkun, joka lähtee kalaan arkiaamuna.", "pr": [["Täydellinen sunnuntai", "Aamuvirvelöinti ja savustettu ahven."], ["Opetan sinulle", "Perhon sitomisen."], ["Punainen lippu", "Valittaa säästä koko kalareissun."]], "ac": ["Kalareissu Vanhankaupunginkoskelle", "Saunailta", "Frisbeegolf Malmilla"], "art": {"bg": "sky", "c2": "tomato", "sk": "skin-3", "h": "buzz", "hc": "ash", "sh": "sun", "acc": "gl"}, "pend": 1}, {"id": "linh", "n": "ValpasKurki", "a": 28, "ar": "Herttoniemi", "km": 5.1, "v": 1, "ty": ["seikkailu", "kulttuuri"], "in": ["Valokuvaus", "Ramen", "Keikat", "Kiipeily", "Leffat"], "pe": [60, 80, 75], "bio": "Kuvaan katuvaloja ja keikkoja ja etsin aina uutta ramenpaikkaa. Hyvä kaveri sanoo ”mennään” ennen kuin ehdin kysyä.", "pr": [["Täydellinen sunnuntai", "Boulderia, ramenia ja yökuvausta."], ["Opetan sinulle", "Miten kuvataan hämärässä ilman salamaa."], ["Punainen lippu", "Selaa puhelinta koko keikan ajan."]], "ac": ["Ramen-kierros", "Kuvauskävely Kalliossa", "Keikka Kuudennella linjalla"], "art": {"bg": "lilac", "c2": "sun", "sk": "skin-6", "h": "long", "hc": "ink", "sh": "tomato"}}, {"id": "abdi", "n": "TomeraKarhu", "a": 33, "ar": "Vuosaari", "km": 11.0, "v": 1, "ty": ["treeni", "bestis"], "in": ["Sali", "Juoksu", "Ruoanlaitto", "Podcastit", "Ultimate"], "pe": [65, 55, 60], "bio": "Valmentaja ammatiltaan, kotikokki harrastukseltaan. Etsin treenikaveria, joka jaksaa myös jutella treenin jälkeen.", "pr": [["Täydellinen sunnuntai", "Pitkä lenkki rannassa ja iso perheateria."], ["Opetan sinulle", "Kyykyn tekniikan niin, että selkä kiittää."], ["Punainen lippu", "Ei koskaan kysy kuulumisia."]], "ac": ["Salitreeni", "Lenkki Vuosaaren rannassa", "Kokkausilta"], "art": {"bg": "sun", "c2": "cobalt", "sk": "skin-8", "h": "buzz", "hc": "ink", "sh": "cobalt"}}, {"id": "marja", "n": "VirkeäJoutsen", "a": 61, "ar": "Munkkivuori", "km": 4.6, "v": 1, "ty": ["kulttuuri", "treeni"], "in": ["Avantouinti", "Kirjat", "Retkeily", "Kahvi", "Keikat"], "pe": [55, 45, 60], "bio": "Eläkkeellä, mutta en hidastamassa. Uin avannossa ympäri vuoden ja käyn konserteissa useammin kuin lapseni. Uudet tuttavuudet ovat aina tervetulleita.", "pr": [["Täydellinen sunnuntai", "Avanto, kahvi ja lehti, sitten metsään."], ["Opetan sinulle", "Avantouinnin ilman kiljumista."], ["Punainen lippu", "Puhuu kirjan lopun ennen kuin olet lukenut sen."]], "ac": ["Avantouinti Munkkiniemessä", "Kirjakerho", "Konsertti Musiikkitalossa"], "art": {"bg": "blush", "c2": "cobalt", "sk": "skin-2", "h": "short", "hc": "ash", "sh": "ink", "acc": "gl"}}, {"id": "jonas", "n": "HilpeäVaris", "a": 24, "ar": "Lauttasaari", "km": 4.2, "v": 0, "ty": ["peli", "kulttuuri"], "in": ["Ultimate", "Synat", "Keikat", "Kahvi", "Videopelit"], "pe": [60, 75, 70], "bio": "Puhun suomea, ruotsia ja syntikkaa. Teen musiikkia yöllä ja pelaan ultimatea päivällä. Etsin bändikavereita ja pelikavereita.", "pr": [["Täydellinen sunnuntai", "Pickup-peli rannalla ja studio illalla."], ["Opetan sinulle", "Ensimmäisen biitin tekemisen."], ["Punainen lippu", "Ei kuuntele mitään vuoden 2010 jälkeen tehtyä."]], "ac": ["Ultimate-pickup", "Synajami", "Keikka Tavastialla"], "art": {"bg": "cobalt", "c2": "sun", "sk": "skin-1", "h": "curly", "hc": "wheat", "sh": "tomato"}}, {"id": "katja", "n": "VauhdikasIlves", "a": 44, "ar": "Matinkylä, Espoo", "km": 9.3, "v": 1, "ty": ["seikkailu", "peli"], "in": ["Maastopyöräily", "Sauna", "Lautapelit", "Retkeily", "Kahvi"], "pe": [50, 35, 80], "bio": "Kaksi teiniä, yksi maastopyörä ja liian vähän aikuisia, joiden kanssa tehdä juttuja. Lautapeli-illat ja polkulenkit kiinnostavat.", "pr": [["Täydellinen sunnuntai", "Polkuajo Nuuksiossa ja sauna."], ["Opetan sinulle", "Ketjun vaihdon kymmenessä minuutissa."], ["Punainen lippu", "Ottaa lautapelit liian vakavasti. Tai ei tarpeeksi vakavasti."]], "ac": ["Polkuajo", "Lautapeli-ilta", "Saunailta"], "art": {"bg": "tomato", "c2": "blush", "sk": "skin-4", "h": "long", "hc": "bark", "sh": "ink"}}, {"id": "rasmus", "n": "NauravaSorsa", "a": 38, "ar": "Kallio", "km": 1.2, "v": 1, "ty": ["kulttuuri", "bestis"], "in": ["Stand up", "Leffat", "Podcastit", "Keikat", "Kahvi"], "pe": [70, 60, 45], "bio": "Kirjoitan vitsejä, joista puolet toimivat. Etsin kaveria, joka lähtee open mic -iltaan ja kertoo rehellisesti, mikä ei naurattanut.", "pr": [["Täydellinen sunnuntai", "Leffa, falafel ja stand up -klubi."], ["Opetan sinulle", "Miten tarinan saa naurattamaan."], ["Punainen lippu", "Nauraa vain omille vitseilleen."]], "ac": ["Stand up -klubi", "Leffailta", "Podcastin äänitys"], "art": {"bg": "lemon", "c2": "cobalt", "sk": "skin-3", "h": "short", "hc": "coffee", "sh": "cobalt"}, "pend": 1}, {"id": "yasmin", "n": "NotkeaTiainen", "a": 26, "ar": "Kamppi", "km": 0.7, "v": 1, "ty": ["peli", "seikkailu"], "in": ["Kiipeily", "Anime", "Videopelit", "Ramen", "Lautapelit"], "pe": [35, 60, 70], "bio": "Päivällä koodaan, illalla boulderoin tai pelaan. Etsin kaveria, jonka kanssa voi katsoa koko kauden kerralla ilman tuomitsemista.", "pr": [["Täydellinen sunnuntai", "Boulderia ja anime-maraton."], ["Opetan sinulle", "Ensimmäisen boulderreitin lukemisen."], ["Punainen lippu", "Spoilaa juonen kysymättä."]], "ac": ["Boulderointi", "Anime-ilta", "Ramen-kierros"], "art": {"bg": "ink", "c2": "tomato", "sk": "skin-7", "h": "hijab", "hc": "cobalt", "sh": "sun"}}, {"id": "ville", "n": "TarkkaMajava", "a": 47, "ar": "Tikkurila, Vantaa", "km": 13.5, "v": 1, "ty": ["seikkailu", "treeni"], "in": ["Maastopyöräily", "Sauna", "Ruoanlaitto", "Kalastus", "Retkeily"], "pe": [50, 30, 75], "bio": "Insinööri, joka korjaa ensin ja lukee ohjeet sitten. Pyöräilen Sipoonkorvessa ja grillaan ympäri vuoden.", "pr": [["Täydellinen sunnuntai", "Pyörälenkki ja grilli lumisateessa."], ["Opetan sinulle", "Ketjun puhdistuksen kunnolla."], ["Punainen lippu", "Valittaa pyörän hinnasta."]], "ac": ["Polkulenkki Sipoonkorvessa", "Grilli-ilta", "Saunailta"], "art": {"bg": "mint", "c2": "tomato", "sk": "skin-5", "h": "cap", "hc": "bark", "sh": "ink"}, "pend": 1}, {"id": "olga", "n": "HaaveilevaLokki", "a": 35, "ar": "Hakaniemi", "km": 1.9, "v": 1, "ty": ["kulttuuri", "kahvi"], "in": ["Synat", "Keikat", "Valokuvaus", "Kahvi", "Leffat"], "pe": [55, 65, 50], "bio": "Muutin Helsinkiin Pietarista viisi vuotta sitten. Käyn keikoilla, kuvaan filmille ja kaipaan kaveria, jonka kanssa jutella musiikista kahvin ääressä.", "pr": [["Täydellinen sunnuntai", "Levykauppa, kahvi ja illalla keikka."], ["Opetan sinulle", "Filmin kehittämisen kotona."], ["Punainen lippu", "Sanoo, ettei pidä mistään musiikista."]], "ac": ["Levykauppakierros", "Keikka", "Kahvit Hakaniemen hallissa"], "art": {"bg": "sky", "c2": "ink", "sk": "skin-1", "h": "bun", "hc": "ink", "sh": "tomato"}}, {"id": "kai", "n": "UneliasMyyrä", "a": 29, "ar": "Sörnäinen", "km": 2.4, "v": 1, "ty": ["kulttuuri", "kahvi"], "in": ["Keramiikka", "Leffat", "Kirjat", "Podcastit", "Kahvi"], "pe": [30, 45, 40], "bio": "Kirjastonhoitaja ja hidas lukija. Pidän pienistä porukoista ja pitkistä keskusteluista. Etsin leffakaveria, joka jää vielä juttelemaan.", "pr": [["Täydellinen sunnuntai", "Kirjasto, leffa ja kakkupala."], ["Opetan sinulle", "Hyvän kirjan löytämisen kolmessa minuutissa."], ["Punainen lippu", "Puhuu elokuvan aikana."]], "ac": ["Leffailta Orionissa", "Keramiikkakurssi", "Kirjakerho"], "art": {"bg": "lilac", "c2": "sun", "sk": "skin-4", "h": "short", "hc": "rust", "sh": "cobalt", "acc": "gl"}}, {"id": "tuomas", "n": "ViisasTikka", "a": 22, "ar": "Otaniemi, Espoo", "km": 9.8, "v": 0, "ty": ["peli", "treeni"], "in": ["Koodaus", "Lautapelit", "Videopelit", "Sali", "Anime"], "pe": [45, 50, 55], "bio": "Opiskelen tietotekniikkaa ja käyn salilla tasapainon vuoksi. Etsin porukkaa lautapeli-iltoihin ja game jameihin.", "pr": [["Täydellinen sunnuntai", "Game jam ja pizza."], ["Opetan sinulle", "Ensimmäisen pelin tekemisen viikonlopussa."], ["Punainen lippu", "Ei koskaan lue pelin sääntöjä."]], "ac": ["Lautapeli-ilta", "Game jam", "Salitreeni"], "art": {"bg": "rose", "c2": "cobalt", "sk": "skin-2", "h": "curly", "hc": "coffee", "sh": "ink"}}, {"id": "helmi", "n": "PirteäKotka", "a": 55, "ar": "Kulosaari", "km": 6.0, "v": 1, "ty": ["treeni", "kulttuuri"], "in": ["Avantouinti", "Juoksu", "Keikat", "Stand up", "Kahvi"], "pe": [75, 55, 70], "bio": "Juoksen maratoneja ja käyn stand upissa nauramassa. Etsin uusia ystäviä, joiden kanssa voi tehdä molempia.", "pr": [["Täydellinen sunnuntai", "Pitkä lenkki, avanto ja illalla klubi."], ["Opetan sinulle", "Maratonin tankkauksen."], ["Punainen lippu", "Ei koskaan ehdi."]], "ac": ["Lenkki Kulosaaressa", "Stand up -klubi", "Avantouinti"], "art": {"bg": "sun", "c2": "tomato", "sk": "skin-3", "h": "long", "hc": "wheat", "sh": "cobalt"}}, {"id": "daniel", "n": "PohtivaMursu", "a": 41, "ar": "Pasila", "km": 3.0, "v": 1, "ty": ["peli", "kahvi"], "in": ["Lautapelit", "Koodaus", "Kahvi", "Anime", "Podcastit"], "pe": [40, 70, 45], "bio": "Ohjelmistoarkkitehti ja raskaiden strategiapelien ystävä. Etsin pelikavereita, jotka jaksavat neljän tunnin pelin ja sen jälkeisen analyysin.", "pr": [["Täydellinen sunnuntai", "Pitkä strategiapeli ja hyvä kahvi."], ["Opetan sinulle", "Pelin säännöt kymmenessä minuutissa."], ["Punainen lippu", "Laskee siirtoja ääneen."]], "ac": ["Lautapeli-ilta", "Kahvit Pasilassa", "Anime-ilta"], "art": {"bg": "cobalt", "c2": "tomato", "sk": "skin-6", "h": "short", "hc": "ink", "sh": "sun", "acc": "gl"}}, {"id": "veeti", "n": "RohkeaPeippo", "a": 17, "ar": "Tapiola, Espoo", "km": 8.1, "v": 1, "ty": ["peli", "treeni"], "in": ["Koodaus", "Videopelit", "Lautapelit", "Ultimate", "Anime"], "pe": [45, 55, 55], "bio": "Lukiolainen, joka tekee omia pelejä ja pelaa ultimatea. Etsin kavereita game jameihin ja lautapeli-iltoihin.", "pr": [["Täydellinen sunnuntai", "Pelin koodaus ja ultimate-treenit."], ["Opetan sinulle", "Pelimoottorin perusteet."], ["Punainen lippu", "Kopioi läksyt."]], "ac": ["Game jam", "Ultimate-treenit", "Lautapeli-ilta"], "art": {"bg": "sky", "c2": "sun", "sk": "skin-2", "h": "short", "hc": "wheat", "sh": "tomato"}, "hk": {"min": 16, "max": 17}}, {"id": "iida", "n": "VikkeläOrava", "a": 16, "ar": "Kallio", "km": 1.5, "v": 1, "ty": ["kulttuuri", "seikkailu"], "in": ["Kiipeily", "Valokuvaus", "Keikat", "Anime", "Kirjat"], "pe": [55, 70, 70], "bio": "Kuvaan kaupunkia ja boulderoin. Etsin samanikäisiä, jotka lähtevät kuvauskävelylle tai kiipeilemään.", "pr": [["Täydellinen sunnuntai", "Boulderia ja kuvauskävely."], ["Opetan sinulle", "Puhelinkuvien rajaamisen."], ["Punainen lippu", "Ei koskaan vastaa viesteihin."]], "ac": ["Boulderointi", "Kuvauskävely", "Kirjastokäynti"], "art": {"bg": "lemon", "c2": "tomato", "sk": "skin-5", "h": "bun", "hc": "ink", "sh": "cobalt"}, "hk": {"min": 16, "max": 17}}, {"id": "amir", "n": "ReipasHaukka", "a": 17, "ar": "Myyrmäki, Vantaa", "km": 12.0, "v": 1, "ty": ["treeni", "peli"], "in": ["Juoksu", "Videopelit", "Ruoanlaitto", "Leffat", "Ultimate"], "pe": [65, 60, 60], "bio": "Juoksen ja pelaan, ja kotona minä teen ruoan. Etsin kavereita lenkille ja pelaamaan.", "pr": [["Täydellinen sunnuntai", "Lenkki ja pelisessio."], ["Opetan sinulle", "Parhaan falafelin."], ["Punainen lippu", "Valittaa jokaisesta häviöstä."]], "ac": ["Lenkki", "Peli-ilta", "Leffa"], "art": {"bg": "mint", "c2": "cobalt", "sk": "skin-7", "h": "curly", "hc": "ink", "sh": "sun"}, "hk": {"min": 16, "max": 17}}, {"id": "nella", "n": "LämminMuikku", "a": 17, "ar": "Tikkurila, Vantaa", "km": 13.0, "v": 1, "ty": ["kulttuuri", "kahvi"], "in": ["Lautapelit", "Kirjat", "Keramiikka", "Podcastit", "Kahvi"], "pe": [35, 40, 45], "bio": "Luen paljon ja pelaan lautapelejä aina kun joku suostuu. Etsin porukkaa kirja- ja peli-iltoihin.", "pr": [["Täydellinen sunnuntai", "Kirja, kaakao ja lautapeli."], ["Opetan sinulle", "Lautapelin, jota kaikki tykkäävät pelata."], ["Punainen lippu", "Ei suostu häviämään."]], "ac": ["Lautapeli-ilta", "Kirjakerho", "Keramiikkakurssi"], "art": {"bg": "rose", "c2": "cobalt", "sk": "skin-1", "h": "long", "hc": "rust", "sh": "ink"}, "hk": {"min": 16, "max": 17}}]);
const by=id=>P.find(p=>p.id===id);
/* a few people leave requests pending; everyone else accepts (simulated) */
['oskari','mikko'].forEach(i=>by(i).pend=1);
const ME_DEMO={n:'LeppoisaIlves',bd:'1997-05-12',hk:{min:18,max:99},city:'Helsinki',ty:['kahvi','seikkailu','peli'],in:['Kahvi','Maastopyöräily','Lautapelit','Sauna','Keikat','Kiipeily'],pe:[55,65,70],bio:'Uusi kaupungissa, vanha sielu. Etsin porukkaa, jonka kanssa tehdään asioita eikä vain puhuta niistä.',photo:null,art:{bg:'cobalt',c2:'tomato',sk:'skin-3',h:'short',hc:'coffee',sh:'ink'}};
const G=[
{id:'sauna',n:'Torstain Saunaseura',ar:'Sörnäinen',km:2.2,bg:'blush',in:['Sauna','Kahvi','Keikat','Avantouinti'],rh:'Torstaisin klo 19 Sompasaunalla',bio:'Neljä tyyppiä, yksi sauna ja ikuinen väittely löylyn oikeasta lämpötilasta.',mem:[['KetteräNäätä','ink'],['UteliasHauki','cobalt'],['RohkeaTikka','sun']],m:1,g:1},
{id:'kiekko',n:'Kallion Kiekkoveljet',ar:'Kallio',km:1.5,bg:'sun',in:['Frisbeegolf','Kahvi','Sauna'],rh:'Sunnuntaisin Malmin radalla',tool:'nh',bio:'Heitämme huonosti mutta innolla. Kierroksen jälkeen kahvit ja välillä sauna.',mem:[['RaikasKurki','tomato'],['LämminSaukko','cobalt'],['VikkeläJänis','ink'],['RauhallinenMursu','mint']],m:2,g:1},
{id:'taktikot',n:'Tiistain Taktikot',ar:'Vallila',km:3.0,bg:'lilac',in:['Lautapelit','Videopelit','Kahvi','Anime'],rh:'Tiistaisin klo 18 Vallilan kirjastolla',bio:'Raskaita strategiapelejä ja kevyitä partypelejä. Säännöt selitetään aina kahdesti.',mem:[['ReipasMyyrä','tomato'],['LupsakkaHaukka','sun'],['PohtivaMursu','cobalt'],['IloinenSaukko','ink'],['NokkelaKärppä','mint']],m:1,g:0},
{id:'polkijat',n:'Nuuksion Polkijat',ar:'Espoo',km:7.8,bg:'mint',in:['Maastopyöräily','Retkeily','Sauna'],rh:'Lauantaiaamuisin klo 9',tool:'nh',bio:'Polkuja, makkaraa ja satunnaisia kaatumisia. Kaikki tasot tervetulleita, kunhan kypärä on päässä.',mem:[['SitkeäMäyrä','sky'],['HiljainenKettu','tomato'],['KetteräLokki','ink'],['IloinenNäätä','sun'],['HuoletonVästäräkki','cobalt'],['HaaveilevaIlves','lilac']],m:2,g:1},
{id:'avanto',n:'Lautta-avantolaiset',ar:'Lauttasaari',km:4.1,bg:'sky',in:['Avantouinti','Sauna','Juoksu'],rh:'Ma, ke ja pe klo 7',tool:'mc',bio:'Aamuavanto ennen töitä. Kiljuminen kielletty, paitsi ekalla kerralla.',mem:[['RaikasHylje','blush'],['NotkeaHirvi','ink'],['HilpeäPeippo','tomato'],['LempeäKarhu','sun'],['NauravaPöllö','mint'],['PirteäLohi','cobalt'],['VikkeläOrava','lilac']],m:3,g:0},
{id:'etupenkki',n:'Etupenkki',ar:'Kamppi',km:0.8,bg:'lemon',in:['Keikat','Synat','Leffat'],rh:'Aina kun joku hyvä tulee kaupunkiin',bio:'Kolme keikkahullua, jotka ostavat liput ensin ja miettivät myöhemmin.',mem:[['UteliasKettu','tomato'],['TarkkaVaris','cobalt'],['UneliasSorsa','ink']],m:2,g:1},
{id:'seina',n:'Sörkan Seinäkiipeilijät',ar:'Sörnäinen',km:2.6,bg:'rose',in:['Kiipeily','Ramen','Retkeily','Sauna'],rh:'Keskiviikkoisin boulderilla',bio:'Porukka on täynnä, mutta haluamme tutustua muihin porukoihin. Yhteisreissu Ouluun on suunnitteilla.',mem:[['LeppoisaPeura','ink'],['NauravaSorsa','tomato'],['PohtivaKuikka','cobalt'],['VirkeäMäyrä','sun']],m:0,g:1}
];
G.push(...[{"id": "ultimate", "n": "Länsisataman Ultimate", "ar": "Jätkäsaari", "km": 2.9, "bg": "sky", "in": ["Ultimate", "Juoksu", "Kahvi"], "rh": "Tiistaisin ja torstaisin klo 18", "tool": "mc", "bio": "Rento pickup-porukka, joka ottaa pelit tosissaan ja itsensä ei.", "mem": [["HilpeäVaris", "cobalt"], ["RentoKotka", "sun"], ["VauhdikasHylje", "tomato"], ["ViisasSiili", "ink"]], "m": 3, "g": 1}, {"id": "kirjakerho", "n": "Hidas lukupiiri", "ar": "Vallila", "km": 3.2, "bg": "lilac", "in": ["Kirjat", "Kahvi", "Podcastit"], "rh": "Joka toinen sunnuntai klo 15", "bio": "Yksi kirja kuussa, eikä kenenkään tarvitse lukea sitä loppuun.", "mem": [["UneliasMyyrä", "lilac"], ["VirkeäJoutsen", "blush"], ["LempeäSiili", "rose"]], "m": 2, "g": 0}, {"id": "grilli", "n": "Talvigrillaajat", "ar": "Tikkurila", "km": 13.0, "bg": "tomato", "in": ["Ruoanlaitto", "Sauna", "Retkeily"], "rh": "Kerran kuussa lauantaina", "bio": "Grillataan säällä kuin säällä ja saunotaan perään.", "mem": [["TarkkaMajava", "mint"], ["RentoAhven", "sky"], ["ValpasJänis", "sun"]], "m": 2, "g": 1}, {"id": "keikka", "n": "Keikkalista", "ar": "Kallio", "km": 1.0, "bg": "lemon", "in": ["Keikat", "Synat", "Leffat"], "rh": "Kun lippuja on tarjolla", "bio": "Jaetaan keikkavinkit ja mennään porukalla. Uudet tyypit tervetulleita.", "mem": [["HaaveilevaLokki", "sky"], ["ValpasKurki", "lilac"], ["NauravaSorsa", "lemon"], ["TomeraSammakko", "ink"]], "m": 2, "g": 1}, {"id": "nuoretpelit", "n": "Game jam -porukka", "ar": "Tapiola", "km": 8.0, "bg": "cobalt", "in": ["Koodaus", "Videopelit", "Lautapelit"], "rh": "Lauantaisin kirjastolla", "bio": "16–17-vuotiaiden porukka, joka tekee pieniä pelejä ja pelaa niitä yhdessä.", "mem": [["RohkeaPeippo", "sky"], ["UneliasSorsa", "sun"], ["SitkeäJoutsen", "tomato"]], "m": 2, "g": 1, "nu": 1}, {"id": "nuoretkiipeily", "n": "Nuorten boulderporukka", "ar": "Sörnäinen", "km": 2.5, "bg": "mint", "in": ["Kiipeily", "Valokuvaus", "Keikat"], "rh": "Keskiviikkoisin klo 17", "bio": "16–17-vuotiaiden kiipeilyporukka. Kaikki tasot tervetulleita.", "mem": [["VikkeläOrava", "lemon"], ["SinnikäsMuikku", "rose"]], "m": 3, "g": 0, "nu": 1}]);
const GACC={kiekko:1,taktikot:1,etupenkki:1};
const TOOLS={nh:'Nimenhuuto',mc:'myClub',muu:'Muu palvelu'},TIN={nh:'Nimenhuudossa',mc:'myClubissa',muu:'porukan omassa palvelussa'},TURL={nh:'https://www.nimenhuuto.com',mc:'https://www.myclub.fi'};
const GCOL=['sun','mint','lilac','sky','lemon','rose'];


/* ---------- state (unchanged shape: preserves saved user data) ---------- */
const KEY='bro-v1';
const fresh=()=>({me:null,ob:{s:0,d:{ap:'',n:'',bd:'',city:'',ty:[],in:[],pe:[50,50,50],photo:null}},v:'disc',back:'disc',pid:null,cid:null,seg:'brot',seen:[],sent:[],bros:['leila'],inc:['noa'],blk:[],chats:{leila:[{f:'th',t:'Moi! Huomasin että säkin kiipeilet. Ootko käynyt Sörkan uudella boulderpaikalla?'},{f:'me',t:'En vielä! Onko se hyvä?'},{f:'th',t:'Tosi hyvä. Lähdetkö torstaina kokeilemaan?'}]},ur:{leila:1},plus:{st:'free',days:14,start:0,bill:'m'},set:{dist:1,hide:0,ver:0,read:1,notif:1,theme:'auto'},fkm:15,edit:0,ui:null,typing:null,dseg:'b',myg:['sauna'],gapp:[],cg:[],gset:{},gchats:{sauna:[{f:'sys',t:'Torstain Saunaseura · Torstaisin klo 19'},{f:'UteliasHauki',t:'Torstaina taas? Sompa aukeaa seitsemältä.'},{f:'KetteräNäätä',t:'Mä tuon pullaa.'},{f:'RohkeaTikka',t:'Pitäiskö meidän ottaa yksi uusi tyyppi mukaan? Lauteilla on tilaa.'}]},gur:{sauna:1},ginv:[],gm:[],gmok:[],gid:null,gcid:null,gback:'disc',gcback:'conn'});
let S=fresh();
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.ob)S={...fresh(),...s,ui:null,typing:null}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({...S,ui:null,typing:null}))}catch(e){}};

/* ---------- domain logic ---------- */
function syn(p){
  const me=S.me,sh=p.in.filter(i=>me.in.includes(i)),st=p.ty.filter(t=>me.ty.includes(t));
  const d=p.pe.map((v,i)=>Math.abs(v-me.pe[i]));
  let sc=50+sh.length*9+st.length*7+Math.round((300-d.reduce((a,b)=>a+b,0))/18)-Math.round(p.km);
  sc=Math.max(58,Math.min(97,sc));
  const r=[];
  if(sh.length)r.push(['spark',sh.length>1?`Yhteiset jutut: ${lst(sh.slice(0,3))}`:`Yhteinen juttu: ${sh[0]}`]);
  if(st.length)r.push(['people',`Te molemmat etsitte: ${lst(st.map(t=>T[t][0].toLowerCase()))}`]);
  const mi=d.indexOf(Math.min(...d));
  if(d[mi]<22){const hi=(p.pe[mi]+me.pe[mi])/2>50;r.push(['verified',`Molemmat ${AX[mi][hi?3:2]} – teillä on sama tempo.`])}
  else r.push(['verified',`Te tasapainotatte toisianne: hän on ${p.pe[mi]>50?AX[mi][1]:AX[mi][0]}, sinä ${me.pe[mi]>50?AX[mi][1]:AX[mi][0]}.`.toLowerCase().replace(/^t/,'T')]);
  r.push(['walk',p.km<3?`Vain ${km(p.km)} km päässä – melkein kävelymatka.`:`${km(p.km)} km päässä sinusta.`]);
  return {sc,r:r.slice(0,3),sh};
}
/* age limit + who I'm looking for: a match needs both people inside each other's search */
const MIN_AGE=16,ADULT=18,MAX_AGE=99;
/* Nicknames: Broo shows no real names (and nothing that tells gender). Random Finnish adjective + animal,
   unique per user. Taken = every nickname Broo knows; a real service checks this on the server. */
const NICK_A=['Utelias','Leppoisa','Ketterä','Rohkea','Rauhallinen','Iloinen','Sitkeä','Pirteä','Tarkka','Lempeä','Reipas','Vikkelä','Hilpeä','Viisas','Notkea','Huoleton','Tomera','Raikas','Sinnikäs','Nokkela','Valpas','Lupsakka','Vauhdikas','Hiljainen','Unelias','Haaveileva','Rento','Lämmin','Virkeä','Naurava','Pohtiva','Uninen'];
const NICK_B=['Saukko','Ilves','Kettu','Majava','Siili','Orava','Kuikka','Tikka','Lokki','Mursu','Peura','Kärppä','Pöllö','Hylje','Karhu','Hirvi','Näätä','Sammakko','Västäräkki','Varis','Sorsa','Kurki','Joutsen','Hauki','Ahven','Lohi','Muikku','Mäyrä','Jänis','Myyrä','Kotka','Haukka','Tiainen','Peippo'];
const takenNicks=()=>new Set([...P.map(p=>p.n),...G.flatMap(g=>g.mem.map(m=>m[0])),...((S&&S.cg)||[]).flatMap(g=>g.mem.map(m=>m[0]))].map(n=>n.toLowerCase()));
const nickFmt=v=>/^[A-Za-zÅÄÖåäö0-9]{3,20}$/.test(v);
const nickErr=v=>{v=(v||'').trim();if(!nickFmt(v))return 'Käytä 3–20 kirjainta tai numeroa ilman välilyöntejä.';if(takenNicks().has(v.toLowerCase()))return 'Tämä nimimerkki on jo käytössä. Kokeile toista.';return ''};
function genNick(){const t=takenNicks(),r=a=>a[Math.floor(Math.random()*a.length)];for(let i=0;i<200;i++){const n=r(NICK_A)+r(NICK_B);if(!t.has(n.toLowerCase()))return n}return r(NICK_A)+r(NICK_B)+Math.floor(10+Math.random()*90)}
const ageOf=bd=>{const b=new Date(bd+'T00:00:00'),t=new Date();if(!bd||isNaN(b)||b>t)return null;let a=t.getFullYear()-b.getFullYear();if(t.getMonth()<b.getMonth()||(t.getMonth()===b.getMonth()&&t.getDate()<b.getDate()))a--;return a};
const myAge=()=>S.me&&S.me.bd?ageOf(S.me.bd):null;
const isMinor=a=>a!=null&&a<ADULT;
const band=a=>isMinor(a)?[MIN_AGE,ADULT-1]:[ADULT,MAX_AGE];
const myHk=()=>{const b=band(myAge()),h=(S.me&&S.me.hk)||{},min=Math.max(b[0],Math.min(b[1],h.min??b[0]));return {min,max:Math.max(min,Math.min(b[1],h.max??b[1]))}};
const fits=p=>{const a=myAge();if(a==null)return true;const h=myHk(),o=p.hk||{min:ADULT,max:MAX_AGE};return isMinor(a)===isMinor(p.a)&&p.a>=h.min&&p.a<=h.max&&a>=o.min&&a<=o.max};
const ageTxt=h=>h.max>=MAX_AGE?`${h.min}+ v`:`${h.min}–${h.max} v`;
const hkLabel=()=>ageTxt(myHk());
const isPlus=()=>S.plus.st!=='free';
/* Daily set: the best-matching people inside your search (6, Plus 9), fixed for the day; new ones at 9.
   If search settings change mid-day, people already seen today stay and the rest is refilled. */
const dayKey=()=>new Date(Date.now()-9*36e5).toDateString();
function dailyIds(){
  const n=isPlus()?9:6,me=S.me||{},sig=[dayKey(),n,S.fkm,S.set.anyd,S.set.ver,JSON.stringify(me.hk||null),me.bd].join('|'),d=S.day||{};
  if(d.sig===sig)return d.ids;
  const keep=d.key===dayKey()?(d.ids||[]).filter(id=>S.seen.includes(id)):[];
  const pool=P.filter(p=>!keep.includes(p.id)&&!S.seen.includes(p.id)&&!S.blk.includes(p.id)&&!S.bros.includes(p.id)&&!S.inc.includes(p.id)&&!S.sent.includes(p.id)&&(S.set.anyd||p.km<=S.fkm)&&(!S.set.ver||p.v)&&fits(p)).map(p=>[p.id,syn(p).sc]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
  S.day={key:dayKey(),sig,ids:[...keep,...pool].slice(0,Math.max(n,keep.length))};
  return S.day.ids;
}
const deck=()=>dailyIds().filter(id=>!S.blk.includes(id));
const cur=()=>deck().find(id=>!S.seen.includes(id));
const status=id=>S.bros.includes(id)?'bro':S.sent.includes(id)?'sent':S.inc.includes(id)?'inc':'none';
const shown=p=>!p.id||S.bros.includes(p.id);
const avatar=(p,o={})=>UI.avatar({person:p,locked:!shown(p),...o});
const TRIAL_DAYS=14;
const left=()=>Math.max(0,S.plus.days-Math.floor((Date.now()-S.plus.start)/864e5));
const fmtD=d=>d.toLocaleDateString('fi-FI',{day:'numeric',month:'numeric',year:'numeric'});
function starters(p){const sh=p.in.filter(i=>S.me.in.includes(i));const base=(sh.length?sh:p.in).map(i=>Q[i]||`Kerro oma ${i.toLowerCase()}-tarinasi!`);return [...base.slice(0,3),'Mikä oli viikon paras hetki?']}

/* porukat */
const getG=id=>{const b=G.find(g=>g.id===id)||S.cg.find(g=>g.id===id);return b&&{...b,...(S.gset[id]||{})}};
const allG=()=>[...G,...S.cg].map(g=>getG(g.id));
const isMine=id=>S.myg.includes(id);
const gcount=g=>{const n=g.mem.length+(isMine(g.id)?1:0);return n===1?'1 jäsen':`${n} jäsentä`};
const gurl=g=>/^https:\/\/[^\s<>"']+$/i.test(g.url||'')?g.url:(TURL[g.tool]||'');
function gsyn(g,ints){const sh=g.in.filter(i=>ints.includes(i));const sc=Math.max(55,Math.min(96,54+sh.length*12-Math.round(g.km)+(g.m?4:0)));const r=[];if(sh.length)r.push(['spark',`Yhteiset jutut: ${lst(sh.slice(0,3))}`]);r.push(['calendar',g.rh]);r.push(['walk',g.km?`${km(g.km)} km päässä`:'Sinun alueellasi']);return {sc,sh,r}}
const gMembers=(g,lg)=>BRO.members({list:g.mem,me:isMine(g.id)?S.me.n:null}).replace('bro-members"',`bro-members${lg?' bro-members--lg':''}"`);
const seekTags=g=>(g.m?UI.tag({label:`Hakee ${g.m} ${g.m>1?'uutta':'uuden'}`,variant:'action'}):'')+(g.g?UI.tag({label:'Hakee myös porukkaa'}):'')+(g.tool?UI.tag({label:TOOLS[g.tool],icon:'link'}):'');
const toolPick=(cur,a)=>UI.chips([['','Ei mitään'],['nh','Nimenhuuto'],['mc','myClub'],['muu','Muu']].map(([k,l])=>UI.chip({label:l,selected:(cur||'')===k,action:a,value:k})).join(''));

/* ---------- shared chrome ---------- */
const discoverNav=()=>UI.navbar({variant:'brand',leading:`<span class="l-grow">${BRO.logo()}</span>`,trailing:(isPlus()?UI.tag({label:'Plus',variant:'action'}):UI.tag({label:'Broo Plus',variant:'action',action:'nav',value:'plus'}))+UI.iconButton({icon:'filter',label:'Suodattimet',action:'sheet',value:'filt'})});
const discoverSeg=()=>UI.segmented({options:[{value:'b',label:'Brot'},{value:'g',label:'Porukat'}],value:S.dseg==='g'?'g':'b',action:'dseg',label:'Löydä'});
const backBtn=(v='glass')=>UI.iconButton({icon:'back',label:'Takaisin',variant:v,action:'back'});

/* ---------- onboarding ---------- */
const PROTO=['Tapaa ensin julkisessa paikassa – kahvila, sali, frisbeegolfrata.','Kerro jollekin, kenet tapaat ja missä.','Hoida omat kulkemisesi itse.','Älä lähetä rahaa tai henkilötietoja kenellekään.','Jos jokin tuntuu oudolta, luota tunteeseesi: estä ja ilmoita.'];
const protoList=()=>`<ol class="bro-tips" style="margin-top:var(--space-4)">${PROTO.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>`;
const APS=[['system','Automaat\u00adtinen','Seuraa laitetta'],['light','Vaalea',''],['dark','Tumma','']];
/* The welcome conversation shows one bubble at a time (the app's own voice, not a bot persona; pause = --dur-bot-pause). Fields stay usable meanwhile. */
let botKey=null,botN=1,botT=[];
const botPause=()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--dur-bot-pause'))*1000||0;
function botReveal(){const b=document.querySelectorAll('#main .bro-bot__bubble');b.forEach((e,i)=>{if(i<botN)e.hidden=false});if(botN>=b.length)document.querySelector('#main .bro-bot .bro-typing')?.remove()}
function botSay(key,t){
  const again=botKey===key; /* re-render of the same step (e.g. a chip tap): bubbles already on screen stay still */
  if(!again){botKey=key;botN=1;botT.forEach(clearTimeout);const ms=botPause();botT=t.slice(1).map((_,i)=>setTimeout(()=>{botN=i+2;botReveal()},ms*(i+1)))}
  const n=Math.min(botN,t.length);
  return `<div class="bro-bot"><span class="bro-bot__mark" aria-hidden="true">B</span><div role="log" aria-live="polite">${t.map((x,i)=>`<p class="bro-bot__bubble${again&&i<n?' bro-bot__bubble--still':''}"${i<n?'':' hidden'}>${x}</p>`).join('')}${n<t.length?BRO.typing():''}</div></div>`;
}
const todayISO=()=>new Date().toISOString().slice(0,10);
const bdField=(id,input,v)=>UI.field({id,input,value:v||'',label:'Syntymäpäivä',labelHidden:true,attrs:{type:'date',min:'1920-01-01',max:todayISO(),autocomplete:'bday',required:true}});
/* existing accounts without a birthday confirm their age once */
function vAge(){
  const v=S.ui&&S.ui.bd||'',a=ageOf(v);
  return `<header class="ui-navbar">${BRO.logo()}</header><div class="ui-scroll" style="padding:var(--space-2) var(--space-6) var(--space-6)">${botSay('age',[`Moi ${esc(S.me.n)}! Kysymme nyt kaikilta syntymäpäivän.`,'Näin samanikäiset löytävät toisensa turvallisesti. Syntymäpäivä ei näy kenellekään.'])}<h2 class="t-title1" style="margin:var(--space-5) 0">Milloin olet syntynyt?</h2>${bdField('agebd','agebd',v)}</div><div class="l-pad">${UI.button({label:'Jatka',variant:'filled',block:true,action:'agedone',id:'agenext',disabled:!(a!=null&&a<120)})}</div>`;
}
function vOnb(){
  const o=S.ob,d=o.d;
  if(o.u16)return `<div class="ui-scroll l-pad" style="display:flex;flex-direction:column;justify-content:center">${BRO.emptyState({icon:'shield',title:'Broo on 16 vuotta täyttäneille',text:'Et voi vielä luoda tiliä. Tervetuloa takaisin, kun olet täyttänyt 16.'})}</div>`;
  if(o.s===0)return `<div class="bro-brandfield bro-brandfield--screen">${BRO.logo({ink:true})}
  <div class="bro-collage">${['tuan','aino','jere'].map(i=>UI.avatar({person:by(i)})).join('')}</div>
  <h1 class="t-brand-hero" style="margin-top:auto">Löydä<br>bro.</h1>
  <p class="t-body t-strong" style="margin:var(--space-4) 0 var(--space-6);max-width:var(--comp-measure-narrow)">Kaverisovellus ihmisille, jotka haluavat oikeita ystäviä. Ei deittailua eikä loputonta selaamista – vain sinulle sopivia ihmisiä.</p>
  <div class="l-stack" style="--gap:var(--space-3)">${UI.button({label:'Aloitetaan',variant:'on-brand',block:true,action:'ob',value:1})}${UI.button({label:'Minulla on jo tili',variant:'on-brand-ghost',block:true,action:'demo'})}</div></div>`;
  const N=10,pct=Math.round(o.s/N*100);let body='',ok=true,nxt='Jatka';
  const bot=(...t)=>botSay('ob'+o.s,t);
  const q=t=>`<h2 class="t-title1" style="margin:var(--space-5) 0">${t}</h2>`;
  if(o.s===1){const cur=d.ap||Theme.get();body=bot('Hei ja tervetuloa Broohon!','Profiilin luominen vie vain pari minuuttia. Aloitetaan helpolla: millainen ulkoasu sinulle sopii? Voit vaihtaa sen myöhemmin.')+q('Valitse ulkoasu')+`<div class="l-grid-3">${APS.map(([v,t,s])=>UI.choice({title:t,desc:s,selected:cur===v,action:'obap',value:v,media:BRO.themePreview({appearance:v})})).join('')}</div>`}
  if(o.s===2){const er=nickErr(d.n);body=bot('Hyvä valinta.','Broossa jokaisella on nimimerkki. Oikeaa nimeäsi ei näytetä kenellekään.','Arvoimme sinulle yhden. Voit arpoa uuden tai kirjoittaa oman.')+q('Valitse nimimerkki')+UI.field({id:'obn',input:'obn',value:d.n,label:'Nimimerkki',labelHidden:true,attrs:{autocomplete:'off',autocapitalize:'off',spellcheck:'false',maxlength:20,'aria-describedby':'obnmsg'}})+`<p class="t-footnote t-secondary" id="obnmsg" role="status" style="margin:var(--space-3) 0 var(--space-4)">${esc(er||'Nimimerkki on vain sinun: kahdella käyttäjällä ei voi olla samaa.')}</p>`+UI.button({label:'Arvo uusi',icon:'spark',variant:'gray',size:'sm',action:'obnick'});ok=!er}
  if(o.s===3){const a=ageOf(d.bd);body=bot(`Hauska tavata, ${esc(d.n)}!`,'Syntymäpäiväsi ei näy kenellekään. Profiilissa näkyy vain ikä.')+q('Milloin olet syntynyt?')+bdField('obbd','obbd',d.bd);ok=a!=null&&a<120}
  if(o.s===4){body=bot('Kiitos!','Sitten paikkakunta. Näytämme broja, jotka ovat lähellä.')+q('Missä asut?')+UI.chips(CITIES.map(c=>UI.chip({label:c,selected:d.city===c,action:'obc',value:c})).join(''))+UI.field({id:'obcity',input:'obcity',value:CITIES.includes(d.city)?'':d.city,placeholder:'Esim. Kuopio',label:'Tai kirjoita oma'});ok=!!d.city.trim()}
  if(o.s===5){body=bot(`${esc(d.city)}, hyvä valinta.`,'Seuraavaksi se tärkein.','Bro ei tunne sukupuolia, ihonvärejä eikä muita typeriä rajoja. Bro on vain hyvä tyyppi – sulle sopiva, ellei täydellinen.','Voit valita useamman.')+q('Millaista broa etsit?')+`<div class="l-grid-2" style="--gap:var(--space-3)">${Object.entries(T).map(([k,[l,s]])=>UI.choice({title:l,desc:s,selected:d.ty.includes(k),action:'obt',value:k})).join('')}</div>`;ok=d.ty.length>0}
  if(o.s===6){body=bot(`${esc(lst(d.ty.map(t=>T[t][0])))} – selvä.`,'Mistä innostut? Kiinnostusten avulla löydämme ihmiset, joiden kanssa sinulla on yhteistä.')+q('Valitse vähintään kolme')+UI.chips(INTS.map(c=>UI.chip({label:c,selected:d.in.includes(c),action:'obi',value:c})).join(''));ok=d.in.length>=3;nxt=ok?`Jatka (${d.in.length})`:`Vielä ${3-d.in.length}`}
  if(o.s===7){body=bot(`${d.in.length} kiinnostusta – hienoa!`,'Pari kysymystä luonteestasi.','Oikeita tai vääriä vastauksia ei ole.')+q('Missä kohtaa olet?')+AX.map((x,i)=>`<div style="margin-bottom:var(--space-6)">${UI.slider({labels:[x[0],x[1]],min:0,max:100,value:d.pe[i],input:'obp',key:i,label:`${x[0]} – ${x[1]}`})}</div>`).join('')}
  if(o.s===8){body=bot('Sitten kuva.','Valitse kuva, jossa kasvosi näkyvät selvästi.','Kuvasi näkyy vain broillesi. Muut näkevät ensin kiinnostuksesi ja sen, miksi sovitte yhteen.')+`<label class="bro-photo-picker">${d.photo?`<img src="${esc(d.photo)}" alt="Oma kuva">`:`<span>${icon('plus')}<br>Lisää kuva</span>`}<input type="file" accept="image/*" data-i="obph" aria-label="Lisää kuva"></label><p class="t-footnote t-secondary t-center">Ilman kuvaa käytämme piirrettyä avataria. Voit vaihtaa kuvan myöhemmin.</p>`;nxt=d.photo?'Jatka':'Ohita toistaiseksi'}
  if(o.s===9){body=bot('Melkein valmista.','Pari asetusta. Valitsimme valmiiksi järkevät, ja näitä voi muuttaa milloin vain Minä-näkymässä.')+q('Asetukset')+UI.list([UI.switchCell({title:'Ilmoitukset',subtitle:'Bro-pyynnöt, viestit ja sovitut tapaamiset.',on:S.set.notif,action:'set',value:'notif'}),UI.switchCell({title:'Näytä etäisyys',subtitle:'Muut näkevät likimääräisen etäisyyden.',on:S.set.dist,action:'set',value:'dist'}),UI.switchCell({title:'Vain varmennetut',subtitle:'Näe ja vastaanota pyyntöjä vain varmennetuilta.',on:S.set.ver,action:'set',value:'ver'})])}
  if(o.s===10){body=bot('Viimeisenä Brotokolla.','Viisi sääntöä, joilla kaveruus alkaa turvallisesti. Ne koskevat kaikkia.')+q('Brotokolla')+protoList()+`<p class="t-footnote t-secondary" style="margin-top:var(--space-5)">Hätätilanteessa soita 112. Brotokollan löydät aina Minä-näkymästä.</p>`;nxt='Lupaan pitää Brotokollan'}
  if(o.s>10)return `<header class="ui-navbar">${UI.progress(100,'Valmis')}</header><div class="ui-scroll l-pad"><div class="l-row" style="--gap:var(--space-4);margin:var(--space-4) 0 var(--space-6)">${UI.avatar({person:{photo:d.photo,art:ME_DEMO.art},size:'lg',round:true})}${d.photo?'':'<p class="t-subhead t-secondary">Kuvan voit lisätä myöhemmin.</p>'}</div><h1 class="t-brand-xl">Valmista,<br>${esc(d.n)}<span class="t-tint">.</span></h1><p class="t-body" style="margin:var(--space-5) 0">Etsit: <b>${esc(lst(d.ty.map(t=>T[t][0].toLowerCase())))}</b>. Kaupunki: <b>${esc(d.city)}</b>. Valitsimme sinulle päivän brot: kuusi ihmistä, joiden kanssa sinulla on paljon yhteistä.</p><p class="t-subhead t-secondary" style="margin-bottom:var(--space-5)">${isMinor(ageOf(d.bd))?'Koska olet alle 18, näet vain muita 16–17-vuotiaita, ja vain he näkevät sinut.':'Yhdistämme ihmisiä yhteisten kiinnostusten, tekemisen ja luonteen perusteella. Oletuksena näet kaikenikäiset. Ikähakua voit rajata asetuksista.'}</p>${UI.chips(d.in.map(i=>UI.tag({label:i})).join(''))}</div><div class="l-pad">${UI.button({label:'Näytä päivän brot',variant:'filled',block:true,action:'obdone'})}</div>`;
  return `<header class="ui-navbar">${UI.iconButton({icon:'back',label:'Takaisin',variant:'gray',action:'ob',value:o.s-1})}${UI.progress(pct,'Rekisteröitymisen edistyminen')}<span class="t-footnote t-secondary t-strong">${o.s}/${N}</span></header>
  <div class="ui-scroll" style="padding:var(--space-2) var(--space-6) var(--space-6)">${body}</div>
  <div class="l-pad">${UI.button({label:nxt,variant:'filled',block:true,action:'ob',value:o.s+1,id:'obnext',disabled:!ok})}</div>`;
}

/* ---------- discover ---------- */
function vDisc(){
  if(S.dseg==='g')return vDiscG();
  const L=deck(),id=cur();
  const head=discoverNav()+discoverSeg()+BRO.dailyProgress({title:'Päivän brot',ids:L,current:id,seen:S.seen});
  if(S.set.hide)return head+BRO.emptyState({icon:'shield',title:'Olet tauolla',text:'Profiilisi on piilossa, eikä uusia broja näytetä. Nykyiset brot ja viestit toimivat normaalisti.',action:UI.button({label:'Palaa takaisin',variant:'inverse',action:'set',value:'hide'})});
  if(!L.length)return head+BRO.emptyState({icon:'search',title:isMinor(myAge())?'Ei vielä samanikäisiä lähellä':'Ei broja näillä asetuksilla',text:isMinor(myAge())?'Näet vain muita 16–17-vuotiaita. Uusia tulee koko ajan – katso huomenna uudelleen.':'Kukaan lähelläsi ei osu hakuusi juuri nyt. Väljennä ikähakua tai etäisyyttä.',action:UI.button({label:'Muokkaa hakua',variant:'inverse',action:'nav',value:'me'})});
  if(!id)return head+`<div class="bro-done">${UI.tag({label:'Kaikki nähty',variant:'action'})}<h2>Siinä päivän brot<i>.</i></h2><p>Uudet huomenna klo 9. Ei loputonta selaamista – mieluummin vähemmän ja parempia. Sillä välin: laita viestiä jollekin brollesi.</p><div class="l-stack" style="--gap:var(--space-3)">${UI.button({label:'Avaa brot',variant:'filled',block:true,action:'nav',value:'conn'})}${isPlus()?'':UI.button({label:'Plus: +3 broa päivässä',variant:'on-inverse',block:true,action:'nav',value:'plus'})}</div></div>`;
  const p=by(id),y=syn(p);
  return head+BRO.broCard({person:p,score:y.sc,reasons:y.r,looking:p.ty.map(t=>T[t][0]).join(', '),revealed:shown(p),showDistance:S.set.dist})+
  `<div class="bro-actions">${UI.iconButton({icon:'close',label:'Ei nyt',variant:'gray',size:'lg',action:'skip'})}${UI.button({label:'Profiili',variant:'gray',size:'lg',action:'prof',value:id})}${UI.button({label:'Bro-pyyntö',icon:'plus',variant:'filled',size:'lg',grow:true,action:'req',value:id})}</div>`;
}
function vDiscG(){
  const L=allG().filter(g=>!isMine(g.id)&&g.m>0&&(S.set.anyd||g.km<=S.fkm)&&!!g.nu===isMinor(myAge())).map(g=>[g,gsyn(g,S.me.in)]).sort((a,b)=>b[1].sc-a[1].sc);
  return discoverNav()+discoverSeg()+`<div class="bro-daily"><div class="bro-daily__head"><h2>Porukat</h2></div><p class="t-subhead t-secondary">Porukat, jotka hakevat juuri nyt uusia jäseniä.</p></div>`+
  (L.map(([g,y])=>BRO.groupCard({group:g,score:y.sc,count:gcount(g),reasons:y.r,tags:seekTags(g),members:gMembers(g),primary:S.gapp.includes(g.id)?UI.button({label:'Hakemus lähetetty',size:'sm',grow:true,disabled:true}):UI.button({label:'Hae mukaan',variant:'filled',size:'sm',grow:true,action:'gjoin',value:g.id})})).join('')||BRO.emptyState({icon:'people',title:'Ei porukoita lähellä',text:isMinor(myAge())?'Perusta oma porukka. Siihen pääsevät mukaan vain 16–17-vuotiaat.':'Kasvata etäisyyttä suodattimista tai perusta oma porukka.'}))+
  `<div class="bro-group"><div class="bro-group__body"><h3 class="t-title3">Onko sinulla jo porukka?</h3><p class="t-subhead t-secondary">Luo porukka ja hakekaa lisää jäseniä tai toinen porukka, jonka kanssa tehdä juttuja.</p>${UI.button({label:'Luo porukka',icon:'plus',variant:'inverse',block:true,action:'sheet',value:'newg'})}</div></div>`;
}

/* ---------- bro profile ---------- */
function vProf(){
  const p=by(S.pid),y=syn(p),st=status(p.id);
  const cta={bro:UI.button({label:'Viesti',icon:'chat',variant:'inverse',action:'chat',value:p.id}),sent:UI.button({label:'Pyyntö lähetetty',disabled:true}),inc:UI.button({label:'Hyväksy pyyntö',icon:'check',variant:'filled',action:'acc',value:p.id}),none:UI.button({label:'Bro-pyyntö',icon:'plus',variant:'filled',action:'req',value:p.id})}[st];
  return `<div class="ui-scroll"><div class="bro-profile-media">${BRO.profileReveal({person:p,revealed:shown(p),tall:true,name:BRO.nameplate({person:p,showDistance:S.set.dist})})}${UI.navbar({variant:'overlay',leading:backBtn(),trailing:UI.iconButton({icon:'more',label:'Lisää toimintoja',action:'sheet',value:'more'})})}</div>
  <div class="l-section" style="padding-top:var(--space-5)">${BRO.matchScore({value:y.sc,variant:'meter',text:y.sh.length?`${y.sh.length} yhteistä kiinnostusta ja samanlainen luonne.`:'Erilaisia juttuja – ja se voi olla hyvä asia.'})}</div>
  ${UI.section({title:'Miksi sovitte yhteen',body:BRO.reasons({items:y.r})})}
  ${UI.section({title:`${p.n} lyhyesti`,body:`<p class="t-body">${esc(p.bio)}</p><div class="l-cluster" style="margin-top:var(--space-4)">${p.ty.map(t=>UI.tag({label:T[t][0],variant:'inverse'})).join('')}</div>`})}
  ${UI.section({body:`<div class="l-stack" style="--gap:var(--space-3)">${p.pr.map(([q,a],i)=>BRO.prompt({q,a,inverse:i===1})).join('')}</div>`})}
  ${UI.section({title:'Kiinnostuksen kohteet',body:UI.chips(p.in.map(i=>BRO.interestChip({label:i,shared:y.sh.includes(i)})).join(''))})}
  ${UI.section({title:'Persoonallisuus',body:`<div class="bro-legend" aria-hidden="true"><span><i class="bro-trait__them"></i>${esc(p.n)}</span><span><i class="bro-trait__me"></i>Sinä</span></div>${AX.map((x,i)=>BRO.trait({labels:[x[0],x[1]],them:p.pe[i],me:S.me.pe[i],name:p.n})).join('')}`})}
  ${UI.section({title:'Tehkää yhdessä',body:p.ac.map(a=>BRO.idea({label:a,action:'ideame',value:a})).join('')})}
  <div class="bro-sticky">${cta}</div></div>`;
}

/* ---------- connections ---------- */
function vConn(){
  const bros=S.bros.filter(i=>!S.blk.includes(i)),inc=S.inc.filter(i=>!S.blk.includes(i)),sent=S.sent.filter(i=>!S.blk.includes(i));
  const meets=[];bros.forEach(i=>(S.chats[i]||[]).forEach((m,ix)=>{if(m.k==='meet'&&m.ok&&!m.fb)meets.push([i,m,ix])}));
  let body='';
  if(S.seg==='brot'){
    body=meets.map(([i,m,ix])=>BRO.plan({kicker:`Sovittu tapaaminen · ${by(i).n}`,title:m.act,meta:`${m.day} · ${m.time}${m.place?' · '+m.place:''}`,action:'chat',value:i,followUp:UI.button({label:'Kerro, miten meni',variant:'on-brand',size:'sm',action:'fb',value:`${i}|${ix}`})})).join('')+
    (bros.length?BRO.convoList(bros.map(i=>{const p=by(i),c=S.chats[i]||[],l=c[c.length-1];const pv=l?(l.k==='meet'?'Tapaamisehdotus: '+l.act:(l.f==='me'?'Sinä: ':'')+l.t):'Aloita keskustelu – valmiit jutunaloittajat auttavat.';return BRO.conversationPreview({avatar:avatar(p,{round:true}),name:p.n,preview:pv,unread:S.ur[i],action:'chat',value:i})})):BRO.emptyState({icon:'chat',title:'Brosi ovat vielä matkalla',text:'Lähetä bro-pyyntö Löydä-näkymässä. Kun pyyntö hyväksytään, keskustelu aukeaa tänne.',action:UI.button({label:'Löydä broja',variant:'filled',action:'nav',value:'disc'})}));
  }
  if(S.seg==='inc')body=inc.length?inc.map(i=>{const p=by(i),y=syn(p);return BRO.broRequest({person:p,avatar:avatar(p,{round:true,size:'lg'}),sub:`${y.sc}\u00a0% yhteensopivuus · ${y.sh.length?lst(y.sh.slice(0,2)):p.ar}`})}).join(''):BRO.emptyState({icon:'person',title:'Ei uusia pyyntöjä',text:'Täydellinen profiili kerää enemmän pyyntöjä. Vinkki: lisää bioon jotain, mistä on helppo kysyä.'});
  if(S.seg==='grp')body=vMyG();
  if(S.seg==='sent')body=sent.length?`<div class="l-section">${UI.list(sent.map(i=>{const p=by(i);return UI.cell({title:esc(p.n),subtitle:'Odottaa vastausta',media:avatar(p,{round:true}),strong:true,trailing:UI.button({label:'Peru',variant:'gray',size:'sm',action:'cancel',value:i})})}))}</div>`:BRO.emptyState({icon:'send',title:'Ei odottavia pyyntöjä',text:'Kaikki lähettämäsi pyynnöt on käsitelty.'});
  return UI.navbar({title:'Brot'})+UI.segmented({options:[{value:'brot',label:`Brot ${bros.length}`},{value:'grp',label:`Porukat ${S.myg.length}`},{value:'inc',label:'Pyynnöt',badge:inc.length},{value:'sent',label:`Lähetetyt ${sent.length}`}],value:S.seg,action:'seg',label:'Yhteydet'})+`<div class="ui-scroll">${body}<div class="l-bottom-space"></div></div>`;
}
function vMyG(){
  const mg=S.myg.map(getG).filter(Boolean),ap=S.gapp.map(getG).filter(Boolean);
  return (mg.length?BRO.convoList(mg.map(g=>{const c=S.gchats[g.id]||[],l=[...c].reverse().find(m=>m.f!=='sys');return BRO.conversationPreview({avatar:UI.avatar({group:g}),name:g.n,preview:l?(l.f==='me'?'Sinä':l.f)+': '+l.t:gcount(g),unread:S.gur[g.id],action:'gchat',value:g.id})})):BRO.emptyState({icon:'people',title:'Ei vielä porukkaa',text:'Perusta oma porukka tai hae mukaan johonkin Löydä-välilehdeltä.'}))+
  (ap.length?UI.section({header:'Hakemukset',body:UI.list(ap.map(g=>UI.cell({title:esc(g.n),subtitle:'Odottaa porukan vastausta',media:UI.avatar({group:g}),strong:true,trailing:UI.button({label:'Peru',variant:'gray',size:'sm',action:'gcancel',value:g.id})})))}):'')+
  `<div class="l-pad l-stack" style="--gap:var(--space-3)">${UI.button({label:'Luo porukka',icon:'plus',variant:'filled',block:true,action:'sheet',value:'newg'})}${UI.button({label:'Etsi porukkaa',variant:'gray',block:true,action:'nav2',value:'g'})}</div>`;
}

/* ---------- chat ---------- */
function vChat(){
  const p=by(S.cid),c=S.chats[S.cid]||(S.chats[S.cid]=[]);
  const ms=c.map((m,ix)=>m.k==='meet'?BRO.meetCard({m,them:m.f==='th',followUp:m.ok&&!m.fb?UI.button({label:'Miten meni?',variant:'gray',size:'sm',action:'fb',value:`${p.id}|${ix}`}):m.fb?`<span class="t-footnote t-secondary">${icon('check','xs')} Kiitos palautteesta</span>`:''}):BRO.bubble({text:m.t,me:m.f==='me'})).join('');
  return UI.navbar({variant:'inline',leading:backBtn('gray'),identity:{media:avatar(p,{round:true,size:'sm'}),title:p.n,subtitle:p.ar,action:'prof',value:p.id},trailing:UI.iconButton({icon:'more',label:'Lisää toimintoja',variant:'gray',action:'sheet',value:'more'})})+
  `<div class="ui-scroll" id="msgs"><div class="bro-thread" role="log" aria-live="polite">${BRO.note('Olette broja! Ensitapaaminen kannattaa sopia julkiseen paikkaan.')}${ms}${S.typing===p.id?BRO.typing():''}</div></div>`+
  (c.length<6?BRO.starters(starters(p)):'')+
  BRO.composer({action:'send',placeholder:'Kirjoita viesti…',leading:UI.iconButton({icon:'calendar',label:'Ehdota tapaamista',variant:'gray',action:'sheet',value:'meet'})});
}
function vGChat(){
  const g=getG(S.gcid),c=S.gchats[g.id]||(S.gchats[g.id]=[]);let prev='';
  const ms=c.map(m=>{if(m.f==='sys'){prev='';return BRO.note(m.t)}if(m.f==='me'){prev='me';return BRO.bubble({text:m.t,me:true})}const lab=prev!==m.f?BRO.sender(m.f):'';prev=m.f;return lab+BRO.bubble({text:m.t})}).join('');
  return UI.navbar({variant:'inline',leading:backBtn('gray'),identity:{media:UI.avatar({group:g,size:'sm'}),title:g.n,subtitle:gcount(g),action:'grp',value:g.id},trailing:UI.iconButton({icon:'people',label:'Porukan tiedot',variant:'gray',action:'grp',value:g.id})})+
  `<div class="ui-scroll" id="msgs"><div class="bro-thread" role="log" aria-live="polite">${ms}${S.typing==='g:'+g.id?BRO.typing():''}</div></div>`+
  BRO.composer({action:'gsend',placeholder:'Viesti porukalle…'});
}

/* ---------- group ---------- */
function vGrp(){
  const g=getG(S.gid);if(!g){S.v='disc';return vDisc()}
  const mine=isMine(g.id),y=gsyn(g,S.me.in);
  let body=UI.section({title:'Meistä',body:`${g.bio?`<p class="t-body">${esc(g.bio)}</p>`:''}<div style="margin-top:var(--space-4)">${BRO.reasons({items:[['calendar',g.rh],['pin',g.ar]]})}</div>${g.tool?BRO.tool({title:`Arki pyörii ${TIN[g.tool]}`,text:'Ilmoittautumiset, aikataulut ja maksut hoidetaan siellä.',href:gurl(g)}):''}<div class="l-cluster" style="margin-top:var(--space-5)">${g.in.map(i=>BRO.interestChip({label:i,shared:y.sh.includes(i)})).join('')}</div>`});
  if(mine){
    body=`<div class="l-section" style="padding-top:var(--space-5)">${UI.button({label:'Avaa porukan chat',icon:'chat',variant:'inverse',block:true,action:'gchat',value:g.id})}</div>`+body+
    UI.section({title:'Mitä porukka hakee',body:UI.list([UI.cell({title:'Uusia jäseniä',trailing:UI.stepper({value:g.m,action:'gstep',key:g.id,label:'Uusia jäseniä'})}),UI.switchCell({title:'Toista porukkaa',subtitle:'Tavatkaa toinen porukka: pelit, yhteisreissu, saunailta',on:g.g,action:'gtg'})])})+
    UI.section({title:'Porukan työkalu',body:`<p class="t-footnote t-secondary" style="margin-bottom:var(--space-4)">Broo hoitaa löytämisen ja tutustumisen. Ilmoittautumiset ja maksut pysyvät porukan omassa työkalussa.</p>${toolPick(g.tool,'gtool')}${g.tool?`<div style="margin-top:var(--space-4)">${UI.field({id:'gurlf',input:'gurl',value:g.url||'',placeholder:'Linkki porukan sivulle (valinnainen)',label:'Linkki porukan sivulle',labelHidden:true,attrs:{inputmode:'url'}})}</div>`:''}`});
    if(g.m>0){const ps=P.filter(p=>!S.blk.includes(p.id)).map(p=>[p,p.in.filter(i=>g.in.includes(i))]).filter(x=>x[1].length).sort((a,b)=>b[1].length-a[1].length).slice(0,4);
      body+=UI.section({title:'Ehdotetut brot',body:UI.list(ps.map(([p,sh])=>{const inv=S.ginv.includes(g.id+'>'+p.id);return UI.cell({title:`${esc(p.n)}, ${p.a}`,subtitle:esc(lst(sh.slice(0,2))),media:avatar(p,{round:true}),strong:true,trailing:UI.button({label:inv?'Kutsuttu':'Kutsu',variant:inv?'gray':'filled',size:'sm',action:'ginv',value:p.id,disabled:inv})})}))})}
    if(g.g){const gs=allG().filter(o=>o.id!==g.id&&!isMine(o.id)&&o.g).map(o=>[o,o.in.filter(i=>g.in.includes(i))]).sort((a,b)=>b[1].length-a[1].length).slice(0,4);
      body+=UI.section({title:'Ehdotetut porukat',body:gs.length?UI.list(gs.map(([o,sh])=>{const k=g.id+'>'+o.id,st=S.gmok.includes(k)?'ok':S.gm.includes(k)?'wait':'';return UI.cell({title:esc(o.n),subtitle:esc(gcount(o)+(sh.length?' · '+lst(sh.slice(0,2)):'')),media:UI.avatar({group:o}),strong:true,trailing:UI.button({label:st==='ok'?'Mätsätty':st?'Odottaa':'Ehdota',variant:st?'gray':'filled',size:'sm',action:'gpro',value:o.id,disabled:!!st})})})):'<p class="t-secondary">Ei porukoita juuri nyt.</p>'})}
    else body+=`<p class="ui-section-footer" style="margin-bottom:var(--space-6)">Laita "Toista porukkaa" päälle, niin näet porukat, joiden kanssa voitte tavata.</p>`;
  } else {
    body+=UI.section({title:'Miksi sopisit porukkaan',body:BRO.reasons({items:y.r})})+UI.section({title:'Jäsenet',body:UI.chips(g.mem.map(([n])=>UI.chip({label:n})).join(''))+`<p class="t-footnote t-secondary" style="margin-top:var(--space-4)">${icon('lock','xs')} Jäsenten kuvat näkyvät, kun olet mukana porukassa.</p>`})+
    `<div class="bro-sticky">${g.m<1?UI.button({label:'Porukka ei hae nyt jäseniä',disabled:true}):S.gapp.includes(g.id)?UI.button({label:'Hakemus lähetetty',disabled:true}):UI.button({label:'Hae mukaan',icon:'plus',variant:'filled',action:'gjoin',value:g.id})}</div>`;
  }
  return `<div class="ui-scroll"><div class="bro-group-hero">${BRO.aurora({id:g.id,interests:g.in,mod:'calm'})}<div class="l-row l-spread" style="margin-bottom:var(--space-6)">${backBtn()}${UI.iconButton({icon:'more',label:'Lisää toimintoja',action:'sheet',value:'gmore'})}</div>${UI.tag({label:'Porukka',variant:'light'})}<h1>${esc(g.n)}</h1><p class="bro-group-hero__meta t-subhead">${esc(gcount(g))} · ${esc(g.ar)}${g.km?` · ${km(g.km)} km`:''}</p>${gMembers(g,true)}<div class="l-cluster" style="margin-top:var(--space-5)">${(g.m?UI.tag({label:`Hakee ${g.m} ${g.m>1?'uutta':'uuden'}`,variant:'action'}):'')+(g.g?UI.tag({label:'Hakee porukkaa',variant:'light'}):'')}</div></div>${body}<div class="l-bottom-space"></div></div>`;
}

/* distance filter: slider + "Ei väliä" switch that turns the filter off */
const distCtl=id=>`<label class="ui-section-header" for="${id}">${S.set.anyd?'Etäisyys: ei väliä':`Etäisyys enintään <span id="fkv">${S.fkm}</span> km`}</label>${UI.slider({id,min:1,max:50,value:S.fkm,input:'fkm',label:'Etäisyys kilometreinä',disabled:!!S.set.anyd})}<div style="margin-top:var(--space-3)">${UI.list([UI.switchCell({title:'Ei väliä',subtitle:'Näytä broja ja porukoita etäisyydestä riippumatta.',on:S.set.anyd,action:'set',value:'anyd'})])}</div>`;
/* ---------- my profile ---------- */
const todo=()=>{const m=S.me;return [['photo','Lisää kuva','Näkyy vain broillesi mätsin jälkeen.',!!m.photo,'edit'],['bio','Kirjoita bio','Paras jutunaloittaja.',!!(m.bio||'').trim(),'edit'],['in','Vähintään 5 kiinnostusta','Tarkempi mätsi.',m.in.length>=5,'edit'],['ver','Varmenna profiili','Ilmainen selfie-tarkistus. Muut näkevät merkin.',!!m.ver,'verify']]};
function vTodo(){
  const L=todo(),d=L.filter(x=>x[3]).length;if(d===L.length||S.edit)return'';
  return UI.section({header:`Viimeistele profiili · ${d}/${L.length}`,footer:'Valmis profiili saa enemmän bro-pyyntöjä.',body:`<div style="margin:0 var(--space-2) var(--space-4)">${UI.progress(d/L.length*100,'Profiilin valmius')}</div>`+UI.list(L.map(([k,t,sub,ok,a])=>UI.cell({title:esc(t),subtitle:ok?'Valmis':esc(sub),wrap:true,icon:ok?'check':'plus',chevron:!ok,action:ok?null:a,value:k})))});
}
const todoDone=()=>{if(todo().every(x=>x[3]))setTimeout(()=>toast('Profiili valmis! Nyt sinut löydetään helpommin.'),2900)};
function vSeek(){
  const a=myAge(),h=myHk(),mn=isMinor(a);
  const ages=[UI.cell({title:'Oma ikä',detail:`${a} v`}),...(mn?[UI.cell({title:'Näet ikäryhmän',detail:'16–17 v'})]:[UI.cell({title:'Ikä vähintään',trailing:UI.stepper({value:h.min,action:'hka',key:'min',label:'Ikä vähintään'})}),UI.cell({title:'Ikä enintään',subtitle:h.max>=MAX_AGE?'Ei ylärajaa':'',trailing:UI.stepper({value:h.max,action:'hka',key:'max',label:'Ikä enintään'})})])];
  return UI.section({header:'Kenet haen',footer:(mn?'Alle 18-vuotiaana näet vain muita 16–17-vuotiaita, ja vain he näkevät sinut. Sama koskee porukkia. ':'Bro-mätsi syntyy vain, jos olette molemmat toistenne ikähaussa. ')+'Broo ei kysy eikä näytä sukupuolta.',
    body:UI.list(ages)});
}
function vMe(){
  const m=S.me,e=S.edit,pl=S.plus;
  const subT=pl.st==='plus'?'Broo Plus aktiivinen':pl.st==='trial'?`Bro-bono: ${left()} pv jäljellä`:'Ilmainen tili';
  const ap=Theme.get();
  return UI.navbar({title:'Minä',trailing:UI.button({label:e?'Tallenna':'Muokkaa',icon:e?'check':'edit',variant:e?'filled':'gray',size:'sm',action:'edit'})})+`<div class="ui-scroll">
  <div class="l-row" style="padding:0 var(--layout-margin) var(--space-4);--gap:var(--space-5)">${UI.avatar({person:m,size:'lg',round:true})}<div class="l-stack" style="--gap:var(--space-2)"><h2 class="t-title1">${esc(m.n)}</h2><span class="t-subhead t-secondary l-row" style="--gap:var(--space-2)">${icon('pin','sm')}${esc(m.city)}</span>${BRO.verification({verified:m.ver,variant:'cta',action:'verify'})}</div></div>
  ${e?UI.section({body:`<div class="l-stack">${UI.field({id:'en',input:'me',key:'n',value:m.n,label:'Nimimerkki',attrs:{maxlength:20,autocomplete:'off',autocapitalize:'off',spellcheck:'false'}})}${UI.field({id:'ec',input:'me',key:'city',value:m.city,label:'Kaupunki'})}${UI.field({id:'eb',input:'me',key:'bio',value:m.bio,label:'Bio',multiline:true,attrs:{maxlength:300}})}<div>${UI.file({label:'Vaihda kuva',input:'meph'})}</div></div>`}):UI.section({body:UI.card({variant:'elevated',body:m.bio?`<p class="t-body">${esc(m.bio)}</p>`:'<p class="t-secondary">Lisää bio – se on paras jutunaloittaja.</p>'})})}
  ${vTodo()}
  ${UI.section({header:'Kiinnostuksen kohteet',body:UI.card({variant:'elevated',body:UI.chips((e?INTS:m.in).map(i=>e?UI.chip({label:i,selected:m.in.includes(i),action:'mei',value:i}):BRO.interestChip({label:i})).join(''))})})}
  ${UI.section({header:'Kaveruustoiveet',body:`<div class="l-grid-2" style="--gap:var(--space-3)">${Object.entries(T).map(([k,[l,s]])=>UI.choice({title:l,desc:s,selected:m.ty.includes(k),action:'met',value:k})).join('')}</div>${distCtl('fk')}`})}
  ${vSeek()}
  ${UI.section({header:'Ulkoasu',footer:'Automaattinen seuraa laitteen asetusta.',body:UI.segmented({options:[{value:'system',label:'Automaattinen'},{value:'light',label:'Vaalea'},{value:'dark',label:'Tumma'}],value:ap,action:'theme',label:'Ulkoasu',flush:true})})}
  ${UI.section({header:'Yksityisyys ja turvallisuus',body:UI.list([UI.switchCell({title:'Ilmoitukset',subtitle:'Bro-pyynnöt, viestit ja sovitut tapaamiset.',on:S.set.notif,action:'set',value:'notif'}),UI.switchCell({title:'Näytä etäisyys',subtitle:'Muut näkevät likimääräisen etäisyyden.',on:S.set.dist,action:'set',value:'dist'}),UI.switchCell({title:'Tauko',subtitle:'Piilota profiili Löydä-näkymästä.',on:S.set.hide,action:'set',value:'hide'}),UI.switchCell({title:'Vain varmennetut',subtitle:'Näe ja vastaanota pyyntöjä vain varmennetuilta.',on:S.set.ver,action:'set',value:'ver'}),UI.switchCell({title:'Lukukuittaukset',on:S.set.read,action:'set',value:'read'}),UI.cell({title:'Estetyt käyttäjät',icon:'block',detail:S.blk.length,chevron:true,action:'sheet',value:'blocked'}),UI.cell({title:'Brotokolla – turvallisuusvinkit',icon:'shield',chevron:true,action:'sheet',value:'proto'})])})}
  ${UI.section({header:'Tilaus',body:UI.list([UI.cell({title:esc(subT),subtitle:pl.st==='free'?'Kokeile Broo Plussaa ilmaiseksi.':'Hallitse tilausta',strong:true,media:`<span class="bro-feature__icon" aria-hidden="true">${icon('spark','sm')}</span>`,chevron:true,action:'nav',value:'plus'})])})}
  ${UI.section({body:UI.list([UI.cell({title:'Kirjaudu ulos',destructive:true,action:'confirm',value:'logout'})])})}
  </div>`;
}

/* ---------- Broo Plus ---------- */
function vPlus(){
  const pl=S.plus,end=new Date();end.setDate(end.getDate()+TRIAL_DAYS);
  const F=[['spark','+3 broa päivässä','Silti rajattu. Laatu ennen määrää.'],['filter','Tarkemmat suodattimet','Persoonallisuus, aikataulut ja kaveruustyyppi.'],['people','Porukka-boost','Porukkasi näytetään ensin sopiville tyypeille ja porukoille.'],['pin','Matkatila','Löydä broja toisesta kaupungista ennen kuin muutat.'],['calendar','Tapaamiset kalenteriin','Sovitut tapaamiset suoraan kalenteriin.']];
  const R=[['Päivän brot','6','9'],['Rajaton viestittely','✓','✓'],['Turvatyökalut','✓','✓'],['Tarkemmat suodattimet','–','✓'],['Porukat','✓','✓'],['Porukka-boost','–','✓'],['Matkatila','–','✓']];
  const panel=inner=>`<div class="bro-brandfield bro-brandfield--panel l-stack" style="--gap:var(--space-3)">${inner}</div>`;
  const state=pl.st==='trial'?panel(`${UI.tag({label:'Bro-bono käynnissä',variant:'inverse'})}<h3 class="t-title1">${left()} päivää jäljellä</h3><p>Kokeilu päättyy ${fmtD(new Date(pl.start+pl.days*864e5))}. Muistutamme kaksi päivää ennen.</p>${UI.button({label:'Jatka Plussalla',variant:'on-brand',block:true,action:'buy'})}${UI.button({label:'Peru kokeilu',variant:'on-brand-ghost',block:true,action:'pcancel'})}`):
  pl.st==='plus'?panel(`${UI.tag({label:'Aktiivinen',variant:'inverse'})}<h3 class="t-title1">Olet Plus-bro.</h3><p>${pl.bill==='y'?'79 € / vuosi':'9,90 € / kk'} · uusiutuu automaattisesti.</p>${UI.button({label:'Peru tilaus',variant:'on-brand-ghost',block:true,action:'pcancel'})}`):
  panel(`${UI.tag({label:'Bro-bono',variant:'inverse'})}<h3 class="t-title1">Ensin ilmaiseksi.</h3><p>Pro bono, mutta broille: teemme tämän ilmaiseksi, kuin asianajaja hyvällä asialla. Asiasi vain sattuu olemaan kaverit.</p><div class="l-row l-spread"><span class="bro-offer__big">${TRIAL_DAYS} pv</span><span class="t-footnote t-strong" style="text-align:right">Kokeilu päättyy<br>${fmtD(end)}</span></div><p class="t-footnote">Ei yllätyslaskuja: muistutamme kaksi päivää ennen kuin mitään veloitetaan.</p>${UI.button({label:'Aloita Bro-bono',variant:'on-brand',block:true,action:'trial'})}`);
  return `<div class="ui-scroll"><div class="bro-plus-hero">${BRO.aurora({id:'broo-plus',mod:'calm'})}${backBtn()}<h1 class="t-brand-hero">Broo<br>Plus<i>.</i></h1><p class="t-body">Ei Pro. Plus. Kaveruus ei ole suoritus – mutta vähän lisää ei haittaa.</p></div>
  ${UI.section({title:'Mitä saat',body:`<div class="l-stack" style="--gap:var(--space-5)">${F.map(([i,t,x])=>BRO.feature({icon:i,title:t,text:x})).join('')}</div>`})}
  ${UI.section({title:'Ilmainen vs. Plus',body:`<table class="ui-table"><thead><tr><th scope="col"><span class="vh">Ominaisuus</span></th><th scope="col">Ilmainen</th><th scope="col">Plus</th></tr></thead><tbody>${R.map(r=>`<tr><th scope="row" style="font-weight:400;color:var(--text-primary)">${r[0]}</th><td>${r[1]==='✓'?'<span aria-label="Kyllä">✓</span>':r[1]==='–'?'<span aria-label="Ei">–</span>':r[1]}</td><td><b>${r[2]==='✓'?'<span aria-label="Kyllä">✓</span>':r[2]}</b></td></tr>`).join('')}</tbody></table><p class="ui-section-footer" style="margin-left:0">Turvallisuus ei ole maksullinen ominaisuus. Estot, ilmoitukset ja varmennus kuuluvat kaikille.</p>`})}
  ${pl.st==='free'?UI.section({title:'Hinta',body:`<div class="l-grid-2" style="--gap:var(--space-3)">${UI.choice({title:'9,90 €',desc:'kuukaudessa',selected:pl.bill==='m',action:'bill',value:'m',price:true})}${UI.choice({title:'79 €',desc:'vuodessa · säästä 33 %',selected:pl.bill==='y',action:'bill',value:'y',price:true})}</div>`}):''}
  ${UI.section({body:state})}
  <p class="t-footnote t-secondary t-center l-pad">Tilaus uusiutuu automaattisesti. Voit perua sen milloin tahansa App Storen asetuksista.</p></div>`;
}

/* ---------- sheets, alerts, takeovers ---------- */
function vOverlay(){
  const u=S.ui;if(!u)return'';
  if(u.alert)return UI.alert({title:u.alert.title,text:u.alert.text,actions:[{label:'Peruuta',action:'close'},{label:u.alert.label,action:u.alert.action,variant:'destructive'}]});
  if(u.gjoin){const g=getG(u.gjoin);return BRO.takeover({label:'Mukana porukassa',small:true,title:'MUKANA<br>PORUKASSA!',pair:UI.avatar({person:S.me})+UI.avatar({group:g,reveal:true}),text:`${g.n} otti sinut mukaan. ${g.rh}.`,primary:UI.button({label:'Avaa porukan chat',icon:'chat',variant:'on-brand',block:true,action:'gmchat',value:g.id}),secondary:UI.button({label:'Jatka',variant:'on-brand-ghost',block:true,action:'close'})})}
  if(u.gmatch){const [a,b]=u.gmatch.map(getG);return BRO.takeover({label:'Porukkamätsi',small:true,title:'PORUKKA-<br>MÄTSI!',pair:UI.avatar({group:a})+UI.avatar({group:b,reveal:true}),text:`${a.n} ja ${b.n} haluavat tavata. Sopikaa yhteinen aika porukan chatissa.`,primary:UI.button({label:'Avaa porukan chat',icon:'chat',variant:'on-brand',block:true,action:'gmchat',value:a.id}),secondary:UI.button({label:'Jatka',variant:'on-brand-ghost',block:true,action:'close'})})}
  if(u.match){const p=by(u.match),y=syn(p);return BRO.takeover({label:'Bro-mätsi',title:'BRO-<br>MÄTSI!',pair:UI.avatar({person:S.me})+UI.avatar({person:p,reveal:true}),text:`Nyt näette toistenne kuvat. Yhteensopivuutenne on ${y.sc}\u00a0%. ${y.sh.length?`Aloita vaikka aiheesta ${y.sh[0].toLowerCase()}.`:'Aloita vaikka tervehdyksellä.'}`,primary:UI.button({label:'Aloita keskustelu',icon:'chat',variant:'on-brand',block:true,action:'mchat',value:p.id}),secondary:UI.button({label:'Jatka selaamista',variant:'on-brand-ghost',block:true,action:'close'})})}
  const p=by(S.v==='chat'?S.cid:S.pid);
  const actions=h=>`<div class="ui-sheet__actions">${h}</div>`;
  if(u.s==='filt')return UI.sheet({title:'Suodattimet',body:`${distCtl('ff')}<div style="margin-top:var(--space-4)">${UI.list([UI.cell({title:'Kenet haen',subtitle:hkLabel(),icon:'person',chevron:true,action:'nav',value:'me'}),UI.switchCell({title:'Vain varmennetut',on:S.set.ver,action:'set',value:'ver'}),UI.cell({title:'Persoonallisuus ja aikataulut',icon:'lock',disabled:true,trailing:UI.tag({label:'Plus',variant:'action',action:'nav',value:'plus'})})])}</div>`+actions(UI.button({label:'Näytä brot',variant:'filled',block:true,action:'close'}))});
  if(u.s==='more'&&p)return UI.menu({title:p.n,items:[...(S.v==='chat'?[{label:'Näytä profiili',icon:'person',action:'prof',value:p.id}]:[]),{label:'Ilmoita',icon:'flag',action:'sheet',value:'report',destructive:true},{label:`Estä ${p.n}`,icon:'block',action:'block',value:p.id,destructive:true}]});
  if(u.s==='report'&&p)return UI.sheet({title:`Ilmoita: ${p.n}`,lead:`Ilmoitus on luottamuksellinen. ${esc(p.n)} ei saa tietää, kuka ilmoitti.`,body:`<fieldset style="border:0;padding:0;margin:var(--space-5) 0 0"><legend class="vh">Syy</legend>${UI.list(['Epäasiallinen käytös','Häirintä tai uhkailu','Valeprofiili','Etsii deittiä, ei kaveria','Roskaposti tai myynti','Muu syy'].map((r,i)=>UI.cell({tag:'label',title:esc(r),media:`<input type="radio" name="rr" value="${esc(r)}"${i?'':' checked'}>`})))}</fieldset><div style="margin-top:var(--space-4)">${UI.field({id:'rt',label:'Lisätiedot (vapaaehtoinen)',multiline:true,attrs:{maxlength:500}})}</div><div style="margin-top:var(--space-4)">${UI.list([UI.cell({tag:'label',title:`Estä myös ${esc(p.n)}`,media:'<input type="checkbox" id="rb" checked>'})])}</div>`+actions(UI.button({label:'Lähetä ilmoitus',variant:'filled',block:true,action:'rsend',value:p.id}))});
  if(u.s==='meet'&&p){const m=u.m;const ch=(k,arr)=>UI.chips(arr.map(x=>UI.chip({label:x,selected:m[k]===x,action:'mp',value:x}).replace('data-a="mp"',`data-a="mp" data-k="${k}"`)).join(''));
    return UI.sheet({title:'Ehdota tapaamista',lead:'Paras tapa tutustua on tehdä jotain yhdessä.',body:`<h3 class="ui-section-header">Mitä tehdään?</h3>${ch('act',[...new Set([...(u.pre?[u.pre]:[]),...p.ac,'Kahvit'])])}<h3 class="ui-section-header">Milloin?</h3>${ch('day',['Tänään','Huomenna','Lauantaina','Sunnuntaina','Ensi viikolla'])}<h3 class="ui-section-header">Mihin aikaan?</h3>${ch('time',['Aamulla','Päivällä','Illalla'])}${UI.field({id:'mpl',input:'mpl',value:m.place||'',placeholder:'Julkinen paikka, esim. Café Regatta',label:'Paikka (vapaaehtoinen)'})}<div class="l-stack" style="--gap:var(--space-3);margin-top:var(--space-5)">${BRO.feature({icon:'shield',title:'Brotokolla',text:'Ensimmäisellä kerralla julkinen paikka ja omat kyydit. Kerro jollekin, kenet tapaat ja missä.'})}<div>${UI.button({label:'Lue kaikki viisi sääntöä',variant:'plain',size:'sm',action:'mproto'})}</div></div>`+actions(UI.button({label:'Lähetä ehdotus',variant:'filled',block:true,action:'msend',disabled:!(m.act&&m.day&&m.time)}))})}
  if(u.s==='gmore'){const g=getG(S.gid);return UI.menu({title:g.n,items:[...(isMine(g.id)?[{label:'Poistu porukasta',icon:'close',action:'confirm',value:'leave',destructive:true}]:[]),{label:'Ilmoita porukasta',icon:'flag',action:'greport',destructive:true}]})}
  if(u.s==='newg'){const ng=u.ng;return UI.sheet({title:'Luo porukka',lead:'Porukka voi hakea uusia jäseniä, toista porukkaa tai molempia.',body:`${UI.field({id:'gn',input:'ng',key:'n',value:ng.n||'',placeholder:'Esim. Torstain Taktikot',label:'Nimi',attrs:{maxlength:40}})}${UI.field({id:'grh',input:'ng',key:'rh',value:ng.rh||'',placeholder:'Esim. Sunnuntaisin Malmilla',label:'Milloin ja missä',attrs:{maxlength:60}})}<h3 class="ui-section-header">Mitä teette yhdessä?</h3>${UI.chips(INTS.map(i=>UI.chip({label:i,selected:ng.in.includes(i),action:'ngi',value:i})).join(''))}<h3 class="ui-section-header">Käyttääkö porukka jo jotain työkalua?</h3>${toolPick(ng.tool,'ngt')}${ng.tool?`<div style="margin-top:var(--space-4)">${UI.field({id:'ngurl',input:'ng',key:'url',value:ng.url||'',placeholder:'Linkki porukan sivulle (valinnainen)',label:'Linkki porukan sivulle',labelHidden:true,attrs:{inputmode:'url'}})}</div>`:''}<h3 class="ui-section-header">Mitä porukka hakee?</h3>${UI.list([UI.cell({title:'Uusia jäseniä',trailing:UI.stepper({value:ng.m,action:'gstep',key:'ng',label:'Uusia jäseniä'})}),UI.switchCell({title:'Toista porukkaa',on:ng.g,action:'ngg'})])}`+actions(UI.button({label:'Luo porukka',variant:'filled',block:true,action:'gcreate',disabled:!((ng.n||'').trim()&&ng.in.length)}))})}
  if(u.s==='blocked')return UI.sheet({title:'Estetyt käyttäjät',body:(S.blk.length?UI.list(S.blk.map(i=>UI.cell({title:esc(by(i).n),subtitle:'Ei näe sinua eikä voi lähettää viestejä',media:avatar(by(i),{round:true}),strong:true,trailing:UI.button({label:'Poista esto',variant:'gray',size:'sm',action:'unblk',value:i})}))):'<p class="t-secondary">Et ole estänyt ketään.</p>')+actions(UI.button({label:'Sulje',variant:'neutral',block:true,action:'close'}))});
  if(u.s==='fb'){const q=u.q,m=(S.chats[u.id]||[])[u.ix];if(!m)return '';const ch=(k,arr)=>UI.chips(arr.map(([v,l])=>UI.chip({label:l,selected:q[k]===v,action:'fbq',value:k+':'+v})).join(''));
    return UI.sheet({title:'Miten meni?',lead:`${esc(m.act)}, ${esc(m.day.toLowerCase())} · ${esc(by(u.id).n)}. `+'Vastauksiasi ei näytetä toiselle. Ne auttavat meitä ehdottamaan sinulle sopivampia broja ja pitämään Broon turvallisena.',body:`<h3 class="ui-section-header">Miten tapaaminen sujui?</h3>${ch('how',[['good','Hyvin, nähdään taas'],['ok','Ihan hyvin'],['no','Ei ollut minun juttuni'],['missed','Emme tavanneet']])}${q.how&&q.how!=='missed'?`<h3 class="ui-section-header">Tuntuiko tapaaminen turvalliselta?</h3>${ch('safe',[['1','Kyllä'],['0','Jokin tuntui oudolta']])}`:''}`+actions(UI.button({label:'Lähetä',variant:'filled',block:true,action:'fbsend',disabled:!(q.how&&(q.how==='missed'||q.safe))}))})}
  if(u.s==='fbsafe'){const p2=by(u.id);return UI.sheet({title:'Kiitos, että kerroit',lead:`Voit tehdä ilmoituksen tai estää käyttäjän ${esc(p2.n)}. Ilmoitus on luottamuksellinen, eikä hän saa tietää siitä.`,body:`${UI.list([UI.cell({title:'Ilmoita',icon:'flag',chevron:true,action:'fbrep',value:u.id}),UI.cell({title:`Estä ${esc(p2.n)}`,icon:'block',destructive:true,action:'block',value:u.id}),UI.cell({title:'Brotokolla – turvallisuusvinkit',icon:'shield',chevron:true,action:'sheet',value:'proto'})])}<p class="t-footnote t-secondary" style="margin-top:var(--space-5)">Jos olet vaarassa nyt, soita 112.</p>`+actions(UI.button({label:'Sulje',variant:'neutral',block:true,action:'close'}))})}
  if(u.s==='proto')return UI.sheet({title:'Brotokolla',lead:'Viisi sääntöä, joilla kaveruus alkaa turvallisesti.',body:`${protoList()}<p class="t-footnote t-secondary" style="margin-top:var(--space-5)">Hätätilanteessa soita 112.</p>`+actions(UI.button({label:'Selvä',variant:'inverse',block:true,action:'close'}))});
  return '';
}

/* ---------- tab bar + render ---------- */
const TABS=['disc','conn','plus','me'];
function tabbar(){
  const n=S.inc.filter(i=>!S.blk.includes(i)).length+Object.values(S.ur).filter(Boolean).length+Object.values(S.gur||{}).filter(Boolean).length;
  return UI.tabbar({items:[{id:'disc',icon:'discover',label:'Löydä'},{id:'conn',icon:'people',label:'Brot',badge:n},{id:'plus',icon:'spark',label:'Plus'},{id:'me',icon:'person',label:'Minä'}],current:S.v,minimized:tabMin});
}
let opener=null,prevUi=null,tabMin=false,lastTab=null;
/* tab bar minimises when the user scrolls content down, expands when scrolling up, at the top, or on tap */
function setTabMin(v){const sc=$('#main .ui-scroll');if(v&&(!sc||sc.scrollTop<40))v=false;if(v===tabMin)return;tabMin=v;$('#main .ui-tabbar')?.classList.toggle('is-min',v)}
function render(){
  const el=$('#main'),sc=el.querySelector('.ui-scroll'),keep=el.dataset.v===S.v&&sc?sc.scrollTop:0;
  let h;
  if(!S.me)h=vOnb();
  else if(!S.me.bd)h=vAge();
  else{const V={disc:vDisc,prof:vProf,conn:vConn,chat:vChat,me:vMe,plus:vPlus,grp:vGrp,gchat:vGChat}[S.v]||vDisc;h=(S.v==='disc'?`<div class="ui-scroll">${V()}</div>`:V())+(TABS.includes(S.v)?tabbar():'')}
  el.innerHTML=h+(S.me&&S.me.bd?vOverlay():'');el.dataset.v=S.v;
  el.className='ui-screen'+(S.me&&TABS.includes(S.v)?' ui-screen--tabs':'')+(S.me&&['conn','me','grp'].includes(S.v)?' ui-screen--grouped':'');
  const ns=el.querySelector('.ui-scroll');
  if((S.v==='chat'||S.v==='gchat')&&S.me){const m=$('#msgs');if(m)m.scrollTop=m.scrollHeight}else if(ns&&keep)ns.scrollTop=keep;
  Theme.checkTextSize();
  /* slide the selection lens from the previous tab */
  const lens=el.querySelector('.ui-tabbar__lens');if(lens){const i=+lens.style.getPropertyValue('--i');if(lastTab!=null&&lastTab!==i){lens.style.setProperty('--i',lastTab);lens.getBoundingClientRect();lens.style.setProperty('--i',i)}lastTab=i}
  /* scroll regions must be keyboard-reachable (WCAG 2.1.1); keep selected segment visible at large text */
  el.querySelectorAll('.ui-scroll,.ui-sheet__body').forEach(s=>{if(!s.querySelector('a[href],button,input,textarea,select,[tabindex]'))s.tabIndex=0});
  el.querySelectorAll('.ui-segmented [aria-checked=true]').forEach(b=>{const p=b.parentElement;if(p.scrollWidth>p.clientWidth)p.scrollLeft=b.offsetLeft-(p.clientWidth-b.offsetWidth)/2});
  /* dialog focus management (HIG + WCAG 2.4.3) */
  const dlg=el.querySelector('[role=dialog],[role=alertdialog]');
  if(dlg&&!prevUi)dlg.focus();
  if(!S.ui&&prevUi&&opener){const t=el.querySelector(opener);t&&t.focus()}
  prevUi=S.ui;
  save();
}
let tt;function toast(t){const e=$('#toast');e.innerHTML=UI.toast(t);clearTimeout(tt);tt=setTimeout(()=>e.innerHTML='',2800)}
const go=v=>{if(TABS.includes(S.v))S.back=S.v;S.v=v;S.ui=null;tabMin=false;render()};

function minorReset(){S.bros=[];S.inc=[];S.sent=[];S.chats={};S.ur={};S.myg=[];S.gchats={};S.gur={};S.gapp=[]}
function reqSend(id){
  if(S.sent.includes(id)||S.bros.includes(id))return;
  if(!S.seen.includes(id))S.seen.push(id);
  if(!by(id).pend){S.bros.push(id);S.chats[id]=S.chats[id]||[];setTimeout(()=>{S.ui={match:id};render()},350)}
  else{S.sent.push(id);toast(`Bro-pyyntö lähetetty: ${by(id).n}`)}
}
function reply(id){
  S.typing=id;render();
  setTimeout(()=>{const c=S.chats[id];if(!c)return;S.typing=null;const last=c[c.length-1];
    if(last&&last.k==='meet'&&!last.ok){last.ok=1;c.push({f:'th',t:`Sopii! ${last.act} ${last.day.toLowerCase()} ${last.time.toLowerCase()}. Nähdään!`});toast(`${by(id).n} hyväksyi tapaamisen`)}
    else{const R=['Haha, hyvä kysymys! Pitää miettiä hetki.','No niinpä. Mitä sä teet tänä viikonloppuna?','Ihan sama ajatus mulla.','Kuulostaa hyvältä. Tehdään tästä totta – ehdota päivää?','Tää on just se syy, miks mä liityin tänne.'];c.push({f:'th',t:R[c.filter(m=>m.f==='th').length%R.length]})}
    if(!(S.v==='chat'&&S.cid===id))S.ur[id]=1;render();
  },1400);
}
function greply(id){
  S.typing='g:'+id;render();
  setTimeout(()=>{const g=getG(id),c=S.gchats[id];S.typing=null;if(!c||!g.mem.length){render();return}const who=g.mem[c.length%g.mem.length][0];const R=['Joo, kuulostaa hyvältä!','Mä oon mukana.','Haha, tää porukka.','Kuka tuo eväät?','Sopii mulle, laitetaan kalenteriin.'];c.push({f:who,t:R[c.length%R.length]});if(!(S.v==='gchat'&&S.gcid===id))S.gur[id]=1;render()},1400);
}

/* ---------- actions (unchanged behaviour) ---------- */
const A={
  ob:v=>{if(+v===4&&S.ob.s===3&&ageOf(S.ob.d.bd)<MIN_AGE){S.ob={s:0,u16:1,d:fresh().ob.d};render();return}S.ob.s=Math.max(0,+v);if(S.ob.s===2&&!S.ob.d.n)S.ob.d.n=genNick();render();setTimeout(()=>$('#obn')?.focus(),50)},
  demo:()=>{S.me=JSON.parse(JSON.stringify(ME_DEMO));S.v='disc';render()},
  obc:v=>{S.ob.d.city=v;render()},
  obap:v=>{S.ob.d.ap=v;Theme.set(v);S.set.theme=v==='system'?'auto':v;render()},
  obnick:()=>{S.ob.d.n=genNick();render();$('#obn')?.focus()},
  agedone:()=>{const v=S.ui&&S.ui.bd,a=ageOf(v);if(a==null)return;if(a<MIN_AGE){S=fresh();S.ob.u16=1;render();return}S.me.bd=v;S.ui=null;if(isMinor(a))minorReset();render()},
  obt:v=>{const a=S.ob.d.ty;a.includes(v)?a.splice(a.indexOf(v),1):a.push(v);render()},
  obi:v=>{const a=S.ob.d.in;a.includes(v)?a.splice(a.indexOf(v),1):a.push(v);render()},
  obdone:()=>{const d=S.ob.d;S.me={n:d.n.trim(),bd:d.bd,city:d.city.trim(),ty:d.ty,in:d.in,pe:d.pe,bio:'',photo:d.photo,art:ME_DEMO.art};S.me.hk=myHk();if(isMinor(myAge()))minorReset();else{S.inc=S.inc.filter(i=>fits(by(i)))}S.v='disc';render();toast(`Tervetuloa, ${S.me.n}!${deck().length?' Tässä päivän brot.':''}`)},
  nav:v=>go(v),
  seg:v=>{S.seg=v;render()},
  prof:v=>{if(S.v!=='prof'&&S.v!=='chat')S.back=S.v;else if(S.v==='chat')S.back='chat';S.pid=v;S.v='prof';S.ui=null;render();$('#main .ui-scroll').scrollTop=0},
  back:()=>{if(S.v==='grp'){S.v=S.gback||'disc';S.ui=null;render();return}if(S.v==='gchat'){S.v=S.gcback||'conn';S.ui=null;render();return}if(S.v==='prof'&&S.back==='chat'){S.v='chat';S.back='conn'}else{S.v=S.back==='chat'?'conn':(S.back||'disc')}S.ui=null;render()},
  skip:()=>{const c=$('#card'),id=cur();if(!id)return;c?.classList.add('is-leaving-skip');setTimeout(()=>{S.seen.push(id);render()},280)},
  req:v=>{const c=$('#card');if(S.v==='disc'&&c){c.classList.add('is-leaving-send');setTimeout(()=>{reqSend(v);render()},280)}else{reqSend(v);render()}},
  mchat:v=>{S.ui=null;S.back='conn';S.cid=v;S.ur[v]=0;S.v='chat';render()},
  close:()=>{S.ui=S.ui&&S.ui.ret||null;render()},
  mproto:()=>{const m=S.ui.m,pl=$('#mpl')?.value;if(pl!=null)m.place=pl;S.ui={s:'proto',ret:S.ui};render()},
  scrim:(v,el,e)=>{if(e.target===el){S.ui=S.ui&&S.ui.ret||null;render()}},
  chat:v=>{S.cid=v;S.ur[v]=0;S.back='conn';S.v='chat';S.ui=null;render()},
  acc:v=>{S.inc=S.inc.filter(i=>i!==v);S.bros.push(v);S.chats[v]=S.chats[v]||[];S.ui={match:v};render()},
  dec:v=>{S.inc=S.inc.filter(i=>i!==v);render();toast('Pyyntö ohitettu. Hän ei saa tästä ilmoitusta.')},
  cancel:v=>{S.sent=S.sent.filter(i=>i!==v);render();toast('Pyyntö peruttu')},
  sheet:v=>{if(v==='meet')S.ui={s:'meet',m:{}};else if(v==='newg')S.ui={s:'newg',ng:{in:[],m:2,g:0}};else S.ui={s:v};render()},
  confirm:v=>{if(v==='logout')S.ui={alert:{title:'Kirjaudu ulos?',text:'Profiilisi, brosi ja viestisi poistetaan tältä laitteelta.',label:'Kirjaudu ulos',action:'reset'}};if(v==='leave'){const g=getG(S.gid);S.ui={alert:{title:'Poistu porukasta?',text:`Et näe enää porukan ${g.n} chattia.`,label:'Poistu',action:'gleave'}}}render()},
  ideame:v=>{const id=S.pid;if(status(id)!=='bro'){toast('Lähetä ensin bro-pyyntö – sitten voit ehdottaa tapaamista.');return}S.cid=id;S.back='conn';S.v='chat';S.ui={s:'meet',pre:v,m:{act:v}};render()},
  mp:(v,el)=>{S.ui.m[el.dataset.k]=v;const pl=$('#mpl')?.value;if(pl!=null)S.ui.m.place=pl;render()},
  fb:v=>{const [id,ix]=v.split('|');S.ui={s:'fb',id,ix:+ix,q:{}};render()},
  fbq:v=>{const [k,x]=v.split(':');S.ui.q[k]=x;if(k==='how'&&x==='missed')delete S.ui.q.safe;render()},
  fbsend:()=>{const u=S.ui,m=S.chats[u.id][u.ix],q=u.q;m.fb=q.how;if(q.safe)m.safe=+q.safe;
    if(q.safe==='0'){S.ui={s:'fbsafe',id:u.id};render();return}
    S.ui=null;render();toast({good:'Kiitos! Kiva kuulla. Ehdota uutta tapaamista, kun sopii.',ok:'Kiitos palautteesta!',no:'Kiitos. Tämä auttaa ehdottamaan sinulle sopivampia broja.',missed:'Kiitos. Voitte sopia uuden ajan chatissa.'}[q.how])},
  fbrep:v=>{if(S.v!=='chat'){S.pid=v}S.ui={s:'report'};render()},
  msend:()=>{const m=S.ui.m;m.place=$('#mpl')?.value.trim()||'';S.chats[S.cid].push({f:'me',k:'meet',act:m.act,day:m.day,time:m.time,place:m.place,ok:0});S.ui=null;reply(S.cid)},
  send:()=>{const i=$('#mi'),t=i.value.trim();if(!t)return;S.chats[S.cid].push({f:'me',t});reply(S.cid)},
  st:v=>{S.chats[S.cid].push({f:'me',t:v});reply(S.cid)},
  block:v=>{S.blk.includes(v)||S.blk.push(v);S.ui=null;S.v=S.back==='chat'?'conn':(['disc','conn'].includes(S.back)?S.back:'disc');render();toast(`${by(v).n} estetty. Hän ei näe sinua eikä voi lähettää viestejä.`)},
  rsend:v=>{const b=$('#rb')?.checked;if(b&&!S.blk.includes(v)){S.blk.push(v);S.v=S.v==='chat'?'conn':(S.back||'disc')}S.ui=null;render();toast('Kiitos ilmoituksesta. Tiimimme tarkistaa sen 24 tunnin sisällä.')},
  unblk:v=>{S.blk=S.blk.filter(i=>i!==v);render();toast(`Esto poistettu: ${by(v).n}`)},
  dseg:v=>{S.dseg=v;render();const sc=$('#main .ui-scroll');if(sc)sc.scrollTop=0},
  nav2:v=>{S.dseg=v;go('disc')},
  grp:v=>{if(S.v!=='grp')S.gback=S.v;S.gid=v;S.v='grp';S.ui=null;render();$('#main .ui-scroll').scrollTop=0},
  gchat:v=>{if(S.v!=='gchat')S.gcback=S.v;S.gcid=v;S.gur[v]=0;S.v='gchat';S.ui=null;render()},
  gmchat:v=>{S.ui=null;S.gcback='conn';S.seg='grp';S.gcid=v;S.gur[v]=0;S.v='gchat';render()},
  gjoin:v=>{const g=getG(v);if(S.gapp.includes(v))return;S.gapp.push(v);render();toast(`Hakemus lähetetty: ${g.n}`);
    if(GACC[v])setTimeout(()=>{S.gapp=S.gapp.filter(x=>x!==v);if(!S.myg.includes(v))S.myg.push(v);S.gchats[v]=[{f:'sys',t:`${S.me.n} liittyi porukkaan.`},{f:g.mem[0][0],t:`Tervetuloa ${S.me.n}! ${g.rh}, nähdään siellä?`},...(g.tool?[{f:'sys',t:`Ilmoittautumiset hoidetaan ${TIN[g.tool]}. Linkki löytyy porukan tiedoista.`}]:[])];S.gur[v]=1;S.ui={gjoin:v};render()},1600)},
  gcancel:v=>{S.gapp=S.gapp.filter(x=>x!==v);render();toast('Hakemus peruttu')},
  ginv:v=>{const k=S.gid+'>'+v;S.ginv.includes(k)||S.ginv.push(k);render();toast(`Kutsu lähetetty: ${by(v).n}`)},
  gpro:v=>{const k=S.gid+'>'+v,a=S.gid;if(S.gm.includes(k))return;S.gm.push(k);render();toast(`Ehdotus lähetetty: ${getG(v).n}`);
    setTimeout(()=>{S.gmok.push(k);(S.gchats[a]||(S.gchats[a]=[])).push({f:'sys',t:`Porukkamätsi! ${getG(v).n} haluaa tavata. Ehdottakaa yhteistä aikaa.`});S.gur[a]=1;S.ui={gmatch:[a,v]};render()},1500)},
  gstep:(v,el)=>{const k=el.dataset.k,cl=x=>Math.max(0,Math.min(6,x));if(k==='ng')S.ui.ng.m=cl(S.ui.ng.m+ +v);else{const s=S.gset[k]||(S.gset[k]={});s.m=cl(getG(k).m+ +v)}render()},
  gtg:()=>{const g=getG(S.gid),s=S.gset[g.id]||(S.gset[g.id]={});s.g=g.g?0:1;render()},
  ngi:v=>{const a=S.ui.ng.in;a.includes(v)?a.splice(a.indexOf(v),1):a.push(v);render()},
  gtool:v=>{const s=S.gset[S.gid]||(S.gset[S.gid]={});s.tool=v;render()},
  ngt:v=>{S.ui.ng.tool=v;render()},
  ngg:()=>{S.ui.ng.g=S.ui.ng.g?0:1;render()},
  gcreate:()=>{const ng=S.ui.ng,id='c'+Date.now();S.cg.push({id,n:ng.n.trim(),ar:S.me.city,km:0,bg:GCOL[S.cg.length%GCOL.length],in:ng.in,rh:(ng.rh||'').trim()||'Sovitaan porukan kesken',bio:'',mem:[],m:ng.m,g:ng.g?1:0,tool:ng.tool||'',url:(ng.url||'').trim(),nu:isMinor(myAge())?1:0});S.myg.push(id);S.gchats[id]=[{f:'sys',t:'Porukka luotu. Kutsu broja tai anna Broo:n ehdottaa sopivia tyyppejä.'}];S.ui=null;S.gid=id;S.gback='conn';S.seg='grp';S.v='grp';render();toast(`${ng.n.trim()} on perustettu`)},
  gsend:()=>{const i=$('#mi'),t=i.value.trim();if(!t)return;S.gchats[S.gcid].push({f:'me',t});greply(S.gcid)},
  gleave:()=>{const g=getG(S.gid);S.myg=S.myg.filter(x=>x!==g.id);S.ui=null;S.seg='grp';S.v='conn';render();toast(`Poistuit porukasta ${g.n}`)},
  greport:()=>{S.ui=null;render();toast('Kiitos. Tarkistamme porukan 24 tunnin sisällä.')},
  set:v=>{S.set[v]=S.set[v]?0:1;render()},
  theme:v=>{Theme.set(v);S.set.theme=v==='system'?'auto':v;render()},
  edit:()=>{if(S.edit){S.me.n=S.me.n.trim();const er=nickErr(S.me.n);if(er){toast(er);$('#en')?.focus();return}}S.edit=S.edit?0:1;render();if(!S.edit){toast('Profiili tallennettu');todoDone()}},
  hka:(v,el)=>{const k=el.dataset.k,b=band(myAge()),h=myHk();h[k]=Math.max(b[0],Math.min(b[1],h[k]+ +v));if(h.min>h.max){if(k==='min')h.max=h.min;else h.min=h.max}S.me.hk=h;render()},
  mei:v=>{const a=S.me.in;a.includes(v)?(a.length>3?a.splice(a.indexOf(v),1):toast('Pidä vähintään kolme kiinnostusta')):a.push(v);render()},
  met:v=>{const a=S.me.ty;a.includes(v)?(a.length>1?a.splice(a.indexOf(v),1):toast('Valitse vähintään yksi')):a.push(v);render()},
  verify:()=>{S.me.ver=1;render();toast('Profiili varmennettu. Selfie-tarkistus hyväksytty.');todoDone()},
  bill:v=>{S.plus.bill=v;render()},
  trial:()=>{S.plus.st='trial';S.plus.start=Date.now();S.plus.days=TRIAL_DAYS;render();toast(`Bro-bono alkoi: ${S.plus.days} päivää Plussaa ilmaiseksi`)},
  buy:()=>{S.plus.st='plus';render();toast('Tervetuloa Plus-broksi!')},
  pcancel:()=>{S.plus.st='free';render();toast('Tilaus peruttu.')},
  reset:()=>{try{localStorage.removeItem(KEY)}catch(e){}S=fresh();render()}
};

/* ---------- events ---------- */
const selFor=el=>el&&el.dataset&&el.dataset.a?`[data-a="${el.dataset.a}"]${el.dataset.v!=null?`[data-v="${CSS.escape(el.dataset.v)}"]`:''}`:null;
document.addEventListener('click',e=>{if(tabMin&&e.target.closest('#main .ui-tabbar')){setTabMin(false);return}const el=e.target.closest('[data-a]');if(!el||!$('#app').contains(el))return;if(!S.ui)opener=selFor(el);A[el.dataset.a]?.(el.dataset.v,el,e)});
const readImg=(f,cb)=>{if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),s=Math.min(1,600/Math.max(im.width,im.height));c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.82))};im.src=r.result};r.readAsDataURL(f)};
document.addEventListener('input',e=>{const el=e.target,k=el.dataset.i;if(!k)return;
  if(k==='obn'){S.ob.d.n=el.value.trim();const er=nickErr(el.value);$('#obnext').disabled=!!er;const m=$('#obnmsg');if(m)m.textContent=er||'Nimimerkki on vain sinun: kahdella käyttäjällä ei voi olla samaa.'}
  if(k==='obcity'){S.ob.d.city=el.value;$('#obnext').disabled=!el.value.trim();document.querySelectorAll('[data-a=obc]').forEach(b=>b.setAttribute('aria-pressed','false'))}
  if(k==='obbd'){S.ob.d.bd=el.value;const a=ageOf(el.value);$('#obnext').disabled=!(a!=null&&a<120)}
  if(k==='agebd'){S.ui={bd:el.value};const a=ageOf(el.value);$('#agenext').disabled=!(a!=null&&a<120)}
  if(k==='obp')S.ob.d.pe[+el.dataset.k]=+el.value;
  if(k==='me')S.me[el.dataset.k]=el.value;
  if(k==='gurl'){const s2=S.gset[S.gid]||(S.gset[S.gid]={});s2.url=el.value.trim()}
  if(k==='ng'&&S.ui&&S.ui.ng){S.ui.ng[el.dataset.k]=el.value;const b=$('[data-a=gcreate]');if(b)b.disabled=!(S.ui.ng.n||'').trim()||!S.ui.ng.in.length}
  if(k==='fkm'){S.fkm=+el.value;$('#fkv').textContent=el.value}
  save();
});
document.addEventListener('change',e=>{const el=e.target,k=el.dataset.i;
  if(k==='obph')readImg(el.files[0],u=>{S.ob.d.photo=u;render()});
  if(k==='meph')readImg(el.files[0],u=>{S.me.photo=u;render()});
  if(k==='fkm'&&S.v==='me')render();
});
document.addEventListener('keydown',e=>{
  if(e.target.id==='mi'&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();S.v==='gchat'?A.gsend():A.send()}
  if(e.target.id==='obn'&&e.key==='Enter'&&!$('#obnext').disabled)A.ob(3);
  if(e.key==='Escape'&&S.ui){S.ui=S.ui.ret||null;render()}
  /* segmented control: arrow keys move the selection (radiogroup pattern) */
  const r=e.target.closest&&e.target.closest('.ui-segmented [role=radio]');
  if(r&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();const all=[...r.parentElement.children],n=all[(all.indexOf(r)+(e.key==='ArrowRight'?1:all.length-1))%all.length];const sel=selFor(n);n.click();setTimeout(()=>{const t=$(sel);t&&t.focus()},0)}
  /* focus trap inside dialogs */
  if(e.key==='Tab'&&S.ui){const d=$('#main [role=dialog],#main [role=alertdialog]');if(!d)return;const f=[...d.querySelectorAll('button:not([disabled]),input,textarea,a[href],[tabindex="0"]')];if(!f.length)return;const first=f[0],last=f[f.length-1];if(e.shiftKey&&(document.activeElement===first||document.activeElement===d)){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}
});

let touchY=null;
document.addEventListener('wheel',e=>{if(!S.ui&&e.target.closest&&e.target.closest('#main .ui-scroll')&&e.deltaY)setTabMin(e.deltaY>0)},{passive:true});
document.addEventListener('touchstart',e=>{touchY=e.touches[0].clientY},{passive:true});
document.addEventListener('touchmove',e=>{if(touchY==null||S.ui||!(e.target.closest&&e.target.closest('#main .ui-scroll')))return;const dy=touchY-e.touches[0].clientY;if(Math.abs(dy)>12){setTabMin(dy>0);touchY=e.touches[0].clientY}},{passive:true});
document.addEventListener('scroll',e=>{if(tabMin&&e.target.scrollTop<8)setTabMin(false)},true);
/* ---------- appearance + preview bridge ---------- */
Theme.init();
try{if(!localStorage.getItem(Theme.KEY)&&(S.set.theme==='light'||S.set.theme==='dark'))Theme.set(S.set.theme)}catch(e){}
document.addEventListener('bro:appearance',()=>{if(S.me&&S.v==='me')render()});
window.addEventListener('message',e=>{if(e.source!==window.parent||!e.data||!e.data.broPreview)return;const d=e.data;if('brand' in d)Theme.setBrand(d.brand);if('appearance' in d)Theme.set(d.appearance,false);if('motion' in d){d.motion?document.documentElement.dataset.motion='reduce':delete document.documentElement.dataset.motion}if('scale' in d)document.documentElement.style.fontSize=d.scale+'%'});
if(location.hash==='#design-system')location.replace('ds.html');
render();Theme.watchTextSize();
window.addEventListener('message',e=>{if(e.data&&e.data.broPreview)Theme.checkTextSize()});
})();
