import { useState, useEffect } from "react";
import { BarangInventaris, KategoriBarang, KondisiBarang } from "@/types/inventory";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const kategoriOptions: KategoriBarang[] = ["Komputer", "Monitor", "Keyboard", "Mouse", "Printer", "Scanner", "Jaringan", "Lainnya"];
const kondisiOptions: KondisiBarang[] = ["Baik", "Rusak Ringan", "Rusak Berat"];

interface InventoryFormProps {
  open: boolean;
  onClose: () => void;
  onSave: (item: Omit<BarangInventaris, "id"> & { id?: string }) => void;
  editItem?: BarangInventaris | null;
}

const emptyForm = {
  kodeBarang: "", namaBarang: "", kategori: "Komputer" as KategoriBarang, merek: "",
  spesifikasi: "", kondisi: "Baik" as KondisiBarang, lokasi: "", tanggalMasuk: new Date().toISOString().split("T")[0],
  jumlah: 1, keterangan: "",
};

const InventoryForm = ({ open, onClose, onSave, editItem }: InventoryFormProps) => {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editItem) {
      setForm({ ...editItem });
    } else {
      setForm(emptyForm);
    }
  }, [editItem, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(editItem ? { ...form, id: editItem.id } : form);
    onClose();
  };

  const set = (key: string, value: string | number) => setForm((f) => ({ ...f, [key]: value }));

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editItem ? "Edit Barang" : "Tambah Barang Baru"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Kode Barang</Label>
              <Input required value={form.kodeBarang} onChange={(e) => set("kodeBarang", e.target.value)} placeholder="PC-001" />
            </div>
            <div className="space-y-2">
              <Label>Nama Barang</Label>
              <Input required value={form.namaBarang} onChange={(e) => set("namaBarang", e.target.value)} placeholder="PC Desktop Lab 1" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Kategori</Label>
              <Select value={form.kategori} onValueChange={(v) => set("kategori", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {kategoriOptions.map((k) => <SelectItem key={k} value={k}>{k}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Kondisi</Label>
              <Select value={form.kondisi} onValueChange={(v) => set("kondisi", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {kondisiOptions.map((k) => <SelectItem key={k} value={k}>{k}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Merek</Label>
            <Input required value={form.merek} onChange={(e) => set("merek", e.target.value)} placeholder="Dell OptiPlex 7090" />
          </div>
          <div className="space-y-2">
            <Label>Spesifikasi</Label>
            <Input value={form.spesifikasi} onChange={(e) => set("spesifikasi", e.target.value)} placeholder="i7-11700, 16GB RAM, 512GB SSD" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Lokasi</Label>
              <Input required value={form.lokasi} onChange={(e) => set("lokasi", e.target.value)} placeholder="Lab 1" />
            </div>
            <div className="space-y-2">
              <Label>Tanggal Masuk</Label>
              <Input type="date" required value={form.tanggalMasuk} onChange={(e) => set("tanggalMasuk", e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Jumlah</Label>
              <Input type="number" min={1} required value={form.jumlah} onChange={(e) => set("jumlah", parseInt(e.target.value) || 1)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Keterangan</Label>
            <Textarea value={form.keterangan} onChange={(e) => set("keterangan", e.target.value)} placeholder="Catatan tambahan..." />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={onClose}>Batal</Button>
            <Button type="submit">{editItem ? "Simpan Perubahan" : "Tambah Barang"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default InventoryForm;
