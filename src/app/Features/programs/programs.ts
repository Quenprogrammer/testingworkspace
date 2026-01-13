export interface Course {
  id: string;
  imageUrl: string;
  name: string;
  description: string;
  objectives: string[];
  images?: string[];


}
export const path="jawahir/subject/"
export const Quran: Course = {
  images: [
    path + 'quran1.wep',
    path + 'quran2.wep',
    path + 'quran3.wep',
  ],
  id: 'quran',
  imageUrl: 'jawahir/subjects/quran3.webp',
  name: 'Alkur\'ani',
  description: `Shirin Nazarin Alkur'ani wani cikakken tafiya ne cikin wahayin Allah, wanda aka tsara don haɓaka dangantaka mai zurfi da Kalmomin Allah. Yana wucewa daga karatu kawai zuwa ƙwarewa a cikin karatu, haddacewa, fahimta mai zurfi, da kuma amfani da su a aikace.

  Dalibai suna farawa ne da koyon ainihin fasahar **Tajweed**—tsarin dokokin furuci da sautin murya—don tabbatar da kowane harafi yana furuwa daga madaidaicin wurin furucinsa (Makharij), tare da kiyaye kyawun Alkur'ani da yanayin mu'ujizarsa. Wannan madaidaicin karatun ba aiki ne kawai na fasaha ba; aikin ibada ne wanda ke haɗa zuciya ga yanayin rubutun.

  Shirin sai ya shiryar da ɗalibai ta hanyar **haddacewa (Hifz)**, aikin ruhaniya mai ladabi wanda ke saka Alkur'ani a cikin zuciya da hankali. Wannan tafiya tana haifar da haƙuri mai ban mamaki, mai da hankali, da albarkar Allah (Barakah) a rayuwar ɗalibi. Mahimmanci, haddacewa yana tare da **fahimta (Tafsir)**, inda ɗalibai suke bincika yanayin tarihi (Asbab al-Nuzul), hikimar duniya, da darussan aiki a cikin kowane aya. Wannan hanya biyu tana tabbatar da Alkur'ani ya zama jagora mai rai, yana tsara yanke shawara na ɗabi'a, ɗabi'a (Akhlaq), da kuma hangen nesa na ɗalibi. Manufa ita ce haɓaka mutane waɗanda ba kawai masu ɗaukar Alkur'ani ba ne, amma waɗanda suke rayuwa da koyasarsa, suna ba da hasken jagoranci da bangaskiya a cikin al'ummominsu.`,
  objectives: [
    'Ba da damar ɗalibai su karanta Alkur\'ani da sauri tare da madaidaicin dokokin Tajweed, suna girmama rubutun Allah kamar yadda aka saukar da shi.',
    'Sauƙaƙe haddacewar Juz\' a tsari, ci gaba zuwa cikakken Hifz ga waɗanda suka iya, suna sanya ladabi da haɗin kai na Allah.',
    'Haɓaka fahimta mai zurfi ta hanyar Tafsir, ƙarfafa ɗalibai su fahimci ma\'anoni da hikima a bayan ayoyin da suke karantawa da haddacewa.',
    'Sanya ɗalibai su yi amfani da koyaswar Alkur\'ani a matsayin mafita mai amfani ga ƙalubalen ɗabi\'a na zamani, zamantakewa, da na sirri.',
    'Sanya haɓakar ruhaniya, ɗabia, da kwanciyar hankali ta hanyar yin aiki da Alkur\ani akai-akai tare da hankali.',
  'Ƙarfafa halartar al\'umma da ayyukan addini, ta amfani da jagorancin Alkur\'ani a matsayin tsarin jagoranci da hidima.',
  'Ƙarfafa koyo na rayuwa da aikin tunani, tare da tabbatar da Alkur\'ani ya kasance tushen jagora mai ƙarfi a kowane fanni na rayuwa.'
],
};

export const Arabic: Course = {
  images: [
    path + 'arabic1.webp',
    path + 'arabic2.webp',
  ],
  id: 'arabic-language',
  imageUrl: 'jawahir/subjects/arabic1.webp',
  name: 'Harshen Larabci',
  description: `Shirin Harshen Larabci hanya ce don buɗe tushen addinin Islama da haɗuwa da wayewar duniya mai wadata. Ganin cewa Larabci ba harshe kawai bane amma maɓudin fahimtar Alkur\'ani da Sunnah a cikin asalinsu, ba a fassara su ba, wannan kwas yana ba da ƙwaƙƙwaran koyo da kwarewa.

  Dalibai suna gina tushe mai ƙarfi a cikin **Larabci na Zamani**, suna samun ƙwarewa a karatu, rubutu, da ƙwarewar magana don sadarwa mai amfani. An haɗa wannan tare da mai da hankali sosai kan **Larabci na Zamani**—harshen Alkur\'ani, Hadisi, da ɗaruruwan masana addinin Islama. Tsarin koyarwa ya rufe nahawu (Nahw), ilimin siffofi (Sarf), da ƙamus, yana ba ɗalibai damar warwarewa da fahimtar rubutun masu sarƙaƙiya.

  Bayan nahawu, shirin yana jaddada **fahimtar karatu da rubutu na nazari**, yana barin ɗalibai su shiga cikin adabin Islama kai tsaye, waƙoƙin gargajiya, da ayyukan masana. Wannan damar kai tsaye tana kawar da shingen fassarar, tana haɓaka ingantaccen fahimta da fahimtar sirri na shari\'ar Musulunci, tauhidi, da ruhaniya. An tsara kwas ɗin don haɓaka ba kawai ƙwarewar harshe ba har ma da tunani mai mahimmanci da kuma godiya mai zurfi ga ƙwarewar harshen Larabci da daidaitonsa, yana shirya ɗalibai don ci gaban karatun Islama da gudunmawa mai ma\'ana ga al\'ummar Musulmi ta duniya.`,
  objectives: [
    'Haɓaka ƙwarewa a karatu, rubutu, da magana cikin Larabci na Zamani don ingantaccen sadarwa.',
    'Ƙware da ainihin dokokin nahawu (Nahw), tsarin jumla, da tsarin jumla don warware rubutun gargajiya daidai.',
    'Ba da damar fahimtar rubutun Alkur\'ani kai tsaye, Hadisi, da adabin Islama ba tare da dogaro da fassarori ba.',
    'Haɓaka ƙwarewar magana da muhawara don tattaunawa mai ma\'ana ta ilimi da addini.',
    'Ƙarfafa tunani mai mahimmanci da fassara mai zaman kanta (Ijtihad) na tushen Larabci.',
    'Haɓaka godiya ga kyawun adabin Larabci, fasaha (Balagha), da waƙa.',
    'Shirya ɗalibai don ci gaban karatun Islama, binciken masana, da watsa ingantaccen ilimi.'
  ],
};

export const IslamicStudies: Course = {
  images: [
    path + '',
  ],
  id: 'islamic-studies',
  imageUrl: 'jawahir/subjects/Fiqh3.avif',
  name: 'Nazarin Addinin Islama',
  description: `Shirin Nazarin Addinin Islama yana ba da cikakken bincike na dukan addinin Islama, da nufin samar da cikakkun Musulmai masu kafuwa, masu aminci, da aiki. An tsara shi don amsa ainihin tambayoyin bangaskiya, aiki, da asali a duniyar zamani.

  Tafiyar ta fara ne da **Aqeedah (Akilidin Musulunci)**, inda ɗalibai suke koyon tushen bangaskiya ga Allah, mala\'ikunsa, littattafansa, manzanninsa, Ranar ƙiyama, da kaddarar Allah. Wannan yana kafa ingantaccen tushe na hankali wanda ke karewa daga shakku da tsattsauran ra\'ayi. Dalibai sai su shiga cikin **Ibadah (Ibadah)**, suna koyon hukunce-hukuncen aiki da ma\'anar ruhaniya na ginshiƙai biyar—salla, azumi, zakka, da hajji—da kuma addu\'o\'in yau da kullum da kuma abubuwan tunawa da ke rayuwar Musulmi.

  Shirin yana kawo ka'idar zuwa rayuwa ta hanyar nazarin **Seerah (Tarihin Annabi)** da tarihin Islama, yana nuna Annabi Muhammad (SAW) a matsayin babban abin koyi da kuma bincika haɓakar wayewar Islama. An haɗa wannan yanayin tarihi tare da **Fiqh (Fiqhu)**, inda ɗalibai suke koyon hikimar shari\'ar Musulunci da aikace-aikacenta ga rayuwar yau da kullum, da kuma **Akhlaq (Da'a)**, wanda ke mai da hankali kan haɓaka halaye masu kyau kamar gaskiya, tawali\'u, da tausayi. Tsarin koyarwa akai-akai yana haɗa ilimin gargajiya da al'amuran zamani, yana ƙarfafa ɗalibai su kewaya ƙalubalen zamani—daga kafofin watsa labarai zuwa ilimin halittu—tare da hangen nesa na Islama mai daidaituwa.`,
  objectives: [
    'Kafa ingantaccen fahimtar akidar Islama (Aqeedah) don ƙarfafa bangaskiya da samar da tabbacin hankali.',
    'Bayar da cikakken ilimin ayyukan ibada (Ibadah), bayyana fa\'idodin ruhaniya da hukunce-hukuncen aiki.',
    'Nazarin rayuwar Annabi Muhammad (SAW) da tarihin Islama don samo darussan jagoranci, juriya, da gina al\'umma.',
    'Sanya kyawawan dabi\'u da ɗabi\'a (Akhlaq) ta hanyar shigar da kyakkyawan aikin Annabi (SAW).',
    'Gabatar da ka\'idojin shari\'ar Musulunci (Fiqh) a fagage kamar iyali, kasuwanci, da abinci, suna sauƙaƙe salon rayuwa na halal.',
    'Ƙarfafa tunani mai mahimmanci don nazarin zamantakewar zamani, ɗabi\'a, da al\'amuran kimiyya daga hangen nesa na Islama.',
    'Haɓaka mutane masu alhakin zamantakewa, masu kafuwa, da wayewar ruhaniya waɗanda zasu iya wakiltar Islama sosai.'
  ],
};

export const Tajweed: Course = {
  images: [
    path + 'Tajweed1',
    path + 'Tajweed2',
    path + 'Tajweed3',
  ],
  id: 'tajweed',
  imageUrl: 'jawahir/subjects/Tajweed2.webp',
  name: 'Tajweed da Karatun Alkur\'ani',
  description: `Shirin Tajweed aikin kimiyya ne mai tsarki da aka keɓance don kammala karatun Alkur\'ani kamar yadda aka saukar da shi kuma Annabi Muhammad (SAW) ya karanta shi. An kafa shi akan ka\'idar cewa Alkur\'ani ba rubutu kawai bane da za a karanta, amma sauti ne na Allah da za a ji kuma a kammala shi.

  Wannan kwas yana ba da hanya mai mahimmanci, mataki-mataki ga dokokin Tajweed. Dalibai suna fara koyon **Makharij al-Huruf (Wuraren Furuci)**, suna ƙware da ainihin wurin a cikin baki ko makogwaro daga inda kowane harafi na Larabci 29 ya samo asali. Sai suka yi nazarin **Sifaat al-Huruf (Halayen Haruffa)**, kamar nauyi (Tafkheem) da haske (Tarqeeq), rada murya (Hams) da bayyanawa (Jahr), waɗanda ke da mahimmanci don ba da kowane harafi nasa sauti da inganci.

  Tsarin koyarwa ya ƙara rufe dokoki na ci gaba, gami da **dokokin Noon Saakinah da Tanween** (Izhar, Idgham, Iqlab, Ikhfaa), **dokokin Meem Saakinah**, da nau\'ikan **Madd (Tsawaitawa)**. Ta hanyar aiwatarwa akai-akai da gyara ɗaya ɗaya, ɗalibai suna haɓaka **ƙwaƙwalwar tsoka** don madaidaicin furuci, wanda ke haifar da karatu mai sauri, daɗi, da yardar Allah. Wannan ƙwarewa ba ƙarshe ba ne a kanta; shine ainihin tushen Hifz (haddacewa) da kuma aikin ruhaniya mai zurfi wanda ke zurfafa alaƙar mutum da Alkur\'ani, yana canza karatu daga aikin inji zuwa zama tattaunawa ta kut-da-kut da Allah.`,
  objectives: [
    'Koyar da madaidaicin wuraren furuci (Makharij) da halaye (Sifaat) na kowane harafin Larabci.',
    'Ƙware da duk dokokin Tajweed a tsari, gami da Noon da Meem Saakinah, Madd, da Qalqalah.',
    'Gano da kuma gyara kurakuran karatu na yau da kullum ta hanyar amsa da aiki na musamman.',
    'Haɓaka sauri, kari, da kwarin gwiwa a cikin karatun baki, kyawuta murya da Alkur\'ani.',
    'Gina ingantaccen tushe na fasaha don tallafawa daidaitaccen haddacewar Alkur\'ani (Hifz) mai dorewa.',
    'Haɓaka kasancewar ruhaniya da zurfin alaƙar zuciya yayin karatu.',
    'Ƙarfafa al\'adar tunani akan ma\'anar ayoyin yayin amfani da dokokin Tajweed.'
  ],
};

export const Hadith: Course = {
  images: [
    path + 'Hadith1.webp',
    path + 'Hadith2.webp',
    path + 'Hadith3.webp',
  ],
  id: 'hadith-studies',
  imageUrl: 'jawahir/subjects/Hadith2.webp',
  name: 'Hadith',
  description: `Shirin Nazarin Hadisi yana nutsar da ɗalibai cikin hikimar Annabi Muhammad (SAW) marar ƙarewa, yana ba da mahimmin mahallin da aikace-aikace na umarnin Alkur\'ani. A matsayin na biyu na tushen shari\'ar Musulunci, Hadisin yana haskaka Alkur\'ani kuma yana nuna misalin rayuwar Annabi.

  Dalibai an gabatar da su ga **kimiyyar Hadisi (Mustalah al-Hadith)**, fannin ilimi na masana da aka haɓaka don tabbatar da ingancin labarai. Sun koyi game da **sarkar labari (Isnad)**, ƙaƙƙarfan ma\'auni na masu ba da labari, da rarraba Hadisi zuwa rukuni kamar Sahih (ingantacce), Hasan (kyau), da Da'if (rauni). Wannan kayan aiki mai mahimmanci yana ƙarfafa ɗalibai su kewaya babban tekun adabin Hadisi da hankali.

  Shirin sai ya shiga cikin abubuwan da ke cikin manyan tarin, kamar Sahih al-Bukhari da Sahih Muslim, yana nazarin Hadisai waɗanda suka rufe kowane fanni na rayuwa—daga imani da ibada zuwa ma\'amalar kasuwanci, rayuwar iyali, da ladubban zamantakewa. Mai da hankali koyaushe yana kan **aikace-aikace**: yadda ake sanya tausayin Annabi, aminci, da hikima a cikin ƙarni na 21. Ta hanyar nazarin Hadisi, ɗalibai suna samun tsarin rayuwa mai nasara, suna koyon ka\'idojin jagoranci mai inganci, warware rikice-rikice, da gina al\'umma kai tsaye daga mafi kyawun halitta.`,
  objectives: [
    'Fahimtar kimiyyar tabbatar da Hadisi, gami da muhimmancin sarkar labari (Isnad) da rubutu (Matn).',
    'Nazarin zaɓaɓɓun Hadisi daga manyan tarin (misali, Hadisi Arba\'in na Nawawi) tare da mai da hankali kan mahallin da fassara.',
    'Aiwatar da jagorancin Annabi a rayuwar yau da kullum don inganta halin mutum, dangantakar iyali, da hulɗar al\'umma.',
    'Haɓaka wayewar ruhaniya da alhakin ɗabi\'a ta hanyar shigar da Sunnah.',
    'Bambanta tsakanin ingantattun labarai da raunannu, gina kariya daga rashin fahimta.',
    'Haɓaka jagoranci, adalci, da tausayi ta hanyar aiwatar da tsarin Annabi a cikin yanayin zamani.',
    'Haɓaka ƙaunar Annabi (SAW) ta hanyar shiga cikin koyaswarsa da misalinsa sosai.'
  ],
};

export const Fiqh: Course = {
  images: [
    path + 'Fiqh1.webp',
    path + 'Fiqh2.webp',
    path + 'Fiqh3.webp',
  ],
  id: 'fiqh',
  imageUrl: 'jawahir/subjects/Fiqh2.webp',
  name: 'Shari\'ar Musulunci (Fiqh)',
  description: `Shirin Fiqh yana ba da fahimtar aiki da tsari na shari\'ar Musulunci, yana jagorantar ɗalibai kan yadda za su rayu a matsayin Musulmai daidai da umarnin Allah a rayuwarsu ta yau da kullum. Fiqh, wanda a zahiri yana nufin 'fahimta mai zurfi,' ƙoƙarin ɗan adam ne don samo hukunce-hukuncen shari\'a daga tushen addinin Islama: Alkur\'ani da Sunnah.

  Wannan kwas yana ɗaukar ɗalibai a cikin tafiya ta manyan rukunan shari\'ar Musulunci, yana farawa da **Ibadat (Ayyukan Ibadah)**, inda suke samun fahimta mai zurfi game da dokoki da hikimar ruhaniya a bayan tsarkakewa, salla, azumi, Zakka, da Hajji. Sai ya faɗaɗa cikin **Mu\'amalat (Ma\'amalar Zamantakewa)**, yana rufe jagororin Islama don kasuwanci, kwangiloli, aure, saki, da gado, yana tabbatar da an gudanar da al\'amuransu na duniya da gaskiya da aminci.

  Dalibai an gabatar da su ga **manufofin Shari\'ar Musulunci (Maqasid al-Shariah)**, waɗanda suka ba da fifikon kariyar bangaskiya, rai, hankali, zuriya, da dukiya. Wannan tsarin yana taimaka musu su fahimci 'dalilin' hukunce-hukuncen, suna haɓaka fahimtar hikima da tausayi maimakon shari\'a kawai. Tsarin koyarwa kuma yana magance al\'amuran zamani, yana sanya ɗalibai da ka\'idojin kewaya matsalolin zamani a fagage kamar magani, kuɗi, da fasaha. Manufar ita ce haɓaka Musulmai masu kafuwa, masu aiki waɗanda za su iya cika ayyukansu na addini daidai kuma su ba da gudunmawa ga al'umma mai adalci da ɗabi'a.`,
  objectives: [
    'Bayar da bayyananniyar fahimtar dokokin (Ahkam) da suka shafi ibada (Ibadat) ciki har da salla, azumi, da tsarkakewa.',
    'Bincika ka\'idojin ma\'amalar zamantakewa da kuɗi (Mu\'amalat) don rayuwar yau da kullum ta ɗabi\'a.',
    'Gabatar da manufar Maqasid al-Shariah (Manufofin Shari\'ar Musulunci) don godiya ga hikimar hukunce-hukuncen Allah.',
    'Sanya ɗalibai su samo kuma su fahimci hukunce-hukuncen aiki daga Alkur\'ani da Sunnah.',
    'Magance batutuwan Fiqh na zamani a fagen magani, kuɗi, da fasahar zamani daga hangen nesa na Islama.',
    'Haɓaka ikon bambanta tsakanin makarantun tunani daban-daban (Madhahib) tare da girmamawa da fahimta.',
    'Haɓaka ingantaccen tsarin aiki, guje wa duka tsattsauran ra\'ayi da sakaci a cikin al\'amuran addini.'
  ],
};

export const Seerah: Course = {
  images: [
    path + 'Seerah1.webp',
    path + 'Seerah2.webp',
    path + 'Seerah3.webp',
  ],
  id: 'seerah',
  imageUrl: 'jawahir/subjects/Seerah3.png',
  name: 'Tarihin Annabi (Seerah)',
  description: `Shirin Seerah bincike ne mai zurfi da kuma ban sha\'awa na rayuwar Annabi Muhammad (SAW), yana ba ɗalibai ba kawai gaskiyar tarihi ba, amma abin koyi mai ƙarfi ga ɗabi\'ar mutum, jagoranci, da haɓakar ruhaniya. Seerah ita ce mafi girman aikace-aikacen Alkur\'ani, kamar yadda rayuwar Annabi ta kasance Alkur\'ani mai rai a cikin motsi.

  Wannan kwas yana bincika rayuwar Annabi bisa tsari, tun daga zamanin kafin Islama (Jahiliyyah) da haihuwarsa a Makka, zuwa ga gogewar wahayi na farko, juriyar tsanantawa, Hijira (ƙaura) mai dabara da ɗabi\'a, kafuwar daular Islama ta farko a Madina, da kuma komawa cikin nasara a Makka. Dalibai ba kawai koyon kwanaki da abubuwan da suka faru ba; suna nazarin **halin, dabarun, da yanke shawara** na Annabi (SAW) a lokutan zaman lafiya, yaƙi, wahala, da nasara.

  Ta wannan binciken, ɗalibai suna ciro darussan zamani akan **haƙuri (Sabr) cikin wahala, amincewa da Allah (Tawakkul), gafara bayan nasara, da tausayi ga maƙiya**. An gabatar da Seerah a matsayin labarin ɗan adam da za a iya dangantawa, yana mai da Annabi (SAW) abin koyi mai sauƙin kaiwa da kuma ban sha\'awa ga rayuwar zamani. Ta hanyar haɗa abubuwan da suka faru a rayuwarsa da jinkirin saukar da Alkur\'ani, ɗalibai suna samun cikakkiyar fahimtar yadda aka aiwatar da koyaswar Islama kuma aka kammala su a cikin yanayin duniya, suna ba da tsarin gina rayuwa mai nasara da al\'umma a yau.`,
  objectives: [
    'Nazarin manyan abubuwan da suka faru da matakan rayuwar Annabi Muhammad (SAW) bisa tsari.',
    'Fahimtar yanayin tarihi da yanayin al\'umma na ƙasar Larabawa na ƙarni na 7.',
    'Ciro darussan aiki a cikin bangaskiya, haƙuri, jagoranci, da diflomasiyya daga ayyukan Annabi.',
    'Zurfafa ƙauna da alaƙa (Mahabbah) ga Annabi (SAW) ta hanyar sanin halinsa da gwagwarmayarsa.',
    'Haɗa saukar ayoyin Alkur\'ani tare da takamaiman abubuwan da suka faru a cikin Seerah don fahimta mai zurfi.',
    'Koyi game da hulɗar Annabi da iyali, sahabbai, da abokan gaba don yin abin koyi na zamantakewa.',
    'Jawo kwarin gwiwa da jagora mai amfani don magance ƙalubalen zamani da al\'ummomin Musulmi da mutane ke fuskanta.'
  ],
};
export const allPrograms:Course[]=[
  Quran,Arabic,IslamicStudies,Tajweed,Hadith,Fiqh,Seerah
]


export function findCourseById(courseId: string): Course | undefined {
  return allPrograms.find(course => course.id === courseId);
}
