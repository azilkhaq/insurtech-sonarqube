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

const SeaInsureScreenProtection = () => {
  const ketUmum = [
    {
      no: "a",
      text: "Proteksi Layar Ponsel hanya bisa digunakan oleh Pengguna terdaftar di aplikasi My Telkomsel dengan melakukan pembelian Proteksi Layar Ponsel dan melakukan pembayaran biaya proteksi melalui aplikasi My Telkomsel.",
    },
    {
      no: "b",
      text: "Tertanggung memahami dan menyetujui bahwa layanan yang terdapat dalam Proteksi Layar Ponsel disediakan oleh PT. Asuransi Umum SeaInsure sebagai Penanggung melalui PT Solusiutama Tekno Broker Asuransi sebagai Pialang Asuransi dengan PT Telekomunikasi Seluler sebagai platform perantara dalam memberikan layanan pendukung untuk melakukan proses pendaftaran, pembelian, dan pembayaran atas Proteksi Layar Ponsel.",
    },
    {
      no: "c",
      text: "Tertanggung memahami dan menyetujui bahwa Ringkasan Proteksi ini merupakan kesepakatan tertulis antara Penanggung dan Tertanggung terkait pelaksanaan Proteksi Layar Ponsel termasuk namun tidak terbatas pada syarat dan ketentuan, pengajuan dan proses klaim. Tertanggung dengan ini membebaskan Telkomsel dan/atau afiliasinya dari segala bentuk keberatan, pertanggungjawaban, tuntutan, dan/atau gugatan sehubungan dengan ketentuan-ketentuan Ringkasan Proteksi tersebut.",
    },
    {
      no: "d",
      text: "Tertanggung yang telah memilih untuk menggunakan layanan Proteksi Layar Ponsel hanya dapat mengajukan klaim kepada Penanggung melalui kanal dan prosedur yang telah ditentukan oleh Pialang Asuransi sebagaimana diinformasikan dalam Ringkasan Proteksi.",
    },
    {
      no: "e",
      text: "Tertanggung memahami dan menyetujui bahwa proses dan keputusan atas klaim merupakan kewenangan dari Penanggung. Tertanggung dengan ini membebaskan Telkomsel dan/atau afiliasinya dari segala bentuk keberatan, pertanggungjawaban, tuntutan, dan/atau gugatan sehubungan dengan keputusan klaim tersebut.",
    },
    {
      no: "f",
      text: "Tertanggung memahami dan menyetujui seluruh rincian pertanggungan untuk Proteksi Layar Ponsel diatur pada Ringkasan Proteksi.",
    },
    {
      no: "g",
      text: "Tertanggung memahami bahwa Tertanggung wajib untuk mempelajari seluruh informasi mengenai Proteksi Layar Ponsel yang tercantum pada Ringkasan Proteksi.",
    },
    {
      no: "h",
      text: "Tertanggung memahami bahwa Tertanggung wajib untuk mempelajari seluruh informasi mengenai Proteksi Layar Ponsel yang tercantum pada Ringkasan Proteksi.",
    },
    {
      no: "i",
      text: "Apabila pada saat pengajuan klaim Penanggung mengidentifikasi dan dapat dibuktikan bahwa terjadi tindakan pemalsuan dokumen, Penanggung berhak untuk menolak pengajuan klaim yang diajukan.",
    },
    {
      no: "j",
      text: "Dalam hal Pengguna Telkomsel sukses dalam membeli Proteksi Layar Ponsel, perlindungan akan secara otomatis diaktifkan dan Pengguna Telkomsel akan mendapatkan Ringkasan Proteksi pada aplikasi My Telkomsel.",
    },
    {
      no: "k",
      text: "Telkomsel berwenang untuk melakukan perubahan pada seluruh atau sebagian daripada Syarat dan Ketentuan ini sesuai dengan permintaan dari Penanggung tanpa pemberitahuan terlebih dahulu kepada Pengguna.",
    },
    {
      no: "l",
      text: "Dengan melakukan pembelian produk asuransi ini melalui aplikasi MyTelkomsel, pengguna menyatakan telah membaca, memahami, dan menyetujui seluruh syarat dan ketentuan yang berlaku, termasuk ketentuan perlindungan, pengecualian, prosedur klaim, serta mekanisme pembatalan dan layanan pelanggan.",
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
      text: "Proteksi Layar Ponsel ini memberikan perlindungan terhadap kerusakan fisik yang terjadi secara tidak sengaja dan secara langsung mengakibatkan layar retak atau pecah. Insiden yang ditanggung mencakup kejadian mendadak dan tak terduga seperti terjatuh, tergelincir, benturan, hantaman, atau perangkat yang terlindas.",
    },
    {
      no: "b",
      text: "Penanggung tidak akan menanggung layar ponsel yang sudah dalam kondisi rusak sebelum pembelian Proteksi Layar Ponsel.",
    },
    {
      no: "c",
      text: "Pertanggungan ini hanya untuk penggunaan pribadi (Pelanggan Langsung) dan tidak dapat diperjualbelikan atau dipindahtangankan ke orang lain.",
    },
    {
      no: "d",
      text: "Besarnya ganti rugi dalam satu kejadian klaim dan secara keseluruhan (in aggregate) untuk setiap satu unit barang selama berlangsungnya periode pertanggungan tidaklah melebihi dari ringkasan pertanggungan sebagaimana tercantum dalam manfaat pertanggungan di atas.",
    },
    {
      no: "e",
      text: "Penggantian ganti rugi akan dilaksanakan setelah seluruh proses pengajuan klaim tuntas sesuai dengan ketentuan klaim yang ditentukan pada Ringkasan Proteksi.",
    },
    {
      no: "f",
      text: "Perlindungan Asuransi akan berakhir pada keadaan berikut (mana yang lebih dulu): Melewati periode pertanggungan yang tercantum pada Ringkasan Proteksi, atau Terjadi pengajuan klaim yang sudah disetujui.",
    },
  ];

  const pengecualian = [
    {
      no: "a",
      text: "Perlindungan Asuransi akan berakhir pada keadaan berikut (mana yang lebih dulu): Melewati periode pertanggungan yang tercantum pada Ringkasan Proteksi, atau Terjadi pengajuan klaim yang sudah disetujui.",
    },
    {
      no: "b",
      text: "Penyitaan, penahanan, nasionalisasi, pendudukan, atau penghancuran yang disengaja oleh otoritas pemerintah, publik, kota, lokal, atau pabean.",
    },
    {
      no: "c",
      text: "Sudah tercakup dalam garansi produk (jika ada).",
    },
    {
      no: "d",
      text: "Perubahan suhu atau lingkungan dan paparan.",
    },
    {
      no: "e",
      text: "Kondisi cuaca dimana Harta Benda (layar handphone) dibiarkan di tempat terbuka atau tidak tertutup seluruhnya.",
    },
    {
      no: "f",
      text: "Proses manufaktur dan pengujian di pabrik.",
    },
    {
      no: "g",
      text: "Pembetulan material yang cacat, salah pengerjaan, atau salah desain.",
    },
    {
      no: "h",
      text: "Cacat, kerusakan atau kebusukan yang menjadi tanggung jawab pembuat atau fabrikator.",
    },
    {
      no: "i",
      text: "Kerusakan akibat iklim, cuaca, hama dan binatang kecil, debu, karat.",
    },
    {
      no: "j",
      text: "Kehilangan atau kerusakan yang terjadi dalam periode dan proses pengiriman.",
    },
    {
      no: "k",
      text: "Segala kerugian yang terjadi sebelum periode pertanggungan dimulai.",
    },
    {
      no: "l",
      text: "Segala kerugian yang terjadi sebelum perangkat elektronik diterima Tertanggung.",
    },
    {
      no: "m",
      text: "Perang dan Permusuhan, Invasi, tindakan musuh asing, Perang Saudara, Pemberontakan, Revolusi, Kekuatan Militer atau Pengambilalihan Kekuasaan, atau tindakan Terorisme yang dilakukan seseorang bertindak atas nama atau eksis dalam suatu organisasi.",
    },
    {
      no: "n",
      text: "Ionisasi, radiasi atau kontaminasi oleh radioaktivitas dari nuklir, limbah nuklir yang dihasilkan dari pembakaran bahan bakar nuklir, serta kehilangan berikutnya, dan untuk tujuan pengecualian ini, prosedur untuk semua proses fisi nuklir mandiri.",
    },
    {
      no: "o",
      text: "Bahan senjata nuklir.",
    },
    {
      no: "p",
      text: "Terkait dengan atau timbul dari atau disebabkan oleh kesengajaan atau kelalaian yang disengaja, perbuatan jahat yang dilakukan oleh Tertanggung, pasangan atau istri atau anak-anak Tertanggung, orang-orang yang diperintahkan oleh Tertanggung, orang-orang yang bekerja untuk Tertanggung, orang- orang dengan sepengetahuan atau izin Tertanggung, atau orang yang tinggal bersama Tertanggung.",
    },
    {
      no: "q",
      text: "Terjadi untuk suku cadang termasuk namun tidak terbatas pada aksesoris atau suku cadang tambahan atau tidak ada standar pabrikan.",
    },
    {
      no: "r",
      text: "Tertanggung tidak berhak menerima ganti rugi apabila perangkat elektronik hilang: karena dicuri oleh orang yang dikenal, keluarga sendiri, teman atau pegawai Tertanggung atau Pemegang Polis, konsultan, dan kontraktor yang disewa,karena penipuan, penggelapan, hipnotis, kelalaian, kecerobohan atau kecerobohan Tertanggung atau orang yang dipercaya oleh Tertanggung karena dengan sengaja dirusak oleh perbuatan Tertanggung sendiri, keluarganya sendiri, pegawai Tertanggung atau pihak lain yang berkepentingan dengan jaminan ini karena diberikan atau dipinjamkan kepada pihak lain karena disita, aparat mengambil alih atau memusnahkannya, termasuk namun tidak terbatas pada bea cukai dan kepolisian serta pengadilan akibat niat jahat atau kejahatan Tertanggung tanpa alasan yang pasti dan jelas karena getaran yang disebabkan oleh pesawat yang terbang melebihi kecepatan suara akibat Perang dan Permusuhan (dinyatakan atau tidak) karena reaksi inti atom dan segala akibatnya hilang tanpa tindakan kriminal Segala macam bentuk gangguan usaha.",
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
      text: "Pengajuan klaim dilakukan dengan cara melengkapi formulir klaim dan unggah softcopy dokumen melalui portal pelanggan yang telah disediakan oleh pialang asuransi.",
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
      <b>Proteksi Layar Ponsel - SeaInsure</b>
      <p>Ketentuan Umum Proteksi Layar Ponsel</p>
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

export default SeaInsureScreenProtection;
