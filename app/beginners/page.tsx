import { DetailPageLayout } from '@/components/detail-page-layout'
import Image from 'next/image'

export default function Beginners() {
  return (
    <DetailPageLayout
      title="Kezdőknek"
      subtitle="Egy teljes útmutató a síelés kezdéshez. Tudnivalók az alapoktól az első nap a hegyön."
      breadcrumbs={[
        { label: 'Információ', href: '/' }
      ]}
    >
      <div className="space-y-12">
        <div className="space-y-4">
          <div className="relative w-full h-80 mb-6 overflow-hidden rounded-sm">
            <Image 
              src="/beginners-group.jpg" 
              alt="Group of beginner skiers" 
              fill 
              className="object-cover"
              priority
            />
          </div>
          <h2 className="text-3xl font-light text-foreground">Az Első Lépések</h2>
          <p className="text-foreground/70 leading-relaxed">
            Ha még soha nem síeltél, nem kell félnöd. Az első nap az egyik legjobb nap lesz az életed során. Az alábbi lépéseket követve, meg fogod tanulni a síelés alapjait biztonságosan.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">1. Felszerelés Beszerzése</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az első dolog, amit meg kell tenned, beszerzni a megfelelő felszerelést. Az alapvetően szükséges: sílécek, sícipők, siság, kesztyű, szemüveg, és megfelelő ruházat.
          </p>
          <ul className="space-y-2 text-foreground/70 mt-4">
            <li>• Kölcsönzésre fontolja meg az első kijelentkezésre. Ez költséghatékony és felismerited, hogy mi jól működik-e az részesültél.</li>
            <li>• Kölcsönzés helyett, ellenőrizd a jó minőségű felszerelésre iszonyú.</li>
            <li>• Nem költ könnyűsíci a felszerelésre az első lépésben.</li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">2. Oktatás</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az egyik legfontosabb lépés az oktatás. A profi oktatóval való munka drastikusan felgyorsítja a tanulási görbét.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Magán Oktatás</h3>
              <p className="text-sm text-foreground/70">Individuális figyelem az oktatótól. Drágább, de sokkal hatékonyabb.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Csoport Oktatás</h3>
              <p className="text-sm text-foreground/70">Költséghatékonyabb, és szórakoztató lehet más kezdőkkel tanulni.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">3. A Első Nap</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az első napod a hegyen, az egyik legemlékezetesebb lehet. Íme néhány tipp ahhoz, hogy az napod az maximális sikerrésznél legyen:
          </p>
          <ul className="space-y-3 text-foreground/70 mt-6">
            <li className="flex gap-3">
              <span className="text-accent">1.</span>
              <span><strong>Korán érkezz:</strong> Kedd megjelenni szükség van az felszerelés beállítása és az oktatás előzése.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">2.</span>
              <span><strong>Felmelegítés:</strong> Nem szabad közvetlenül az síelésbe menni. Felmelegítés és nyújtás 15-20 percig.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">3.</span>
              <span><strong>Kezdj Könnyűn:</strong> Kezdj egy könnyű pályán, nem pedig a legkomplikáltabb. Magabiztosságod meg fog nőni.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">4.</span>
              <span><strong>Sokat Gyakorolj:</strong> Ne szabad félnöd a sorozat gyakorlásból. Ez az sétálás az elsajátítják.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">5.</span>
              <span><strong>Pihenés:</strong> Ne síelj el közvetlenül az fáradtságból. Vegyél szüneteket, ha szükséges.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">4. Az Alapok</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az alapvető technikákat meg kell megtanulnod az síelés kezdéshez:
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Alapállás</h3>
              <p className="text-sm text-foreground/70">Az alapállásnál, az lábaid párhuzamosan és az térded egy kicsit hajlott.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Fékezés</h3>
              <p className="text-sm text-foreground/70">A V alakú vagy a szilángátékos fékezés az első technika, amit meg kell tanulnod.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Fordulások</h3>
              <p className="text-sm text-foreground/70">Az egyszerű fordulások az alapok után jön. Kezdj lassan és fokozatosan növeld a sebességet.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Egyensúly</h3>
              <p className="text-sm text-foreground/70">Az egyensúly az mindent alapja. Gyakorolj mindennap az egyensúly fejlesztésére.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Gyakori Kezdő Hibák</h2>
          <ul className="space-y-3 text-foreground/70">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Túl sok sebesség túl korán:</strong> Könnyed, magabiztosan és fokozatosan növeld a sebességet.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Nem hallgatod az oktatót:</strong> Az oktatónak volt sokkal tapasztalata. Kövess tanácsait.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Nem használod a megfelelő felszerelést:</strong> Rossz felszerelés sok sérülést okozhat.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Nem szerzel siskábot:</strong> Ezt nem szabad megtennöd. A siság menthet az életed.</span>
            </li>
          </ul>
        </div>
      </div>
    </DetailPageLayout>
  )
}
