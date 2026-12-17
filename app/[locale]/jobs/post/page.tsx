import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildLocaleAlternates, BASE_URL } from "../../../../lib/alternates";
import { isLocale } from "../../../../lib/blog";
import type { Locale } from "../../../../lib/i18n";
import { DisplayTitle, kit } from "../../../components/kit/Kit";
import { EmployerJobForm } from "./EmployerJobForm";
import styles from "../jobs.module.css";

/** Words that stay on the first title line; the rest goes on the lime marker. */
const TITLE_BREAK:Record<Locale,number>={uk:2,en:3,de:4};
function splitWords(title:string,count:number):[string,string]{const words=title.split(" ");return [words.slice(0,count).join(" "),words.slice(count).join(" ")]}

const COPY:Record<Locale,any>={en:{title:"Post a job in Switzerland",description:"Submit a real vacancy for human review. Sweezy checks clarity, employer identity and application details before publication.",eyebrow:"FOR EMPLOYERS · SWEEZY JOBS",back:"Back to jobs",steps:[["Describe","Add role, location and conditions."],["Review","Sweezy checks details and employer."],["Publish","Approved vacancy appears for candidates."]]},uk:{title:"Розмістити вакансію у Швейцарії",description:"Подайте реальну вакансію на ручну модерацію. Перед публікацією Sweezy перевіряє опис, роботодавця й контакти для відгуку.",eyebrow:"РОБОТОДАВЦЯМ · SWEEZY JOBS",back:"До вакансій",steps:[["Опишіть","Додайте роль, місто й умови."],["Перевірка","Sweezy перевірить дані й компанію."],["Публікація","Схвалена вакансія з’явиться кандидатам."]]},de:{title:"Stelle in der Schweiz veröffentlichen",description:"Reale Stelle zur manuellen Prüfung einreichen. Sweezy prüft Klarheit, Arbeitgeber und Bewerbungsdaten vor Veröffentlichung.",eyebrow:"FÜR ARBEITGEBER · SWEEZY JOBS",back:"Zur Jobbörse",steps:[["Beschreiben","Rolle, Ort und Bedingungen angeben."],["Prüfung","Sweezy prüft Angaben und Arbeitgeber."],["Publizieren","Freigegebene Stelle wird sichtbar."]]}};
export function generateStaticParams(){return [{locale:"en"},{locale:"uk"},{locale:"de"}]}
export async function generateMetadata({params}:{params:{locale:string}}):Promise<Metadata>{if(!isLocale(params.locale))return{};const c=COPY[params.locale];return{title:c.title,description:c.description,alternates:buildLocaleAlternates(params.locale,"/jobs/post"),robots:{index:true,follow:true},openGraph:{title:c.title,description:c.description,url:`${BASE_URL}/${params.locale}/jobs/post`}}}
export default function PostJobPage({params}:{params:{locale:string}}){if(!isLocale(params.locale))notFound();const locale=params.locale;const c=COPY[locale];return <main lang={locale} className={`${kit.page} ${styles.page}`}>
  <Link href={`/${locale}/jobs`} className={styles.back}><span aria-hidden>←</span> {c.back}</Link>
  <div className={styles.formShell}>
    <header className={styles.formIntro}>
      <p className={kit.kicker}>{c.eyebrow}</p>
      <DisplayTitle as="h1" size="page" title={splitWords(c.title,TITLE_BREAK[locale])} className={styles.formTitle}/>
      <p className={kit.sub}>{c.description}</p>
      <ol className={styles.steps}>{c.steps.map((x:string[],i:number)=><li className={styles.step} key={x[0]}><span className={styles.stepIndex}>0{i+1}</span><span><strong>{x[0]}</strong><small>{x[1]}</small></span></li>)}</ol>
    </header>
    <EmployerJobForm locale={locale}/>
  </div>
</main>}
