export const initialProducts = [
  { id:1, sku:'SKU-00101', barcode:'8901234560101', name:'Lithium-Ion Battery Pack 18V', category:'Electronics', unit:'EACH', onHand:120, reserved:30, threshold:40, bins:[{code:'Z1-A1-R1-S2',qty:80},{code:'Z1-A1-R2-S1',qty:40}] },
  { id:2, sku:'SKU-00102', barcode:'8901234560102', name:'HDMI Cable 2m Premium', category:'Electronics', unit:'EACH', onHand:340, reserved:20, threshold:50, bins:[{code:'Z1-A2-R1-S3',qty:200},{code:'Z1-A2-R2-S1',qty:140}] },
  { id:3, sku:'SKU-00103', barcode:'8901234560103', name:'USB-C Power Adapter 65W', category:'Electronics', unit:'EACH', onHand:18, reserved:5, threshold:30, bins:[{code:'Z1-A3-R1-S1',qty:18}] },
  { id:4, sku:'SKU-00104', barcode:'8901234560104', name:'Corrugated Box 40x30x20cm', category:'Packaging', unit:'BOX', onHand:850, reserved:100, threshold:200, bins:[{code:'Z2-A1-R1-S1',qty:500},{code:'Z2-A1-R2-S1',qty:350}] },
  { id:5, sku:'SKU-00105', barcode:'8901234560105', name:'Bubble Wrap Roll 50m', category:'Packaging', unit:'ROLL', onHand:22, reserved:8, threshold:25, bins:[{code:'Z2-A2-R1-S2',qty:22}] },
  { id:6, sku:'SKU-00106', barcode:'8901234560106', name:'Stretch Film 500mm Black', category:'Packaging', unit:'ROLL', onHand:67, reserved:12, threshold:20, bins:[{code:'Z2-A3-R1-S1',qty:67}] },
  { id:7, sku:'SKU-00107', barcode:'8901234560107', name:'Aluminium Ingot Grade A', category:'Raw Materials', unit:'KG', onHand:1200, reserved:0, threshold:300, bins:[{code:'Z3-A1-R1-S1',qty:700},{code:'Z3-A1-R2-S1',qty:500}] },
  { id:8, sku:'SKU-00108', barcode:'8901234560108', name:'Copper Wire 2.5mm Spool', category:'Raw Materials', unit:'KG', onHand:9, reserved:0, threshold:50, bins:[{code:'Z3-A2-R1-S1',qty:9}] },
  { id:9, sku:'SKU-00109', barcode:'8901234560109', name:'ABS Plastic Granules', category:'Raw Materials', unit:'KG', onHand:430, reserved:50, threshold:100, bins:[{code:'Z3-A3-R1-S1',qty:430}] },
  { id:10, sku:'SKU-00110', barcode:'8901234560110', name:'Isopropyl Alcohol 99% 5L', category:'Chemicals', unit:'LITRE', onHand:0, reserved:0, threshold:20, bins:[] },
  { id:11, sku:'SKU-00111', barcode:'8901234560111', name:'Industrial Grade Lubricant', category:'Chemicals', unit:'LITRE', onHand:150, reserved:10, threshold:50, bins:[{code:'Z4-A1-R1-S1',qty:150}] },
  { id:12, sku:'SKU-00112', barcode:'8901234560112', name:'Safety Goggles', category:'Packaging', unit:'EACH', onHand:45, reserved:0, threshold:30, bins:[{code:'Z2-A1-R3-S2',qty:45}] },
  { id:13, sku:'SKU-00113', barcode:'8901234560113', name:'Steel Nails 2-inch Pack', category:'Raw Materials', unit:'BOX', onHand:300, reserved:50, threshold:100, bins:[{code:'Z3-A2-R2-S1',qty:300}] },
];

export const initialReservations = [
  { id:1, orderRef:'ORD-2026-0041', productId:1, qty:20, status:'PENDING', reservedBy:'Eyyu Feyisa', createdAt:'2026-05-05 08:14' },
  { id:2, orderRef:'ORD-2026-0042', productId:4, qty:60, status:'PENDING', reservedBy:'Anom Abebe', createdAt:'2026-05-05 09:30' },
  { id:3, orderRef:'ORD-2026-0043', productId:2, qty:15, status:'PENDING', reservedBy:'Temesgen Sida', createdAt:'2026-05-05 10:05' },
  { id:4, orderRef:'ORD-2026-0044', productId:9, qty:50, status:'PENDING', reservedBy:'Yabsira Andnet', createdAt:'2026-05-05 11:20' },
  { id:5, orderRef:'ORD-2026-0045', productId:11, qty:10, status:'PENDING', reservedBy:'Merga Shasho', createdAt:'2026-05-06 08:05' },
  { id:6, orderRef:'ORD-2026-0046', productId:13, qty:50, status:'PENDING', reservedBy:'Temesgen Sida', createdAt:'2026-05-06 08:30' },
];

export const initialTransactions = [
  { id:'TXN-00201', type:'RECEIPT', productId:7, qty:200, fromBin:null, toBin:'Z3-A1-R1-S1', user:'Eyyu Feyisa', ts:'2026-05-06 06:10' },
  { id:'TXN-00202', type:'DISPATCH', productId:2, qty:10, fromBin:'Z1-A2-R1-S3', toBin:null, user:'Anom Abebe', ts:'2026-05-06 06:45' },
  { id:'TXN-00203', type:'TRANSFER', productId:4, qty:100, fromBin:'Z2-A1-R1-S1', toBin:'Z2-A1-R2-S1', user:'Temesgen Sida', ts:'2026-05-06 07:00' },
  { id:'TXN-00204', type:'RECEIPT', productId:1, qty:50, fromBin:null, toBin:'Z1-A1-R1-S2', user:'Yabsira Andnet', ts:'2026-05-06 07:30' },
  { id:'TXN-00205', type:'DISPATCH', productId:9, qty:20, fromBin:'Z3-A3-R1-S1', toBin:null, user:'Merga Shasho', ts:'2026-05-06 07:55' },
  { id:'TXN-00206', type:'ADJUSTMENT', productId:8, qty:5, fromBin:'Z3-A2-R1-S1', toBin:'Z3-A2-R1-S1', user:'Eyyu Feyisa', ts:'2026-05-06 08:10' },
  { id:'TXN-00207', type:'RECEIPT', productId:6, qty:30, fromBin:null, toBin:'Z2-A3-R1-S1', user:'Anom Abebe', ts:'2026-05-06 08:30' },
  { id:'TXN-00208', type:'DISPATCH', productId:1, qty:15, fromBin:'Z1-A1-R1-S2', toBin:null, user:'Temesgen Sida', ts:'2026-05-06 08:50' },
  { id:'TXN-00209', type:'TRANSFER', productId:7, qty:50, fromBin:'Z3-A1-R1-S1', toBin:'Z3-A1-R2-S1', user:'Yabsira Andnet', ts:'2026-05-06 09:00' },
  { id:'TXN-00210', type:'RECEIPT', productId:5, qty:10, fromBin:null, toBin:'Z2-A2-R1-S2', user:'Merga Shasho', ts:'2026-05-06 09:15' },
  { id:'TXN-00211', type:'ADJUSTMENT', productId:3, qty:3, fromBin:'Z1-A3-R1-S1', toBin:'Z1-A3-R1-S1', user:'Eyyu Feyisa', ts:'2026-05-06 09:40' },
  { id:'TXN-00212', type:'DISPATCH', productId:4, qty:40, fromBin:'Z2-A1-R2-S1', toBin:null, user:'Anom Abebe', ts:'2026-05-06 09:55' },
  { id:'TXN-00213', type:'RECEIPT', productId:11, qty:150, fromBin:null, toBin:'Z4-A1-R1-S1', user:'Eyyu Feyisa', ts:'2026-05-06 10:05' },
  { id:'TXN-00214', type:'RECEIPT', productId:12, qty:45, fromBin:null, toBin:'Z2-A1-R3-S2', user:'Merga Shasho', ts:'2026-05-06 10:15' },
  { id:'TXN-00215', type:'TRANSFER', productId:13, qty:50, fromBin:'Z3-A2-R2-S1', toBin:'Z3-A2-R2-S2', user:'Yabsira Andnet', ts:'2026-05-06 10:30' },
];

export const initialAuditLogs = [
  { id:'AUD-00501', action:'STOCK_RECEIPT', entity:'stock_balances', entityId:7, oldVal:'qty_on_hand: 1000', newVal:'qty_on_hand: 1200', user:'Eyyu Feyisa', ip:'192.168.1.42', ts:'2026-05-06 06:10' },
  { id:'AUD-00502', action:'STOCK_DISPATCH', entity:'stock_balances', entityId:2, oldVal:'qty_on_hand: 350', newVal:'qty_on_hand: 340', user:'Anom Abebe', ip:'192.168.1.18', ts:'2026-05-06 06:45' },
  { id:'AUD-00503', action:'LOGIN_SUCCESS', entity:'users', entityId:3, oldVal:'—', newVal:'session_opened', user:'Temesgen Sida', ip:'192.168.1.55', ts:'2026-05-06 06:58' },
  { id:'AUD-00504', action:'RESERVATION_CREATED', entity:'reservations', entityId:4, oldVal:'—', newVal:'qty_reserved: 50', user:'Yabsira Andnet', ip:'192.168.1.67', ts:'2026-05-06 07:20' },
  { id:'AUD-00505', action:'STOCK_ADJUSTMENT', entity:'stock_balances', entityId:8, oldVal:'qty_on_hand: 14', newVal:'qty_on_hand: 9', user:'Eyyu Feyisa', ip:'192.168.1.42', ts:'2026-05-06 08:10' },
  { id:'AUD-00506', action:'ROLE_CHANGE', entity:'users', entityId:2, oldVal:'role: Staff', newVal:'role: Manager', user:'Merga Shasho', ip:'192.168.1.10', ts:'2026-05-06 08:25' },
  { id:'AUD-00507', action:'LOGIN_FAILURE', entity:'users', entityId:null, oldVal:'—', newVal:'attempt: eyyu@wms', user:'SYSTEM', ip:'192.168.1.90', ts:'2026-05-06 08:44' },
  { id:'AUD-00508', action:'STOCK_DISPATCH', entity:'stock_balances', entityId:1, oldVal:'qty_on_hand: 135', newVal:'qty_on_hand: 120', user:'Temesgen Sida', ip:'192.168.1.55', ts:'2026-05-06 08:50' },
  { id:'AUD-00509', action:'CYCLE_COUNT_APPROVED', entity:'stock_balances', entityId:9, oldVal:'qty_on_hand: 450', newVal:'qty_on_hand: 430', user:'Merga Shasho', ip:'192.168.1.10', ts:'2026-05-06 09:05' },
  { id:'AUD-00510', action:'RESERVATION_FULFILLED', entity:'reservations', entityId:3, oldVal:'status: PENDING', newVal:'status: FULFILLED', user:'Anom Abebe', ip:'192.168.1.18', ts:'2026-05-06 09:30' },
  { id:'AUD-00511', action:'STOCK_RECEIPT', entity:'stock_balances', entityId:11, oldVal:'qty_on_hand: 0', newVal:'qty_on_hand: 150', user:'Eyyu Feyisa', ip:'192.168.1.42', ts:'2026-05-06 10:05' },
  { id:'AUD-00512', action:'STOCK_RECEIPT', entity:'stock_balances', entityId:12, oldVal:'qty_on_hand: 0', newVal:'qty_on_hand: 45', user:'Merga Shasho', ip:'192.168.1.10', ts:'2026-05-06 10:15' },
];

export const initialCycleBins = [
  { code:'Z1-A1-R1-S2', warehouse:'WH-ADAMA-01', productId:1, systemQty:120, physicalQty:null, status:'pending' },
  { code:'Z2-A1-R1-S1', warehouse:'WH-ADAMA-01', productId:4, systemQty:500, physicalQty:null, status:'pending' },
  { code:'Z3-A2-R1-S1', warehouse:'WH-ADAMA-01', productId:8, systemQty:9, physicalQty:5, status:'variance' },
  { code:'Z1-A3-R1-S1', warehouse:'WH-ADAMA-01', productId:3, systemQty:18, physicalQty:18, status:'match' },
  { code:'Z4-A1-R1-S1', warehouse:'WH-ADAMA-02', productId:11, systemQty:150, physicalQty:null, status:'pending' },
  { code:'Z3-A2-R2-S1', warehouse:'WH-ADAMA-01', productId:13, systemQty:300, physicalQty:285, status:'variance' },
];

export const roles = {
  manager: { name:'Merga Shasho', badge:'Inv. Manager' },
  staff: { name:'Eyyu Feyisa', badge:'Warehouse Staff' },
  auditor: { name:'Temesgen Sida', badge:'Auditor' },
  admin: { name:'Yabsira Andnet', badge:'System Admin' }
};
