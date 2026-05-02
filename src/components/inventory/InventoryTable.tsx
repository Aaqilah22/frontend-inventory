import { BarangInventaris } from "@/types/inventory";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import KondisiBadge from "./KondisiBadge";

interface InventoryTableProps {
  data: BarangInventaris[];
  onEdit: (item: BarangInventaris) => void;
  onDelete: (id: string) => void;
}

const InventoryTable = ({ data, onEdit, onDelete }: InventoryTableProps) => (
  <div className="glass-card rounded-xl overflow-hidden">
    <Table>
      <TableHeader>
        <TableRow className="bg-muted/50 hover:bg-muted/50">
          <TableHead className="font-semibold">Kode</TableHead>
          <TableHead className="font-semibold">Nama Barang</TableHead>
          <TableHead className="font-semibold">Kategori</TableHead>
          <TableHead className="font-semibold">Merek</TableHead>
          <TableHead className="font-semibold">Kondisi</TableHead>
          <TableHead className="font-semibold">Lokasi</TableHead>
          <TableHead className="font-semibold text-center">Jumlah</TableHead>
          <TableHead className="font-semibold text-center">Aksi</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.length === 0 ? (
          <TableRow>
            <TableCell colSpan={8} className="text-center py-10 text-muted-foreground">
              Tidak ada data inventaris ditemukan.
            </TableCell>
          </TableRow>
        ) : (
          data.map((item) => (
            <TableRow key={item.id} className="hover:bg-accent/30 transition-colors">
              <TableCell className="font-mono text-sm">{item.kodeBarang}</TableCell>
              <TableCell className="font-medium">{item.namaBarang}</TableCell>
              <TableCell>{item.kategori}</TableCell>
              <TableCell className="text-sm">{item.merek}</TableCell>
              <TableCell><KondisiBadge kondisi={item.kondisi} /></TableCell>
              <TableCell className="text-sm">{item.lokasi}</TableCell>
              <TableCell className="text-center">{item.jumlah}</TableCell>
              <TableCell>
                <div className="flex justify-center gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary" onClick={() => onEdit(item)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => onDelete(item.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  </div>
);

export default InventoryTable;
