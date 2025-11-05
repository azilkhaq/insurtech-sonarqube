import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";

const ClaimFlowFAQ = ({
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
      title: "Bagaimana alur klaim asuransi di MyTelkomsel?",
      text: `a. Login ke aplikasi MyTelkomsel\n
b. Masuk ke halaman Keuangan > Pilih menu Asuransi > Masuk halaman Asuransi\n
c. Pilih polis > klik “Klaim” → akan diarahkan ke halaman partner (Igloo)\n
d. Isi formulir klaim dan unggah dokumen.\n
e. Proses klaim sedang diproses, status polis dapat dilihat di halaman Asuransi.\n`,
    },
    {
      title: "Apakah akun yang klaim harus sama dengan yang membeli?",
      text: "Ya. Hanya pengguna yang membeli yang dapat mengajukan klaim. Partner asuransi akan melakukan verifikasi identitas.",
    },
    {
      title: "Apa saja dokumen yang dibutuhkan?",
      text: "Bergantung jenis produk, namun umumnya berupa: KTP, bukti kerusakan, kronologi kejadian, dan dokumen pendukung lainnya.",
    },
    {
      title: "Apa yang terjadi jika dokumen klaim belum lengkap?",
      text: "Anda akan menerima notifikasi. Dokumen harus dilengkapi dalam 7 hari kalender. Jika tidak, klaim dianggap kedaluwarsa.",
    },
    {
      title: "Berapa lama proses klaim berjalan?",
      text: `Waktu proses klaim berbeda tergantung pada jenis produk asuransi. Untuk penilaian dokumen selama 3 hari kerja. 
Selanjutnya untuk durasi proses pencairan dana akan dimulai setelah proses penilaian dokumen selesai, dan bergantung pada produk sebagai berikut:\n
1. Proteksi Layar Ponsel: 5 hari kerja\n
2. Proteksi Pencurian & Perangkat: 3 hari kerja\n
3. Proteksi Siber: 3 hari kerja\n
4. Proteksi Perjalanan: 3 hari kerja\n`,
    },
    {
      title: "Bagaimana saya tahu klaim disetujui atau ditolak?",
      text: "Hasil klaim dikirim melalui notifikasi di aplikasi dan email. Jika disetujui, dana ditransfer ke rekening Anda. Jika ditolak, akan diberikan alasan terkait penolakan tersebut.",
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
        <p className="text-[#757F90] text-[12px] font-[400] whitespace-pre-line">
          {val.text}
        </p>
      )}
    </div>
  ));
};

export default ClaimFlowFAQ;
