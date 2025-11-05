import Image from "next/image";
import { useRouter } from "next/navigation";

export const ProductCard = ({
  data,
  populer,
}: {
  data: any;
  populer?: boolean;
}) => {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push(`/detail-product?id=${data?.id}`)}
      className="relative bg-[#FFFFFF] p-[16px] flex flex-row w-full items-center justify-between border-[1px] border-[#DAE0E9] rounded-[12px]"
    >
      <div className="flex flex-col items-start">
        <p className="flex flex-row gap-[2px] text-[8px] font-[400] text-[#757F90]">
          Proteksi oleh <b>{data?.insuranceName}</b>
        </p>
        <p className="text-[14px] font-[700] text-[#181C21] text-start items-start">
          {data?.commercialName}
        </p>
        <br />
        <p className="flex flex-row gap-[2px] text-[12px] font-[600] text-[#181C21]">
          <b>Rp{data?.price}</b> /{data?.validityPeriod} Hari
        </p>
        <p
          className="text-[10px] font-[400] text-[#757F90]"
          dangerouslySetInnerHTML={{
            __html: `${data?.metadata?.benefits?.slice(0, 30)}...`,
          }}
        />
      </div>
      <Image
        src={data?.metadata?.iconUrl || "/app/icons/polis-category/serangan-hacker.png"}
        alt="Menu"
        className=""
        width={76}
        height={76}
        unoptimized
        priority
      />
      <Image
        src="/app/imgs/Vector.png"
        alt="Menu"
        className="absolute right-0 bottom-0 rounded-br-[11px] object-cover"
        width={90}
        height={90}
        unoptimized
        priority
      />
      {populer && (
        <Image
          src="/app/icons/populer.png"
          alt="Menu"
          className="absolute right-[-3px] top-[-5px] rounded-br-[11px] object-cover"
          width={90}
          height={90}
          unoptimized
          priority
        />
      )}
    </button>
  );
};

export default ProductCard;
