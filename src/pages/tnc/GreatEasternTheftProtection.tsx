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

const GreatEasternTheftProtection = () => {
  const ketUmum = [
    {
      no: "a",
      text: "Proteksi Pencurian & Perangkat hanya bisa digunakan oleh Pengguna terdaftar di aplikasi My Telkomsel dengan melakukan pembelian Proteksi Pencurian & Perangkat dan melakukan pembayaran biaya proteksi melalui aplikasi My Telkomsel.",
    },
    {
      no: "b",
      text: "Tertanggung memahami dan menyetujui bahwa layanan yang terdapat dalam Proteksi Pencurian & Perangkat disediakan oleh PT. Great Eastern General Insurance sebagai Penanggung melalui PT Solusiutama Tekno Broker Asuransi sebagai Pialang Asuransi dengan PT Telekomunikasi Seluler sebagai platform perantara dalam memberikan layanan pendukung untuk melakukan proses pendaftaran, pembelian, dan pembayaran atas Proteksi Pencurian & Perangkat.",
    },
    {
      no: "c",
      text: "Tertanggung memahami dan menyetujui bahwa Ringkasan Proteksi ini merupakan kesepakatan tertulis antara Penanggung dan Tertanggung terkait pelaksanaan Proteksi Pencurian & Perangkat termasuk namun tidak terbatas pada syarat dan ketentuan, pengajuan dan proses klaim. Tertanggung dengan ini membebaskan Telkomsel dan/atau afiliasinya dari segala bentuk keberatan, pertanggungjawaban, tuntutan, dan/atau gugatan sehubungan dengan ketentuan-ketentuan Ringkasan Proteksi tersebut.",
    },
    {
      no: "d",
      text: "Tertanggung yang telah memilih untuk menggunakan layanan Proteksi Pencurian & Perangkat hanya dapat mengajukan klaim kepada Penanggung melalui kanal dan prosedur yang telah ditentukan oleh Pialang Asuransi sebagaimana diinformasikan dalam Ringkasan Proteksi.",
    },
    {
      no: "e",
      text: "Tertanggung memahami dan menyetujui bahwa proses dan keputusan atas klaim merupakan kewenangan dari Penanggung. Tertanggung dengan ini membebaskan Telkomsel dan/atau afiliasinya dari segala bentuk keberatan, pertanggungjawaban, tuntutan, dan/atau gugatan sehubungan dengan keputusan klaim tersebut.",
    },
    {
      no: "f",
      text: "Tertanggung memahami dan menyetujui seluruh rincian pertanggungan untuk Proteksi Pencurian & Perangkat diatur pada Ringkasan Proteksi.",
    },
    {
      no: "g",
      text: "Tertanggung memahami bahwa Tertanggung wajib untuk mempelajari seluruh informasi mengenai Proteksi Pencurian & Perangkat yang tercantum pada Ringkasan Proteksi.",
    },
    {
      no: "h",
      text: "Tertanggung memahami bahwa pembelian Proteksi Pencurian & Perangkat ini tidak dapat dibatalkan dan/atau meminta pengembalian dana biaya premi yang telah dibayarkan.",
    },
    {
      no: "i",
      text: "Apabila pada saat pengajuan klaim Penanggung mengidentifikasi dan dapat dibuktikan bahwa terjadi tindakan pemalsuan dokumen, Penanggung berhak untuk menolak pengajuan klaim yang diajukan.",
    },
    {
      no: "j",
      text: "Dalam hal Pengguna Telkomsel sukses dalam membeli Proteksi Pencurian & Perangkat, perlindungan akan secara otomatis diaktifkan dan Pengguna Telkomsel akan mendapatkan Ringkasan Proteksi pada aplikasi My Telkomsel.",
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
      text: "Proteksi Pencurian & Perangkat ini menjamin kerugian atau kerusakan gadget seperti kerusakan fungsi yang disebabkan oleh kejadian kecelakaan atau insiden yang tidak disengaja dan terjadi secara tiba-tiba akibat terjatuh, terbentur, terlindas, kerusakan karena air, api, ledakan, petir, dan pesawat yang jatuh termasuk kerusakan akibat bencana alam (badai, topan, gelombang pasang, gempa bumi, letusan gunung berapi, tsunami).",
    },
    {
      no: "b",
      text: "Penanggung tidak akan menanggung Harta Benda (gadget) yang sudah dalam kondisi rusak sebelum pembelian Proteksi Pencurian & Perangkat.",
    },
    {
      no: "c",
      text: "Pertanggungan ini hanya untuk penggunaan pribadi (Pelanggan Langsung) dan tidak dapat diperjualbelikan atau dipindahtangankan ke orang lain.",
    },
    {
      no: "d",
      text: "Besarnya ganti rugi dalam satu kejadian klaim dan secara keseluruhan (in aggregate) untuk setiap satu unit barang selama berlangsungnya Periode Asuransi tidaklah melebihi dari Ringkasan Pertanggungan sebagaimana tercantum dalam manfaat pertanggungan di atas.",
    },
    {
      no: "e",
      text: "Penggantian ganti rugi akan dilaksanakan setelah seluruh proses pengajuan klaim tuntas sesuai dengan ketentuan klaim yang ditentukan pada Ringkasan Proteksi.",
    },
    {
      no: "f",
      text: "Perlindungan Asuransi akan berakhir pada keadaan berikut (mana yang lebih dulu): Melewati periode pertanggungan yang tercantum pada Ringkasan Proteksi, atauTerjadi pengajuan klaim yang sudah disetujui.",
    },
  ];

  const pengecualian = [
    {
      no: "a",
      text: "Mengecualikan penggantian kerugian karena kehilangan atau kerusakan, secara langsung atau tidak langsung, yang disebabkan oleh cacat bawaan dari objek yang diasuransikan.",
    },
    {
      no: "b",
      text: "Mengecualikan penggantian kerugian karena kehilangan atau kerusakan yang disebabkan oleh tindakan kesengajaan yang salah.",
    },
    {
      no: "c",
      text: "Mengecualikan penggantian kerugian karena kehilangan atau kerusakan yang disebabkan oleh tindakan kesengajaan yang salah.",
    },
    {
      no: "d",
      text: "Mengecualikan penggantian kerugian karena kehilangan atau kerusakan yang disebabkan oleh hubungan pendek listrik.",
    },
    {
      no: "e",
      text: "Mengecualikan penggantian kerugian apabila masih dalam garansi pabrik.",
    },
    {
      no: "f",
      text: "Kerugian atau kerusakan sebagai akibat langsung maupun tidak langsung dari perang (baik perang dinyatakan maupun tidak), perang saudara, revolusi, pemberontakan, pembangkitan rakyat, atau kerusuhan, pemogokan kerja dan huru hara yang ditimbulkannya, terorisme.",
    },
    {
      no: "g",
      text: "Kerugian atau kerusakan sebagai akibat langsung atau tidak langsung dari penyitaan, penuntutan, konfiskasi atau penghancuran atas perintah Pemerintah atau Instansi-Instansi pemerintah lainnya, kecuali apabila tindakan-tindakan tersebut diambil sebagai bagian yang diperlukan untuk pemadaman kebakaran atau evakuasi.",
    },
    {
      no: "h",
      text: "Kerugian atau kerusakan sebagai akibat langsung atau tidak langsung dari sifat keausan Harta Benda (gadget) yang dipertanggungkan atau karat, jamur, pemburukan, perubahan warna atau penurunan kondisi sejenisnya akibat sifat Harta Benda (gadget/ elektronik) yang dipertanggungkan itu sendiri, kerugian atau kerusakan yang disebabkan tikus atau serangga perusak.",
    },
    {
      no: "i",
      text: "Kerugian atau kerusakan sebagai akibat langsung atau tidak langsung dari sifat buruk Harta Benda (gadget) yang dipertanggungkan itu sendiri, dengan syarat, meskipun demikian, bahwa pengecualian ini tidak berlaku atas kerugian atau kerusakan yang disebabkan oleh sifat buruk sendiri yang tidak dapat dideteksi oleh Tertanggung, Pemohon atau orang lain yang atas nama Tertanggung mengurusi Harta Benda (gadget) yang dipertanggungkan bahkan jika mereka melakukan segala tindakan pencegahan selayaknya.",
    },
    {
      no: "j",
      text: "Kerugian atau kerusakan disebabkan oleh bahan radioaktif, peledak atau sifat berbahaya lainnya dari bahan bakar nuklir (termasuk yang sudah terpakai) atau segala sesuatu yang telah terkontaminasi oleh bahan bakar nuklir semacam itu (termasuk produk hasil proses fisi), termasuk kerugian atau kerusakan semacam itu yang timbul pada kecelakaan atau kecelakaan-kecelakaan yang disebabkan oleh sifat-sifat berbahaya tersebut.",
    },
    {
      no: "k",
      text: "Kerugian atau kerusakan disebabkan langsung atau tidak langsung oleh pelanggaran yang disengaja atau kecerobohan dari Tertanggung, Pemohon atau Pihak Penerima Manfaat, ketentuan ini hanya akan berlaku atas bagian dari ganti rugi yang sedianya akan diterima oleh Pihak Penerima Manfaat tersebut.",
    },
    {
      no: "l",
      text: "Kerugian atau kerusakan disebabkan oleh pelanggaran yang disengaja oleh anggota keluarga Tertanggung yang tinggal serumah dengan Tertanggung, dengan syarat, bahwa ketentuan ini tidak berlaku apabila pelanggaran yang disengaja tersebut dilakukan tanpa ada maksud agar Tertanggung memperoleh ganti rugi.",
    },
    {
      no: "m",
      text: "Jika Harta Benda (gadget) yang dipertanggungkan diolah atau dikerjakan (tidak termasuk perbaikan), kerugian atau kerusakan yang terjadi setelah proses pengolahan atau pengerjaan sejenisnya tersebut dimulai.",
    },
    {
      no: "n",
      text: "Kerugian atau kerusakan sebagai akibat dari salah pengoperasian atau cacat pengerjaan dalam rangka perbaikan, pembersihan atau pengerjaan sejenisnya terhadap Harta Benda (gadget) yang dipertanggungkan, kecuali akibat kebakaran (tidak termasuk hawa panas) yang ditimbulkannya.",
    },
    {
      no: "o",
      text: "Kerugian atau kerusakan sebagai akibat dari kerusakan elektrik atau mekanik dari Harta Benda (gadget) yang dipertanggungkan, kecuali jika timbul kebakaran (tidak termasuk hawa panas) daripadanya atau kecuali kerusakan tersebut sebagai akibat dari kejadian tak terduga yang berasal dari luar.",
    },
    {
      no: "p",
      text: "Kerugian atau kerusakan disebabkan oleh penipuan atau penggelapan.",
    },
    {
      no: "q",
      text: "Kerugian atau kerusakan disebabkan oleh salah menaruh, salah meletakkan atau kehilangan secara misterius atas Harta Benda (gadget) yang dipertanggungkan.",
    },
    {
      no: "r",
      text: "Kerusakan yang timbul dari atau disebabkan yang terjadi sebagai akibat dari pencurian dan/atau hal yang berhubungan dengan tindak kekerasan atau cara paksa yang dapat terlihat pada fisik Harta Benda (gadget) tersebut.",
    },
  ];

  const prosKlaim = [
    {
      no: "a",
      text: "Tertanggung wajib mengajukan klaim pada portal pelanggan sebagai media pengajuan klaim yang akan disediakan pialang asuransi.",
    },
    {
      no: "b",
      text: "Tertanggung dapat melakukan pelaporan klaim maksimal 7 hari setelah tanggal kejadian/ kerugian terjadi.",
    },
    {
      no: "c",
      text: "Pengajuan klaim dilakukan dengan cara melengkapi formulir klaim dan unggah softcopy dokumen melalui portal pelanggan yang telah disediakan oleh mitra pialang asuransi.",
    },
    {
      no: "d",
      text: "Jumlah pengajuan klaim yang dapat disetujui untuk Nomor IMEI, ID Pengguna, Nomor KTP dan Nomor Kontrak yang sama adalah sebanyak 1 kali dalam 1 periode pertanggungan Kompensasi akan dibayarkan kepada Tertanggung jika klaim telah disetujui dan telah memenuhi semua persyaratan dan dokumen klaim yang telah ditentukan.",
    },
    {
      no: "e",
      text: "Kompensasi penggantian ganti rugi maksimal adalah sesuai batas yang tercantum di dalam Ringkasan Proteksi ini.",
    },
    {
      no: "f",
      text: "Untuk tujuan pengiriman dana klaim yang telah disetujui oleh Penanggung, Tertanggung perlu memberikan informasi terkait akun bank Tertanggung melalui portal pelanggan yang disediakan oleh pialang asuransi.",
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
      <b>Proteksi Pencurian & Perangkat - Great Eastern</b>
      <p>Ketentuan Umum Proteksi Pencurian & Perangkat</p>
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

export default GreatEasternTheftProtection;
