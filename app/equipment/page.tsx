import { DetailPageLayout } from '@/components/detail-page-layout'
import Image from 'next/image'

export default function Equipment() {
  return (
    <DetailPageLayout
      title="Síelési Felszerelés"
      subtitle="Teljes útmutató a megfelelő síelési felszereléshez kiválasztásához. Sílécektől a ruházatig, megtudod, mire van szükséged."
      breadcrumbs={[
        { label: 'Kategóriák', href: '/' }
      ]}
    >
      <div className="space-y-12">
        <div className="space-y-4">
          <div className="relative w-full h-80 mb-6 overflow-hidden rounded-sm">
            <Image 
              src="/equipment-gear.jpg" 
              alt="Professional ski equipment" 
              fill 
              className="object-cover"
              priority
            />
          </div>
          <h2 className="text-3xl font-light text-foreground">Sílécek</h2>
          <p className="text-foreground/70 leading-relaxed">
            A sílécek a leglényegesebb felszerelés. Ezek adnak a síelőknek a sebesség és irányítást. A sílécek különböző hosszúságban és merevségben érhetőek. A hossz és merevség a síelő szintjétől és stílusától függ.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Alpesi Sílécek</h3>
              <p className="text-sm text-foreground/70">Merevebb sílécek magasabb sebességhez és versenyezéshez.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Freestyle Sílécek</h3>
              <p className="text-sm text-foreground/70">Rugalmasabb sílécek akrobatikus mutatványokhoz.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Backcountry Sílécek</h3>
              <p className="text-sm text-foreground/70">Könnyű sílécek szabad terepen való síeléshez.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Terepi Sílécek</h3>
              <p className="text-sm text-foreground/70">Sokoldalú sílécek különféle terepen való síeléshez.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Sícipők és Kötelezettségek</h2>
          <p className="text-foreground/70 leading-relaxed">
            A sícipő és a kötelezettség összekapcsolódnak. Az alapos illeszkedés nagyon lényeges a kényelem és a kontroll érdekében. A sícipőnek szorosan kell illeszkednie a lábhoz, de nem szabad túl szoros lennie.
          </p>
          <ul className="space-y-3 text-foreground/70 mt-6">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A sícipőt egy szaksemélynek kell beállítania.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Az alapos illeszkedés segít az egyensúlytartásban és az irányításban.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>A kötelezettségnek biztonságot kell nyújtania és felszabadítania a bukás esetén.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Védelmi Felszerelés</h2>
          <p className="text-foreground/70 leading-relaxed">
            A biztonság a legfontosabb. Megfelelő védelmi felszerelés szükséges az sérülések megelőzésére.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Sisakok</h3>
              <p className="text-sm text-foreground/70">Alapvető, hogy egy jó minőségű siskábot viselj.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Golyókat és Párnázatok</h3>
              <p className="text-sm text-foreground/70">Védelem a csukló, könyök és térd ellen.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Ruházat</h2>
          <p className="text-foreground/70 leading-relaxed">
            A megfelelő ruházat lényeges a tehermelosztott és kényeles síeléshez. A rétegzés a kulcs a hő megtartásához.
          </p>
          <ul className="space-y-3 text-foreground/70 mt-6">
            <li className="flex gap-3">
              <span className="text-accent">1.</span>
              <span><strong>Alapréteg:</strong> Merino gyapjú vagy szintetikus anyag, amely nedvességet szívja fel.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">2.</span>
              <span><strong>Középréteg:</strong> Fleece vagy sípolár egyéb szigeteléshez.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">3.</span>
              <span><strong>Külső réteg:</strong> Vízálló és szélálló ruházat.</span>
            </li>
          </ul>
        </div>
      </div>
    </DetailPageLayout>
  )
}
