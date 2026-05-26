import { DetailPageLayout } from '@/components/detail-page-layout'

export default function Privacy() {

  return (
    <DetailPageLayout
      title="Adatvédelem"
      breadcrumbs={[
        { label: 'Jogi', href: '/' }
      ]}
    >
      <div className="space-y-12">
        <div className="bg-card/50 border border-border/40 p-6 rounded-sm mb-8">
          <p className="text-foreground/70 font-light">
            Az adatvédelem a mi prioritása. Ez az oldal leírja, hogyan gyűjtünk, használunk és védjük az személyes adataidat.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">1. Mit Gyűjtünk</h2>
          <p className="text-foreground/70 leading-relaxed">
            Amikor megkereskedsz a honlapunkon, szükség lehet az személyes adatokra, mint a neved, emailcímed. Ezeket az adatokat csak az tanulást és az kommunikációra használjuk.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">2. Hogyan Használunk Az Adatokat</h2>
          <ul className="space-y-3 text-foreground/70">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Kommunikáció:</strong> Válaszolunk az üzeneteidre.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Fejlesztés:</strong> Az adatokat a webhely fejlesztésére használjuk.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Biztonság:</strong> Védjük az adataidat az biztonsági támadások ellen.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">3. Adatvédelmi Jogok</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az az GDPR alapján van jogaid az személyes adataid tekintetében. Ez magában foglalja az jogot az hozzáféréshez, módosításhoz és törléshez.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">4. Sütik</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az webhely sütik használ az felhasználói tapasztalat javításához. Az sütik kis szöveges fájlok, amelyek az az számítógépre tárolódnak. Az sütikről további információt az erre az adatvédelmi politikában találhatsz.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">5. Kapcsolat</h2>
          <p className="text-foreground/70 leading-relaxed">
            Ha kérdéseid vannak az adatvédelem tekintetében, lépj fel kapcsolattal az info@hungarysnowboard.com
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">6. Változások</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az adatvédelmi politika megváltozható az bármikor figyelmeztetés nélkül. Az frissített verzió az ezen az weboldalon érhetővé válik.
          </p>
        </div>
      </div>
    </DetailPageLayout>
  )
}
