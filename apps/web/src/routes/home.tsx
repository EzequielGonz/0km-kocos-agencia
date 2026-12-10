import type { Route } from './+types/home';
import { seo, siteOriginFrom } from '@/lib/seo';
import { FIRM_NAME, SHARE_IMAGE_URL } from '@/constants/brand';
import { HOME_FAQS } from '@/components/home/faq-data';
import { businessSchema, faqSchema, websiteSchema } from '@/lib/schema';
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

export function meta({ matches, location }: Route.MetaArgs) {
 const origin = siteOriginFrom(matches);
 return seo({ matches, location }, {
  title: `Autos 0 km financiados en CABA y GBA | ${FIRM_NAME}`,
  description: 'Comprá tu 0 km en CABA y GBA: contado, crédito prendario, plan de ahorro o tu usado como parte de pago. Agencia multimarca con asesoramiento.',
  image: SHARE_IMAGE_URL,
  jsonLd: [businessSchema(origin), websiteSchema(origin), faqSchema(HOME_FAQS)],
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
      <WhatsappButton floating message="Hola, quiero asesoramiento para comprar un 0 km." />
    </>
  );
}
