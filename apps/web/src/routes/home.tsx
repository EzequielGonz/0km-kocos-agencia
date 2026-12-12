import type { Route } from './+types/home';
import { seo, siteOriginFrom } from '@/lib/seo';
import { FIRM_NAME, SHARE_IMAGE_URL } from '@/constants/brand';
import { businessSchema, websiteSchema } from '@/lib/schema';
import { SiteHeader } from '@/components/home/site-header';
import { Hero } from '@/components/home/hero';
import { PrecioFinal } from '@/components/home/precio-final';
import { Usado } from '@/components/home/usado';
import { Movimiento } from '@/components/home/movimiento';
import { Process } from '@/components/home/process';
import { LeadForm } from '@/components/home/lead-form';
import { Faq } from '@/components/home/faq';
import { FinalCta } from '@/components/home/final-cta';
import { WhatsappButton } from '@/components/home/whatsapp-button';
import { ScrollReveal } from '@/components/home/scroll-reveal';
import { HOME_META } from '@/lib/paginas-meta';

export function meta({ matches, location }: Route.MetaArgs) {
 const origin = siteOriginFrom(matches);
 return seo({ matches, location }, {
  title: `${HOME_META.title} | ${FIRM_NAME}`,
  description: HOME_META.description,
  image: SHARE_IMAGE_URL,
  jsonLd: [businessSchema(origin), websiteSchema(origin)],
 });
}
export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <ScrollReveal />
      <Movimiento />
      <main>
        <Hero />
        <PrecioFinal />
        <Usado />
        <Process />
        <LeadForm />
        <Faq />
        <FinalCta />
      </main>
      <WhatsappButton floating message="Hola, los vi en la web y quiero asesoramiento para comprar un 0 km." />
    </>
  );
}
