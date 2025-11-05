import { usePageContext } from "@/components/Contexts/PagesContext";
import ErrorNotFoundModal from "@/components/Modal/ErrorNotFoundModal";
import { IconLoader } from "@tabler/icons-react";
import axios from "axios";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import config from "../../../config";

const DetailProduct = () => {
  const { MYTSEL_BUY_PACKAGE_URL } = config;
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
  const { openErrorNotFoundModal, closeModal } = ErrorNotFoundModal();

  const [category, setCategory] = useState("Manfaat");
  const [data, setData] = useState<any>(null);
  const [polises, setPolises] = useState<any[]>([]);

  const params = useSearchParams();

  useEffect(() => {
    setLoading(true);
    setPageTitle("Detail");
    setHiddenFooter(true);
    if (params?.get("id")) {
      axios
        .get(`/app/api/offers`)
        .then((res) => {
          const id = params?.get("id");

          const filteredData = res.data.contents.find(
            (item: any) => item.id === id || item.id === Number(id)
          );

          setData(filteredData);
          setLoading(false);
          setErrorFetching(false);

          axios
            .get(
              `/app/api/mypolicies?size=10000&page=0&filterPolicy=ALL&sort=activeSince,desc`
            )
            .then((res) => {
              setPolises(res.data.contents);
            })
            .catch((err) => {
              setErrorFetching(true);
            });
        })
        .catch((err) => {
          console.error(err);
          setLoading(false);
          setErrorFetching(true);
        });
    }
  }, [params?.get("id")]);

  const onChangeCategory = (name: string) => {
    setCategory(name);
  };

  const handleBuy = (bidEncoded: string) => {
    if (bidEncoded !== undefined) {
      window.location.href = MYTSEL_BUY_PACKAGE_URL + bidEncoded;
    } else {
      window.location.reload();
    }
  };

  const theresDuplicatePolises = (check: string) => {
    return polises
      .filter((val: any) => val.state == "Policy Protected")
      .map((vals: any) => vals.product.productType)
      .includes(check);
  };

  return (
    <div className="relative flex flex-col h-[94dvh] items-center">
      {data?.metadata?.bannerUrl?.trim() ? (
        <Image
          src={
            data?.metadata?.bannerUrl?.trim()
              ? data.metadata.bannerUrl
              : ""
          }
          alt="Menu"
          className="w-full"
          width={100}
          height={100}
          unoptimized
        />
      ) : (
        ""
      )}
    
      <div className="flex flex-col p-[18px] w-full absolute h-[100dvh] gap-[12px] pt-[27%] pb-[65%] overflow-auto hidden-scrollbar">
        <div
          className={`flex w-full flex-col ${
            loading ? "items-center" : "items-start"
          } p-[16px] gap-[12px] bg-white rounded-[12px]`}
        >
          {loading ? (
            <IconLoader size={30} className="animate-spin" />
          ) : (
            <>
              <div className="w-full">
                <div className="flex flex-row w-full justify-between">
                  <p className="text-[16px] font-[700] tsel-font">
                    {data?.commercialName}
                  </p>
                  <p className="text-[16px] font-[700] tsel-font">
                    {" "}
                    Rp.{data?.price}
                  </p>
                </div>
                <div className="flex flex-row gap-1 items-center">
                  <p className="text-[12px] font-[12px] text-[#9CA9B9] capitalize">
                    Masa berlaku asuransi {data?.validityPeriod} hari
                  </p>
                </div>
                <div className="flex flex-row gap-[8px] items-center pt-[8px]">
                  {data?.metadata?.insuranceIcon?.trim() ? (
                    <div className="border-[1px] border-[#DAE0E9] w-[82px] rounded-[4px] p-[6px] flex justify-center">
                      <Image
                        src={
                          data?.metadata?.insuranceIcon?.trim()
                            ? data.metadata.insuranceIcon
                            : ""
                        }
                        alt="insurance-brand"
                        className="w-[66px]"
                        width={100}
                        height={100}
                        unoptimized
                      />
                    </div>
                  ) : (
                    ""
                  )}
                  <p className="text-[12px] font-[12px] text-[#9CA9B9] capitalize">
                    {data?.insuranceName}
                  </p>
                </div>
              </div>

              {/* Categories */}
              <div className="flex w-full flex-row justify-between bg-[#E2EBF3] rounded-[8px]">
                <button
                  onClick={() => onChangeCategory("Manfaat")}
                  className={`w-full py-[4px] text-center text-[12px] px-[12px] ${
                    category == "Manfaat"
                      ? "bg-[#001A41] text-white font-[600]"
                      : "text-[#353941] font-[400]"
                  } rounded-[8px]`}
                >
                  Manfaat
                </button>
                <button
                  onClick={() => onChangeCategory("Cara Klaim")}
                  className={`w-full py-[4px] text-center text-[12px] px-[12px] ${
                    category == "Cara Klaim"
                      ? "bg-[#001A41] text-white font-[600]"
                      : "text-[#353941] font-[400]"
                  } rounded-[8px]`}
                >
                  Cara Klaim
                </button>
              </div>

              {/* Content */}
              {category == "Manfaat" ? (
                <div className="flex flex-col gap-[16px]">
                  <div
                    className="text-[12px]"
                    dangerouslySetInnerHTML={{
                      __html: data?.metadata?.benefits,
                    }}
                  />
                </div>
              ) : category == "Cara Klaim" ? (
                <div className="flex flex-col gap-[16px]">
                  <div
                    className="text-[12px]"
                    dangerouslySetInnerHTML={{
                      __html: data?.metadata?.claimSteps,
                    }}
                  />
                </div>
              ) : (
                ""
              )}

              <div className="w-full flex justify-center">
                <Image
                  src="/app/icons/solusiutama-logo.png"
                  alt="solusiutama-logo"
                  className="w-[116px]"
                  width={100}
                  height={100}
                  unoptimized
                />
              </div>
            </>
          )}
        </div>

        <div
          className={`flex w-full flex-col ${
            loading ? "items-center" : "items-start"
          } p-[16px] gap-[12px] bg-white rounded-[12px]`}
        >
          {loading ? (
            <IconLoader size={30} className="animate-spin" />
          ) : (
            <>
              <p className="text-[14px] font-[700] tsel-font">
                Pengecualian Pertanggungan
              </p>
              <div className="flex flex-col text-[12px] font-[400]">
                <div
                  dangerouslySetInnerHTML={{
                    __html: data?.metadata?.exclusions,
                  }}
                />
              </div>
              <a
                href="/app/tnc"
                className="text-[#ED0226] text-[12px] font-[400]"
              >
                Lihat Syarat dan Ketentuan
              </a>
            </>
          )}
        </div>

        <div className="flex flex-col w-full justify-center items-center gap-[4px]">
          <p className="text-[#757F90] text-[10px]">
            Seluruh produk asuransi terdaftar dan diawasi oleh
          </p>
          <Image
            src="/app/icons/ojk-logo.png"
            alt="ojk-logo"
            className="w-[42px]"
            width={100}
            height={100}
            unoptimized
          />
        </div>
      </div>

      <div className="absolute bottom-0 flex flex-col gap-[12px] text-[16px] font-[600] bg-white p-[16px] w-full">
        <div className="flex flex-row w-full justify-between text-[14px]">
          <p>Harga Total</p>
          <p>Rp.{data?.price}</p>
        </div>
        {data && !loading && (
          <button
            disabled={theresDuplicatePolises(data?.productType)}
            onClick={() => handleBuy(data.bidEncoded)}
            className="px-[16px] py-[12px] rounded-full text-white bg-[#ED0226] w-full disabled:opacity-40"
          >
            Beli Sekarang
          </button>
        )}
        {theresDuplicatePolises(data?.productType) && (
          <p className="text-center text-[11px] opacity-65 text-gray-500">
            Anda memiliki paket aktif pada kategori yang sama
          </p>
        )}
      </div>
    </div>
  );
};

export default DetailProduct;
