let nasigoreng = 25000;
let miegoreng = 22000;
let capcay = 32000;

let total = nasigoreng + miegoreng + capcay; 
let diskon = total * 10 / 100; 
let hargaSetelahDiskon = total - diskon; 
let pembayaran = 100000; 
let kembalian = pembayaran - hargaSetelahDiskon; 

console.log("Harga Nasi Goreng: Rp " + nasigoreng);
console.log("Harga Mie Goreng: Rp " + miegoreng);
console.log("Harga Capcay: Rp " + capcay);
console.log("Total harga makanan: Rp " + total);
console.log("Diskon 10%");
console.log("Harga setelah diskon: Rp " + hargaSetelahDiskon);
console.log("Pembayaran: Rp " + pembayaran);
console.log("Kembalian: Rp " + kembalian);