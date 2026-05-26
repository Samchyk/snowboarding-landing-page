import { DetailPageLayout } from '@/components/detail-page-layout'
import Image from 'next/image'

export default function About() {
  return (
    <DetailPageLayout
      title="Rólunk"
      subtitle="Fedezd meg az ALPINE történetét és misszióját. Elkötelezettünk a téli sportok szerelmeseinek szolgálata."
      breadcrumbs={[
        { label: 'Információ', href: '/' }
      ]}
    >
      <div className="space-y-12">
        <div className="space-y-4">
          <div className="relative w-full h-80 mb-6 overflow-hidden rounded-sm">
            <Image 
              src="/about-mountain.jpg" 
              alt="Majestic alpine mountains" 
              fill 
              className="object-cover"
              priority
            />
          </div>
          <h2 className="text-3xl font-light text-foreground">Mi Az Az ALPINE?</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az ALPINE egy passion-vezérelt platform, amely az alpesi sportok szerelmeseinek összeköti. Nem csak egy webhely, hanem egy közösség, amely az síelés, snowboarding és a téli sportok szeretete körül gyűlt össze.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Misszióink</h2>
          <p className="text-foreground/70 leading-relaxed mb-6">
            Az ALPINE misszió az:
          </p>
          <ul className="space-y-4 text-foreground/70">
            <li className="flex gap-3">
              <span className="text-accent">1.</span>
              <span><strong>Tudás Megosztása:</strong> Ingyenes, magas minőségű tartalmot biztosítunk az síelésről és snowboardingról.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">2.</span>
              <span><strong>Közösség Építése:</strong> Egy olyan hely, ahol az síelők és snowboardisták összetalálkozhatnak, tanulhatnak és szórakozhatnak.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">3.</span>
              <span><strong>Biztonság Ösztönzése:</strong> Szorgalmazzuk a biztonságos síelési gyakorlata és a felelős hegyezés.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">4.</span>
              <span><strong>Fenntarthatóság:</strong> Az alpesi környezet és az alpesi ökoszisztéma megőrzésén dolgozunk.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Az Történet</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az ALPINE születésénél az egy egyszerű gondolat volt: "Tudásnak meg kell lennie az utolsó korlátnak az síelőknek." Azt akarunk létrehozni egy olyan helyét, ahol az kezdők megtanulhatják az alapokat, a haladók fejleszthetik képességeiket, és az összes szintű síelők magok közül magasan értékelhetnék a sport szépségét.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Értékeink</h2>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Hozzáadódás</h3>
              <p className="text-sm text-foreground/70">Szorgalmazzuk az közösség és összetartást az alpesi sportok világában.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Innováció</h3>
              <p className="text-sm text-foreground/70">Folyamatos keres az új módokon az tanulmányok magasítésehez a tanulásokat.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Felelősség</h3>
              <p className="text-sm text-foreground/70">Gondolkodunk az jövő generációkáról és az alpesi környezet megőrzéséről.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Szenvedély</h3>
              <p className="text-sm text-foreground/70">Az síelésről és snowboardingról való szenvedély az mindent végzünk vezetésében.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Csatlakozz a Mi Közösségünkhez</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az ALPINE nem csak egy webhely, hanem egy közösség. Csatlakozz hozzánk, fedezd fel az alpesi sportok világát, és légy része az egy globális közösségnek, amely a síelés szerelmeseinek az összekapcsolása az célom.
          </p>
        </div>
      </div>
    </DetailPageLayout>
  )
}
