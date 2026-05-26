import { DetailPageLayout } from '@/components/detail-page-layout'

export default function Cookies() {


  return (
    <DetailPageLayout
      title="Sütik Politikája"
      breadcrumbs={[
        { label: 'Jogi', href: '/' }
      ]}
    >
      <div className="space-y-12">
        <div className="bg-card/50 border border-border/40 p-6 rounded-sm mb-8">
          <p className="text-foreground/70 font-light">
            Az webhely sütik használ az felhasználói tapasztalat javításához. Az oldal megmagyarázza, milyen sütik az használunk és hogyan lehet az leszokni.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Mi Az Az Süti?</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az süti az egy kis szöveges fájl, amely az számítógépre tárolódik, amikor az az webhelyt meglátogatod. Az sütik az az adatokat tartalmazznak az az web böngészés tekintetében.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Mit Sütik Az Használunk</h2>
          <div className="space-y-4 mt-6">
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Alapvető Sütik</h3>
              <p className="text-sm text-foreground/70">Az sütik, amelyek szükséges az webhely működéséhez. Ezeket az nem lehet letiltani.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Analitika Sütik</h3>
              <p className="text-sm text-foreground/70">Az sütik, amelyek segít az megérteni, hogyan az az felhasználók az webhely használnak.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Marketing Sütik</h3>
              <p className="text-sm text-foreground/70">Az sütik, amelyek az hirdetésekhez és az marketing célokhoz használhatók.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Hogyan Lehet Az Sütik Letiltani</h2>
          <p className="text-foreground/70 leading-relaxed mb-4">
            Az legtöbb böngésző az az lehetőséget nyújtja az sütik letiltásához. Az módszer az az böngészőtől függ:
          </p>
          <ul className="space-y-3 text-foreground/70">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Chrome:</strong> {'Beállítások > Biztonság és adatvédelem > Sütik'}</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Firefox:</strong> {'Beállítások > Adatvédelem és biztonság > Sütik'}</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Safari:</strong> {'Beállítások > Adatvédelem > Sütik'}</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Edge:</strong> {'Beállítások > Adatvédelem > Sütik'}</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Harmadik Fél Sütik</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az webhely harmadik fél szolgáltatások használ, mint az analitika és az hirdetések. Az harmadik félnek is lehetnek saját sütik. Az a mi ellenőrzésünk alatt nem áll.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Az Sütik Frissítése</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az sütik politikája megváltozható az bármikor. Az frissített verzió az ezen az weboldalon érhetővé válik.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Kapcsolat</h2>
          <p className="text-foreground/70 leading-relaxed">
            Ha kérdéseid vannak az sütik tekintetében, lépj fel kapcsolattal az info@hungarysnowboard.com
          </p>
        </div>
      </div>
    </DetailPageLayout>
  )
}
