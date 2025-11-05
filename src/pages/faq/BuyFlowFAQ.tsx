import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";

const BuyFlowFAQ = ({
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
      title: "Bagaimana cara membeli Asuransi?",
      text: "Buka aplikasi MyTelkomsel → pilih paket data → saat akan checkout, tambah add-on produk asuransi yang dipilih.",
    },
    {
      title: "Kapan saya bisa membeli produk asuransi di MyTelkomsel?",
      text: "Saat ini pembelian produk asuransi hanya dapat dilakukan saat pembelian paket data tertentu dengan cara add-on, tidak bisa dibeli secara terpisah.",
    },
    {
      title: "Apakah semua paket selalu memiliki penawaran asuransi?",
      text: "Tidak. Penawaran hanya muncul di paket tertentu yang telah ditentukan oleh Telkomsel.",
    },
    {
      title:
        "Apakah butuh aktivasi atau pengisian data tambahan saat pembelian?",
      text: "Tidak. Sistem otomatis mengaktifkan proteksi setelah pembelian paket, tanpa perlu pengisian formulir atau aktivasi tambahan.",
    },
    {
      title: "Bagaimana saya tahu produk asuransi yang dibeli telah aktif?",
      text: 'Cek status di halaman "Asuransi", pilih polis Anda. Jika tertulis “Aktif”, maka polis sudah berlaku.',
    },
  ];

  const displayedFaqs = slice ? faqs.slice(0, slice) : faqs;

  return displayedFaqs.map((val: any, index: number) => (
    <div
      key={index}
      className="bg-white flex flex-col w-full justify-center items-center gap-[8px] rounded-[12px] p-[16px]"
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
        <p className="text-[#757F90] text-[12px] font-[400]">{val.text}</p>
      )}
    </div>
  ));
};

export default BuyFlowFAQ;
