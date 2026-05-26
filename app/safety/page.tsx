import { DetailPageLayout } from '@/components/detail-page-layout'
import Image from 'next/image'

export default function Safety() {
  return (
    <DetailPageLayout
      title="Biztonsági Szabályok & Tippek"
      subtitle="Fedezd fel a legfontosabb biztonsági szabályokat és tippeket ahhoz, hogy biztonságosan síelhess."
      breadcrumbs={[
        { label: 'Kategóriák', href: '/' }
      ]}
    >
      <div className="space-y-12">
        <div className="space-y-4">
          <div className="relative w-full h-80 mb-6 overflow-hidden rounded-sm">
            <Image 
              src="/safety-helmet.jpg" 
              alt="Skier with proper safety gear" 
              fill 
              className="object-cover"
              priority
            />
          </div>
          <h2 className="text-3xl font-light text-foreground">Az Alpesi Kódex</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az Alpesi Kódex nemzetközi szabályok összeségét képviselik, amelyek biztosítják a biztonságot a hegyeken. Ezek a szabályok minden pályán érvényesek.
          </p>
          <div className="space-y-4 mt-6">
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">1. Respektálj a Többi Síelőt</h3>
              <p className="text-sm text-foreground/70">Viselkedj tisztelettel a többi síelővel szemben. Ne akadályozz másokat.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">2. Közlekedési Szabályok</h3>
              <p className="text-sm text-foreground/70">Kövesd a pálya szabályait és az utasításokat. Viselkedj az út szabályait.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">3. Ellenőrizd a Sebesség Szintet</h3>
              <p className="text-sm text-foreground/70">Síelj egy olyan sebességgel, amit kontrollálni tudsz és a terepen alkalmazkodva.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">4. Feltartás Elkerülése</h3>
              <p className="text-sm text-foreground/70">Ne állj meg a pálya közepén vagy egy kötegben. Mozogj tovább.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Képzésöket és Felszerelés</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az alapos képzésöket és a megfelelő felszerelés azok az alapok, amelyek csökkentik a baleset kockázatát.
          </p>
          <ul className="space-y-3 text-foreground/70 mt-6">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Sisakok:</strong> Viselj mindig egy siságot, függetlenül a szintedtől.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Védelmi Felszerelés:</strong> Viseljen kesztyűt, láncélvédelmet és jó cipőt.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Szemnüveg:</strong> Védelmet nyújt a nap és a hó tükrözésétől.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Napvédő:</strong> Viselj magas SPF-es napvédőt, még a felhős napokon is.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Lavina Biztonság</h2>
          <p className="text-foreground/70 leading-relaxed">
            Ha túrázz a backcountry-ben, a lavina biztonság kritikus. Mindig kell tudnod a lavinajelzéseket és az aktuális lavinaveszélyt.
          </p>
          <ul className="space-y-3 text-foreground/70 mt-6">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Ellenőrizd a helyi lavinajelzéseket, mielőtt kidugsz.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Viselj lavinajelzőt és ásót backcountry szituációban.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Tanulj meg egy lavinacsipeszt oktatással.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Soha ne menj egyedül a backcountryba.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Időjárási Biztonság</h2>
          <p className="text-foreground/70 leading-relaxed">
            A hideg, a szél és a láthatóság a téli síelésben különösen veszélyesek lehetnek.
          </p>
          <ul className="space-y-3 text-foreground/70 mt-6">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Fagyás elkerülése:</strong> Viselj megfelelő ruházatot a hidegben és nedvesség.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Szél:</strong> A szél csökkenti az effektív hőmérsékletet; viselj szélálló ruházatot.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Láthatóság:</strong> Szükség szerint használj szemnüveget és viselj fényes szín.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Sérülések Megelőzése</h2>
          <p className="text-foreground/70 leading-relaxed">
            A megfelelő technikai, fizikai felkészülés és testeszerzés segít az sérülések megelőzésében.
          </p>
          <ul className="space-y-3 text-foreground/70 mt-6">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Felmelegítsen és nyújtson az síelés előtt.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Gyakorolj csak olyan pályákon, ahol kényelmes vagy.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Maradj figyelmetes a terepen és az egyéb síelőkön.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Tudj meg, hogy mi az a megfelelő technika a sérülések megelőzésére.</span>
            </li>
          </ul>
        </div>
      </div>
    </DetailPageLayout>
  )
}
