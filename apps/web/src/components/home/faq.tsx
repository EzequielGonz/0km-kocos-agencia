import { HOME_FAQS } from './faq-data';

const questions = HOME_FAQS;
export function Faq(){return <section className="faq-section" id="preguntas"><div className="wrap faq-layout"><div data-reveal><h2>Preguntas frecuentes<span className="blue-dot">.</span></h2><p>Si todavía tenés dudas, estamos para ayudarte a empezar.</p></div><div className="faq-list">{questions.map(({q,a},index)=><details key={q} data-reveal data-reveal-delay={String(index*60)}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></section>}
