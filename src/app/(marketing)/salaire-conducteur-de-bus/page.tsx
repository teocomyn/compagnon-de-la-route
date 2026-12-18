import { VerifiedGuidePage } from "@/components/guides/VerifiedGuidePage";
import { verifiedGuideMetadata, verifiedGuides } from "@/lib/verified-guides";

const guide = verifiedGuides.salary;

export const metadata = verifiedGuideMetadata(guide);

export default function SalaryGuidePage() {
  return <VerifiedGuidePage guide={guide} />;
}
