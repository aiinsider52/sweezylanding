import { AppBand, AppStoreButton } from "../../_components/ui";

export function ToolCta({ title, text, cta }: { title: string; text: string; cta: string }) {
  return (
    <AppBand label="Застосунок Sweezy" title={title} text={text} phone>
      <AppStoreButton variant="lime" cta={cta} />
    </AppBand>
  );
}
