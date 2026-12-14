/**
 * Menampilkan kalimat pengantar dengan satu bagian ditebalkan.
 *
 * Dipakai agar berkas konten cukup menulis penanda biasa, misalnya:
 *   intro = Dua kegiatan bertanda **Penanggung Jawab** saya pimpin langsung.
 *
 * @param teks  kalimat utuh, boleh berisi penanda **tebal**
 * @param tebal kata yang ingin ditebalkan bila penanda ** tidak ditulis
 */
export default function TeksIntro({
  teks,
  tebal,
}: {
  teks: string;
  tebal?: string;
}) {
  if (!teks) return null;

  // Bila penulis memakai penanda **...**, gunakan itu. Bila tidak, dan ada
  // kata yang perlu ditebalkan, tebalkan kemunculan pertama kata tersebut.
  const pola = /\*\*(.+?)\*\*/;

  if (pola.test(teks)) {
    const bagian = teks.split(/\*\*(.+?)\*\*/g);
    return (
      <>
        {bagian.map((potongan, i) =>
          i % 2 === 1 ? (
            <strong key={i} className="text-foreground">
              {potongan}
            </strong>
          ) : (
            <span key={i}>{potongan}</span>
          )
        )}
      </>
    );
  }

  if (tebal && teks.includes(tebal)) {
    const [awal, ...sisa] = teks.split(tebal);
    const akhir = sisa.join(tebal);
    return (
      <>
        {awal}
        <strong className="text-foreground">{tebal}</strong>
        {akhir}
      </>
    );
  }

  return <>{teks}</>;
}
