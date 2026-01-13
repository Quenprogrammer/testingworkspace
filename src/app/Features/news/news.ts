// src/app/models/article.model.ts

export interface Article {
  id: string;
  image: string;
  category: string;
  title: string;
  description: string;
  date: string;
}

// Sample data
export const News: Article[] = [
  {
    id: 'ART001',
    image: 'jawahir/subjects/arabic1.webp',
    category: 'Ilmin Addini',
    title: 'Jawahirul Ahbab Ta Kaddamar Da Shirin Sabon Hifzul Qur’an',
    description: `
Makarantar Jawahirul Ahbab Litahfizul Qur’an ta fara sabon shiri na musamman domin karfafa koyon Alkur’ani mai girma. Wannan shiri an tsara shi ne domin kara yaduwar ilimin addini, da kuma inganta karatun tajweed da fahimtar ma’anar ayoyin Alkur’ani.
Malamai sun bayyana cewa manufar shirin ita ce taimaka wa yara da matasa su zama masu karatun Alkur’ani da aiki da shi a rayuwa.

**Tsarin Koyarwa**
Ana gudanar da darussa kowace rana cikin tsari da kulawa, inda malamai ke amfani da hanyoyin zamani wajen koyar da hifzi da tajweed. Dalibai suna karatun sassa na Alkur’ani, tare da fahimtar asalin ma’anar su da dalilan da ke tattare da kowace aya.

**Tarbiyya Da Halaye**
Baya ga karatun Alkur’ani, ana koyar da dalibai halaye na gaskiya, tawali’u, da girmama malamai da iyaye. Makarantar ta tabbatar da cewa dukkan koyarwa tana tafiya ne bisa ga shari’a da koyarwar Annabi (SAW).

**Kammalawa**
Malamai sun yi kira ga iyaye su tura ‘ya’yansu domin su amfana da wannan shiri mai albarka wanda yake hada ilimi da tarbiyya cikin yanayi na musulunci da tsoron Allah.
  `,
    date: 'Oktoba 29, 2025',
  },







  {
    id: 'ART002',
    image: 'jawahir/img_7.png',
    category: 'Tarbiyya',
    title: 'Taron Tattaunawa Kan Ladabi Da Halayen Dalibai',
    description: `
Makarantar Jawahirul Ahbab Litahfizul Qur’an ta gudanar da babban taron ilmantarwa domin tattauna muhimmancin ladabi da kyawawan halaye a cikin dalibai. Taron ya samu halartar malamai da dalibai daga sassa daban-daban na makaranta.

**Mahimmancin Ladabi**
An bayyana cewa ladabi shi ne ginshikin ilimi, domin duk wanda bai samu tarbiyya ba, iliminsa ba zai amfane shi ba. Malamai sun jaddada cewa dalibi mai ladabi yakan fi daukar ilimi cikin sauki kuma yakan zama abin koyi ga sauran.

**Hadin Kai Da Iyaye**
An kuma shawarci iyaye su rika kula da tarbiyyar ‘ya’yansu a gida kamar yadda malamai ke yi a makaranta. Wannan hadin kai ne ke tabbatar da cigaban yara cikin gaskiya da imani.

**Kammalawa**
An rufe taron da addu’o’i da tunatarwa ga dalibai su kasance masu gaskiya da biyayya ga malamai da iyaye domin samun albarka a ilimi da rayuwa.
  `,
    date: 'Oktoba 27, 2025',
  },



















  {
    id: 'ART004',
    image: 'jawahir/subjects/Hadith1.webp',
    category: 'Iyaye Da Makaranta',
    title: 'Taron Haɗin Kai Tsakanin Iyaye Da Malamai',
    description: `
Makarantar Jawahirul Ahbab Litahfizul Qur’an ta shirya taron hadin kai tsakanin iyaye da malamai domin tattauna cigaban makaranta da kula da dalibai.
A taron, malamai sun bayyana cewa kulawa daga gida tana da matukar tasiri wajen ci gaban karatun dalibai.

**Muhimmancin Haɗin Kai**
Iyaye sun yabawa kokarin malamai wajen koyar da yara da tarbiyya ta gari. Haka kuma, malamai sun bukaci iyaye su kasance masu tsayawa kan tarbiyyar ‘ya’yansu ta fuskar ibada, halaye, da kula da lokaci.

**Kammalawa**
An gama taron cikin farin ciki tare da alkawarin hadin kai tsakanin gida da makaranta domin gina matasa masu tsoron Allah da gaskiya.
  `,
    date: 'Agusta 21, 2025',
  },









  {
    id: 'ART005',
    image: 'jawahir/gallery/j3.png',
    category: 'Ayyukan Dalibai',
    title: 'Dalibai Sun Gudanar Da Aikin Tsaftace Masallaci',
    description: `
Daliban Jawahirul Ahbab Litahfizul Qur’an sun gudanar da aikin tsaftace masallacin makaranta a wani bangare na shirin tarbiyya da aikin gama kai. Wannan aiki ya koyar da su muhimmancin tsafta, hadin kai da tausayi.

**Darasi Daga Aiki**
Malamai sun jaddada cewa “tsabta tana daga cikin addini”, kuma Musulmi ya zama mai tsabtace jikinsa, tufafinsa da muhallinsa.
Dalibai sun nuna farin ciki da wannan aiki, inda suka bayyana cewa zai taimaka musu su zama masu alhakin kansu da al’umma.

**Kammalawa**
An kammala da addu’a da fatan Allah ya saka musu da lada bisa wannan aiki na alheri.
  `,
    date: 'Yuli 10, 2025',
  },










  {
    id: 'ART006',
    image: 'jawahir/gallery/j6.png',
    category: 'Gasa Da Karatu',
    title: 'Jawahirul Ahbab Ta Shirya Gasar Karatun Alkur’ani Ta Jiha',
    description: `
A kokarin karfafa karatun Alkur’ani da gina zumunci tsakanin makarantu, Jawahirul Ahbab Litahfizul Qur’an ta shirya gasar karatun Alkur’ani ta jiha. Dalibai daga makarantun Islamiyya daban-daban sun halarta.

**Gasar Ilimi**
An yi gasar a fannoni uku: karatu da tajweed, fassara, da fahimtar ma’anar ayoyi. Malamai sun yaba da yadda dalibai suka nuna hazaka, natsuwa, da ladabi yayin gasa.

**Darasi**
An tunatar da mahalarta cewa gasa tana nufin neman lada da girmama kalmar Allah, ba nuna girman kai ba. Makarantar ta bayar da kyaututtuka ga wadanda suka yi fice.
  `,
    date: 'Yuni 25, 2025',
  },







  {
    id: 'ART007',
    image: 'jawahir/gallery/497812509_3730169327275200_8118182350294717211_n.jpg',
    category: 'Tarbiyyar Mata',
    title: 'Taron Ilmantarwa Ga Dalibai Mata',
    description: `
Sashen mata na makarantar Jawahirul Ahbab Litahfizul Qur’an ya shirya taron ilmantarwa kan muhimmancin tsafta, sutura, da kiyaye mutunci.
Taron ya gudana ne domin karfafa tarbiyya da girmama darajar mata a cikin Musulunci.

**Jigon Taron**
Malama Amina Musa ta bayyana cewa mace mai imani tana kiyaye suturarta kuma tana tsoron Allah a dukkan lamuranta.
An kuma tattauna kan rawar mata a gida da yadda za su zama abin koyi ga sauran.

**Kammalawa**
An kammala taron da addu’a da fatan Allah ya tsare dalibai mata daga sharrin zamani, ya basu damar zama mata nagari.
  `,
    date: 'Mayu 19, 2025',
  },

















  {
    id: 'ART009',
    image: 'jawahir/gallery/j7.png',
    category: 'Tarbiyya Da Halaye',
    title: 'Shirin Dalibi Mai Kyakkyawan Hali Ya Samu Karbuwa',
    description: `
Makarantar Jawahirul Ahbab Litahfizul Qur’an ta kaddamar da shirin “Dalibi Mai Kyakkyawan Hali” domin karfafa halaye na gaskiya, biyayya, da tawali’u a cikin dalibai.
An gudanar da darussa kan muhimmancin halayen kirki a rayuwar Musulmi.

**Jigon Shirin**
Malamai sun bayyana cewa dalibi mai gaskiya da tawali’u shi ne wanda Allah ke so, kuma hakan ne ke kawo albarka a ilimi.
An yi gasa tsakanin dalibai wajen nuna halaye na kirki kamar taimako, gaskiya da girmama malamai.

**Kammalawa**
An kammala da karrama dalibai masu kyawawan halaye tare da addu’a da fatan su zama shugabanni nagari a nan gaba.
  `,
    date: 'Maris 30, 2025',
  },









  {
    id: 'ART010',
    image: 'jawahir/gallery/j2.png',
    category: 'Tarbiyya Da Ibada',
    title: 'Jawahirul Ahbab Ta Kaddamar Da Shirin Kula Da Lokaci Da Sallah',
    description: `
Makarantar Jawahirul Ahbab Litahfizul Qur’an ta kaddamar da sabon shiri mai taken **“Kula Da Lokaci Da Tsare Sallah”**, wanda manufarsa ita ce koyar da dalibai muhimmancin amfani da lokaci da tsare ibadarsu ta sallah. Wannan shiri yana daya daga cikin shirye-shiryen makarantar na karfafa tarbiyya da aikata kyawawan ayyuka.

**Manufar Shirin**
Malamai sun bayyana cewa Musulmi ya kamata ya kasance mai tsara lokacinsa kamar yadda Alkur’ani ya nuna a suratul Asr:
_"Na rantse da zamani! Lallai mutum yana cikin hasara, sai wadanda suka yi imani, suka aikata ayyukan alheri, suka kuma rika yi wa juna gaskiya da hakuri."_
(Asr: 1–3).
An yi bayani cewa lokaci amanar Allah ne, kuma duk wanda ya yi watsi da lokacinsa, to ya rasa wani bangare mai muhimmanci na rayuwa.

**Tsare Sallah**
Dalibai ana koyar da su yadda za su kula da sallah a lokacin ta, tare da tsafta da natsuwa yayin ibada. An kuma shirya jadawalin sallah na makaranta da ke tabbatar da cewa babu wanda ya wuce lokaci ko ya manta da ibadarsa. Malamai suna jaddada cewa sallah ita ce ginshikin addini, kuma ita ce ke bambanta Musulmi da wadanda ba Musulmi ba.

**Darasi Ga Dalibai**
Dalibai sun nuna farin ciki da wannan shiri, inda suka bayyana cewa ya taimaka musu wajen kula da lokaci da fahimtar muhimmancin yin sallah cikin nutsuwa.
Wani dalibi ya ce: “Yanzu muna tashi da safe da wuri domin yin sallah da karatu kafin rana ta fito, kuma hakan yana karawa ni natsuwa da albarka.”

**Kammalawa**
An rufe shirin da tunatarwa daga shugaban makaranta, wanda ya ce: “Lokaci rai ne, wanda ya bata lokacinsa, ya bata rayuwarsa.”
An yi addu’a Allah Ya sa mu kasance daga cikin wadanda ke kiyaye lokacinsu da ibadarsu, Ya kuma albarkaci makarantar Jawahirul Ahbab Litahfizul Qur’an.
  `,
    date: 'Nuwamba 5, 2025',
  }




];

export function findArticleByTitle(id: string): Article | undefined {
  return News.find(token => token.id === id);
}
