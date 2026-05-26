import { DetailPageLayout } from '@/components/detail-page-layout'
import Image from 'next/image'

export default function Fitness() {
  return (
    <DetailPageLayout
      title="Fizikai Edzés a Síeléshez"
      subtitle="Fejleszd a szükséges fizikai kondíciót a síeléshez. Erő, auduráncia és rugalmasság egy komplett edzési programban."
      breadcrumbs={[
        { label: 'Kategóriák', href: '/' }
      ]}
    >
      <div className="space-y-12">
        <div className="space-y-4">
          <div className="relative w-full h-80 mb-6 overflow-hidden rounded-sm">
            <Image 
              src="/fitness-training.jpg" 
              alt="Athlete doing strength training" 
              fill 
              className="object-cover"
              priority
            />
          </div>
          <h2 className="text-3xl font-light text-foreground">Miért Szükséges az Edzés?</h2>
          <p className="text-foreground/70 leading-relaxed">
            A síelés egy igényes fizikai aktivitás, amely erőt, egyensúlyt és auduráncát igényel. A megfelelő fizikai felkészülés nemcsak javítja a síelési teljesítményt, hanem csökkenti a sérülések kockázatát is.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Alsó Testem Edzés</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az alsó testem az a terület, amely a leginkább igénybevétel alatt van síelésben. Az erős lábak és fenék kritikus fontosságúak.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Guggolás</h3>
              <p className="text-sm text-foreground/70">Az egyik legjobb gyakorlat az alsó testem erőhöz. Végezz 3 sorozatot 15-20 ismétléssel.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Lépés Ugrások</h3>
              <p className="text-sm text-foreground/70">Kitűnő gyakorlat az erő és az egység fejlesztésére. Végezz 3 sorozatot mindkét lábon.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Sarka Emeléses</h3>
              <p className="text-sm text-foreground/70">Az őr- vagy lábizom erőhöz. Végezz 3 sorozatot 20 ismétléssel.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Egy-lábú Közösségek</h3>
              <p className="text-sm text-foreground/70">Fejleszti az egyensúlyt és az egység. Végezz 3 sorozatot mindkét lábon.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Mag Edzés</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az erős mag fontosabb, mint gondolnád. Ez segít az egyensúlyban és az irányításban az síelésben.
          </p>
          <ul className="space-y-3 text-foreground/70 mt-6">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Plank:</strong> 3 sorozat, 30-60 másodperc mindegyik.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Oldal Plank:</strong> 3 sorozat, 30-45 másodperc mindegyik oldal.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Süllyedés Lakás:</strong> 3 sorozat 20 ismétléssel.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Torz Crunch:</strong> 3 sorozat 15-20 ismétléssel mindkét oldal.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Rugalmasság és Mobilitas</h2>
          <p className="text-foreground/70 leading-relaxed">
            A jó rugalmasság segít az sérülések megelőzésében és javítja az mozgástartományt.
          </p>
          <ul className="space-y-3 text-foreground/70 mt-6">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Dinamikus nyújtás előtt:</strong> 5-10 perc nyújtás az edzés előtt.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Statikus nyújtás után:</strong> 10-15 perc nyújtás az edzés után.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Jóga:</strong> Rendszeres jóga gyakorlatok javítják a rugalmasságot.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Kardio Edzés</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az auduráncia sí-szakmához szükséges. A kardio edzés segít az szívverés erősségét és az oxigén szállítást javítani.
          </p>
          <ul className="space-y-3 text-foreground/70 mt-6">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Futás:</strong> 3-4 alkalommal hetente, 30-45 perc alkalomként.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Kerékpározás:</strong> Jobbnak ad az izmok, mint futás, kevesebb sérüléssel.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Úszás:</strong> Teljes testű edzés, amely az felső és alsó testet dolgoztat.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Edzési Program</h2>
          <p className="text-foreground/70 leading-relaxed">
            Egy teljes edzési program néhány napot vegyer össze az erő-, kardio- és rugalmasság edzésből. A szakozás három alkalom/hét a legjobb az eredményekhez.
          </p>
          <div className="bg-card/50 border border-border/40 p-6 rounded-sm mt-6">
            <h3 className="text-lg font-light text-accent mb-4">Minta Heti Edzési Terv</h3>
            <ul className="space-y-3 text-foreground/70">
              <li><strong>Hétfő:</strong> Alsó testem erő (40 perc) + kardio (20 perc)</li>
              <li><strong>Kedd:</strong> Kardio (45-60 perc)</li>
              <li><strong>Szerda:</strong> Mag edzés (30 perc) + rugalmasság (20 perc)</li>
              <li><strong>Csütörtök:</strong> Alsó testem erő + mag (45 perc)</li>
              <li><strong>Péntek:</strong> Kardio (45-60 perc)</li>
              <li><strong>Szombat:</strong> Teljes testem edzés (60 perc)</li>
              <li><strong>Vasárnap:</strong> Pihenő vagy könnyű nyújtás (30 perc)</li>
            </ul>
          </div>
        </div>
      </div>
    </DetailPageLayout>
  )
}
