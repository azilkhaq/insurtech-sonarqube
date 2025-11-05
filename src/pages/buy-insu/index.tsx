import { usePageContext } from "@/components/Contexts/PagesContext";
import PolisCategoryModal from "@/components/Modal/PolisCategoryModal";
import ProductCard from "@/components/Shared/ProductCard";
import { IconArrowUp, IconLoader } from "@tabler/icons-react";
import axios from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import config from "../../../config";
import Card from "./Cards";

const BuyInsuPage = () => {
  const { MYTSEL_BUY_PACKAGE_URL } = config;
  const router = useRouter();
  const {
    loading,
    setLoading,
    pageTitle,
    setPageTitle,
    errorFetching,
    setErrorFetching,
  } = usePageContext();
  const [category, setCategory] = useState("Polis");
  const [sortBy, setSortBy] = useState("newest");

  const [data, setData] = useState<any[]>([]);

  const [polises, setPolises] = useState<any[]>([]);
  const [claimed, setClaimed] = useState<any[]>([]);

  const [checked, setChecked] = useState("all");

  const { openPolisCategoryModal, closeModal } = PolisCategoryModal();

  const [page, setPage] = useState(0);
  const [hasNext, setHasNext] = useState(true);
  const [isFetching, setIsFetching] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const loaderRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [openedSection, setOpenedSection] = useState("all");
  const [dataOffers, setDataOffers] = useState<any>([]);
  const [categories, setCategories] = useState<any>([]);
  const [isFiltering, setIsFiltering] = useState(false);

  const sections = [
    {
      title: "Semua",
      value: "all",
      href: "/",
      icon: "all-insu",
    },
    {
      title: "Gadget",
      value: "gadget",
      href: "/",
      icon: "gadget-insu",
    },
    {
      title: "Perjalanan",
      value: "trip",
      href: "/",
      icon: "trip-insu",
    },
    {
      title: "Kesehatan",
      value: "health",
      href: "/",
      icon: "health-insu",
    },
  ];

  const fetchData = async (name: string) => {
    setIsFetching(true);

    try {
      axios
        .get(`/app/api/offers`)
        .then((res) => {
         const buyContents = res.data.contents.filter((item: any) =>
            item.generalTag?.some((tag: string) => {
              const upperTag = tag.toUpperCase();
              return (
                upperTag === "BUY" ||
                upperTag === "HOME" ||
                upperTag === "RECOMMEND"
              );
            })
          );

          const categories: any[] = [
            {
              title: "Semua",
              value: "Semua",
              href: "/",
              icon: "all",
            },
          ];

          for (const item of buyContents) {
            categories.push({
              title: item.subcategory,
              value: item.subcategory,
              href: "/",
              icon: item.subcategory.toLowerCase().includes("phone")
                ? "phone"
                : item.subcategory.toLowerCase().includes("theft")
                ? "pencurian"
                : item.subcategory.toLowerCase().includes("travel")
                ? "travel"
                : item.subcategory.toLowerCase().includes("cyber")
                ? "cyber"
                : item.subcategory.toLowerCase().includes("health")
                ? "health"
                : "all",
            });
          }

          const uniqueCategories = categories.filter(
            (item, index, self) =>
              index === self.findIndex((cat) => cat.title === item.title)
          );

          setCategories(uniqueCategories);

          if (name !== "") {
            const filteredOffers = buyContents.filter((offer: any) =>
              offer.subcategory.toLowerCase().includes(name.toLowerCase())
            );

            setDataOffers(filteredOffers);
          } else {
            setDataOffers(buyContents);
          }

          setLoading(false);
        })
        .catch((err) => {
          setDataOffers(null);
          setLoading(false);
        });

      setErrorFetching(false);
    } catch (err) {
      setErrorFetching(true);
      console.error(err);
    } finally {
      setIsFetching(false);
      setLoading(false);
    }
  };

  const scrollToTop = () => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onChangeCategory = async (name: string) => {
    if (name == "Semua") {
      fetchData("");
    } else {
      fetchData(name);
    }
  };

  const notfounddata = () => {
    return category == "Klaim"
      ? claimed.length < 1 && true
      : category == "Polis"
      ? polises.length < 1 && true
      : "";
  };

  useEffect(() => {
    fetchData("");
  }, []);

  useEffect(() => {
    const scrollEl = scrollContainerRef.current;
    if (!scrollEl) return;

    const handleScroll = () => {
      setIsVisible(scrollEl.scrollTop > 20);
    };

    scrollEl.addEventListener("scroll", handleScroll);

    return () => {
      scrollEl.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          hasNext &&
          !isFetching &&
          !errorFetching
        ) {
          fetchData("");
        }
      },
      { threshold: 1.0 }
    );

    if (loaderRef.current) observer.observe(loaderRef.current);

    return () => {
      if (loaderRef.current) observer.unobserve(loaderRef.current);
    };
  }, [loaderRef, hasNext, isFetching, page]);

  useEffect(() => {
    setPageTitle("Beli Asuransi");
    setLoading(true);
  }, []);

  const onClickBuyPackage = () => {
    window.location.href = MYTSEL_BUY_PACKAGE_URL;
  };

  const sectionsScrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const updateArrows = () => {
    const el = sectionsScrollRef.current;
    if (!el) return;

    const firstItemWidth = el.querySelector("button")?.clientWidth || 0;
    const threeItemsWidth = firstItemWidth * 3;

    // Left arrow appears if you scroll even a bit
    setShowLeftArrow(el.scrollLeft > 0);

    // Right arrow appears if the remaining scrollable width is more than 3 items
    const remainingWidth = el.scrollWidth - el.scrollLeft - el.clientWidth;
    setShowRightArrow(remainingWidth > 5); // 5px tolerance for rounding
  };

  const scrollSectionsBy = (amount: number) => {
    sectionsScrollRef.current?.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <div>
      {/* header */}
      <div className="relative">
        {/* {showLeftArrow && (
          <button
            onClick={() => scrollSectionsBy(-140)}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white shadow p-1 rounded-full"
          >
            ◀
          </button>
        )} */}

        <div
          ref={sectionsScrollRef}
          onScroll={updateArrows}
          className="flex flex-row bg-white overflow-x-auto hidden-scrollbar"
        >
          {categories.map((val: any, index: number) => (
            <button
              key={index}
              onClick={() => {
                setOpenedSection(val.value);
                if (
                  onChangeCategory &&
                  typeof onChangeCategory === "function"
                ) {
                  onChangeCategory(val.value);
                }
              }}
              style={{
                background:
                  openedSection === val.value
                    ? "linear-gradient(180deg, rgba(237, 2, 38, 0) 0%, rgba(237, 2, 38, 0.05) 100%)"
                    : "",
              }}
              className={`flex flex-col gap-[8px] min-w-[33%] justify-center items-center tsel-font py-[8px] ${
                openedSection === val.value
                  ? "border-b-[2px] border-red-500"
                  : ""
              }`}
            >
              <Image
                src={`/app/icons/insu/${val.icon}.svg`}
                alt="buy-insu"
                className="w-[36px] h-[36px]"
                width={100}
                height={100}
                unoptimized
              />
              <p
                className={`text-[10px] font-[400] ${
                  openedSection === val.value
                    ? "text-[#FF0025] font-[600]"
                    : "text-[#181C21]"
                } poppins-font`}
              >
                {val.title}
              </p>
            </button>
          ))}
        </div>

        {/* {showRightArrow && (
          <button
            onClick={() => scrollSectionsBy(140)}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white shadow p-1 rounded-full"
          >
            ▶
          </button>
        )} */}
      </div>

      {/* body */}
      <div
        ref={scrollContainerRef}
        className="w-full p-[16px] flex flex-col gap-[12px] overflow-y-auto h-screen hidden-scrollbar pb-[300px]"
      >
        {loading &&
          [...Array(4)].map((_, index) => (
            <div key={index}>
              <Card />
            </div>
          ))}

        {dataOffers &&
          dataOffers.length > 0 &&
          dataOffers.map((val: any, index: number) => (
            <div className="w-full" key={index}>
              <ProductCard data={val} />
            </div>
          ))}

        {isFetching && (
          <p className="w-full flex items-center justify-center">
            <IconLoader className="animate-spin" />
          </p>
        )}

        {isVisible && (
          <button
            onClick={scrollToTop}
            title="Scroll to top"
            aria-label="Scroll to top"
            className="fixed bottom-[90px] right-6 w-[48px] h-[48px] rounded-full bg-[#001A41] text-white text-lg shadow-md z-50 flex items-center justify-center transition-opacity duration-300"
          >
            <IconArrowUp />
          </button>
        )}
      </div>
    </div>
  );
};

export default BuyInsuPage;
