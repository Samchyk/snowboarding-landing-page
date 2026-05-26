export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  category: string
  readTime: number
}

export const blogImages: Record<string, string> = {
  'carving-basics': '/blog-carving.jpg',
  'freestyle-tricks': '/disciplines-freestyle.jpg',
  'gear-maintenance': '/equipment-gear.jpg',
  'fitness-training-plan': '/fitness-training.jpg',
  'mountain-safety-tips': '/safety-helmet.jpg',
  'beginner-mistakes': '/learning-technique.jpg',
  'snowboarding-vs-skiing': '/disciplines-freeride.jpg',
  'off-piste-guide': '/blog-powder.jpg',
  'nutrition-for-skiers': '/beginners-group.jpg',
  'weather-conditions': '/about-mountain.jpg',
  'technique-drills': '/disciplines-race.jpg',
  'rental-guide': '/hero-snowboard.jpg',
  'evening-recovery': '/history-vintage.jpg',
}

export const blogPosts: BlogPost[] = [
  {
    id: 'carving-basics',
    title: 'Karving Alapjainak Megtanulása',
    excerpt: 'Fedezd fel a karving technikákat, amely a modern síelés alapja. Szépségről és teljesítményről.',
    category: 'Tanulás',
    readTime: 5,
    content: `A karving a modern síelés szíve. Ez az a technika, amely az versenysiasok és a profi síelőket megkülönböztet az amatőröktől.

## Mi a Karving?

A karving egy fordulási technika, amelyben a síelő a sílécek éleire támaskodik, nem a sífelület csúsztatásának. Ez sokkal hat és precízebb fordulást eredményez.

## A Karving Alapjai

1. **Testjáték**: A karving testtől függ, nem csak a lábaktól.
2. **Él Használata**: A sílécek külső éleire az sík alapjára támaskodik.
3. **Súlyátvitel**: A súly az egyik lábról a másikra történik fordulás közben.
4. **Nyomás Felépítés**: Az nyomás fokozatosan felépül a fordulás során.

## Gyakorlás

Kezdj el könnyű lejtőkön, és fokozatosan fejleszd az készségeidet. A karving nem könnyű, de az gyakorlás és kitartás olyan kielégítő eredményt ad.`
  },
  {
    id: 'freestyle-tricks',
    title: '10 Freestyle Mutatvány Kezdőknek',
    excerpt: 'Tanulj meg alapvető freestyle mutatványokat, amely a freestyle síelés alapja.',
    category: 'Freestyle',
    readTime: 7,
    content: `A freestyle síelés az kreativitás és az ügyesség világának. Íme 10 alapvető mutatvány, amely megtanulhat.

## 1. Straight Airs

A legegyszerűbb mutatvány. Egyenes szöget ugrasz, majd egy sima leszállást csinálsz.

## 2. Grab

Az egy mutatvány, ahol a síelő a sílécet fogja meg a levegőben. Ez a freestyle mutatványok alapja.

## 3. 180

Ez egy forgás 180 fok alatt a levegőben. Némi kitartás szükséges.

## 4. Butter

Ez egy trükk, ahol a síelő a sícéleket érintkezteti az talajban olyan mozdulatok során, amely felfelé forgatja a síléc.

## 5-10. Haladó Mutatványok

Ezek az alapvető mutatványok után lehet tanulni.`
  },
  {
    id: 'gear-maintenance',
    title: 'Sífelszerelés Karbantartása - Teljes Útmutató',
    excerpt: 'Hogyan tartsd karbantartott és biztonságban az sífelszerelésed egész szeason során.',
    category: 'Felszerelés',
    readTime: 6,
    content: `A megfelelő felszerelés karbantartása kritikus ahhoz, hogy az sífelszerelés hosszú ideig tartson és biztonságos maradjon.

## Sílécek

### Tisztítás
- Tisztítsd meg a hó és jeget után minden nap
- Használj puha kefét vagy szivacs

### Waxolás
- Legalább 2-3 alkalommal szezononként
- Ezt professzionális wax szalonnál végezhetik

### Él Karbantartás
- Az éleket karban kell tartani az biztonság érdekében
- Ezt szintén profi lehető szalonnál végezhetik

## Sícipők

### Tisztítás
- Semmilyen extrém nem szükséges, alapos mosás után száradjon.

### Flexibilitás
- A sícipőket megfelelően flexibilisnek kell lennie

## Siság

### Tisztítás
- Puha szövettel és vízzel tisztítsd

### Tárolás
- Szobahőmérsékleten tárold az siságot`
  },
  {
    id: 'fitness-training-plan',
    title: 'A Haladó Síelő Edzési Terve',
    excerpt: 'Egy 12 hetes edzési terv, amely az haladó síelőknek segít az teljesítményt javítani.',
    category: 'Fitness',
    readTime: 8,
    content: `Ez egy részletes 12 hetes edzési terv, amely az haladó síelőknek segít az teljesítményt javítani.

## A terv Szerkezete

### 1-4. Hét: Alap Erő
- Heti 3 nap erő edzés
- Heti 2 nap kardio

### 5-8. Hét: Fejlett Erő
- Heti 4 nap erő edzés
- Heti 2 nap kardio

### 9-12. Hét: Specialista Edzés
- Heti 3 nap erő edzés
- Heti 3 nap kardio

## Edzési Jellegek

- Erő: Guggolás, Lépés, Egy-lábú gyakorlatok
- Kardio: Futás, kerékpározás, úszás
- Rugalmasság: Jóga, nyújtás

A terv az személyre szólaélmén, így ha szükséges, módosítsd az saját igényeidhez.`
  },
  {
    id: 'mountain-safety-tips',
    title: 'Legfontosabb Hegybiztonsági Tippek',
    excerpt: 'Minimalizáld a baleseti kockázatokat az gyakorlat és az biztonság tudatossá.',
    category: 'Biztonság',
    readTime: 5,
    content: `A hegybiztonsági összes síelőnek kritikus. Íme az legfontosabb tippek:

## Az Alap Biztonsági Szabályok

1. **Mindig Vegyél Siskábot** - Legyen szép vagy rossz időjárás
2. **Figyelj a Többi Síelőre** - Legyél tudatosabban az környezetedről
3. **Ellenőrizd az Pályát** - Ne menj egy pályára, amit nem ismersz
4. **Kövesd a Nyomokat** - Ha nem tudod, kérdezz meg egy másiktól
5. **Tudj meg az Avalancsáról** - Ha túráznál a backcountryban

## Helyzetek Kezelése

### Ha Egy Másik Síelővel Ütközel
- Azonnal Szüntelj meg
- Ellenőrizd az másik síelő sérüléseit
- Hívj mentőket szükség esetén

### Ha Eltévedsz
- Maradj nyugodt
- Menj vissza az ismert ponthoz
- Hívj segítséget szükség esetén

Emlékezzünk, a biztonság az első.`
  },
  {
    id: 'beginner-mistakes',
    title: '5 Gyakori Kezdő Hibák Síelésben',
    excerpt: 'Tanulj meg a gyakori hibákat, amit az kezdők elkövetnek és hogyan lehet elkerülni őket.',
    category: 'Tanulás',
    readTime: 4,
    content: `Mint kezdő síelő, elkerülheted ezeket a gyakori hibákat.

## 1. Túl Gyors Sebesség

Az leggyakoribb hiba az kezdőknél. Kezdj el lassan és fokozatosan növeld a sebesség.

## 2. Rossz Alapállás

Az alapállás alapvetően lényeges. Az térded egy kicsit hajlított legyen és az test egy kicsit előrefelé.

## 3. Nem Hallgatod az Oktatót

Az oktatónak van tapasztalata. Kövess tanácsait.

## 4. Nem Viselel Megfelelő Ruházatot

Az téli szél és a hideg okozhat fagyást. Vegyél megfelelő ruházatot.

## 5. Nem Vizsgálod meg az Pályákat

Az pályákat vizsgálnod kell az síelés előtt. Nem szabad vak pályákra menni.

Az hibák az tanulás részei. Nem szabad félnöd az hibáktól.`
  },
  {
    id: 'snowboarding-vs-skiing',
    title: 'Síelés vs. Snowboarding - Mi Az Eltérés?',
    excerpt: 'Fedezd fel az fő különbségeket a síelés és a snowboarding között.',
    category: 'Diszciplínák',
    readTime: 6,
    content: `A síelés és a snowboarding két különböző sport, de mindkettő az hegyokon történik.

## Fő Eltérések

### Felszerelés
- Síelés: Két sílécek és két sícipő
- Snowboarding: Egy snowboard és két snowboard cipő

### Testhelyzet
- Síelés: Előre néző testhelyzet
- Snowboarding: Oldalirányú testhelyzet

### Tanulási Görbe
- Síelés: Lassabb kezdet, könnyebb előrehaladás
- Snowboarding: Gyorsabb kezdet (első nap után már verseny tudod), lassabb előrehaladás

### Teljesítmény
- Síelés: Általában gyorsabb az pályákon
- Snowboarding: Általában lassúbb, de kreatívabb

## Melyik Válassz?

Ez az személyes preferenciáján függ. Próbálj meg mindkettőt és lásd, melyik tetszik neked jobban.`
  },
  {
    id: 'off-piste-guide',
    title: 'Off-Piste Síelés - A Teljes Útmutató',
    excerpt: 'Tanulj meg a pályán kívüli síeléshez szükséges készségeket és biztonságot.',
    category: 'Tanulás',
    readTime: 7,
    content: `Az off-piste síelés az szabad terep síelése a pályán kívül.

## Szükséges Készségek

1. **Haladó Síelési Technika** - Az off-piste nehezebb, mint az pályán síelés
2. **Lavinatudomány** - Meg kell értened az lavinajelzéseket
3. **Navgiáció** - Vissza kell találnod az inicio helyedre
4. **Mentőkészség** - Tudnod kell, mit tenni az vészhelyzetben

## Szükséges Felszerelés

- Lavinajelző
- Ásó
- Sonda
- Megfelelő kabátok és nadrágok
- Goggles és siság

## Biztonsági Tippek

- Soha ne menj egyedül
- Ellenőrizd az lavinajelzéseket
- Maradj a terepen, amit ismersz
- Azonnal szüntelj meg, ha lavinajelzések azt mutatják

Az off-piste síelés szép, de veszélyes. Szükséges az megfelelő képzés és eszközök.`
  },
  {
    id: 'nutrition-for-skiers',
    title: 'Táplálkozás a Síelőkhöz - Az Teljes Útmutató',
    excerpt: 'Megtudod, hogyan kell helyesen táplálkozni a síeléshez és az teljesítmény javításához.',
    category: 'Fitness',
    readTime: 6,
    content: `A megfelelő táplálkozás kritikus a síelési teljesítményhez.

## Kalóriaigény

A síelő körülbelül 400-600 kalóriát égethet meg óránként. Az megfelelő táplálkozás szükséges.

## Makronutriensek

### Szénhidrátok
- Az fő energiaforrás
- Az szükséges az magas intenzitásű edzésekhez

### Fehérjék
- Az izmok helyreállítása
- Az izomfejlesztés

### Zsírok
- Az hosszú távú energia
- Az hormonális egyensúly

## Ételek Fogyasztása

- A reggeli teljesen szükséges
- Szünet közben ugyanazon ételt szüneteljen fel
- Hidratáció az kulcs

## Minta Napi Étkezés

- Reggeli: Tojás, toast, gyümölcs
- Szünet közben: Barrák, gyümölcs
- Ebéd: Csirke, rizs, zöldség
- Haladó szünet: Nut mix
- Vacsora: Hal, burgonya, zöldség`
  },
  {
    id: 'weather-conditions',
    title: 'Időjárási Körülmények a Hegyekben',
    excerpt: 'Megértsd az időjárási körülményeket és az hatásait a síeléshez.',
    category: 'Biztonság',
    readTime: 5,
    content: `Az időjárás kritikus az hegyekben. Meg kell értenod az körülményeket.

## Hóviszonyok

### Friss Hó
- A legjobb síeléshez
- A veszélyes lehet lavinajelzéseknek

### Kemény Hó
- Az jól siklik
- Az egyensúlyosabb kell

### Sludge
- Az kevésbé szép síeléshez
- Az nehezebb

## Szél

- Az hideg lehet
- Az lavinajelzéseket befolyásolhat
- Az lehet veszélyes az magas helyeken

## Hőmérséklet

- Az hideg alatt az fagyást befolyásolhat
- Az hideg alatt az süllyedési energia nagyobb
- Az túl hideg alatt nem szabad síelni

## Láthatóság

- Az rossz láthatóság alatt síelni nehéz
- Az goggles és szemnüveg szükséges
- Az szél alatt az láthatóság csökkenhet`
  },
  {
    id: 'technique-drills',
    title: 'Napi Technika Gyakorlatok Fejlesztéshez',
    excerpt: 'Gyakorlatok, amelyek segítenek javítani az síelési technikádat napról napra.',
    category: 'Tanulás',
    readTime: 6,
    content: `A technika fejlesztéséhez szükséges az napi gyakorlás.

## Napi Gyakorlatok

### 1. Egyensúly Gyakorlatok
- Egy-lábú fordulások
- Egyenes vonalban síelés
- Fordulások

### 2. Súlyátvitel
- Lassú fordulások súlyátváltásokkal
- Forduló sorozatok

### 3. Él Gyakorlatok
- Az sílécek éleire támaskodni
- Az él nyomás gyakorlata

### 4. Sebességgel Fordulások
- Gyorsabb fordulások
- Az versenyfordulások

## Gyakorlási Tanácsok

- Kezdj el könnyű lejtőkön
- Fokozatosan növeld az nehézséget
- Ismételj meg gyakorlatokat
- Legyen szórakoztató és élvezetes

Az technika fejlesztése az idő és az kitartás kérdése.`
  },
  {
    id: 'rental-guide',
    title: 'Sífelszerelés Kölcsönzésének Útmutatója',
    excerpt: 'Hogyan válassz ki a megfelelő kölcsönzött felszerelést az első síelésedhez.',
    category: 'Felszerelés',
    readTime: 4,
    content: `Az kölcsönzés az jó módja az síelés kezdésének.

## Mit Kell Kölcsönzni?

1. **Sílécek** - Az szükséges az síeléshez
2. **Sícipők** - Az szükséges az síeléshez
3. **Siság** - Az biztonság érdekében
4. **Goggles** - Az láthatóságért

## Miként Válassz Ki?

- Az szakcsoport segít az kiválasztásban
- Az méretednek illeszkednie kell
- Az súlyod és az magasságod fontosak az választásban

## Költség

- Az kölcsönzés általában $ 20-50 per nap
- Az több napos kölcsönzés olcsóbb
- Az szezondíjas kölcsönzés az legolcsóbb

## Tippek

- Kölcsönzéskor maradj az szakcsoport mellett
- Kérdezz meg tanácsokat az felszerelésről
- Ne késlekedj az kölcsönzéssel
- Tart helyet az felszerelésnek`
  },
  {
    id: 'evening-recovery',
    title: 'Helyreállítás és Regenerálódás Síelés Után',
    excerpt: 'Hogyan gyorsítheted meg az helyreállítást a síelés után.',
    category: 'Fitness',
    readTime: 5,
    content: `A helyreállítás az egyenlő fontosságú, mint az gyakorlás.

## Helyreállítás Lépések

### Közvetlenül Az Síelés Után
- Felmelegítés a szálleló szálláshelyen
- Nyújtás az izmok
- Hideg zuhany vagy fürdő

### Másnapi Helyreállítás
- Könnyű kardio (séta, úszás)
- Nyújtás és jóga
- Masszázs

## Táplálkozás

- Megfelelő fehérje az izmok helyreállításához
- Szénhidrátok az energia visszatöltéshez
- Hidratáció az kulcs

## Alvás

- Az alvás az helyreállítás az leglényegesebb része
- Szükséges az 7-9 órás alvás

## Pihenő Napok

- Szükséges az pihenő napok az hét alatt
- Nem szabad túl sok síelni az rövid idő alatt

Az helyreállítás az teljesítmény fejlesztésének az kulcsa.`
  }
]
