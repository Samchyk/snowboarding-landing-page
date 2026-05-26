import { DetailPageLayout } from '@/components/detail-page-layout'

export default function Facts() {
  return (
    <DetailPageLayout
      title="Érdekességek a Síelésről"
      subtitle="Lenyűgöző tények és статистика a síelésről, snowboardingról és az alpesi sportokról."
      breadcrumbs={[
        { label: 'Információ', href: '/' }
      ]}
    >
      <div className="space-y-12">
        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Történeti Tények</h2>
          <ul className="space-y-4 text-foreground/70 mt-6">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Az első síelést verseny 1841-ben történt Norvégiában, Tromsøben.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A síelés az 1936-os berlini Olimpián első alkalommal volt olimpiai esemény.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A modern snowboarding az 1960-as évek végén kezdődött az Egyesült Államok Kaliforniájában.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A snowboarding az 1998-as Nagano Olimpián először volt olimpiai esemény.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Sebesség és Teljesítmény</h2>
          <ul className="space-y-4 text-foreground/70 mt-6">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A lesiklás világcsúcsa megközelítően 250 km/h sebességet elér.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Az átlagos síelő körülbelül 40-50 km/h sebességgel sícikl az olyan pályákon, mint az alsó szintű pályák.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A freestyle síelők 20 méternél nagyobb magasságot érhetnek el a levegőben.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A sífutók óriási távolságokat futhatnak: a maraton verseny 50 km akár hosszabb is lehet.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Termékkészültség</h2>
          <ul className="space-y-4 text-foreground/70 mt-6">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A modern sílécek szénszálból és egyéb magas szintű anyagokból készülnek, amelyek könnyűek, de erősek.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A siságok az eredeti sísák óta figyelemre méltóan fejlődtek, 50-70% lörésvédelemmel.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A modern sícipőket precíz manufakturálás közvetlenül az lábadhoz igazított.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Snowboardok és sílécek eltérő felhasználási terület: síelők általában síléceket választanak, míg snowboardisták a snowboardokat.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Világgazdaság</h2>
          <ul className="space-y-4 text-foreground/70 mt-6">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A globális sísport iparág értéke meghaladja az 10 milliárd dollárt évente.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A Franciaország a legtöbb sí-utazók nap száma Európában: körülbelül 60 millió sí-nap évente.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Az Alpok több mint 1000 sísíközponttal rendelkeznek a 3 országban (Francia, Svájc, Ausztria).</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Az átlagos síelő alkalomként 3-5 napon hozza el az síelést évente.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Egészségügyi Előnyök</h2>
          <ul className="space-y-4 text-foreground/70 mt-6">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A síelés 400-600 kalóriát égethet meg óránként az intenzitástól függően.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A síelés egy teljes testű edzés, amely az lábaknak, magnak és felsőtestnek dolgozik.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A síelés rendszeres gyakorlása javítja az kardiovaszkuláris egészséget és az auduráncét.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A téli sportok magas szintű mentális egészség előnyökkel járnak, a stressz csökkentésétől az kitöltöttség javulásáig.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Környezeti Tények</h2>
          <ul className="space-y-4 text-foreground/70 mt-6">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A hófelhasználás az sísícközpontok jelentős kamatot a globális hóváltozások miatt.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Sok sísícközpont már a föld alatt, biomassza vagy szél erőt használ az energiaellátáshoz.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Az Alpok mentik az sísícközpontok gyakran az alpesi ökoszisztéma megőrzésén dolgoznak.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A fenntartható síelés gyakorlatok egyre fontosabbá válnak az iparágban.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Érdekes Statisztika</h2>
          <ul className="space-y-4 text-foreground/70 mt-6">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Az 1980-as évek óta az sísícközpontok száma közel 3-szor nőtt világszerte.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A nőknél az sísícközpontok és a snowboarding részvétele az elmúlt 20 évben 40%-kal nőtt.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Az átlagos sísícközpont 10-15 méternyi magasság lejtővel rendelkezik.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Az Tignes, Franciaország az legalacsonnyabb sítermék az Európában, amely 2100-3857 méter között működik.</span>
            </li>
          </ul>
        </div>
      </div>
    </DetailPageLayout>
  )
}
