import { f, taxonomy } from 'spacepress';
import { store, product, productCategory, productTag, order, type StoreInformation } from 'spacepress/commerce';
export const shop = store({currency:'EUR', country:'PL', payments:['cod'], shipping:[{name:'PL', countries:['PL'], methods:[{type:'flatRate', title:'Courier', cost:'15.00'}]}]});
export const products = product({sync:'content/products/*.md', fields:{brand:f.text().max(60).optional().ui({label:'Brand'}), hours:f.integer().optional()}});
export const categories = productCategory({sync:'content/categories/*.md'});
export const tags = productTag();
export const orders = order();
export const topics = taxonomy({}, {sync:'content/topics/*.md'});
const termUid: string = topics.$inferSelect.uid;
const productRow: typeof products.$inferSelect = null!;
const price: string | null = productRow.price;
const orderRow: typeof orders.$inferSelect = null!;
const lineTotal: string = orderRow.lines[0].total;
const address: string = orderRow.billing.city;
const paidAt: string | null = orderRow.paidAt;
const transactionUrl: string | null = orderRow.transactionUrl;
const info: StoreInformation = null!;
const gateways: string[] = info.payments.map(p => p.id);
const lowStock: number | undefined = info.stock?.low;
const sold: number = productRow.totalSales;
// @ts-expect-error The sender is only returned to store managers.
const sender: string = info.email.fromAddress;
const brand: string | null = productRow.brand;
// @ts-expect-error Product fields are optional metadata.
product({fields:{brand:f.text()}});
void [brand, termUid, price, lineTotal, address, paidAt, transactionUrl, gateways, sender, lowStock, sold];
// @ts-expect-error Exact decimal money is a string.
store({currency:'EUR',country:'PL',shipping:[{name:'PL',countries:['PL'],methods:[{type:'flatRate',title:'Courier',cost:15}]}]});
// @ts-expect-error V1 access defaults cannot be overridden.
product({access:{read:'anyone'}});
// @ts-expect-error Orders are read-only.
order({api:{create:true}});
// @ts-expect-error No order insert shape exists.
const input: typeof orders.$inferInsert = {status:'pending'};
void input;
