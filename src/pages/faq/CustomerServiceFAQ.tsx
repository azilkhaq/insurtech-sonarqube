import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";

const CustomerServiceFAQ = ({
  slice,
  toggleItem,
  openIndex,
}: {
  slice?: number;
  toggleItem: any;
  openIndex: number;
}) => {
  const faqs = [
    {
      title:
        "Siapa yang dapat saya hubungi jika mengalami kendala klaim atau butuh bantuan terkait asuransi?",
      text: "Anda dapat menghubungi layanan pelanggan Igloo sebagai pialang asuransi yang menangani klaim dan layanan asuransi digital MyTelkomsel.",
    },
    {
      title: "Bagaimana cara menghubungi layanan pelanggan Igloo?",
      text:
        "Tersedia beberapa kanal:\n" +
        "- Email: cs.id@iglooinsure.com\n" +
        "- WhatsApp: 0877-6686-0381\n" +
        "- Call Center: 021-5088-6381\n",
    },
    {
      title: "Kapan waktu layanan pelanggan tersedia?",
      text: "Senin hingga Jumat, pukul 09.00 – 18.00 WIB.",
    },
    {
      title:
        "Jika saya mengalami kendala teknis di aplikasi MyTelkomsel, ke mana saya harus mengadu?",
      text: "Anda bisa menghubungi Customer Service Telkomsel melalui aplikasi MyTelkomsel atau call center 188.",
    },
    {
      title:
        "Dimana saya bisa mengakses informasi lebih lengkap terkait produk asuransi di MyTelkomsel?",
      text: "Anda bisa mengakses informasi lebih detail melalui website resmi Telkomsel di tsel.id/asuransi-web.",
    },
  ];

  const displayedFaqs = slice ? faqs.slice(0, slice) : faqs;

  return displayedFaqs.map((val: any, index: number) => (
    <div
      key={index}
      className="bg-white flex flex-col w-full justify-start items-stjustify-start gap-[8px] rounded-[12px] p-[16px]"
    >
      <button
        onClick={() => toggleItem(index)}
        className="flex flex-row w-full justify-between items-center text-start gap-[16px]"
      >
        <p className="font-[400] text-[12px] w-[80%]">{val.title}</p>
        {openIndex === index ? (
          <IconChevronUp size={20} />
        ) : (
          <IconChevronDown size={20} />
        )}
      </button>

      {openIndex === index && (
        <p className="text-[#757F90] text-[12px] font-[400] whitespace-pre-line">
          {val.text}
        </p>
      )}
    </div>
  ));
};

export default CustomerServiceFAQ;
