import { usePageContext } from "@/components/Contexts/PagesContext";
import ErrorNotFoundModal from "@/components/Modal/ErrorNotFoundModal";
import CardContents from "@/components/Shared/CardContent";
import { IconLoader } from "@tabler/icons-react";
import axios from "axios";
import moment from "moment";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import AdditionalContentButtons from "./AdditionalContentButtons";
import AdditionalContentLabels from "./AdditionalContentLabels";
import config from "../../../config";

const Skeleton = () => {
  return (
    <div className="flex flex-col gap-[8px]">
      <div className="w-full flex flex-row items-center gap-[8px]">
        <div className="skeleton animate-pulse w-[36px] h-[36px]" />
        <div className="flex flex-col gap-[8px]">
          <div className="skeleton animate-pulse w-[96px] h-[10px]" />
          <div className="skeleton animate-pulse w-[180px] h-[16px]" />
        </div>
      </div>
      <div className="flex flex-row justify-between py-[8px] border-y-1 border-[#EFF1F4] items-center">
        <div className="skeleton animate-pulse w-[86px] h-[16px]" />
        <div className="skeleton animate-pulse w-[96px] h-[20px]" />
      </div>
      <div className="w-full flex flex-row items-center justify-between">
        <div className="skeleton animate-pulse w-[100px] h-[16px]" />
        <div className="skeleton animate-pulse w-[150px] h-[16px]" />
      </div>
      <div className="w-full flex flex-row items-center justify-between">
        <div className="skeleton animate-pulse w-[86px] h-[16px]" />
        <div className="skeleton animate-pulse w-[100px] h-[16px]" />
      </div>
    </div>
  );
};

const PointNumbering = ({
  no,
  text,
  note,
  title,
}: {
  no: string;
  text: string;
  note?: string;
  title?: string;
}) => {
  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-row w-full text-start">
        <p className="min-w-[25px]">{no}.</p>
        <div className="flex flex-col text-justify">
          <p className={`${title && "font-bold"}`}>{title ? title : text}</p>
          {title && <p>{text}</p>}
        </div>
      </div>
    </div>
  );
};

const CaraKlaimContent = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "8px",
          alignItems: "center",
          justifyContent: "flex-start",
        }}
      >
        <div
          style={{
            background:
              "linear-gradient(239.71deg, #FA7C55 14.07%, #F75A49 24.97%, #F22136 44.84%, #F00B2E 54.41%, #C3001C 83.4%)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "3px",
            borderRadius: "9999px",
            width: "24px",
            height: "24px",
          }}
        >
          <p
            style={{
              backgroundColor: "white",
              color: "#FF0025",
              fontSize: "12px",
              fontWeight: 600,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: "9999px",
              width: "100%",
              height: "100%",
              margin: 0,
            }}
          >
            1
          </p>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: "12px",
            maxWidth: "80%",
          }}
        >
          <p style={{ fontWeight: 600, margin: 0 }}>
            Buka aplikasi MyTelkomsel
          </p>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "8px",
          alignItems: "center",
          justifyContent: "flex-start",
        }}
      >
        <div
          style={{
            background:
              "linear-gradient(239.71deg, #FA7C55 14.07%, #F75A49 24.97%, #F22136 44.84%, #F00B2E 54.41%, #C3001C 83.4%)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "3px",
            borderRadius: "9999px",
            width: "24px",
            height: "24px",
          }}
        >
          <p
            style={{
              backgroundColor: "white",
              color: "#FF0025",
              fontSize: "12px",
              fontWeight: 600,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: "9999px",
              width: "100%",
              height: "100%",
              margin: 0,
            }}
          >
            2
          </p>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: "12px",
            maxWidth: "80%",
          }}
        >
          <p style={{ fontWeight: 600, margin: 0 }}>
            Masuk ke menu Insurance Hub, pilih polis aktif, lalu klik Klaim
          </p>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "8px",
          alignItems: "center",
          justifyContent: "flex-start",
        }}
      >
        <div
          style={{
            background:
              "linear-gradient(239.71deg, #FA7C55 14.07%, #F75A49 24.97%, #F22136 44.84%, #F00B2E 54.41%, #C3001C 83.4%)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "3px",
            borderRadius: "9999px",
            width: "24px",
            height: "24px",
          }}
        >
          <p
            style={{
              backgroundColor: "white",
              color: "#FF0025",
              fontSize: "12px",
              fontWeight: 600,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: "9999px",
              width: "100%",
              height: "100%",
              margin: 0,
            }}
          >
            3
          </p>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: "12px",
            maxWidth: "80%",
          }}
        >
          <p style={{ fontWeight: 600, margin: 0 }}>Isi formulir dan unggah:</p>
          <div className="flex flex-col w-full">
            <div className="flex flex-row w-full text-start gap-[2px]">
              <p>a.</p>
              <div className="flex flex-col text-justify">
                <p>KTP</p>
              </div>
            </div>
            <div className="flex flex-row w-full text-start gap-[2px]">
              <p>b.</p>
              <div className="flex flex-col text-justify">
                <p>IMEI perangkat</p>
              </div>
            </div>
            <div className="flex flex-row w-full text-start gap-[2px]">
              <p>c.</p>
              <div className="flex flex-col text-justify">
                <p>Foto kerusakan</p>
              </div>
            </div>
            <div className="flex flex-row w-full text-start gap-[2px]">
              <p>d.</p>
              <div className="flex flex-col text-justify">
                <p>Estimasi/invoice perbaikan</p>
              </div>
            </div>
            <div className="flex flex-row w-full text-start gap-[2px]">
              <p>e.</p>
              <div className="flex flex-col text-justify">
                <p>Kronologi kejadian</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "8px",
          alignItems: "center",
          justifyContent: "flex-start",
        }}
      >
        <div
          style={{
            background:
              "linear-gradient(239.71deg, #FA7C55 14.07%, #F75A49 24.97%, #F22136 44.84%, #F00B2E 54.41%, #C3001C 83.4%)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "3px",
            borderRadius: "9999px",
            width: "24px",
            height: "24px",
          }}
        >
          <p
            style={{
              backgroundColor: "white",
              color: "#FF0025",
              fontSize: "12px",
              fontWeight: 600,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: "9999px",
              width: "100%",
              height: "100%",
              margin: 0,
            }}
          >
            4
          </p>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: "12px",
            maxWidth: "80%",
          }}
        >
          <p style={{ fontWeight: 600, margin: 0 }}>
            Ajukan klaim maksimal 7 hari kalender sejak kejadian dan selama
            polis masih aktif
          </p>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "8px",
          alignItems: "center",
          justifyContent: "flex-start",
        }}
      >
        <div
          style={{
            background:
              "linear-gradient(239.71deg, #FA7C55 14.07%, #F75A49 24.97%, #F22136 44.84%, #F00B2E 54.41%, #C3001C 83.4%)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "3px",
            borderRadius: "9999px",
            width: "24px",
            height: "24px",
          }}
        >
          <p
            style={{
              backgroundColor: "white",
              color: "#FF0025",
              fontSize: "12px",
              fontWeight: 600,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: "9999px",
              width: "100%",
              height: "100%",
              margin: 0,
            }}
          >
            5
          </p>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: "12px",
            maxWidth: "80%",
          }}
        >
          <p style={{ fontWeight: 600, margin: 0 }}>
            Proses klaim diselesaikan dalam waktu maksimal 8 hari kerja sejak
            dokumen dinyatakan lengkap
          </p>
        </div>
      </div>
    </div>
  );
};

const DetailPolis = () => {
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
  const [category, setCategory] = useState("Status");
  const [polises, setPolises] = useState<any[]>([]);
  const [data, setData] = useState<any>(null);

  const params = useSearchParams();

  useEffect(() => {
    setLoading(true);
    setPageTitle("Detail");
    setHiddenFooter(true);
    if (params?.get("id")) {
      axios

        .get(`/app/api/policy-det?policy_id=${params.get("id")}`)
        .then((res) => {
          setData(res.data.contents[0]);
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

  const { openErrorNotFoundModal, closeModal } = ErrorNotFoundModal();

  const fetchClaimLink = () => {
    setLoading(true);
    axios
      .get(`/app/api/ucpl-claim?policyId=${params?.get("id")}`)
      .then((res) => {
        window.location.href = res.data;
        setErrorFetching(false);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        if (err.status == 404) {
          openErrorNotFoundModal();
        } else {
          setErrorFetching(true);
        }
      });
  };

  const fetchPolisLink = () => {
    setLoading(true);
    axios
      .get(`/app/api/ucpl-policy?policyId=${params?.get("id")}`)
      .then((res) => {
        window.location.href = res.data;
        setErrorFetching(false);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        if (err.status == 404) {
          openErrorNotFoundModal();
        } else {
          setErrorFetching(true);
        }
      });
  };

  const getPolisStatusText = (state?: string): string => {
    switch (state) {
      case "Policy Protected":
        return "Polis Aktif";
      case "Policy Expired":
        return "Polis Kedaluwarsa";
      case "Policy Cancelled":
        return "Polis Dibatalkan";
      case "Policy End":
        return "Polis Berakhir";
      default:
        return state || "-";
    }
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
      {data?.product?.metadata?.bannerUrl?.trim() ? (
        <Image
          src={
            data?.product?.metadata?.bannerUrl?.trim()
              ? data.product.metadata.bannerUrl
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
              <div>
                <p className="text-[16px] font-[700] tsel-font">
                  {data?.product.commercialName}
                </p>
                <div className="flex flex-row gap-1 items-center">
                  {data?.product?.metadata?.insuranceIcon?.trim() ? (
                    <div className="border-[1px] border-[#DAE0E9] w-[82px] rounded-[4px] p-[6px] flex justify-center">
                      <Image
                        src={
                          data?.product?.metadata?.insuranceIcon?.trim()
                            ? data.product.metadata.insuranceIcon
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
                    {data?.product.insuranceName}
                  </p>
                </div>
              </div>

              {/* Categories */}
              <div className="flex w-full flex-row justify-between bg-[#E2EBF3] rounded-[8px]">
                <button
                  onClick={() => onChangeCategory("Status")}
                  className={`w-full py-[4px] text-center text-[12px] px-[12px] ${
                    category == "Status"
                      ? "bg-[#001A41] text-white font-[600]"
                      : "text-[#353941] font-[400]"
                  } rounded-[8px]`}
                >
                  Status
                </button>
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
                      __html: data?.product?.metadata?.benefits,
                    }}
                  />
                </div>
              ) : category == "Cara Klaim" ? (
                <div className="flex flex-col gap-[16px]">
                  <div
                    className="text-[12px]"
                    dangerouslySetInnerHTML={{
                      __html: data?.product?.metadata?.claimSteps,
                    }}
                  />
                  {/* <CaraKlaimContent /> */}
                </div>
              ) : (
                <div className="flex flex-col bg-white gap-16px rounded-[12px] gap-[11px] w-full">
                  <div className="pb-[8px] gap-[12px] flex flex-col border-b-[2px] border-[#EFF1F4]">
                    <CardContents>
                      <>
                        <p>Status Polis</p>
                        <p
                          className={`px-[8px] py-[4px] ${
                            data?.state == "Policy Protected"
                              ? "bg-[#008E53]"
                              : "bg-[#9CA9B9]"
                          } text-white text-[10px] font-[600] rounded-[4px]`}
                        >
                          {getPolisStatusText(data?.state)}
                        </p>
                      </>
                    </CardContents>
                    {data?.state !== "Policy Expired" &&
                      data?.claims &&
                      [...data.claims]
                        .sort(
                          (a, b) =>
                            new Date(b.claimDate).getTime() -
                            new Date(a.claimDate).getTime()
                        )
                        .slice(0, 1)
                        .map((claim) => (
                          <CardContents key={claim.claimId}>
                            <>
                              <p>Status Klaim</p>
                              <p className="px-[8px] py-[4px] text-[#0050AE] bg-[#E9F6FF] text-[10px] font-[600] poppins-font rounded-[4px]">
                                {claim.claimStatus}
                              </p>
                            </>
                          </CardContents>
                        ))}
                  </div>
                  <CardContents
                    title="Periode Proteksi"
                    value={`${moment(data?.activeSince).format(
                      "DD MMM YYYY"
                    )} - ${moment(data?.activeUntil).format("DD MMM YYYY")}`}
                  />
                  <CardContents title="ID Polis" value={data?.policyId} />

                  {data?.claims[0]?.claimDate &&
                    [...data.claims]
                      .sort(
                        (a, b) =>
                          new Date(b.claimDate).getTime() -
                          new Date(a.claimDate).getTime()
                      )
                      .slice(0, 1)
                      .map((claim, index) => (
                        <div className="flex flex-col gap-[12px]" key={index}>
                          <CardContents
                            title="Tanggal Klaim"
                            value={moment(claim.claimDate).format(
                              "DD MMM YYYY"
                            )}
                          />
                          <CardContents
                            title="ID Klaim"
                            value={claim.claimId}
                          />
                        </div>
                      ))}

                  <AdditionalContentLabels
                    status={data?.claims[0]?.claimStatus}
                  />
                </div>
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
                    __html: data?.product?.metadata?.exclusions,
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
        {data && !loading && data?.state === "Policy Protected" ? (
          <>
            <div className="flex flex-col gap-[8px] w-full text-[16px] font-[600]">
              <button
                onClick={() => fetchPolisLink()}
                className="px-[16px] py-[12px] rounded-full text-white bg-[#ED0226] w-full"
              >
                Lihat E-Polis
              </button>
              <button
                onClick={() => fetchClaimLink()}
                className="px-[16px] py-[12px] rounded-full text-[#ED0226] border-[2px] border-[#ED0226] w-full"
              >
                Klaim Polis
              </button>
            </div>
          </>
        ) : data?.state !== "Policy Expired" ? (
          <>
            <AdditionalContentButtons
              status={data?.claims[0]?.claimStatus}
              status_polis={data?.state}
            />
            <button
              onClick={() => fetchPolisLink()}
              className="px-[16px] py-[12px] text-[16px] font-[600] rounded-full text-[#ED0226] border-[2px] border-[#ED0226] w-full"
            >
              Lihat Detail
            </button>
          </>
        ) : (
          <>
            <button
              disabled={theresDuplicatePolises(data.product.productType)}
              onClick={() => handleBuy(data.product.bidEncoded)}
              className="px-[16px] py-[12px] text-[16px] font-[600] rounded-full text-[#ED0226] border-[2px] border-[#ED0226] w-full disabled:opacity-40"
            >
              Beli Lagi
            </button>
            {data && theresDuplicatePolises(data.product.productType) && (
              <p className="text-center text-[11px] opacity-65 text-gray-500">
                Anda memiliki paket aktif pada kategori yang sama
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default DetailPolis;