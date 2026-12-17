import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildLocaleAlternates, BASE_URL } from "../../../lib/alternates";
import { isLocale } from "../../../lib/blog";
import type { Locale } from "../../../lib/i18n";
import { jobs } from "../../../data/jobs";
import { Briefcase, Clock, ForkKnife, HardHat, Laptop } from "@phosphor-icons/react/dist/ssr";
import { Breadcrumb } from "../../components/Breadcrumb";
import { CorporateHero } from "../../components/CorporateHero";
import { SectionHead, kit, type TitleParts } from "../../components/kit/Kit";
import styles from "./jobs.module.css";

const CATEGORY_ICONS = [ForkKnife, Laptop, HardHat, Clock];

/** Put the copy's accent words (and what follows them) on the lime marker line. */
function accentTitle(title: string, accent: string): TitleParts {
  const at = title.indexOf(accent);
  return at > 0 ? [title.slice(0, at).trim(), title.slice(at).trim()] : title;
}

const COPY: Record<Locale, any> = {
  en:{title:"Jobs in Switzerland, made easier to find",accent:"made easier",description:"Verified opportunities for international talent, newcomers and Ukrainians in Switzerland. Employers can submit a vacancy for review.",eyebrow:"SWEEZY JOBS · SWITZERLAND",post:"Post a vacancy",guide:"Job search guide",route:["Employer submits","Sweezy reviews","Candidate applies"],section:"Work that fits real life",sectionBody:"Clear location, workload, language and permit information before a candidate applies.",categories:[["Local roles","Hospitality, retail and services"],["Office & tech","Operations, product and support"],["Skilled work","Construction, logistics and care"],["Flexible","Part-time, hybrid and remote"]],openTitle:"Vacancy board opening",openBody:"First employer submissions are being reviewed. No scraped, expired or anonymous listings: only vacancies checked by Sweezy.",empty:"No verified vacancies published yet.",seo:"Jobs in Switzerland for expats and Ukrainians. Browse verified vacancies or post a job for review on Sweezy."},
  uk:{title:"Робота у Швейцарії, яку легше знайти",accent:"легше знайти",description:"Перевірені вакансії для українців, новоприбулих та міжнародних фахівців у Швейцарії. Роботодавці можуть подати вакансію на модерацію.",eyebrow:"SWEEZY JOBS · ШВЕЙЦАРІЯ",post:"Розмістити вакансію",guide:"Гід із пошуку роботи",route:["Роботодавець подає","Sweezy перевіряє","Кандидат відгукується"],section:"Робота для реального життя",sectionBody:"Місто, зайнятість, мови й вимоги до дозволу видно до відгуку.",categories:[["Локальна робота","Готелі, магазини та сервіси"],["Офіс і tech","Операції, product та support"],["Кваліфікована праця","Будівництво, логістика й догляд"],["Гнучкий формат","Part-time, hybrid та remote"]],openTitle:"Дошка вакансій відкривається",openBody:"Перші заявки роботодавців проходять перевірку. Без парсингу, прострочених чи анонімних оголошень — лише вакансії після модерації Sweezy.",empty:"Перевірених вакансій ще немає.",seo:"Вакансії у Швейцарії для українців і новоприбулих. Знайдіть роботу або розмістіть вакансію на Sweezy."},
  de:{title:"Jobs in der Schweiz, leichter zu finden",accent:"leichter",description:"Geprüfte Stellen für internationale Talente, Neuankömmlinge und Ukrainer in der Schweiz. Arbeitgeber können Stellen zur Prüfung einreichen.",eyebrow:"SWEEZY JOBS · SCHWEIZ",post:"Stelle veröffentlichen",guide:"Ratgeber zur Jobsuche",route:["Arbeitgeber reicht ein","Sweezy prüft","Talent bewirbt sich"],section:"Arbeit, die zum Leben passt",sectionBody:"Ort, Pensum, Sprache und Bewilligungsanforderungen sind vor der Bewerbung klar.",categories:[["Lokale Jobs","Gastronomie, Handel und Services"],["Office & Tech","Operations, Product und Support"],["Facharbeit","Bau, Logistik und Pflege"],["Flexibel","Teilzeit, hybrid und remote"]],openTitle:"Jobbörse startet",openBody:"Erste Arbeitgeber-Einreichungen werden geprüft. Keine gescrapten, abgelaufenen oder anonymen Anzeigen — nur von Sweezy geprüfte Stellen.",empty:"Noch keine geprüften Stellen veröffentlicht.",seo:"Jobs in der Schweiz für internationale Talente und Ukrainer. Stellen finden oder Job bei Sweezy einreichen."}
};
const guideHref:Record<Locale,string>={en:"/en/blog/how-to-find-job-switzerland-foreigner",uk:"/uk/blog/poshuk-roboty-shveytcariya-2026",de:"/de/guides"};
const HERO_UI:Record<Locale,{panel:string;labels:string[]}>= {
  en:{panel:"Verified vacancy flow",labels:["Submit","Review","Match"]},
  uk:{panel:"Перевірка вакансії",labels:["Подання","Перевірка","Відгук"]},
  de:{panel:"Geprüfter Stellenweg",labels:["Eingang","Prüfung","Kontakt"]},
};
export function generateStaticParams(){return [{locale:"en"},{locale:"uk"},{locale:"de"}]}
export async function generateMetadata({params}:{params:{locale:string}}):Promise<Metadata>{if(!isLocale(params.locale))return{};const c=COPY[params.locale];return{title:c.title,description:c.seo,keywords:params.locale==="uk"?["вакансії у Швейцарії","робота у Швейцарії для українців","знайти роботу у Швейцарії","вакансії Швейцарія"]:["jobs in Switzerland","jobs Switzerland expats","Swiss jobs","post a job Switzerland"],alternates:buildLocaleAlternates(params.locale,"/jobs"),openGraph:{title:c.title,description:c.seo,url:`${BASE_URL}/${params.locale}/jobs`,type:"website"}}}
export default function JobsPage({params}:{params:{locale:string}}){
  if(!isLocale(params.locale))notFound();
  const locale=params.locale;
  const c=COPY[locale];
  const heroUi=HERO_UI[locale];
  const schema={"@context":"https://schema.org","@type":"CollectionPage",name:c.title,description:c.seo,url:`${BASE_URL}/${locale}/jobs`,mainEntity:{"@type":"ItemList",numberOfItems:jobs.length,itemListElement:[]}};
  return <main lang={locale} className={`${kit.page} ${styles.page}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <Breadcrumb items={[
      {name:locale==="uk"?"Головна":locale==="de"?"Start":"Home",url:`/${locale}`},
      {name:c.eyebrow,url:`${BASE_URL}/${locale}/jobs`},
    ]}/>
    <CorporateHero
      eyebrow={c.eyebrow}
      title={accentTitle(c.title,c.accent)}
      description={c.description}
      panelLabel={heroUi.panel}
      signals={c.route.map((value:string,index:number)=>({label:heroUi.labels[index],value}))}
      primaryAction={{label:c.post,href:`/${locale}/jobs/post`}}
      secondaryAction={{label:c.guide,href:guideHref[locale]}}
    />
    <section className={kit.section} aria-labelledby="jobs-map-title">
      <SectionHead kicker="SWISS WORK MAP" id="jobs-map-title" title={c.section} sub={c.sectionBody}/>
      <ul className={`${kit.grid4} ${styles.categories}`}>{c.categories.map((x:string[],i:number)=>{const Icon=CATEGORY_ICONS[i]??Briefcase;return <li key={x[0]}><article className={kit.tile} data-tone={i===0?"dark":"soft"}>
        <span className={kit.tileTop}><span className={kit.tileIcon} aria-hidden="true"><Icon size={22} weight="bold"/></span><span className={kit.tileIndex}>0{i+1}</span></span>
        <h3 className={kit.tileTitle}>{x[0]}</h3>
        <p className={kit.tileText}>{x[1]}</p>
      </article></li>})}</ul>
    </section>
    <section className={`${kit.card} ${styles.empty}`}>
      <span className={styles.emptyIcon} aria-hidden="true"><Briefcase size={26} weight="bold"/></span>
      <div className={styles.emptyCopy}><p className={styles.emptyBadge}>{c.empty}</p><h3>{c.openTitle}</h3><p>{c.openBody}</p></div>
      <Link className={kit.btnDark} href={`/${locale}/jobs/post`}>{c.post}<span aria-hidden>→</span></Link>
    </section>
  </main>
}
