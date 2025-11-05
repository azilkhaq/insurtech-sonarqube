import { usePageContext } from "@/components/Contexts/PagesContext";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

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

const MalaccaSiberProtection = () => {
  const ketUmum = [
    {
      no: "a",
      text: "Proteksi Siber hanya bisa digunakan oleh Pengguna terdaftar di aplikasi My Telkomsel dengan melakukan pembelian Proteksi Siber dan melakukan pembayaran biaya proteksi melalui aplikasi My Telkomsel.",
    },
    {
      no: "b",
      text: "Tertanggung memahami dan menyetujui bahwa layanan yang terdapat dalam Proteksi Siber disediakan oleh PT. Malacca Trust Wuwungan Insurance sebagai Penanggung melalui PT Solusiutama Tekno Broker Asuransi sebagai Pialang Asuransi dengan PT Telekomunikasi Seluler sebagai platform perantara dalam memberikan layanan pendukung untuk melakukan proses pendaftaran, pembelian, dan pembayaran atas Proteksi Siber.",
    },
    {
      no: "c",
      text: "Tertanggung dengan ini membebaskan Telkomsel dan/atau afiliasinya dari segala bentuk keberatan, pertanggungjawaban, tuntutan, dan/atau gugatan sehubungan dengan ketentuan-ketentuan Ringkasan Proteksi tersebut.",
    },
    {
      no: "d",
      text: "Tertanggung yang telah memilih untuk menggunakan layanan Proteksi Siber hanya dapat mengajukan klaim kepada Penanggung melalui kanal dan prosedur yang telah ditentukan oleh Pialang Asuransi sebagaimana diinformasikan dalam Ringkasan Proteksi.",
    },
    {
      no: "e",
      text: "Tertanggung memahami dan menyetujui bahwa proses dan keputusan atas klaim merupakan kewenangan dari Penanggung. Tertanggung dengan ini membebaskan Telkomsel dan/atau afiliasinya dari segala bentuk keberatan, pertanggungjawaban, tuntutan, dan/atau gugatan sehubungan dengan keputusan klaim tersebut.",
    },
    {
      no: "f",
      text: "Tertanggung memahami dan menyetujui seluruh rincian pertanggungan untuk Proteksi Siber diatur pada Ringkasan Proteksi.",
    },
    {
      no: "g",
      text: "Tertanggung memahami bahwa Tertanggung wajib untuk mempelajari seluruh informasi mengenai Proteksi Siber yang tercantum pada Ringkasan Proteksi.",
    },
    {
      no: "h",
      text: "Tertanggung memahami bahwa pembelian Proteksi Siber ini tidak dapat dibatalkan dan/atau meminta pengembalian dana biaya premi yang telah dibayarkan.",
    },
    {
      no: "i",
      text: "Apabila pada saat pengajuan klaim Penanggung mengidentifikasi dan dapat dibuktikan bahwa terjadi tindakan pemalsuan dokumen, Penanggung berhak untuk menolak pengajuan klaim yang diajukan.",
    },
    {
      no: "j",
      text: "Dalam hal Pengguna Telkomsel sukses dalam membeli Proteksi Siber, perlindungan akan secara otomatis diaktifkan dan Pengguna Telkomsel akan mendapatkan Ringkasan Proteksi asuransi pada aplikasi My Telkomsel.",
    },
    {
      no: "k",
      text: "Penanggung akan  menginformasikan  segala perubahan sehubungan dengan perubahan perubahan terhadap manfaat, biaya, risiko, syarat dan ketentuan produk jika ada, melalui surat atau melalui cara-cara lainnya sesuai dengan syarat dan ketentuan yang berlaku. Pemberitahuan tersebut akan diinformasikan paling lambat 30 (tiga puluh) hari kerja sebelum efektif berlakunya perubahan.",
    },
    {
      no: "l",
      text: "Telkomsel berwenang untuk melakukan perubahan pada seluruh atau sebagian daripada Syarat dan Ketentuan ini sesuai dengan permintaan dari Penanggung tanpa pemberitahuan terlebih dahulu kepada Pengguna.",
    },
    {
      no: "m",
      text: "Dengan melakukan pembelian produk asuransi ini melalui aplikasi MyTelkomsel, pengguna menyatakan telah membaca, memahami, dan menyetujui seluruh syarat dan ketentuan yang berlaku, termasuk ketentuan perlindungan, pengecualian, prosedur klaim, serta mekanisme pembatalan dan layanan pelanggan.",
    },
    {
      no: "n",
      text: "Produk ini tidak dapat dibatalkan dan dana tidak dapat dikembalikan, kecuali jika pengguna mengajukan pembatalan dalam waktu maksimal 3 (tiga) jam setelah transaksi berhasil dan belum ada klaim. Pengajuan dilakukan melalui Customer Service Telkomsel atau Broker Asuransi.",
    },
    {
      no: "o",
      text: "Jika terjadi kegagalan aktivasi produk asuransi setelah transaksi berhasil, pengguna wajib melaporkan kepada Customer Service Telkomsel atau Broker Asuransi. Proses aktivasi akan diproses ulang dengan waktu penyelesaian maksimal 3 (tiga) hari kerja sejak laporan diterima.",
    },
  ];

  const ketPerlindungan = [
    {
      no: "a",
      text: "Proteksi Siber memberikan kompensasi terhadap kerugian finansial yang timbul langsung dari peristiwa siber yang pertama kali terjadi pada masa berlaku polis dan memberikan kompensasi kepada pelanggan untuk biaya yang timbul langsung dari pencurian identitas yang pertama kali terjadi selama periode polis.",
    },
    {
      no: "b",
      text: "Peristiwa Siber mencakup: Pencurian dana atau aset dari rekening pribadi Tertanggung pada institusi keuangan secara elektronik oleh seorang pihak eksternal.",
    },
    {
      no: "c",
      text: "Institusi keuangan yang bertindak berdasarkan kepercayaan terhadap suatu penipuan dalam komunikasi elektronik yang seharusnya dari Tertanggung namun tidak dikirim oleh Tertanggung.",
    },
    {
      no: "d",
      text: "Tindakan Tertanggung yang berdasarkan kepercayaan terhadap penipuan dalam permintaan komunikasi elektronik yang mengakibatkan pemindahan dana atau aset dari rekening pribadi Tertanggung di institusi keuangan, ke rekening pihak eksternal, Penipuan atas penggunaan atau pemindahan elektronik dana yang tersimpan di dompet digital pribadi Tertanggung yang dikelola oleh merchant online.",
    },
    {
      no: "e",
      text: "Kerugian finansial mencakup biaya yang timbul karena: Kerugian dana dari akun pribadi Tertanggung di lembaga keuangan atau dari dompet digital Tertanggung dengan merchant online. Setiap biaya terkait, penalti atau bunga yang Tertanggung keluarkan yang telah dipungut oleh lembaga keuangan atau merchant online. Pungutan kartu finansial yang telah Tertanggung keluarkan, termasuk setiap penalti atau bunga yang telah dipungut oleh lembaga keuangan. Kerugian finansial tidak termasuk pajak, kehilangan manfaat pajak, atau denda dan penalti, yang dibebankan oleh ketentuan undang-undang.",
    },
    {
      no: "f",
      text: "Biaya yang timbul langsung dari pencurian identitas: Biaya yang wajar dan perlu (termasuk biaya hukum) yang Tertanggung keluarkan, dengan persetujuan tertulis kami sebelumnya. Untuk memperbaiki atau mengembalikan catatan resmi publik setelah terjadi pencurian identitas.Untuk menantang keakuratan atau kelengkapan laporan kredit konsumen. Untuk persiapan dan kehadiran pada audit atau sidang yang dilakukan oleh agensi pemerintah. Untuk pembatalan atau penarikan proses hukum sipil atau kriminal atas dasar bahwa dugaan tanggung jawab terletak pada pelaku pencurian identitas dan bukan Tertanggung. Untuk penghapusan putusan hukum pidana atau sipil yang salah dikenakan terhadap Tertanggung.",
    },
    {
      no: "g",
      text: "Pertanggungan ini hanya untuk penggunaan pribadi (Pelanggan Langsung) dan tidak dapat diperjualbelikan atau dipindahtangankan ke orang lain.",
    },
    {
      no: "h",
      text: "Besarnya ganti rugi dalam satu kejadian klaim tidaklah melebihi dari ringkasan pertanggungan sebagaimana tercantum dalam manfaat pertanggungan di atas.",
    },
    {
      no: "i",
      text: "Penggantian ganti rugi akan dilaksanakan setelah seluruh proses pengajuan klaim tuntas sesuai dengan ketentuan klaim yang ditentukan pada Ringkasan Proteksi.",
    },
    {
      no: "j",
      text: "Perlindungan Asuransi akan berakhir pada keadaan berikut (mana yang lebih dulu): Melewati periode pertanggungan yang tercantum pada Ringkasan Proteksi, atau terjadi pengajuan klaim yang sudah disetujui.",
    },
  ];

  const pengecualian = [
    {
      no: "a",
      text: "Setiap kerugian yang timbul dari atau akibat keadaan abnormal atau keadaan darurat sebagaimana yang dinyatakan oleh otoritas setempat (apakah secara fisik atau lainnya) atau serangan siber masal kecuali hingga sejauh Tertanggung diharuskan untuk membuktikan bahwa kerugian terjadi tidak berkaitan dengan kondisi tidak normal atau keadaan.",
    },
    {
      no: "b",
      text: "Setiap kerugian berdasarkan, yang timbul dari atau sebagai akibat aktivitas yang Tertanggung lakukan untuk tujuan perdagangan, bisnis atau profesional, termasuk setiap kerugian yang berkaitan dengan akun di lembaga keuangan yang digunakan untuk perdagangan, bisnis atau tujuan profesional.",
    },
    {
      no: "c",
      text: "Setiap kerugian berdasarkan, yang timbul dari atau sebagai akibat trik kepercayaan yang menyangkut niat pura-pura terhadap Tertanggung, seperti tujuan romansa, investasi, kontrak, pinjaman dan sejenisnya, yang mendapatkan kepercayaan atau rasa sayang Tertanggung, dan kemudian dengan menggunakan hubungan baik untuk melakukan penipuan.",
    },
    {
      no: "d",
      text: "Setiap kerugian yang melibatkan mata uang digital, mata uang virtual atau mata uang kripto yang tidak diatur dalam peraturan apapun jenisnya.",
    },
    {
      no: "e",
      text: "Setiap kerugian yang timbul dari atau sebagai akibat tindakan tidak jujur, tindakan pidana, tindakan jahat atau tindakan penipuan jika Tertanggung dengan suka rela ikut serta dalam atau memerintahkan tindakan tersebut.",
    },
    {
      no: "f",
      text: "Setiap kerugian yang timbul dari atau sebagai akibat pemadaman atau gangguan aliran listrik atau layanan telekomunikasi yang dijalankan oleh penyedia jasa pihak ketiga.",
    },
    {
      no: "g",
      text: "Setiap kerugian berdasarkan, yang timbul dari atau sebagai akibat kartu finansial hilang atau dicuri.",
    },
    {
      no: "h",
      text: "Setiap kerugian yang timbul dari atau sebagai akibat tindakan Tertanggung secara sukarela mengungkap setiap sandi atau informasi keamanan lain kepada siapa pun yang selanjutnya melakukan atau bergabung dengan Tertanggung dalam pencurian identitas, penipuan Merchant Online, peristiwa siber, tindakan siber, ancaman pemerasan siber, perundungan siber, tidak ada penyerahan barang, kerusakan tidak disengaja atau pencurian.",
    },
  ];

  const prosKlaim = [
    {
      no: "a",
      text: "Tertanggung wajib mengajukan klaim pada portal pelanggan sebagai media pengajuan klaim yang akan disediakan Pialang Asuransi.",
    },
    {
      no: "b",
      text: "Tertanggung dapat melakukan pelaporan klaim maksimal 7 hari setelah tanggal kejadian/ kerugian terjadi.",
    },
    {
      no: "c",
      text: "Pengajuan klaim dilakukan dengan cara melengkapi formulir klaim dan unggah softcopy dokumen melalui portal pelanggan yang telah disediakan oleh Pialang Asuransi.",
    },
    {
      no: "d",
      text: "Kompensasi akan dibayarkan kepada Tertanggung jika klaim telah disetujui dan telah memenuhi semua persyaratan dan dokumen klaim yang telah ditentukan.",
    },
    {
      no: "e",
      text: "Kompensasi penggantian ganti rugi maksimal adalah sesuai batas yang tercantum di dalam Ringkasan Proteksi ini.",
    },
    {
      no: "f",
      text: "Untuk tujuan pengiriman dana klaim yang telah disetujui oleh Penanggung, Tertanggung perlu memberikan informasi terkait akun bank Tertanggung melalui portal pelanggan.",
    },
    {
      no: "g",
      text: "Penggantian ganti rugi berupa uang tunai, dengan metode transfer ke rekening Tertanggung sesuai dengan jaminan yang telah disetujui.",
    },
    {
      no: "h",
      text: "Pembayaran premi dan pemberian kompensasi kerugian menggunakan mata uang Rupiah.",
    },
  ];

  return (
    <>
      <b>Proteksi Siber - Malacca</b>
      <p>Ketentuan Umum Proteksi Siber</p>
      <div className="pl-[30px]">
        {ketUmum.map((val, index) => (
          <div key={index}>
            <PointNumbering no={val.no} text={val.text} />
          </div>
        ))}
      </div>
      <br />
      <p>Ketentuan Perlindungan</p>
      <div className="pl-[30px]">
        {ketPerlindungan.map((val, index) => (
          <div key={index}>
            <PointNumbering no={val.no} text={val.text} />
          </div>
        ))}
      </div>
      <br />
      <p>Pengecualian</p>
      <div className="pl-[30px]">
        {pengecualian.map((val, index) => (
          <div key={index}>
            <PointNumbering no={val.no} text={val.text} />
          </div>
        ))}
      </div>
      <br />
      <p>Prosedur Klaim</p>
      <div className="pl-[30px]">
        {prosKlaim.map((val, index) => (
          <div key={index}>
            <PointNumbering no={val.no} text={val.text} />
          </div>
        ))}
      </div>
    </>
  );
};

export default MalaccaSiberProtection;
