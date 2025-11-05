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

const MalaccaTripProtection = () => {
  const ketUmum = [
    {
      no: "a",
      text: "Proteksi Perjalanan hanya bisa digunakan oleh Pengguna terdaftar di aplikasi My Telkomsel dengan melakukan pembelian Proteksi Perjalanan dan melakukan pembayaran biaya proteksi melalui aplikasi My Telkomsel.",
    },
    {
      no: "b",
      text: "Tertanggung memahami dan menyetujui bahwa layanan yang terdapat dalam Proteksi Perjalanan disediakan oleh PT. Malacca Trust Wuwungan Insurance sebagai Penanggung melalui PT Solusiutama Tekno Broker Asuransi sebagai Pialang Asuransi dengan PT Telekomunikasi Seluler sebagai platform perantara dalam memberikan layanan pendukung untuk melakukan proses pendaftaran, pembelian, dan pembayaran atas Proteksi Perjalanan.",
    },
    {
      no: "c",
      text: "Tertanggung memahami dan menyetujui bahwa Ringkasan Proteksi ini merupakan kesepakatan tertulis antara Penanggung dan Tertanggung terkait pelaksanaan Proteksi Perjalanan termasuk namun tidak terbatas pada syarat dan ketentuan, pengajuan dan proses klaim. Tertanggung dengan ini membebaskan Telkomsel dan/atau afiliasinya dari segala bentuk keberatan, pertanggungjawaban, tuntutan, dan/atau gugatan sehubungan dengan ketentuan-ketentuan Ringkasan Proteksi tersebut.",
    },
    {
      no: "d",
      text: "Tertanggung yang telah memilih untuk menggunakan layanan Proteksi Perjalanan hanya dapat mengajukan klaim kepada Penanggung melalui kanal dan prosedur yang telah ditentukan oleh Pialang Asuransi sebagaimana diinformasikan dalam Ringkasan Proteksi.",
    },
    {
      no: "e",
      text: "Tertanggung memahami dan menyetujui bahwa proses dan keputusan atas klaim merupakan kewenangan dari Penanggung. Tertanggung dengan ini membebaskan Telkomsel dan/atau afiliasinya dari segala bentuk keberatan, pertanggungjawaban, tuntutan, dan/atau gugatan sehubungan dengan keputusan klaim tersebut.",
    },
    {
      no: "f",
      text: "Tertanggung memahami dan menyetujui seluruh rincian pertanggungan untuk Proteksi Perjalanan diatur pada Ringkasan Proteksi.",
    },
    {
      no: "g",
      text: "Tertanggung memahami bahwa Tertanggung wajib untuk mempelajari seluruh informasi mengenai Proteksi Perjalanan yang tercantum pada Ringkasan Proteksi.",
    },
    {
      no: "h",
      text: "Tertanggung memahami bahwa pembelian Proteksi Perjalanan ini tidak dapat dibatalkan dan/atau meminta pengembalian dana biaya premi yang telah dibayarkan.",
    },
    {
      no: "i",
      text: "Apabila pada saat pengajuan klaim Penanggung mengidentifikasi dan dapat dibuktikan bahwa terjadi tindakan pemalsuan dokumen, Penanggung berhak untuk menolak pengajuan klaim yang diajukan.",
    },
    {
      no: "j",
      text: "Dalam hal Pengguna Telkomsel sukses dalam membeli Proteksi Perjalanan, perlindungan akan secara otomatis diaktifkan dan Pengguna Telkomsel akan mendapatkan Ringkasan Proteksi pada aplikasi My Telkomsel.",
    },
    {
      no: "k",
      text: "Penanggung akan menginformasikan segala perubahan sehubungan dengan perubahan-perubahan terhadap manfaat, biaya, risiko, syarat dan ketentuan produk jika ada, melalui surat atau melalui cara-cara lainnya sesuai dengan syarat dan ketentuan yang berlaku. Pemberitahuan tersebut akan diinformasikan paling lambat 30 (tiga puluh) hari kerja sebelum efektif berlakunya perubahan.",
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
      text: "Proteksi Perjalanan ini memberikan perlindungan untuk suatu kejadian yang tidak terduga seperti kecelakaan atau ketidaknyamanan yang dapat terjadi dalam perjalanan meliputi: pembatalan penerbangan, keterlambatan penerbangan, keterlambatan bagasi, kehilangan bagasi, dan kehilangan penerbangan lanjutan.",
    },
    {
      no: "b",
      text: "Proteksi Perjalanan berlaku untuk perjalanan dengan menggunakan pesawat untuk Perjalanan Satu Arah (One Way Trip) dengan rute Domestik ataupun Internasional.",
    },
    {
      no: "c",
      text: "Proteksi Perjalanan ini berlaku untuk seluruh Warga Negara dengan usia minimal 2 (dua) tahun dan/atau usia maksimal 65 (enam puluh lima) tahun pada saat tanggal keberangkatan.",
    },
    {
      no: "d",
      text: "Untuk anak dengan usia di bawah 18 tahun harus dalam pendampingan keluarga atau orang yang mendapatkan wewenang untuk mendampingi anak tersebut saat melakukan perjalanan.",
    },
    {
      no: "e",
      text: "Proteksi Perjalanan menjamin kerugian yang menimpa Tertanggung selama dalam pesawat dan/atau di bandara maksimal 6 (enam) jam dari waktu kedatangan atau keberangkatan.",
    },
    {
      no: "f",
      text: "Pertanggungan ini hanya untuk penggunaan pribadi (Pelanggan Langsung) dan tidak dapat diperjualbelikan atau dipindahtangankan ke orang lain.",
    },
    {
      no: "g",
      text: "Besarnya ganti rugi dalam satu kejadian klaim selama berlangsungnya periode pertanggungan tidaklah melebihi dari ringkasan pertanggungan sebagaimana tercantum dalam manfaat pertanggungan di atas.",
    },
    {
      no: "h",
      text: "Penggantian ganti rugi akan dilaksanakan setelah seluruh proses pengajuan klaim tuntas sesuai dengan ketentuan klaim yang ditentukan pada Ringkasan Proteksi.",
    },
    {
      no: "i",
      text: "Perlindungan Asuransi akan berakhir pada keadaan berikut (mana yang lebih dulu): Melewati periode pertanggungan yang tercantum pada Ringkasan Proteksi, atau terjadi pengajuan klaim yang sudah disetujui.",
    },
  ];

  const pengecualian = [
    {
      no: "i",
      text: "Kondisi yang sudah ada sebelumnya atau kondisi bawaan.",
    },
    {
      no: "j",
      text: "Setiap kondisi, yang merupakan atau akibat dari atau merupakan komplikasi dari infeksi Human Deficiency Syndrome ('HIV'), varian apapun termasuk Acquired Immune Deficiency Syndrome ('AIDS'), dan komplikasi terkait AIDS ('ARC'), atau infeksi oportunistik dan/atau neoplasma ganas (tumor) yang terkait dengan HIV, AIDS atau ARC.",
    },
    {
      no: "k",
      text: "Setiap kondisi yang merupakan, akibat dari atau komplikasi dari bunuh diri atau percobaan bunuh diri atau upaya mencederai diri sendiri dengan sengaja.",
    },
    {
      no: "l",
      text: "Penyakit atau gangguan yang bersifat psikologis, gangguan mental dan saraf, termasuk namun tidak terbatas pada kegilaan.",
    },
    {
      no: "m",
      text: "Perang yang diumumkan atau tidak diumumkan atau tindakan perang, invasi, tindakan musuh asing, permusuhan, perang saudara, pemberontakan, revolusi, pembangkitan rakyat, kekuatan militer atau pengambil-alihan kekuasaan militer.",
    },
    {
      no: "n",
      text: "Kehilangan, kehancuran atau kerusakan pada setiap properti apa pun atau kerugian atau biaya apa pun yang timbul dari atau setiap kerugian lanjutan yang secara langsung atau tidak langsung atau berkontribusi terhadap atau timbul dari radiasi ionisasi atau kontaminasi oleh radioaktivitas dari bahan bakar nuklir atau limbah nuklir dari pembakaran bahan bakar nuklir.",
    },
    {
      no: "o",
      text: "Setiap tindakan yang disengaja atau dilakukan secara sengaja oleh Tertanggung, baik dalam kondisi sadar atau tidak sadar, cedera yang dilakukan oleh diri sendiri, kesepakatan atau perjanjian bunuh diri atau setiap upaya apa pun di dalamnya, yang memprovokasi pembunuhan atau serangan.",
    },
    {
      no: "p",
      text: "Tertanggung bertindak sebagai seorang petugas penegak hukum, personel medis darurat atau dinas pemadam kebakaran, personel pertahanan sipil atau personel militer suatu negara atau otoritas internasional mana pun, baik secara penuh waktu atau sebagai sukarelawan.",
    },
    {
      no: "q",
      text: "Tertanggung terlibat dalam penerbangan, kecuali sebagai penumpang komersil pada, naik ke dan turun dari pesawat bersayap tetap yang disediakan dan dioperasikan oleh maskapai penerbangan regular terjadwal atau perusahaan carter swasta tak terjadwal yang memiliki izin sah untuk menyediakan transportasi regular untuk penumpang komersil, termasuk helikopter yang dioperasikan hanya antara bandara komersial yang sudah ada dan/atau landasan helikopter yang berlisensi.",
    },
    {
      no: "r",
      text: "Tindakan yang melanggar hukum (atau kelalaian) oleh Tertanggung atau para pelaksana, administrator, ahli waris yang sah atau perwakilan pribadi Tertanggung.",
    },
    {
      no: "s",
      text: "Kerugian yang ditimbulkan secara langsung atau tidak langsung dari tindakan yang dilakukan oleh otoritas pemerintah termasuk pengambilalihan, penyitaan, perusakan, dan pembatasan.",
    },
    {
      no: "t",
      text: "Kelalaian Tertanggung untuk melakukan check-in sesuai dengan rencana perjalanan yang diberikan kepada Tertanggung.",
    },
    {
      no: "u",
      text: "Pemogokan atau aksi industrial yang telah terjadi pada saat tanggal Tertanggung mengajukan permohonan pertanggungan.",
    },
    {
      no: "v",
      text: "Keterlambatan kedatangan Tertanggung di bandar udara setelah check-in atau boarding time (kecuali apabila keterlambatan kedatangan tersebut dikarenakan pemogokan atau aksi industrial).",
    },
    {
      no: "w",
      text: "Kegagalan layanan angkutan publik yang timbul karena pemogokan atau aksi industrial yang dimulai atau diumumkan sebelum perjalanan dimulai.",
    },
    {
      no: "x",
      text: "Setiap keterlambatan yang telah diberitahukan kepada Tertanggung dua puluh empat (24) jam sebelum keberangkatan awal yang dijadwalkan yang dinyatakan dalam tiket atau rencana perjalanan Tertanggung.",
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
      <b>Proteksi Perjalanan - Malacca</b>
      <p>Ketentuan Umum Proteksi Perjalanan</p>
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

export default MalaccaTripProtection;
