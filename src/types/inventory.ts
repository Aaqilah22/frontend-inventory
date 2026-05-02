export type KondisiBarang = "Baik" | "Rusak Ringan" | "Rusak Berat";
export type KategoriBarang = "Komputer" | "Monitor" | "Keyboard" | "Mouse" | "Printer" | "Scanner" | "Jaringan" | "Lainnya";

export interface BarangInventaris {
  id: string;
  kodeBarang: string;
  namaBarang: string;
  kategori: KategoriBarang;
  merek: string;
  spesifikasi: string;
  kondisi: KondisiBarang;
  lokasi: string;
  tanggalMasuk: string;
  jumlah: number;
  keterangan: string;
}
