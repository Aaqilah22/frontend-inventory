import { KondisiBarang } from "@/types/inventory";
import { Badge } from "@/components/ui/badge";

const kondisiStyles: Record<KondisiBarang, string> = {
  "Baik": "bg-success/10 text-success border-success/20",
  "Rusak Ringan": "bg-warning/10 text-warning border-warning/20",
  "Rusak Berat": "bg-destructive/10 text-destructive border-destructive/20",
};

const KondisiBadge = ({ kondisi }: { kondisi: KondisiBarang }) => (
  <Badge variant="outline" className={kondisiStyles[kondisi]}>
    {kondisi}
  </Badge>
);

export default KondisiBadge;
