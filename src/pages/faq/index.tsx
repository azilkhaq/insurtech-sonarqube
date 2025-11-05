import { usePageContext } from "@/components/Contexts/PagesContext";
import BasicCard from "@/components/Shared/BasicCard";
import FAQSkeleton from "@/components/Shared/Skeletons/FAQSkeleton";
import GeneralFAQ from "./GeneralFAQ";
import { useEffect, useState } from "react";
import BuyFlowFAQ from "./BuyFlowFAQ";
import ClaimFlowFAQ from "./ClaimFlowFAQ";
import DetailProductFAQ from "./DetailProductFAQ";
import CustomerServiceFAQ from "./CustomerServiceFAQ";

const FAQPage = () => {
  const { pageTitle, setPageTitle, loading, setLoading, setErrorFetching } =
    usePageContext();
  const [openGeneralIndex, setOpenGeneralIndex] = useState<number | null>(0);
  const [openBuyFlowIndex, setOpenBuyFlowIndex] = useState<number | null>(0);
  const [openClaimFlowIndex, setOpenClaimFlowIndex] = useState<number | null>(
    0
  );
  const [openDetailProductIndex, setOpenDetailProductIndex] = useState<
    number | null
  >(0);
  const [openCustomerServiceIndex, setOpenCustomerServiceIndex] = useState<
    number | null
  >(0);

  const toggleGeneralItem = (idx: number) => {
    setOpenGeneralIndex(openGeneralIndex === idx ? null : idx);
  };
  const toggleBuyFlowItem = (idx: number) => {
    setOpenBuyFlowIndex(openBuyFlowIndex === idx ? null : idx);
  };
  const toggleClaimFlowItem = (idx: number) => {
    setOpenClaimFlowIndex(openClaimFlowIndex === idx ? null : idx);
  };
  const toggleDetailProductItem = (idx: number) => {
    setOpenDetailProductIndex(openDetailProductIndex === idx ? null : idx);
  };
  const toggleCustomerServiceItem = (idx: number) => {
    setOpenCustomerServiceIndex(openCustomerServiceIndex === idx ? null : idx);
  };

  useEffect(() => {
    setPageTitle("Pusat Informasi");
    setLoading(false);
  }, []);

  return (
    <div className="flex flex-col items-center overflow-auto h-[100dvh] hidden-scrollbar p-[18px] top-[220px] gap-[24px] pb-[190px]">
      <BasicCard
        isLoading={loading}
        title="General FAQ – Produk Asuransi di MyTelkomsel"
      >
        {loading ? (
          [...Array(6)].map((_, index) => (
            <div key={index}>
              <FAQSkeleton />
            </div>
          ))
        ) : (
          <GeneralFAQ
            openIndex={openGeneralIndex || 0}
            toggleItem={toggleGeneralItem}
          />
        )}
      </BasicCard>
      <BasicCard isLoading={loading} title="FAQ Terkait Alur Pembelian">
        {loading ? (
          [...Array(6)].map((_, index) => (
            <div key={index}>
              <FAQSkeleton />
            </div>
          ))
        ) : (
          <BuyFlowFAQ
            openIndex={openBuyFlowIndex || 0}
            toggleItem={toggleBuyFlowItem}
          />
        )}
      </BasicCard>
      <BasicCard isLoading={loading} title="FAQ Terkait Alur Klaim">
        {loading ? (
          [...Array(6)].map((_, index) => (
            <div key={index}>
              <FAQSkeleton />
            </div>
          ))
        ) : (
          <ClaimFlowFAQ
            openIndex={openClaimFlowIndex || 0}
            toggleItem={toggleClaimFlowItem}
          />
        )}
      </BasicCard>
      <BasicCard isLoading={loading} title="FAQ Terkait Detail Produk">
        {loading ? (
          [...Array(6)].map((_, index) => (
            <div key={index}>
              <FAQSkeleton />
            </div>
          ))
        ) : (
          <DetailProductFAQ
            openIndex={openDetailProductIndex || 0}
            toggleItem={toggleDetailProductItem}
          />
        )}
      </BasicCard>
      <BasicCard isLoading={loading} title="FAQ Kontak & Layanan Bantuan">
        {loading ? (
          [...Array(6)].map((_, index) => (
            <div key={index}>
              <FAQSkeleton />
            </div>
          ))
        ) : (
          <CustomerServiceFAQ
            openIndex={openCustomerServiceIndex || 0}
            toggleItem={toggleCustomerServiceItem}
          />
        )}
      </BasicCard>
    </div>
  );
};

export default FAQPage;
