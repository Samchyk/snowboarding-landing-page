import { DetailPageLayout } from '@/components/detail-page-layout'
import Image from 'next/image'

export default function Learning() {
  return (
    <DetailPageLayout
      title="Tanulás & Képzés"
      subtitle="Kezdj el síelni vagy fejleszd továbbá készségeidet. Teljes útmutató a síelés alapjaitól az haladó technikákig."
      breadcrumbs={[
        { label: 'Kategóriák', href: '/' }
      ]}
    >
      <div className="space-y-12">
        <div className="space-y-4">
          <div className="relative w-full h-80 mb-6 overflow-hidden rounded-sm">
            <Image 
              src="/learning-technique.jpg" 
              alt="Ski instructor teaching beginner technique" 
              fill 
              className="object-cover"
              priority
            />
          </div>
          <h2 className="text-3xl font-light text-foreground">Kezdők Útmutatója</h2>
          <p className="text-foreground/70 leading-relaxed">
            Ha még soha nem síeltél, ez a helyes hely a kezdéshez. A síelés megtanulása idő és gyakorlat, de meghatározottan tanulható. Az első lépés a megfelelő felszerelés beszerzése és egy tapasztalt oktató megkeresése.
          </p>
          <ul className="space-y-3 text-foreground/70">
            <li className="flex gap-3">
              <span className="text-accent">1.</span>
              <span><strong>Felszerelés:</strong> Szereznél megfelelő sícipőt, sílécet és ruházatot.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">2.</span>
              <span><strong>Alapálláss:</strong> Tanulj meg a megfelelő alapállástan és egyensúlytartásban.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">3.</span>
              <span><strong>Fékellés:</strong> Az első gyakorlat a fékellés technikáját tanulni.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">4.</span>
              <span><strong>Fordulás:</strong> Miután megtanulod a fékellést, fordulásokat gyakorolj.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Haladó Technikák</h2>
          <p className="text-foreground/70 leading-relaxed">
            Miután megötöd az alapokat, itt vannak a haladó technikák, amelyeket megtanulhatsz:
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Karving</h3>
              <p className="text-sm text-foreground/70">Magas szintű forgatási technika, amelyet verseny-síelők használnak.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Off-Piste Síelés</h3>
              <p className="text-sm text-foreground/70">Síelés a pályán kívül szabad terepen, amely nagyobb ügyességet igényel.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Mogul Síelés</h3>
              <p className="text-sm text-foreground/70">Síelés hullámzó terepen akrobatikus mutatványokkal.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Terepi Síelés</h3>
              <p className="text-sm text-foreground/70">Síelés természetes terepen: erdők, hópályák és lejtők között.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Tanulási Tippek</h2>
          <ul className="space-y-3 text-foreground/70">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Rendszeresen gyakorolj. Konzisztencia a siker kulcsa.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Profi oktatóval dolgozz. Jó oktatás sok időt takarít meg.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Figyelj a teste visszajelzésére. Ne merd túlhajtsz és megsérüléskor szünetelds le.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Tanulj más síelőktől. A közösség sokat tud tanítani.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span>Öngyalulása: Gondolkozz el a te technikádon és próbálj javítani.</span>
            </li>
          </ul>
        </div>
      </div>
    </DetailPageLayout>
  )
}
