/* Ejecutar: node tests/core.test.cjs desde la raíz del proyecto. */
const vm=require('node:vm'), fs=require('node:fs'), assert=require('node:assert/strict');
const storage=()=>{const m=new Map();return {getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}};
const context=vm.createContext({console,localStorage:storage(),sessionStorage:storage(),document:{body:{dataset:{page:'catalogo'}},querySelector:()=>null},crypto:require('node:crypto').webcrypto});
vm.runInContext(fs.readFileSync('app.js','utf8'),context);
vm.runInContext(`
let d=db(), buyer=d.users[0], vendor=d.users[1], driver=d.users[2];
if(d.products.length!==6) throw Error('Catálogo inicial');
if(hash('Demo1234')!==buyer.password) throw Error('Login demo');
let p=d.products[0], stock=p.stock;
function makeOrder(){p.stock--;let o={id:uid(),seller:vendor.id,customer:buyer.id,items:[{id:p.id,name:p.name,price:p.price,qty:1}],status:'pending'};d.orders.push(o);return o}
let o=makeOrder();orderAction(d,vendor,o,'accept');orderAction(d,vendor,o,'ready');
let blocked=false;try{orderAction(d,driver,o,'claim')}catch(e){blocked=true}if(!blocked)throw Error('Repartidor no asociado');
d.links.push({driver:driver.id,seller:vendor.id,status:'approved'});orderAction(d,vendor,o,'assign',driver.id);orderAction(d,driver,o,'pickup');orderAction(d,driver,o,'deliver');if(o.status!=='delivered'||p.stock!==stock-1)throw Error('Flujo de entrega');
let second=makeOrder();orderAction(d,vendor,second,'reject');if(p.stock!==stock-1||second.status!=='rejected')throw Error('Restaurar stock al rechazar');
let third=makeOrder();orderAction(d,buyer,third,'cancel');if(p.stock!==stock-1||third.status!=='cancelled')throw Error('Restaurar stock al cancelar');
let fourth=makeOrder();orderAction(d,vendor,fourth,'accept');orderAction(d,vendor,fourth,'ready');orderAction(d,driver,fourth,'claim');if(fourth.driver!==driver.id||fourth.status!=='assigned')throw Error('Tomar pedido');
if(db().orders.length!==4)throw Error('Persistencia');
if(esc('<script>')!=='&lt;script&gt;')throw Error('Escape');
console.log('OK: catálogo, acceso demo, restricciones, flujo pedido/reparto, rechazo, cancelación, stock, persistencia.');`,context);
