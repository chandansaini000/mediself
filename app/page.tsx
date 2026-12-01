import { PharmacyPortal } from "@/components/PharmacyPortal";
import { DRUG_LICENSE_DETAILS } from "@/lib/data/license";
import { MEDICINES_DATA } from "@/lib/data/medicines";
import { PHARMACISTS_DATA } from "@/lib/data/pharmacists";

export default function Home() {
  return (
    <PharmacyPortal
      medicines={MEDICINES_DATA}
      pharmacists={PHARMACISTS_DATA}
      license={DRUG_LICENSE_DETAILS}
    />
  );
}
