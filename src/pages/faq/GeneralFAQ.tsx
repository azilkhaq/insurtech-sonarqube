import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";

const GeneralFAQ = ({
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
      title: "Apa itu Produk Asuransi yang tersedia di MyTelkomsel?",
      text: "Produk perlindungan tambahan (add-on) yang ditawarkan saat Anda membeli paket data tertentu melalui aplikasi MyTelkomsel.",
    },
    {
      title: "Jenis Asuransi apa saja yang tersedia di MyTelkomsel?",
      text: "Saat ini di MyTelkomsel, Anda bisa menemukan berbagai jenis produk Asuransi seperti Proteksi Layar Ponsel, Proteksi Pencurian & Perangkat , Proteksi Siber dan Proteksi Perjalanan.  Beberapa produk bisa langsung diklaim di aplikasi. Semua produk ini resmi dan aman digunakan sesuai kebutuhan Anda.",
    },
    {
      title: "Siapa yang menyediakan layanan asuransi ini?",
      text: "Produk disediakan oleh perusahaan asuransi resmi seperti SeaInsure, Great Eastern, dan Malacca Trust. Distribusi digital dan pengelolaan klaim dilakukan oleh PT Solusiutama Tekno Broker Asuransi (Igloo) sebagai pialang asuransi resmi yang diawasi oleh OJK.",
    },
    {
      title: "Bagaimana mekanisme penawaran asuransi di MyTelkomsel?",
      text: "Asuransi ditawarkan melalui skema add-on, yaitu muncul sebagai opsi saat Anda membeli paket data tertentu. Penawaran menyesuaikan dengan profil dan jenis paket yang Anda pilih.",
    },
    {
      title: "Apakah saya bisa membeli asuransi tanpa paket data?",
      text: "Tidak bisa. Asuransi hanya tersedia sebagai add-on yang muncul sebagai opsi saat pembelian paket tertentu.",
    },
    {
      title:
        "Apakah semua pengguna akan mendapat penawaran dan harga yang sama?",
      text: "Setiap pelanggan bisa melihat dan mendapatkan penawaran dan harga asuransi yang berbeda, tergantung paket yang dibeli dan kebutuhannya.",
    },
    {
      title: "Apakah saya bisa membeli lebih dari satu asuransi?",
      text: "Bisa, namun Anda hanya bisa memiliki satu polis aktif untuk produk yang sama dalam periode yang sama. Contoh: Tidak bisa memiliki dua polis Phone Screen Protection dengan masa aktif yang sama, tapi bisa memiliki Phone Screen dan Cyber Protection bersamaan.",
    },
    {
      title: "Apakah asuransi diperpanjang otomatis?",
      text: "Tidak. Semua asuransi bersifat sekali beli dan tidak diperpanjang secara otomatis.",
    },
    {
      title:
        "Apakah saya harus mengisi formulir atau melakukan aktivasi tambahan setelah pembelian?",
      text: "Tidak perlu. Setelah Anda memilih add-on produk asuransi saat membeli paket di MyTelkomsel, polis asuransi akan langsung aktif tanpa perlu mengisi formulir atau melakukan aktivasi tambahan.",
    },
    {
      title: "Di mana saya bisa melihat polis saya?",
      text: 'Masuk ke aplikasi MyTelkomsel → masuk ke halaman Keuangan > Pilih menu Asuransi → pilih Polis yang ingin dilihat → klik "Lihat E-Polis" untuk melihat  polis digital Anda.',
    },
    {
      title: 'Mengapa polis asuransi saya tidak muncul di "Halaman Asuransi"?',
      text: "Hanya produk asuransi tertentu yang akan muncul di halaman Asuransi, yaitu yang dibeli sebagai add-on saat pembelian paket data tertentu. Jika Anda tidak menemukan polis Anda pada halaman asuransi, kemungkinan produk tersebut tidak mendukung fitur ini. Untuk informasi lebih detail, silakan hubungi Customer Care Telkomsel.",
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

export default GeneralFAQ;
