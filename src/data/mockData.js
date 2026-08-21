// ===============================================
// Centralized Mock Data — Brick Manufacturing ERP
// ===============================================

export const COMPANY = {
  name: 'Sonar Bangla Brick Industries',
  address: 'Bhairab Road, Ashuganj, Brahmanbaria, Bangladesh',
  phone: '+880 1711-223344',
  email: 'info@sonarbanglabrick.com',
  logoInitials: 'SB',
  invoicePrefix: 'INV',
  invoiceNextNumber: 1042,
  invoiceFooter: 'Thank you for your business. Goods once sold will not be returned.',
  currency: '৳',
  financialYear: 'July 2025 - June 2026',
};

export const BRICK_TYPES = ['1st Class Brick', '2nd Class Brick', '3rd Class Brick', 'Special Brick'];

export const KILNS = [
  {
    id: 'K-01',
    name: 'Kiln-01',
    location: 'Zone A - North Yard',
    capacity: 45000,
    status: 'Running',
    currentBatch: 'B-2026-118',
    production: 38500,
    coalUsed: 24.5,
    totalProductionLifetime: 4285000,
    goodBricks: 4120000,
    damagedBricks: 165000,
    productionCost: 21500000,
    maintenanceStatus: 'Good',
    lastMaintenance: '2026-06-02',
  },
  {
    id: 'K-02',
    name: 'Kiln-02',
    location: 'Zone A - South Yard',
    capacity: 40000,
    status: 'Active',
    currentBatch: 'B-2026-119',
    production: 31200,
    coalUsed: 20.1,
    totalProductionLifetime: 3810000,
    goodBricks: 3652000,
    damagedBricks: 158000,
    productionCost: 19100000,
    maintenanceStatus: 'Good',
    lastMaintenance: '2026-05-20',
  },
  {
    id: 'K-03',
    name: 'Kiln-03',
    location: 'Zone B - East Yard',
    capacity: 50000,
    status: 'Maintenance',
    currentBatch: '-',
    production: 0,
    coalUsed: 0,
    totalProductionLifetime: 3120000,
    goodBricks: 2965000,
    damagedBricks: 155000,
    productionCost: 15800000,
    maintenanceStatus: 'Under Repair',
    lastMaintenance: '2026-08-15',
  },
];

export const KILN_BATCH_HISTORY = [
  { batch: 'B-2026-118', kiln: 'Kiln-01', date: '2026-08-19', produced: 38500, good: 36850, damaged: 1650, coal: 24.5 },
  { batch: 'B-2026-117', kiln: 'Kiln-01', date: '2026-08-12', produced: 41200, good: 39600, damaged: 1600, coal: 26.0 },
  { batch: 'B-2026-116', kiln: 'Kiln-01', date: '2026-08-05', produced: 39800, good: 38100, damaged: 1700, coal: 25.2 },
  { batch: 'B-2026-119', kiln: 'Kiln-02', date: '2026-08-19', produced: 31200, good: 29900, damaged: 1300, coal: 20.1 },
  { batch: 'B-2026-115', kiln: 'Kiln-02', date: '2026-08-10', produced: 36000, good: 34500, damaged: 1500, coal: 23.4 },
  { batch: 'B-2026-110', kiln: 'Kiln-03', date: '2026-07-28', produced: 42000, good: 40100, damaged: 1900, coal: 27.6 },
];

export const PRODUCTION_HISTORY = [
  { id: 'P-1042', date: '2026-08-20', batch: 'B-2026-118', kiln: 'Kiln-01', brickType: '1st Class Brick', produced: 38500, good: 36850, damaged: 1650, coalUsed: 24.5, cost: 1925000, status: 'Completed' },
  { id: 'P-1041', date: '2026-08-19', batch: 'B-2026-119', kiln: 'Kiln-02', brickType: '2nd Class Brick', produced: 31200, good: 29900, damaged: 1300, coalUsed: 20.1, cost: 1560000, status: 'Completed' },
  { id: 'P-1040', date: '2026-08-18', batch: 'B-2026-117', kiln: 'Kiln-01', brickType: '1st Class Brick', produced: 41200, good: 39600, damaged: 1600, coalUsed: 26.0, cost: 2060000, status: 'Completed' },
  { id: 'P-1039', date: '2026-08-17', batch: 'B-2026-116', kiln: 'Kiln-03', brickType: '3rd Class Brick', produced: 39800, good: 38100, damaged: 1700, coalUsed: 25.2, cost: 1990000, status: 'Completed' },
  { id: 'P-1038', date: '2026-08-16', batch: 'B-2026-115', kiln: 'Kiln-02', brickType: 'Special Brick', produced: 36000, good: 34500, damaged: 1500, coalUsed: 23.4, cost: 1800000, status: 'Completed' },
  { id: 'P-1037', date: '2026-08-15', batch: 'B-2026-114', kiln: 'Kiln-01', brickType: '1st Class Brick', produced: 40100, good: 38300, damaged: 1800, coalUsed: 25.8, cost: 2005000, status: 'Completed' },
  { id: 'P-1036', date: '2026-08-14', batch: 'B-2026-113', kiln: 'Kiln-03', brickType: '2nd Class Brick', produced: 42000, good: 40100, damaged: 1900, coalUsed: 27.6, cost: 2100000, status: 'Completed' },
  { id: 'P-1035', date: '2026-08-13', batch: 'B-2026-112', kiln: 'Kiln-02', brickType: '1st Class Brick', produced: 33500, good: 32100, damaged: 1400, coalUsed: 21.7, cost: 1675000, status: 'Completed' },
];

export const PRODUCTION_TREND_7D = [
  { day: 'Mon', produced: 34500, good: 33000, damaged: 1500 },
  { day: 'Tue', produced: 37200, good: 35600, damaged: 1600 },
  { day: 'Wed', produced: 39800, good: 38100, damaged: 1700 },
  { day: 'Thu', produced: 36100, good: 34700, damaged: 1400 },
  { day: 'Fri', produced: 41200, good: 39600, damaged: 1600 },
  { day: 'Sat', produced: 31200, good: 29900, damaged: 1300 },
  { day: 'Sun', produced: 38500, good: 36850, damaged: 1650 },
];

export const CUSTOMERS = [
  { id: 'C-001', name: 'Rahim Traders', phone: '01711-556677', business: 'Building Materials Trading', address: 'Bhairab Bazar, Kishoreganj', totalPurchase: 3850000, totalPaid: 3200000, totalDue: 650000, status: 'Active' },
  { id: 'C-002', name: 'Karim Construction', phone: '01812-334455', business: 'Construction Company', address: 'Motijheel, Dhaka', totalPurchase: 5620000, totalPaid: 5620000, totalDue: 0, status: 'Active' },
  { id: 'C-003', name: 'M/S ABC Builders', phone: '01913-778899', business: 'Real Estate Developer', address: 'Gulshan, Dhaka', totalPurchase: 8900000, totalPaid: 8100000, totalDue: 800000, status: 'Active' },
  { id: 'C-004', name: 'Dhaka Brick Suppliers', phone: '01614-990011', business: 'Wholesale Brick Distributor', address: 'Jatrabari, Dhaka', totalPurchase: 4200000, totalPaid: 3600000, totalDue: 600000, status: 'Active' },
  { id: 'C-005', name: 'Shah Bricks', phone: '01515-223300', business: 'Retail Brick Supplier', address: 'Narsingdi Sadar', totalPurchase: 2100000, totalPaid: 1750000, totalDue: 350000, status: 'Active' },
  { id: 'C-006', name: 'Bismillah Enterprise', phone: '01722-441122', business: 'Civil Contractor', address: 'Comilla Sadar', totalPurchase: 1650000, totalPaid: 1200000, totalDue: 450000, status: 'Active' },
  { id: 'C-007', name: 'Green City Developers', phone: '01919-882211', business: 'Housing Project', address: 'Uttara, Dhaka', totalPurchase: 6300000, totalPaid: 5800000, totalDue: 500000, status: 'Active' },
  { id: 'C-008', name: 'Noor Traders', phone: '01611-556600', business: 'Building Materials Trading', address: 'Ashuganj, Brahmanbaria', totalPurchase: 980000, totalPaid: 980000, totalDue: 0, status: 'Inactive' },
];

export const SUPPLIERS = [
  { id: 'S-001', name: 'Bangla Coal Supply Co.', phone: '01711-990099', category: 'Coal', address: 'Chattogram Port Area', totalPurchase: 6200000, totalPaid: 5400000, totalDue: 800000, status: 'Active' },
  { id: 'S-002', name: 'Meghna Clay & Raw Materials', phone: '01812-880088', category: 'Raw Materials', address: 'Bhairab, Kishoreganj', totalPurchase: 3450000, totalPaid: 3450000, totalDue: 0, status: 'Active' },
  { id: 'S-003', name: 'Star Spare Parts Ltd.', phone: '01913-770077', category: 'Spare Parts', address: 'Tejgaon, Dhaka', totalPurchase: 890000, totalPaid: 740000, totalDue: 150000, status: 'Active' },
  { id: 'S-004', name: 'Padma Fuel Station', phone: '01614-660066', category: 'Fuel', address: 'Ashuganj Highway', totalPurchase: 1120000, totalPaid: 970000, totalDue: 150000, status: 'Active' },
  { id: 'S-005', name: 'Jamuna Coal & Trading', phone: '01515-550055', category: 'Coal', address: 'Sarishabari, Jamalpur', totalPurchase: 2780000, totalPaid: 2280000, totalDue: 500000, status: 'Active' },
];

export const SALES_HISTORY = [
  { id: 'SL-2201', invoice: 'INV-1041', customer: 'Rahim Traders', date: '2026-08-20', brickType: '1st Class Brick', quantity: 20000, unitPrice: 12.5, subtotal: 250000, discount: 5000, transport: 8000, total: 253000, paid: 200000, due: 53000, status: 'Partial', paymentMethod: 'Bank Transfer' },
  { id: 'SL-2200', invoice: 'INV-1040', customer: 'Karim Construction', date: '2026-08-19', brickType: '1st Class Brick', quantity: 35000, unitPrice: 12.5, subtotal: 437500, discount: 7500, transport: 12000, total: 442000, paid: 442000, due: 0, status: 'Paid', paymentMethod: 'Cash' },
  { id: 'SL-2199', invoice: 'INV-1039', customer: 'M/S ABC Builders', date: '2026-08-18', brickType: 'Special Brick', quantity: 50000, unitPrice: 14.0, subtotal: 700000, discount: 10000, transport: 18000, total: 708000, paid: 500000, due: 208000, status: 'Partial', paymentMethod: 'bKash' },
  { id: 'SL-2198', invoice: 'INV-1038', customer: 'Dhaka Brick Suppliers', date: '2026-08-17', brickType: '2nd Class Brick', quantity: 28000, unitPrice: 10.5, subtotal: 294000, discount: 4000, transport: 9500, total: 299500, paid: 0, due: 299500, status: 'Due', paymentMethod: '-' },
  { id: 'SL-2197', invoice: 'INV-1037', customer: 'Shah Bricks', date: '2026-08-16', brickType: '1st Class Brick', quantity: 15000, unitPrice: 12.5, subtotal: 187500, discount: 2500, transport: 6000, total: 191000, paid: 191000, due: 0, status: 'Paid', paymentMethod: 'Cash' },
  { id: 'SL-2196', invoice: 'INV-1036', customer: 'Bismillah Enterprise', date: '2026-08-15', brickType: '3rd Class Brick', quantity: 22000, unitPrice: 9.0, subtotal: 198000, discount: 3000, transport: 7000, total: 202000, paid: 100000, due: 102000, status: 'Partial', paymentMethod: 'Bank Transfer' },
  { id: 'SL-2195', invoice: 'INV-1035', customer: 'Green City Developers', date: '2026-08-14', brickType: 'Special Brick', quantity: 40000, unitPrice: 14.0, subtotal: 560000, discount: 8000, transport: 15000, total: 567000, paid: 567000, due: 0, status: 'Paid', paymentMethod: 'Bank Transfer' },
  { id: 'SL-2194', invoice: 'INV-1034', customer: 'Noor Traders', date: '2026-08-13', brickType: '1st Class Brick', quantity: 12000, unitPrice: 12.5, subtotal: 150000, discount: 0, transport: 5000, total: 155000, paid: 155000, due: 0, status: 'Paid', paymentMethod: 'Cash' },
  { id: 'SL-2193', invoice: 'INV-1033', customer: 'Karim Construction', date: '2026-08-12', brickType: '1st Class Brick', quantity: 18000, unitPrice: 12.5, subtotal: 225000, discount: 3000, transport: 7500, total: 229500, paid: 229500, due: 0, status: 'Paid', paymentMethod: 'bKash' },
  { id: 'SL-2192', invoice: 'INV-1032', customer: 'M/S ABC Builders', date: '2026-08-10', brickType: '2nd Class Brick', quantity: 26000, unitPrice: 10.5, subtotal: 273000, discount: 4000, transport: 9000, total: 278000, paid: 0, due: 278000, status: 'Cancelled', paymentMethod: '-' },
];

export const MONTHLY_SALES = [
  { month: 'Mar', sales: 1820000, expense: 980000 },
  { month: 'Apr', sales: 2050000, expense: 1120000 },
  { month: 'May', sales: 1960000, expense: 1050000 },
  { month: 'Jun', sales: 2280000, expense: 1230000 },
  { month: 'Jul', sales: 2410000, expense: 1310000 },
  { month: 'Aug', sales: 2450000, expense: 1425000 },
];

export const PROFIT_TREND = [
  { month: 'Mar', profit: 620000 },
  { month: 'Apr', profit: 710000 },
  { month: 'May', profit: 690000 },
  { month: 'Jun', profit: 815000 },
  { month: 'Jul', profit: 860000 },
  { month: 'Aug', profit: 785000 },
];

export const PURCHASE_HISTORY = [
  { id: 'PU-501', invoice: 'PINV-3021', supplier: 'Bangla Coal Supply Co.', date: '2026-08-19', category: 'Coal', product: 'Coal (Indonesian)', quantity: 25, unit: 'Ton', unitPrice: 18500, total: 462500, transport: 12000, paid: 300000, due: 174500, status: 'Partial', paymentMethod: 'Bank Transfer' },
  { id: 'PU-500', invoice: 'PINV-3020', supplier: 'Meghna Clay & Raw Materials', date: '2026-08-18', category: 'Raw Materials', product: 'Clay Soil', quantity: 800, unit: 'Ton', unitPrice: 450, total: 360000, transport: 15000, paid: 375000, due: 0, status: 'Paid', paymentMethod: 'Cash' },
  { id: 'PU-499', invoice: 'PINV-3019', supplier: 'Star Spare Parts Ltd.', date: '2026-08-15', category: 'Spare Parts', product: 'Kiln Conveyor Belt', quantity: 2, unit: 'Pcs', unitPrice: 45000, total: 90000, transport: 2000, paid: 92000, due: 0, status: 'Paid', paymentMethod: 'Cash' },
  { id: 'PU-498', invoice: 'PINV-3018', supplier: 'Padma Fuel Station', date: '2026-08-14', category: 'Fuel', product: 'Diesel', quantity: 500, unit: 'Litre', unitPrice: 120, total: 60000, transport: 0, paid: 60000, due: 0, status: 'Paid', paymentMethod: 'Cash' },
  { id: 'PU-497', invoice: 'PINV-3017', supplier: 'Jamuna Coal & Trading', date: '2026-08-11', category: 'Coal', product: 'Coal (Local)', quantity: 18, unit: 'Ton', unitPrice: 16800, total: 302400, transport: 9000, paid: 200000, due: 111400, status: 'Partial', paymentMethod: 'bKash' },
  { id: 'PU-496', invoice: 'PINV-3016', supplier: 'Meghna Clay & Raw Materials', date: '2026-08-08', category: 'Raw Materials', product: 'Sand', quantity: 400, unit: 'Ton', unitPrice: 320, total: 128000, transport: 6000, paid: 134000, due: 0, status: 'Paid', paymentMethod: 'Cash' },
  { id: 'PU-495', invoice: 'PINV-3015', supplier: 'Star Spare Parts Ltd.', date: '2026-08-05', category: 'Spare Parts', product: 'Motor Bearings', quantity: 6, unit: 'Pcs', unitPrice: 3500, total: 21000, transport: 500, paid: 15000, due: 6500, status: 'Partial', paymentMethod: 'Cash' },
];

export const VEHICLES = [
  { id: 'V-01', number: 'Dhaka-Metro-Ta-11-2233', type: 'Truck (10 Wheel)', driver: 'Md. Abdul Hakim', capacity: '20,000 Bricks', ownership: 'Company Owned', status: 'Active' },
  { id: 'V-02', number: 'Dhaka-Metro-Ta-11-4455', type: 'Truck (6 Wheel)', driver: 'Md. Jamal Uddin', capacity: '12,000 Bricks', ownership: 'Company Owned', status: 'Active' },
  { id: 'V-03', number: 'Comilla-Ta-22-7788', type: 'Truck (10 Wheel)', driver: 'Md. Selim Reza', capacity: '20,000 Bricks', ownership: 'Rented', status: 'On Trip' },
  { id: 'V-04', number: 'Dhaka-Metro-Ta-33-9911', type: 'Mini Truck', driver: 'Md. Yasin Ali', capacity: '6,000 Bricks', ownership: 'Company Owned', status: 'Maintenance' },
  { id: 'V-05', number: 'Brahmanbaria-Ta-14-6677', type: 'Truck (8 Wheel)', driver: 'Md. Ripon Mia', capacity: '16,000 Bricks', ownership: 'Rented', status: 'Active' },
];

export const DRIVERS = [
  { id: 'D-01', name: 'Md. Abdul Hakim', phone: '01711-112233', license: 'DHK-0234567', vehicle: 'Dhaka-Metro-Ta-11-2233', status: 'Active' },
  { id: 'D-02', name: 'Md. Jamal Uddin', phone: '01812-223344', license: 'DHK-0198765', vehicle: 'Dhaka-Metro-Ta-11-4455', status: 'Active' },
  { id: 'D-03', name: 'Md. Selim Reza', phone: '01913-334455', license: 'CTG-0345678', vehicle: 'Comilla-Ta-22-7788', status: 'On Trip' },
  { id: 'D-04', name: 'Md. Yasin Ali', phone: '01614-445566', license: 'DHK-0456789', vehicle: 'Dhaka-Metro-Ta-33-9911', status: 'Off Duty' },
  { id: 'D-05', name: 'Md. Ripon Mia', phone: '01515-556677', license: 'BRB-0123456', vehicle: 'Brahmanbaria-Ta-14-6677', status: 'Active' },
];

export const TRIPS = [
  { id: 'T-901', date: '2026-08-20', vehicle: 'Dhaka-Metro-Ta-11-2233', driver: 'Md. Abdul Hakim', from: 'Factory - Ashuganj', to: 'Motijheel, Dhaka', customer: 'Karim Construction', quantity: 20000, fuelCost: 8500, driverCost: 1500, transportCost: 12000, status: 'Completed' },
  { id: 'T-902', date: '2026-08-20', vehicle: 'Comilla-Ta-22-7788', driver: 'Md. Selim Reza', from: 'Factory - Ashuganj', to: 'Gulshan, Dhaka', customer: 'M/S ABC Builders', quantity: 25000, fuelCost: 9800, driverCost: 1800, transportCost: 14500, status: 'In Transit' },
  { id: 'T-903', date: '2026-08-19', vehicle: 'Dhaka-Metro-Ta-11-4455', driver: 'Md. Jamal Uddin', from: 'Factory - Ashuganj', to: 'Jatrabari, Dhaka', customer: 'Dhaka Brick Suppliers', quantity: 12000, fuelCost: 6200, driverCost: 1200, transportCost: 9500, status: 'Completed' },
  { id: 'T-904', date: '2026-08-19', vehicle: 'Brahmanbaria-Ta-14-6677', driver: 'Md. Ripon Mia', from: 'Factory - Ashuganj', to: 'Narsingdi Sadar', customer: 'Shah Bricks', quantity: 15000, fuelCost: 5000, driverCost: 1000, transportCost: 6000, status: 'Completed' },
  { id: 'T-905', date: '2026-08-18', vehicle: 'Dhaka-Metro-Ta-11-2233', driver: 'Md. Abdul Hakim', from: 'Factory - Ashuganj', to: 'Uttara, Dhaka', customer: 'Green City Developers', quantity: 22000, fuelCost: 9200, driverCost: 1700, transportCost: 15000, status: 'Completed' },
  { id: 'T-906', date: '2026-08-17', vehicle: 'Dhaka-Metro-Ta-33-9911', driver: 'Md. Yasin Ali', from: 'Factory - Ashuganj', to: 'Comilla Sadar', customer: 'Bismillah Enterprise', quantity: 8000, fuelCost: 3200, driverCost: 800, transportCost: 7000, status: 'Completed' },
];

export const INVENTORY_ITEMS = [
  { id: 'INV-1', item: '1st Class Brick', category: 'Finished Bricks', opening: 180000, purchased: 0, produced: 119800, used: 0, sold: 85000, damaged: 4500, current: 210300, unit: 'Pcs', reorderLevel: 100000, status: 'In Stock' },
  { id: 'INV-2', item: '2nd Class Brick', category: 'Finished Bricks', opening: 95000, purchased: 0, produced: 73200, used: 0, sold: 54000, damaged: 3200, current: 111000, unit: 'Pcs', reorderLevel: 80000, status: 'In Stock' },
  { id: 'INV-3', item: '3rd Class Brick', category: 'Finished Bricks', opening: 60000, purchased: 0, produced: 61800, used: 0, sold: 22000, damaged: 3600, current: 96200, unit: 'Pcs', reorderLevel: 60000, status: 'In Stock' },
  { id: 'INV-4', item: 'Special Brick', category: 'Finished Bricks', opening: 40000, purchased: 0, produced: 36000, used: 0, sold: 90000, damaged: 1500, current: 8500, unit: 'Pcs', reorderLevel: 20000, status: 'Low Stock' },
  { id: 'INV-5', item: 'Coal (Indonesian)', category: 'Coal', opening: 32, purchased: 25, produced: 0, used: 24.5, sold: 0, damaged: 0, current: 32.5, unit: 'Ton', reorderLevel: 20, status: 'In Stock' },
  { id: 'INV-6', item: 'Coal (Local)', category: 'Coal', opening: 10, purchased: 18, used: 20.1, produced: 0, sold: 0, damaged: 0, current: 7.9, unit: 'Ton', reorderLevel: 10, status: 'Low Stock' },
  { id: 'INV-7', item: 'Clay Soil', category: 'Raw Materials', opening: 1200, purchased: 800, produced: 0, used: 1450, sold: 0, damaged: 0, current: 550, unit: 'Ton', reorderLevel: 500, status: 'In Stock' },
  { id: 'INV-8', item: 'Sand', category: 'Raw Materials', opening: 600, purchased: 400, produced: 0, used: 780, sold: 0, damaged: 0, current: 220, unit: 'Ton', reorderLevel: 250, status: 'Low Stock' },
  { id: 'INV-9', item: 'Kiln Conveyor Belt', category: 'Spare Parts', opening: 3, purchased: 2, produced: 0, used: 1, sold: 0, damaged: 0, current: 4, unit: 'Pcs', reorderLevel: 2, status: 'In Stock' },
  { id: 'INV-10', item: 'Motor Bearings', category: 'Spare Parts', opening: 10, purchased: 6, produced: 0, used: 8, sold: 0, damaged: 0, current: 8, unit: 'Pcs', reorderLevel: 5, status: 'In Stock' },
];

export const STOCK_MOVEMENTS = [
  { id: 'SM-301', date: '2026-08-20', item: '1st Class Brick', type: 'Production', quantity: 36850, reference: 'B-2026-118', balance: 210300 },
  { id: 'SM-300', date: '2026-08-20', item: '1st Class Brick', type: 'Sale', quantity: -20000, reference: 'INV-1041', balance: 173450 },
  { id: 'SM-299', date: '2026-08-19', item: 'Coal (Indonesian)', type: 'Purchase', quantity: 25, reference: 'PINV-3021', balance: 32.5 },
  { id: 'SM-298', date: '2026-08-19', item: '2nd Class Brick', type: 'Production', quantity: 29900, reference: 'B-2026-119', balance: 111000 },
  { id: 'SM-297', date: '2026-08-18', item: 'Clay Soil', type: 'Purchase', quantity: 800, reference: 'PINV-3020', balance: 1550 },
  { id: 'SM-296', date: '2026-08-18', item: 'Special Brick', type: 'Sale', quantity: -50000, reference: 'INV-1039', balance: 8500 },
  { id: 'SM-295', date: '2026-08-17', item: '3rd Class Brick', type: 'Damage', quantity: -1700, reference: 'B-2026-116', balance: 96200 },
  { id: 'SM-294', date: '2026-08-16', item: 'Coal (Local)', type: 'Usage', quantity: -20.1, reference: 'B-2026-119', balance: 7.9 },
  { id: 'SM-293', date: '2026-08-15', item: '1st Class Brick', type: 'Adjustment', quantity: -500, reference: 'ADJ-088', balance: 173450 },
];

export const EXPENSES = [
  { id: 'EX-701', date: '2026-08-20', category: 'Coal', description: 'Coal purchase - Bangla Coal Supply Co.', amount: 462500, paymentMethod: 'Bank Transfer', paidBy: 'Office Account' },
  { id: 'EX-700', date: '2026-08-19', category: 'Transport', description: 'Trip transport cost - Karim Construction delivery', amount: 12000, paymentMethod: 'Cash', paidBy: 'Petty Cash' },
  { id: 'EX-699', date: '2026-08-19', category: 'Labour', description: 'Kiln-02 labour payment - weekly', amount: 85000, paymentMethod: 'Cash', paidBy: 'Petty Cash' },
  { id: 'EX-698', date: '2026-08-18', category: 'Salary', description: 'Staff salary - August (partial)', amount: 320000, paymentMethod: 'Bank Transfer', paidBy: 'Office Account' },
  { id: 'EX-697', date: '2026-08-17', category: 'Electricity', description: 'Factory electricity bill - July', amount: 68000, paymentMethod: 'Bank Transfer', paidBy: 'Office Account' },
  { id: 'EX-696', date: '2026-08-16', category: 'Maintenance', description: 'Kiln-03 repair - brick lining replacement', amount: 145000, paymentMethod: 'Cash', paidBy: 'Office Account' },
  { id: 'EX-695', date: '2026-08-15', category: 'Fuel', description: 'Diesel purchase - Padma Fuel Station', amount: 60000, paymentMethod: 'Cash', paidBy: 'Petty Cash' },
  { id: 'EX-694', date: '2026-08-14', category: 'Office', description: 'Office supplies & stationery', amount: 8500, paymentMethod: 'Cash', paidBy: 'Petty Cash' },
  { id: 'EX-693', date: '2026-08-13', category: 'Other', description: 'Local union & permit fees', amount: 15000, paymentMethod: 'Cash', paidBy: 'Office Account' },
];

export const INCOME_RECORDS = [
  { id: 'IN-501', date: '2026-08-20', source: 'Brick Sales', description: 'Sale INV-1041 - Rahim Traders', amount: 200000 },
  { id: 'IN-500', date: '2026-08-19', source: 'Customer Payment', description: 'Due payment - Karim Construction', amount: 442000 },
  { id: 'IN-499', date: '2026-08-18', source: 'Brick Sales', description: 'Sale INV-1039 - M/S ABC Builders', amount: 500000 },
  { id: 'IN-498', date: '2026-08-16', source: 'Brick Sales', description: 'Sale INV-1037 - Shah Bricks', amount: 191000 },
  { id: 'IN-497', date: '2026-08-15', source: 'Other Income', description: 'Scrap material sale', amount: 12000 },
  { id: 'IN-496', date: '2026-08-14', source: 'Brick Sales', description: 'Sale INV-1035 - Green City Developers', amount: 567000 },
];

export const PAYMENTS = [
  { id: 'PM-401', date: '2026-08-20', party: 'Rahim Traders', type: 'Received', amount: 200000, paymentMethod: 'Bank Transfer', reference: 'INV-1041' },
  { id: 'PM-400', date: '2026-08-19', party: 'Bangla Coal Supply Co.', type: 'Paid', amount: 300000, paymentMethod: 'Bank Transfer', reference: 'PINV-3021' },
  { id: 'PM-399', date: '2026-08-19', party: 'Karim Construction', type: 'Received', amount: 442000, paymentMethod: 'Cash', reference: 'INV-1040' },
  { id: 'PM-398', date: '2026-08-17', party: 'Jamuna Coal & Trading', type: 'Paid', amount: 200000, paymentMethod: 'bKash', reference: 'PINV-3017' },
  { id: 'PM-397', date: '2026-08-16', party: 'M/S ABC Builders', type: 'Received', amount: 500000, paymentMethod: 'bKash', reference: 'INV-1039' },
  { id: 'PM-396', date: '2026-08-14', party: 'Star Spare Parts Ltd.', type: 'Paid', amount: 15000, paymentMethod: 'Cash', reference: 'PINV-3015' },
];

export const RECENT_ACTIVITIES = [
  { id: 1, text: 'Rahim Traders purchased 20,000 bricks', time: '2 hours ago', type: 'sale' },
  { id: 2, text: 'Production added to Kiln-01 (38,500 bricks)', time: '4 hours ago', type: 'production' },
  { id: 3, text: '25 tons coal purchased from Bangla Coal Supply Co.', time: '6 hours ago', type: 'purchase' },
  { id: 4, text: 'Customer payment received from Karim Construction (৳4,42,000)', time: '8 hours ago', type: 'payment' },
  { id: 5, text: 'Transport trip completed to Motijheel, Dhaka', time: '10 hours ago', type: 'transport' },
  { id: 6, text: 'Expense of ৳68,000 added for electricity bill', time: '1 day ago', type: 'expense' },
];

export const STOCK_ALERTS = [
  { id: 1, text: 'Special Brick stock low (8,500 pcs remaining)', level: 'critical' },
  { id: 2, text: 'Coal (Local) stock low (7.9 tons remaining)', level: 'warning' },
  { id: 3, text: 'Sand stock low (220 tons remaining)', level: 'warning' },
];

export const KILN_PRODUCTION_CHART = KILNS.map((k) => ({ name: k.name, production: k.production || Math.round(k.totalProductionLifetime / 100) }));

export const USERS = [
  { id: 'U-01', name: 'Md. Nazrul Islam', email: 'nazrul@sonarbanglabrick.com', role: 'Admin', status: 'Active', lastLogin: '2026-08-20 09:20' },
  { id: 'U-02', name: 'Farida Yasmin', email: 'farida@sonarbanglabrick.com', role: 'Accountant', status: 'Active', lastLogin: '2026-08-20 08:45' },
  { id: 'U-03', name: 'Habibur Rahman', email: 'habib@sonarbanglabrick.com', role: 'Manager', status: 'Active', lastLogin: '2026-08-19 17:10' },
  { id: 'U-04', name: 'Shafiqul Alam', email: 'shafiq@sonarbanglabrick.com', role: 'Production Staff', status: 'Active', lastLogin: '2026-08-20 07:30' },
  { id: 'U-05', name: 'Mizanur Rahman', email: 'mizan@sonarbanglabrick.com', role: 'Store Staff', status: 'Active', lastLogin: '2026-08-19 15:00' },
  { id: 'U-06', name: 'Rafiqul Islam', email: 'rafiq@sonarbanglabrick.com', role: 'Transport Staff', status: 'Inactive', lastLogin: '2026-08-10 11:20' },
];

export const ROLES = [
  {
    id: 'R-01',
    name: 'Admin',
    description: 'Full access to all modules and settings',
    modules: ['Dashboard', 'Production', 'Kilns', 'Inventory', 'Sales', 'Customers', 'Purchases', 'Suppliers', 'Transport', 'Finance', 'Profit & Loss', 'Reports', 'Users & Roles', 'Settings'],
    permissions: { view: true, create: true, edit: true, delete: true, export: true, approve: true },
  },
  {
    id: 'R-02',
    name: 'Manager',
    description: 'Production, Sales, Inventory, Transport & Reports',
    modules: ['Production', 'Sales', 'Inventory', 'Transport', 'Reports'],
    permissions: { view: true, create: true, edit: true, delete: false, export: true, approve: true },
  },
  {
    id: 'R-03',
    name: 'Accountant',
    description: 'Finance, Expenses, Payments, Ledger & Profit/Loss',
    modules: ['Finance', 'Expenses', 'Payments', 'Ledger', 'Profit & Loss'],
    permissions: { view: true, create: true, edit: true, delete: false, export: true, approve: false },
  },
  {
    id: 'R-04',
    name: 'Production Staff',
    description: 'Production, Kiln & Coal Usage',
    modules: ['Production', 'Kiln', 'Coal Usage'],
    permissions: { view: true, create: true, edit: true, delete: false, export: false, approve: false },
  },
  {
    id: 'R-05',
    name: 'Store Staff',
    description: 'Inventory, Purchase',
    modules: ['Inventory', 'Purchase'],
    permissions: { view: true, create: true, edit: true, delete: false, export: false, approve: false },
  },
  {
    id: 'R-06',
    name: 'Transport Staff',
    description: 'Vehicles, Trips, Fuel',
    modules: ['Vehicles', 'Trips', 'Fuel'],
    permissions: { view: true, create: true, edit: false, delete: false, export: false, approve: false },
  },
];

export const DASHBOARD_STATS = {
  totalProduction: 125000,
  totalSales: 2450000,
  totalPurchase: 1280000,
  totalExpense: 425000,
  currentStock: 485000,
  receivable: 840000,
  payable: 520000,
  netProfit: 785000,
};
