import BrandLogo from "./BrandLogo";
import styles from "./ToolLogos.module.css";

export type ToolProduct = "lead" | "invoice";

type Tool = { name: string; slug: string };

const TOOL_SETS: Record<ToolProduct, Tool[]> = {
  lead: [
    { name: "Make", slug: "make" },
    { name: "Gmail", slug: "gmail" },
    { name: "Outlook", slug: "microsoftoutlook" },
    { name: "HubSpot", slug: "hubspot" },
    { name: "Salesforce", slug: "salesforce" },
  ],
  invoice: [
    { name: "Make", slug: "make" },
    { name: "Gmail", slug: "gmail" },
    { name: "Google Drive", slug: "googledrive" },
    { name: "Outlook", slug: "microsoftoutlook" },
  ],
};

export default function ToolLogos({ product, label }: {
  product: ToolProduct;
  label: string;
}) {
  return (
    <div className={styles.strip}>
      <p className={styles.label}>{label}</p>
      <ul className={styles.list}>
        {TOOL_SETS[product].map((tool) => (
          <li className={styles.item} key={tool.name}>
            <span className={styles.mark} aria-hidden="true">
              <BrandLogo brand={tool.name} slug={tool.slug} className={styles.logo} decorative />
            </span>
            <span className={styles.name}>{tool.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
