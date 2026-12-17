import { AppStoreButton } from "../../_components/ui";
import styles from "../tools.module.css";

export function ToolCta({ title, text, cta }: { title: string; text: string; cta: string }) {
  return (
    <aside className={`${styles.appCta} no-print`} aria-label="Застосунок Sweezy">
      <div>
        <p className={styles.appCtaTitle}>{title}</p>
        <p className={styles.appCtaText}>{text}</p>
      </div>
      <AppStoreButton variant="lime" cta={cta} />
    </aside>
  );
}
