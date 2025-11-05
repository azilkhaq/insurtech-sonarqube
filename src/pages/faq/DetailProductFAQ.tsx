import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";

const DetailProductFAQ = ({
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
      title: "Proteksi Layar Ponsel – SeaInsure",
      text:
        "1. Apa itu Proteksi Layar Handphone?\n" +
        "   Produk asuransi yang memberikan perlindungan terhadap layar smartphone yang retak atau pecah akibat kejadian tak terduga seperti jatuh, tergelincir, atau terlindas.\n\n" +
        "2. Apa saja manfaat perlindungannya?\n" +
        "   Memberikan ganti rugi atas kerusakan layar handphone karena insiden fisik yang tidak disengaja selama masa proteksi.\n\n" +
        "3. Berapa nilai kompensasinya?\n" +
        "   (Detail kompensasi sesuai plan)\n\n" +
        "4. Berapa lama masa perlindungan?\n" +
        "   14 hingga 30 hari tergantung plan yang dipilih.\n\n" +
        "5. Berapa kali saya bisa klaim?\n" +
        "   Maksimal 1 kali klaim dalam 1 periode perlindungan.",
    },
    {
      title: "Proteksi Pencurian & Perangkat – Great Eastern",
      text:
        "1. Apa itu Proteksi Pencurian & Perangkat?\n" +
        "   Produk perlindungan gadget dari kerusakan fisik, masuknya cairan, serta risiko bencana alam, kebakaran, atau sambaran petir.\n\n" +
        "2. Apa saja manfaat perlindungannya?\n" +
        "   Ganti rugi atas kerusakan akibat jatuh, benturan, kerusakan karena air, bencana alam, dan kejadian tak terduga lainnya.\n\n" +
        "3. Berapa nilai kompensasinya?\n" +
        "   Besaran limit pertanggungan yang diberikan berdasarkan plan yang kamu pilih, dengan maksimal nilai pertanggungan sebesar Rp 1.000.000.\n\n" +
        "4. Siapa yang dapat menggunakan produk ini?\n" +
        "   Produk hanya berlaku untuk penggunaan pribadi dan tidak dapat dialihkan ke orang lain.\n\n" +
        "5. Resiko apa saja yang dijamin pada Proteksi Pencurian & Perangkat ini?\n" +
        "   a. Kerusakan gadget akibat insiden yang tidak disengaja seperti terjatuh, terlindas, tersenggol, atau terlempar.\n" +
        "   b. Kerusakan karena terkena atau masuknya cairan ke dalam gadget akibat insiden yang tidak disengaja seperti jatuh ke dalam air/terendam air.\n" +
        "   c. Menjamin apabila gadget kamu rusak akibat kebakaran, sambaran petir, ledakan, dan kejatuhan pesawat terbang.\n" +
        "   d. Menjamin kerusakan gadget kamu akibat badai, topan, gelombang pasang, gempa bumi, letusan gunung berapi, tsunami.\n" +
        "   e. Memberikan kompensasi atas kehilangan objek pertanggungan akibat pencurian/perampokan yang disertai dengan tindak kekerasan.\n\n" +
        "6. Berapa lama masa perlindungan?\n" +
        "   14 hingga 30 hari tergantung pada plan yang dipilih.",
    },
    {
      title: "Proteksi Siber – SeaInsure",
      text:
        "1. Apa itu Proteksi Siber?\n" +
        "   Produk yang memberikan kompensasi atas kerugian finansial akibat penipuan online seperti pencurian identitas, transaksi tidak sah, dan penyalahgunaan dompet digital.\n\n" +
        "2. Apa saja manfaat perlindungannya?\n" +
        "   Termasuk: penipuan transfer dana, penyalahgunaan akun keuangan, biaya hukum akibat pencurian identitas, dan perlindungan transaksi online.\n\n" +
        "3. Berapa nilai kompensasinya?\n" +
        "   Besaran limit pertanggungan yang diberikan berdasarkan plan yang kamu pilih, dengan maksimal nilai pertanggungan sebesar Rp 1.500.000.\n\n" +
        "4. Apa saja yang tidak ditanggung?\n" +
        "   Kerugian karena cryptocurrency, romance scam, pengungkapan sandi secara sukarela, dan pemadaman layanan pihak ketiga.\n\n" +
        "5. Berapa lama masa perlindungan?\n" +
        "   30 hari sejak tanggal pembelian.",
    },
    {
      title: "Proteksi Perjalanan – Malacca Trust",
      text:
        "1. Apa itu Proteksi Perjalanan?\n" +
        "   Produk perlindungan saat melakukan perjalanan udara (domestik maupun internasional) yang mencakup risiko keterlambatan, kehilangan bagasi, hingga kecelakaan.\n\n" +
        "2. Siapa yang dapat membeli produk ini?\n" +
        "   Warga Negara Indonesia usia 2–65 tahun. Untuk anak-anak di bawah usia 18 tahun harus didampingi oleh wali atau keluarga.\n\n" +
        "3. Apa saja manfaat perlindungannya?\n" +
        "   Kompensasi atas pembatalan penerbangan, keterlambatan bagasi, kehilangan penerbangan lanjutan, kecelakaan diri, dan biaya medis karena insiden dalam perjalanan.\n\n" +
        "4. Berapa nilai kompensasinya?\n" +
        "   a. Biaya medis akibat kecelakaan Rp 500,000\n" +
        "   b. Kompensasi kecelakaan diri sebesar Rp 5,000,000\n" +
        "   c. Kompensasi pembatalan penerbangan sebesar Rp 250,000\n" +
        "   d. Kehilangan penerbangan lanjutan hingga Rp 200,000\n" +
        "   e. Kompensasi keterlambatan penerbangan sebesar Rp 50,000\n" +
        "   f. Kompensasi keterlambatan bagasi Rp 100,000\n" +
        "   g. Kompensasi kehilangan bagasi Rp 100,000\n\n" +
        "5. Apakah berlaku untuk semua negara?\n" +
        "   Berlaku untuk seluruh dunia, kecuali negara-negara yang sedang berperang atau terkena sanksi internasional.\n\n" +
        "6. Bagaimana Proteksi Perjalanan ini menjamin perjalanan saya?\n" +
        "   Sejak memasuki bandara keberangkatan hingga tiba di bandara tujuan, sesuai jadwal perjalanan yang didaftarkan.",
    },
  ];

  const displayedFaqs = slice ? faqs.slice(0, slice) : faqs;

  return displayedFaqs.map((val: any, index: number) => (
    <div
      key={index}
      className="bg-white flex flex-col w-full justify-start items-start gap-[8px] rounded-[12px] p-[16px]"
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

export default DetailProductFAQ;
