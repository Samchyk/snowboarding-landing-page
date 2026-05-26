import { DetailPageLayout } from '@/components/detail-page-layout'
import Image from 'next/image'

export default function History() {
  return (
    <DetailPageLayout
      title="A Síelés Története"
      subtitle="Fedezd fel a síelés gazdag történetét, az ősidőktől a modern napokig. Egy utazás az alpesi sportok fejlődésén keresztül."
      breadcrumbs={[
        { label: 'Kategóriák', href: '/' }
      ]}
    >
      <div className="space-y-12">
        <div className="space-y-4">
          <div className="relative w-full h-80 mb-6 overflow-hidden rounded-sm">
            <Image 
              src="/history-vintage.jpg" 
              alt="Vintage historical skiing" 
              fill 
              className="object-cover"
              priority
            />
          </div>
          <h2 className="text-3xl font-light text-foreground">Ősi Kezdetek</h2>
          <p className="text-foreground/70 leading-relaxed">
            A síelés nem modern feltalálás. Az ősidőkben, a északi és alpesi népek síeket használtak az utazáshoz és a vadászatra. Az első sílécek kemény fából készültek, és sokkal primitívebbek voltak, mint a mai technikaiasabb verziók. A síelés elsősorban szükségből született - a téli transportálásnak szükséges volt.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">A Modern Síelés Kezdete (1800-as évek)</h2>
          <p className="text-foreground/70 leading-relaxed">
            A modern síelés története az 1800-as évek végén kezdődik, amikor norvég és svéd alpinisták olyan technikákat fejlesztettek ki, amelyek még ma is használatosak. Az első síverseny 1841-ben Norvégiában történt. A síelés gyorsan terjedt Európában, majd az Egyesült Államokba.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Olimpia és Versenyezés (1900-as évek)</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az 1936-os berlini Olimpián a síelés először volt olimpiai esemény. Ez a versenyezés új lendületet adott a sportnak. Az 1950-es és 1960-as évek a szovjet, francia és osztrák síelők dominanciájának voltak tanúi. Az alpesi síelés és sífutás fejlődése gyorsult az eddigiekben.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Snowboarding Forradalma (1980-as, 1990-es évek)</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az 1980-as évek végén és az 1990-es évek elején egy új sport jelent meg: a snowboarding. Az amerikaiak innovatív új sportolók tették népszerűvé. A snowboarding gyorsan terjedt, és az 1998-as Nagano Olimpián hivatalosan bevezették az olimpiai versenyekbe. Ez egy forradalmi pillanat volt a téli sportok történetében.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">Freestyle Forradalom (2000-as évek)</h2>
          <p className="text-foreground/70 leading-relaxed">
            Az 2000-as évek kezdetén a freestyle síelés és snowboarding egyre népszerűbbé vált. Az akrobatikus mutatványok, a halfpipe és a slopestyle versenyezés új dimenziókat adtak a sportnak. A fiatal generáció kreatívabbá és merészebbé vált a terepen és a rámpákon.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-light text-foreground">A Mai Napok</h2>
          <p className="text-foreground/70 leading-relaxed">
            Ma a síelés és snowboarding világméretű sport. Millió milliárd ember sía vagy snowboardoz szórakozásként vagy versenyen. Technológia fejlődése új felszereléseket és tanítási módszereket hozták. A sportág továbbra is fejlődik és innovál, új generációkkal, akik az extremer és kreativabb módokat keresik.
          </p>
        </div>
      </div>
    </DetailPageLayout>
  )
}
