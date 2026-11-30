import { getSettings } from "@/lib/site-data";
import { PageHead } from "@/components/admin/ui";
import SettingsForm from "@/components/admin/SettingsForm";

export default async function SettingsPage() {
  const values = await getSettings();
  return (
    <div className="flex flex-col gap-6">
      <PageHead title="Site text & contact details" sub="Contact details, map, social links and the main text on the homepage and About page." />
      <SettingsForm initial={values} />
    </div>
  );
}
