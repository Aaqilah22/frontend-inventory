import { useState, useMemo } from "react";
import { Monitor, Package, CheckCircle, AlertTriangle, XCircle, Plus, Search } from "lucide-react";
import * as XLSX from "xlsx";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import StatCard from "@/components/inventory/StatCard";
import InventoryTable from "@/components/inventory/InventoryTable";
import InventoryForm from "@/components/inventory/InventoryForm";
import { BarangInventaris, KategoriBarang } from "@/types/inventory";
import { initialInventory } from "@/data/inventoryData";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const [inventory, setInventory] = useState<BarangInventaris[]>(initialInventory);
  const [search, setSearch] = useState("");
  const [filterKategori, setFilterKategori] = useState<string>("all");
  const [filterKondisi, setFilterKondisi] = useState<string>("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editItem, setEditItem] = useState<BarangInventaris | null>(null);

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLogin");
    toast.success("Logout berhasil");
    navigate("/login");
  };

  const stats = useMemo(() => {
    const totalUnit = inventory.reduce((s, i) => s + i.jumlah, 0);
    const baik = inventory.filter((i) => i.kondisi === "Baik").reduce((s, i) => s + i.jumlah, 0);
    const rusakRingan = inventory.filter((i) => i.kondisi === "Rusak Ringan").reduce((s, i) => s + i.jumlah, 0);
    const rusakBerat = inventory.filter((i) => i.kondisi === "Rusak Berat").reduce((s, i) => s + i.jumlah, 0);
    return { totalUnit, baik, rusakRingan, rusakBerat };
  }, [inventory]);

  const filtered = useMemo(() => {
    return inventory.filter((item) => {
      const matchSearch = search === "" || 
        item.namaBarang.toLowerCase().includes(search.toLowerCase()) ||
        item.kodeBarang.toLowerCase().includes(search.toLowerCase()) ||
        item.merek.toLowerCase().includes(search.toLowerCase());
      const matchKategori = filterKategori === "all" || item.kategori === filterKategori;
      const matchKondisi = filterKondisi === "all" || item.kondisi === filterKondisi;
      return matchSearch && matchKategori && matchKondisi;
    });
  }, [inventory, search, filterKategori, filterKondisi]);

  const handleSave = (item: Omit<BarangInventaris, "id"> & { id?: string }) => {
    if (item.id) {
      setInventory((prev) => prev.map((i) => (i.id === item.id ? { ...i, ...item } as BarangInventaris : i)));
      toast.success("Barang berhasil diperbarui");
    } else {
      const newItem: BarangInventaris = { ...item, id: Date.now().toString() } as BarangInventaris;
      setInventory((prev) => [...prev, newItem]);
      toast.success("Barang berhasil ditambahkan");
    }
  };

  const handleDelete = (id: string) => {
    setInventory((prev) => prev.filter((i) => i.id !== id));
    toast.success("Barang berhasil dihapus");
  };

  const handleEdit = (item: BarangInventaris) => {
    setEditItem(item);
    setFormOpen(true);
  };
  const handleExport = () => {
  const exportData = filtered.map((item) => ({
    "Kode Barang": item.kodeBarang,
    "Nama Barang": item.namaBarang,
    "Kategori": item.kategori,
    "Merek": item.merek,
    "Spesifikasi": item.spesifikasi,
    "Kondisi": item.kondisi,
    "Lokasi": item.lokasi,
    "Tanggal Masuk": item.tanggalMasuk,
    "Jumlah": item.jumlah,
    "Keterangan": item.keterangan,
  }));
  const ws = XLSX.utils.json_to_sheet(exportData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Inventaris");
  XLSX.writeFile(wb, `Laporan_Inventaris_${new Date().toISOString().split("T")[0]}.xlsx`);
  toast.success("Laporan berhasil diunduh");
};

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-primary p-2">
              <Monitor className="h-6 w-6 text-primary-foreground" />
            </div>

            <div>
              <h1 className="text-xl font-bold">Inventaris Lab Komputer</h1>
              <p className="text-sm text-muted-foreground">
                Sistem Informasi Pengelolaan Barang
              </p>
            </div>
          </div>

          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Unit" value={stats.totalUnit} icon={Package} />
          <StatCard title="Kondisi Baik" value={stats.baik} icon={CheckCircle} variant="success" />
          <StatCard title="Rusak Ringan" value={stats.rusakRingan} icon={AlertTriangle} variant="warning" />
          <StatCard title="Rusak Berat" value={stats.rusakBerat} icon={XCircle} variant="destructive" />
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex flex-wrap gap-3 flex-1">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Cari barang..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
            </div>
            <Select value={filterKategori} onValueChange={setFilterKategori}>
              <SelectTrigger className="w-[150px]"><SelectValue placeholder="Kategori" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Kategori</SelectItem>
                {(["Komputer", "Monitor", "Keyboard", "Mouse", "Printer", "Scanner", "Jaringan", "Lainnya"] as KategoriBarang[]).map((k) => (
                  <SelectItem key={k} value={k}>{k}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterKondisi} onValueChange={setFilterKondisi}>
              <SelectTrigger className="w-[150px]"><SelectValue placeholder="Kondisi" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Kondisi</SelectItem>
                <SelectItem value="Baik">Baik</SelectItem>
                <SelectItem value="Rusak Ringan">Rusak Ringan</SelectItem>
                <SelectItem value="Rusak Berat">Rusak Berat</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Button variant="outline" onClick={handleExport} className="gap-2">
            <Download className="h-4 w-4" /> Export Excel
          </Button>
          <Button onClick={() => { setEditItem(null); setFormOpen(true); }} className="gap-2">
            <Plus className="h-4 w-4" /> Tambah Barang
          </Button>
        </div>

        {/* Table */}
        <InventoryTable data={filtered} onEdit={handleEdit} onDelete={handleDelete} />
        <p className="text-sm text-muted-foreground text-center">
          Menampilkan {filtered.length} dari {inventory.length} barang
        </p>
      </main>

      <InventoryForm open={formOpen} onClose={() => setFormOpen(false)} onSave={handleSave} editItem={editItem} />
    </div>
  );
};

export default Index;
