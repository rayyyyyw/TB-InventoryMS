export type InventoryStatus = "ok" | "low" | "out";

export type InventoryRow = {
  sku: string;
  name: string;
  category: string;
  location: string;
  onHand: number;
  reorderAt: number;
  status: InventoryStatus;
};

export const sampleInventory: InventoryRow[] = [
  {
    sku: "SKU-1042",
    name: "Industrial shelving unit 48in",
    category: "Storage",
    location: "Warehouse A · A-12",
    onHand: 48,
    reorderAt: 20,
    status: "ok",
  },
  {
    sku: "SKU-2201",
    name: "Thermal label rolls 4x6",
    category: "Supplies",
    location: "Warehouse B · S-03",
    onHand: 14,
    reorderAt: 24,
    status: "low",
  },
  {
    sku: "SKU-0891",
    name: "Pallet jack hydraulic 5500lb",
    category: "Equipment",
    location: "Warehouse A · EQ-01",
    onHand: 3,
    reorderAt: 2,
    status: "ok",
  },
  {
    sku: "SKU-3310",
    name: "Corrugated boxes medium (bundle)",
    category: "Packaging",
    location: "Warehouse B · P-22",
    onHand: 0,
    reorderAt: 50,
    status: "out",
  },
  {
    sku: "SKU-1503",
    name: "Barcode scanner wireless",
    category: "Electronics",
    location: "Office · IT",
    onHand: 22,
    reorderAt: 5,
    status: "ok",
  },
  {
    sku: "SKU-0777",
    name: "Safety vests hi-vis (pack 10)",
    category: "Safety",
    location: "Warehouse A · S-08",
    onHand: 8,
    reorderAt: 15,
    status: "low",
  },
];
