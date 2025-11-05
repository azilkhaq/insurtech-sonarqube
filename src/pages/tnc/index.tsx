import { usePageContext } from "@/components/Contexts/PagesContext";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import MalaccaTripProtection from "./MalaccaTripProtection";
import SeaInsureScreenProtection from "./SeaInsureScreenProtection";
import GreatEasternTheftProtection from "./GreatEasternTheftProtection";
import MalaccaSiberProtection from "./MalaccaSiberProtection";

const TnC = () => {
  const params = useParams();
  const router = useRouter();
  const {
    pageTitle,
    setPageTitle,
    hiddenFooter,
    setHiddenFooter,
    loading,
    setLoading,
    setErrorFetching,
  } = usePageContext();
  const [category, setCategory] = useState("Status");
  const [data, setData] = useState<any>(null);

  const searchparams = useSearchParams();

  useEffect(() => {
    setLoading(true);
    setPageTitle("Syarat dan Ketentuan");
    setHiddenFooter(true);
  }, []);

  // console.log(searchparams?.get("key"));

  return (
    <div className="flex flex-col h-[94dvh] items-start p-[16px] overflow-auto ">
      <SeaInsureScreenProtection />
      <br />
      <GreatEasternTheftProtection />
      <br />
      <MalaccaSiberProtection />
      <br />
      <MalaccaTripProtection />
      <br />
      <p>Layanan Pelanggan</p>
      <p>Telkomsel</p>
      <p>Hubungi customer service Telkomsel melalui call center 188.</p>
      <p>Broker Asuransi</p>
      <p>Email: cs.id@iglooinsure.com</p>
      <p>WhatsApp: 0877-6686-0381</p>
      <p>Call Center: 021-5088-6381</p>
    </div>
  );
};

export default TnC;
