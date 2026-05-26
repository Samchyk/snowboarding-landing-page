import { DetailPageLayout } from '@/components/detail-page-layout'
import Image from 'next/image'

export default function Disciplines() {
  return (
    <DetailPageLayout
      title="Sísportok Diszciplínái"
      subtitle="Fedezd fel a síelés és snowboarding összes különféle stílusát és diszciplináját. Az adrenalin-söpítettől a klassz technikáig, mindent megtalálsz az alpesi sportok világában."
      breadcrumbs={[
        { label: 'Kategóriák', href: '/' }
      ]}
    >
      <div className="space-y-12">
        {/* Alpine Skiing */}
        <div className="space-y-4">
          <div className="relative w-full h-80 mb-6 overflow-hidden rounded-sm">
            <Image 
              src="/disciplines-race.jpg" 
              alt="Professional slalom racer" 
              fill 
              className="object-cover"
              priority
            />
          </div>
          <h2 className="text-3xl font-light text-foreground">Alpesi Síelés</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az alpesi síelés a klasszikus síelési forma, amely versenyorientált és technika-intenzív. Magában foglalja az összes fő diszciplínát, amelyeket a nemzetközi síf konkurációk során versenyeznek. Az alpesi síelés az egyik legtechnikaiasabb és legveszélyesebb síelési forma, amely kiváló fizikai kondíciót és mentális erőnlétet igényel.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Lesiklás</h3>
              <p className="text-sm text-foreground/70">A leggyorsabb alpesi diszciplína, ahol a síelők egyenes, magas sebességű pályákon haladnak lefelé.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Szuperóriás</h3>
              <p className="text-sm text-foreground/70">Kombinált pálya, amely a lesiklás sebességét és a nagykapu technikáját egyesíti.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Óriás Kapuk</h3>
              <p className="text-sm text-foreground/70">Nagyobb kapúkkal és kisebb lejtővel, mely a klasszikus technikára összpontosít.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Slalom</h3>
              <p className="text-sm text-foreground/70">A legrövdebb és leggyorsabb kapuzásrendszer, amely maximális ügyességet igényel.</p>
            </div>
          </div>
        </div>

        {/* Freestyle Skiing */}
        <div className="space-y-4">
          <div className="relative w-full h-80 mb-6 overflow-hidden rounded-sm">
            <Image 
              src="/disciplines-freestyle.jpg" 
              alt="Freestyle snowboarder performing aerial trick" 
              fill 
              className="object-cover"
            />
          </div>
          <h2 className="text-3xl font-light text-foreground">Freestyle Síelés</h2>
          <p className="text-foreground/70 leading-relaxed">
            A freestyle síelés a kreativitás és az ügyesség diszciplínája. Az itt szereplő szakemberek akrobatikus mutatványokat végeznek, rámparőkön és terepen. A freestyle síelés szórakoztató, látványos és rendkívül technikai forma a síelésnek.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Mogul Síelés</h3>
              <p className="text-sm text-foreground/70">Pályákon síelés nagy dombok (mogulok) között. Akrobatikus mutatványok szükségesek.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Rámpa és Sín</h3>
              <p className="text-sm text-foreground/70">Síelők különféle síneken és rámpákon végeznek akrobatikus mutatványokat.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Légisíelés</h3>
              <p className="text-sm text-foreground/70">Akrobatikus ugrások és fordulatok a levegőben különféle obstakulusok felett.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Halfpipe</h3>
              <p className="text-sm text-foreground/70">Síelők U alakú pályákon haladnak, és akrobatikus mutatványokat végeznek.</p>
            </div>
          </div>
        </div>

        {/* Snowboarding */}
        <div className="space-y-4">
          <div className="relative w-full h-80 mb-6 overflow-hidden rounded-sm">
            <Image 
              src="/disciplines-freeride.jpg" 
              alt="Backcountry snowboarder riding fresh powder" 
              fill 
              className="object-cover"
            />
          </div>
          <h2 className="text-3xl font-light text-foreground">Snowboarding</h2>
          <p className="text-foreground/70 leading-relaxed">
            A snowboarding a síelés modern és dinamikus testvére. Egy lapon álló sportolók rendkívül ügyes manővereket végeznek. A snowboarding forradalmi módon megváltoztatta a téli sportok világát.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Alpesi Snowboarding</h3>
              <p className="text-sm text-foreground/70">Versenyorientált snowboarding kapukon keresztül verseny körülmények között.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Freestyle Snowboarding</h3>
              <p className="text-sm text-foreground/70">Akrobatikus mutatványok, rámpák és terep-parkok a snowboardingban.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Slopestyle</h3>
              <p className="text-sm text-foreground/70">Hosszú pálya különféle obstakulusokkal és nagyobb ugrásokkal.</p>
            </div>
            <div className="bg-card/50 border border-border/40 p-6 rounded-sm">
              <h3 className="text-lg font-light text-accent mb-2">Big Air</h3>
              <p className="text-sm text-foreground/70">Óriási ugrások, amelyeken a snowboardisták akrobatikus mutatványokat végeznek.</p>
            </div>
          </div>
        </div>

        {/* Cross-Country Skiing */}
        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Sífutás</h2>
          <p className="text-foreground/70 leading-relaxed">
            A sífutás vagy klasszikus sí a legelőregedve Form a síelésnek. Készség, kitartás és erő helyezik figyelembe. A sífutás ideális azok számára, akik az természetbe akarnak menni és egy egész testű edzést keresnek.
          </p>
          <ul className="space-y-3 text-foreground/70">
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Klasszikus Sí:</strong> Hagyományos technika síneken végzett síeléssel.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Skate Síelés:</strong> Modern technika, amely hasonlít az inline skatezéshez.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">•</span>
              <span><strong>Maraton Síelés:</strong> Hosszú távolságú sí versenyezés, amely kitartást tesztel.</span>
            </li>
          </ul>
        </div>
      </div>
    </DetailPageLayout>
  )
}
