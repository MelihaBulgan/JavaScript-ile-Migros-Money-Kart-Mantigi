let mesaj =
`
Migros'a hoşgeldiniz.
Money Kartınız varmı?
1-Evet
2-Hayır
`;

const urunler =[
    {
        urunIsmi : "Süt",
        fiyat : 40
    },
    {
        urunIsmi : "Bebek Bezi",
        fiyat : 300
    },
    {
        urunIsmi : "Kuşbaşı",
        fiyat : 400
    }
]

//true veya false
let sonuc = confirm(mesaj);
let odenecekTutar;

if(sonuc){
    //money kartı vardır.
    let isim = prompt("Adınızı Giriniz:");
    let soyisim = prompt("Soyisminizi Giriniz:");

    const musteri = new Musteri(isim,soyisim,sonuc,urunler);
     odenecekTutar = musteri.hesapla();

    alert(
        `Müşteri Bilgileri : ${musteri.isim} ${musteri.soyisim}
        Ödenecek Tutar : ${odenecekTutar}
        `);
        
}else{
    const musteri = new Musteri(null,null,sonuc,urunler);
    odenecekTutar = musteri.hesapla();
    alert(`Ödenecek Tutar: ${odenecekTutar}`)
}