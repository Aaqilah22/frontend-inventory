import { BarangInventaris } from "@/types/inventory";

export const initialInventory: BarangInventaris[] = [
  { id: "1", kodeBarang: "PC-001", namaBarang: "PC Desktop Lab 1", kategori: "Komputer", merek: "Dell OptiPlex 7090", spesifikasi: "i7-11700, 16GB RAM, 512GB SSD", kondisi: "Baik", lokasi: "Lab 1 - Meja 1", tanggalMasuk: "2023-01-15", jumlah: 1, keterangan: "" },
  { id: "2", kodeBarang: "PC-002", namaBarang: "PC Desktop Lab 1", kategori: "Komputer", merek: "Dell OptiPlex 7090", spesifikasi: "i7-11700, 16GB RAM, 512GB SSD", kondisi: "Baik", lokasi: "Lab 1 - Meja 2", tanggalMasuk: "2023-01-15", jumlah: 1, keterangan: "" },
  { id: "3", kodeBarang: "PC-003", namaBarang: "PC Desktop Lab 2", kategori: "Komputer", merek: "HP ProDesk 400", spesifikasi: "i5-10400, 8GB RAM, 256GB SSD", kondisi: "Rusak Ringan", lokasi: "Lab 2 - Meja 5", tanggalMasuk: "2022-06-20", jumlah: 1, keterangan: "Fan berisik" },
  { id: "4", kodeBarang: "MN-001", namaBarang: "Monitor LED 24\"", kategori: "Monitor", merek: "LG 24MK430H", spesifikasi: "24 inch, Full HD, IPS", kondisi: "Baik", lokasi: "Lab 1 - Meja 1", tanggalMasuk: "2023-01-15", jumlah: 1, keterangan: "" },
  { id: "5", kodeBarang: "MN-002", namaBarang: "Monitor LED 24\"", kategori: "Monitor", merek: "Samsung S24R350", spesifikasi: "24 inch, Full HD, IPS", kondisi: "Rusak Berat", lokasi: "Gudang", tanggalMasuk: "2021-03-10", jumlah: 1, keterangan: "Layar mati" },
  { id: "6", kodeBarang: "KB-001", namaBarang: "Keyboard USB", kategori: "Keyboard", merek: "Logitech K120", spesifikasi: "USB Wired, Full Size", kondisi: "Baik", lokasi: "Lab 1", tanggalMasuk: "2023-02-01", jumlah: 20, keterangan: "" },
  { id: "7", kodeBarang: "MS-001", namaBarang: "Mouse USB", kategori: "Mouse", merek: "Logitech B100", spesifikasi: "USB Wired, Optical", kondisi: "Baik", lokasi: "Lab 1", tanggalMasuk: "2023-02-01", jumlah: 20, keterangan: "" },
  { id: "8", kodeBarang: "PR-001", namaBarang: "Printer Laser", kategori: "Printer", merek: "HP LaserJet Pro M404dn", spesifikasi: "Mono, Duplex, Network", kondisi: "Baik", lokasi: "Lab 1 - Meja Dosen", tanggalMasuk: "2023-03-15", jumlah: 1, keterangan: "" },
  { id: "9", kodeBarang: "SW-001", namaBarang: "Switch 24 Port", kategori: "Jaringan", merek: "TP-Link TL-SG1024D", spesifikasi: "24 Port Gigabit", kondisi: "Baik", lokasi: "Lab 1 - Rack", tanggalMasuk: "2022-08-10", jumlah: 2, keterangan: "" },
  { id: "10", kodeBarang: "SC-001", namaBarang: "Scanner Flatbed", kategori: "Scanner", merek: "Epson Perfection V39", spesifikasi: "A4, 4800 DPI", kondisi: "Rusak Ringan", lokasi: "Lab 2", tanggalMasuk: "2021-11-20", jumlah: 1, keterangan: "Kadang macet" },
];
