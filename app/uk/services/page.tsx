import { CommunityInvite } from "../../components/CommunityInvite";
import type { Metadata } from "next";
import Link from "next/link";
import { BookOpenText, Info, SealCheck } from "@phosphor-icons/react/dist/ssr";
import { BASE_URL, buildCanonicalAlternates } from "../../../lib/alternates";
import { DEFAULT_OG_IMAGE } from "../../../lib/social";
import { ukrainianServices, servicePath, servicePreview, SERVICE_COUNTRIES, type ServiceCountry } from "../../../data/ukrainian-services";
import { Breadcrumb } from "../../components/Breadcrumb";
import { JsonLd } from "../../components/seo/JsonLd";
import { DisplayTitle, kit, PageHead, Row, SectionHead } from "../../components/kit/Kit";
import { ServiceDirectory } from "../../components/services/ServiceDirectory";
import { ServiceEvidenceTable } from "../../components/services/ServiceEvidenceTable";
import { StarterKitBanner } from "../../components/StarterKitBanner";
import { serviceHubs } from "../../../data/service-hubs";
import styles from "../../components/services/services.module.css";

const title = "Українські послуги у Швейцарії, Німеччині й Австрії — Sweezy";
const description = "Українські та україномовні послуги у Швейцарії, Німеччині й Австрії: переклади, фотографія, навчання, авто й догляд. Країни, регіони, контакти та джерела.";
export const metadata: Metadata = {
  title, description,
  alternates: buildCanonicalAlternates("uk", "/services"),
  openGraph: { title, description, url: `${BASE_URL}/uk/services`, type: "website", locale: "uk_UA", images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: [DEFAULT_OG_IMAGE] },
};

const COUNTRY_ORDER = Object.keys(SERVICE_COUNTRIES) as ServiceCountry[];

export default function ServicesPage() {
  const perCountry = COUNTRY_ORDER.map(code => ({ code, count: ukrainianServices.filter(service => service.country === code).length })).filter(item => item.count > 0);
  return <main lang="uk" className={styles.page}>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: title, description, url: `${BASE_URL}/uk/services`, inLanguage: "uk", mainEntity: { "@type": "ItemList", numberOfItems: ukrainianServices.length, itemListElement: ukrainianServices.map((service, index) => ({ "@type": "ListItem", position: index + 1, name: service.name, url: `${BASE_URL}${servicePath(service)}` })) } }} />
    <div className={kit.page}>
      <Breadcrumb items={[{ name: "Головна", url: "/uk" }, { name: "Українські послуги", url: "/uk/services" }]} />
      <div className={styles.headWide}><PageHead
        kicker="SWEEZY · ЛОКАЛЬНІ ПОСЛУГИ"
        title={["Українські послуги", "у трьох країнах DACH"]}
        sub="Знайдіть фахівця, україномовного спеціаліста або послугу для української спільноти. Обирайте країну, категорію й регіон: у картках є прямі контакти, джерела та пояснення, чи підтверджена українська мова."
        aside={<div className={styles.stat}>
          <p className={styles.statKicker}>Швейцарія · Німеччина · Австрія</p>
          <p className={styles.statNumber}><strong>{ukrainianServices.length}</strong><span>Карток у каталозі</span></p>
          <ul className={styles.statCountries}>{perCountry.map(item => <li key={item.code}><b>{item.code}</b>{SERVICE_COUNTRIES[item.code]}<small>{item.count}</small></li>)}</ul>
          <p className={styles.statFoot}><SealCheck size={18} weight="fill" aria-hidden="true" />Контакти з першоджерел</p>
        </div>}
      /></div>
      <section className={kit.section} aria-labelledby="service-list-title">
        <SectionHead id="service-list-title" title={["Оберіть", "послугу поруч"]} />
        <ServiceDirectory services={ukrainianServices.map(servicePreview)} />
        <div className={`${kit.chips} ${styles.hubLinks}`}>{serviceHubs.map(hub => <Link key={hub.slug} href={`/uk/services/${hub.kind}/${hub.slug}`}>{hub.title} →</Link>)}</div>
      </section>
      <ServiceEvidenceTable />
      <section className={kit.section} aria-labelledby="service-howto-title">
        <SectionHead id="service-howto-title" title={["Як обрати послугу", "й домовитися про роботу"]} />
        <ol className={styles.stepTiles}><li>Знайдіть виконавця за потрібною послугою та місцем роботи.</li><li>Уточніть мову спілкування, доступний час і можливість виконати саме ваше завдання.</li><li>Перед роботою погодьте обсяг, вартість або спосіб розрахунку та порядок додаткових витрат.</li><li>Збережіть домовленість і попросіть рахунок за виконану роботу.</li></ol>
        <ul className={`${kit.rows} ${styles.rowsGap}`}>
          <li><Row href="/uk/blog/ukrayinski-posluhy-shveytcariya" icon={<BookOpenText size={19} weight="bold" />} title="Як шукати українські послуги у Швейцарії" /></li>
          <li><Row href="/uk/blog/ukrayinski-posluhy-zurich" icon={<BookOpenText size={19} weight="bold" />} title="Українські послуги в Цюриху: фото, догляд і школа" /></li>
        </ul>
      </section>
      <section className={kit.section} aria-labelledby="service-card-title">
        <div className={styles.split}>
          <SectionHead id="service-card-title" title={["Що означає картка", "в каталозі"]} />
          <div>
            <p className={styles.prose}>Ми звіряємо опубліковані контакти та опис із джерелами й показуємо дату перевірки. Зв&apos;язок із українською спільнотою описаний у кожній картці окремо. Наявність картки не є оцінкою якості робіт чи гарантією ціни.</p>
            <p className={styles.note}><Info size={18} weight="bold" aria-hidden="true" />Позначки розрізняють підтверджену українську мову, походження фахівця з України, переклад з української та рекомендацію спільноти. Для виїзних послуг зазначений регіон роботи; адресу зустрічі потрібно погодити.</p>
          </div>
        </div>
      </section>
      <div className={styles.invite}><CommunityInvite locale="uk" placement="service-directory-community" context="services" /></div>
      <section className={kit.section} aria-labelledby="service-add-title">
        <div className={styles.cta}>
          <div className={styles.stack}>
            <DisplayTitle id="service-add-title" title={["Знаєте", "український сервіс?"]} />
            <p>Для Німеччини й Австрії вже є окремі добірки сервісів. У розділах країн також знайдете офіційні портали й місцеві консультації.</p>
            <div className={styles.ctaLinks}><Link href="/uk/countries/germany">Німеччина →</Link><Link href="/uk/countries/austria">Австрія →</Link></div>
          </div>
          <div className={styles.ctaSide}>
            <p>Надішліть назву, сайт, країну й регіон, перелік послуг і доступні мови. Редакція перевірить дані перед додаванням.</p>
            <div className={`${kit.actions} ${styles.ctaActions}`}><Link href="/uk/partners" className={kit.btnLime}>Додати бізнес або обговорити співпрацю →</Link><Link href="/uk/blog/biznes-u-shveytcariyi-dlya-ukrayintsiv" className={`${kit.btnSoft} ${styles.ctaSoft}`}>Запускаєте власний бізнес?</Link></div>
          </div>
        </div>
      </section>
    </div>
    <StarterKitBanner locale="uk" />
  </main>;
}
