// hitung total belanja
function totalbelanja(hargabarang, jumlahbarang, ongkir) {
    return hargabarang * jumlahbarang + ongkir
}

let total = totalbelanja(10000, 4, 2000)
console.log(total)

// hitung luas persegi panjang
const luaspersegipanjang = (panjang, lebar) => {
    return panjang * lebar;
}

let luas = luaspersegipanjang(10, 4)
console.log(luas)