// ✏️ TÜM KİŞİSEL İÇERİK BURADAN DÜZENLENİR.
// Fotoğraf: dosyayı public/photos/ içine koy, buraya 'photos/dosya.jpg' yaz. Boşsa yer tutucu görünür.
export const config = {girl:'Ecrin', me:'Fahreddin', password:'02.02'}

export type Item = {id:string; date:string; title:string; text:string; photo?:string; lat?:number; lng?:number; address?:string; sky?:boolean}

export const story: Item[] = [
 {id:'s1',date:'2 Şubat',title:'İlk tanışma',text:'İkimizde o kadar heyecanlıydık ki',photo:'photos/Ecrin44.jpg'},
 {id:'s2',date:'6 Şubat',title:'İlk fotoğrafımız',text:'Yüzlerce fotoğrafın ilki',photo:'photos/Ecrin43.jpg'},
 {id:'s3',date:'21 Şubat',title:'İlk buluşmamız',text:'Le Petit Rêve Praline kafedeydi',photo:'photos/Ecrin27.jpg'},
 {id:'s4',date:'15 Mart',title:'İlk sevgili olduğumuz gün',text:'15 Mart, çok heyecanlıydım ve sevgilin olabilir miyim demiştim. O günki gökyüzünü görmek için alttaki yazıya tıkla :)',photo:'photos/Ecrin33.jpg',sky:true},
 {id:'s5',date:'17 Mart',title:'Vapurdaki o gün',text:'O günün bana hissettirdiği anı hiç bir yerde daha yaşayamadım',photo:'photos/Ecrin24.jpg'},
]

// 📍 Harita için lat/lng ekle (Google Haritalar'da yere sağ tık → koordinatları kopyala). Yoksa "konum eklenecek" görünür.
export const places: Item[] = [
 {id:'p1',date:'25 Eylül',title:'Galata Kulesi',text:'Staj çıkışıma gelip ingilizce dersine girmemiştin. Tavuk pilav yemiştik(yiyememiştik) gizlice galata kulesine gitmiştik her yeri gezmiştik, en sevdiğim günlerden biriydi',photo:'photos/Ecrin23.jpg',address:'Osmanbey'},
 {id:'p2',date:'',title:'En Sevdiğimiz Sinemalarımız',text:'Sinema gurmeleri olarak kesinlikle en güzelleri Obsession, Oddssey ve Spidermandi',photo:'photos/Ecrin46.jpg',address:'Taksim Sinema'},
 {id:'p3',date:'19 Mayıs',title:'Okuldaki Vals',text:'O kadar fazla çalışma yapmıştık ki, en küçük yanlış hareket yaparım diye çok korkuyordum',photo:'photos/Ecrin28.jpg',address:'Okul'},
 {id:'p4',date:'5 Mart',title:'Benim Doğum Günüm',text:'Daha yeni konuşmaya başlamamıza rağmen o kadar fazla hediye yapmıştın ki hepsine hala ayrı ayrı bakıyorum (Ve evet o fotoğraftaki hediye hala sen kokuyor)',photo:'photos/Ecrin45.jpg',address:'Duatepe'},
]

// 📷 GALERİ: her satır bir fotoğraf. Sıra = sitedeki sıra.
// file: public/photos içindeki dosya adı, date: fotoğrafın altındaki tarih, note: büyütünce çıkan not
// Fotoğrafı sitede istemiyorsan satırı sil. Sırayı değiştirmek için satırı yukarı aşağı taşı.
export const gallery=[
 {file:'Ecrin1.jpg',  date:'', note:'Penguşumm'},
 {file:'Ecrin2.jpg',  date:'', note:'Verdiğin günden beridir odamdaa'},
 {file:'Ecrin3.jpg',  date:'', note:'İftara davet edildiğim günn'},
 {file:'Ecrin4.jpg',  date:'', note:'Hastane çiçeğii'},
 {file:'Ecrin7.jpg',  date:'', note:'İlk buluimamızdaki çiçek'},
 {file:'Ecrin8.jpg',  date:'', note:'Fizik tedavime beraber gittiğimiz gün'},
 {file:'Ecrin9.jpg',  date:'', note:'Buda çok iyi fotoğraff'},
 {file:'Ecrin10.jpg', date:'', note:'Çiçeğim çiçeğiyle gülüyorr'},
 {file:'Ecrin11.jpg', date:'', note:'Tam Pinterestlik fotoğraf'},
 {file:'Ecrin12.jpg', date:'', note:'Mutlu aile tablosu gibi'},
 {file:'Ecrin13.jpg', date:'', note:'Dondurmamı yiyemezsin'},
 {file:'Ecrin14.jpg', date:'', note:'Vaaoovv'},
 {file:'Ecrin15.jpg', date:'', note:'Marsmellow tatlı yanak'},
 {file:'Ecrin16.jpg', date:'', note:'Vapur günü'},
 {file:'Ecrin17.jpg', date:'', note:'Tipe bakk'},
 {file:'Ecrin18.jpg', date:'', note:'Tam 90lar havası veriyor'},
 {file:'Ecrin19.jpg', date:'', note:'Hastaneye geldiğim o gün :)'},
 {file:'Ecrin20.jpg', date:'', note:'Kent ormanıı'},
 {file:'Ecrin21.jpg', date:'', note:'Gene vapur günü :)'},
 {file:'Ecrin24.jpg', date:'', note:'Çok havalıyız'},
 {file:'Ecrin25.jpg', date:'', note:'Ouyyy'},
 {file:'Ecrin26.jpg', date:'', note:'Bakışlarını yediğim'},
 {file:'Ecrin28.jpg', date:'', note:'Sen yorulma ben çıkarırımm'},
 {file:'Ecrin29.jpg', date:'', note:'Sana yaptığım en beğendiğim hediye'},
 {file:'Ecrin30.jpg', date:'', note:'Buda çok sevdiğim fotoğraf'},
 {file:'Ecrin31.jpg', date:'', note:'Tipini yediğimm'},
 {file:'Ecrin32.jpg', date:'', note:'Valsden donraki o dürümcü'},
 {file:'Ecrin33.jpg', date:'', note:'Sana açıldığım gün'},
 {file:'Ecrin34.jpg', date:'', note:'Şaşıran sevgilimm'},
 {file:'Ecrin35.jpg', date:'', note:'Konser günü(Çok kalabalıktı)'},
 {file:'Ecrin36.jpg', date:'', note:'Her zaman uyu bebeğim'},
 {file:'Ecrin37.jpg', date:'', note:'Kükreyen canavarımm'},
 {file:'Ecrin38.jpg', date:'', note:'Favori günlerimden biriydi'},
 {file:'Ecrin39.jpg', date:'', note:'En sevdiğim fotoğraflardan'},
 {file:'Ecrin40.jpg', date:'', note:'İlk buluşmamız'},
 {file:'Ecrin41.jpg', date:'', note:'Babanla(kayınpederimle) tanıştığım gün'},
].map((g,i)=>({id:'g'+i,src:'photos/'+g.file,date:g.date,note:g.note}))

// ✉️ MEKTUPLAR — metni düzenle (paragraflar \n ile ayrılır)
export const letters=[
 {id:'l1',title:'Sana neden değer veriyorum',text:'Sana değer veriyorum çünkü diğer insanların aksine senin yanında rol yapmama gerek yok ve istediğim gibi davranabiliyorum. Bana o gözlerinle baktığında bile anlaşıldığımı hissediyorum işte bu his benim için tarif edilemez bir şey, bu yüzden sana değer veriyorum ve her zaman vereceğim'},
 {id:'l2',title:'Belki sana hiç söylemedim',text:'Belki hiç söylemedim ama her gün günümü gün yapan sensin, sensiz hayatım nasıl ilerlerdi bilmiyorum ve bilmekte istemiyorum. Sen her zaman benim gözümde en değerlisi olacaksın. Ses tonundan tut kirpiklerine kadar sana söylemediğim her detayına bayılıyorum. İşte bu yüzden benim iyikimsin'},
 {id:'l3',title:'Karar vermek istediğinde aç',text:'Her insan hayatının her döneminde bazı kararlar verir. Bunlar bazen önemli, bazen önemsiz. Bazıları herkese söylenebilen şeyler, bazıları ise seni içten içe yiyen şeylerdir. Bir karar vermek istediğinde hem kalbini hemde aklını dinle, Karar vermeni zorlaştıracak bir şey ise, beraber düşürünüz. Eğer bana anlatamayacak kadar özel ise her zaman aklından ilk geçeni yap ve şunuda unutma ne olursa olsun her zaman sana yardım etmek istiyorum. Konu farketmeksizin'},
 {id:'l4',title:'Gelecekteki bize',unlock:'2032-02-02',text:'Bunu buraya yazacak kadar aptal değilim :)'},
 {id:'l8',title:'Gülmek istediğinde aç',text:'Gül kim? Tanımam, tanıyamam zaten (bence gayet komikti ya)'},
]

// 💌 100 NEDEN — ilk satırlardaki metinleri değiştir; yazmadıkların yer tutucu kalır.
const mine:string[]=['Buraya 1. nedenini yaz.','Buraya 2. nedenini yaz.','Buraya 3. nedenini yaz.']
export const reasons=Array.from({length:100},(_,i)=>mine[i]||`Neden ${i+1}: buraya sadece sana ait kişisel bir neden yaz.`)
export const surprises:Record<number,string>={10:'10 kart! Sürpriz mesajını buraya yaz.',25:'25 kart! Sürpriz mesajını buraya yaz.',50:'Yarısına geldin! Sürpriz mesajını buraya yaz.',75:'75 kart! Sürpriz mesajını buraya yaz.'}
export const finalReason={title:'100. neden',text:'Final mesajını buraya yaz. Bu, listenin en özel kartı.'}

// 🌍 KÜÇÜK DÜNYAMIZ
export const world=[
 {title:'Sevdiği şarkılar',items:['Şarkı 1 (ekle)','Şarkı 2 (ekle)']},
 {title:'Sevdiği renkler',items:['Renk 1 (ekle)','Renk 2 (ekle)']},
 {title:'Onu mutlu eden şeyler',items:['Şey 1 (ekle)','Şey 2 (ekle)']},
 {title:'Güzel anlarımız',items:['Anı 1 (ekle)','Anı 2 (ekle)']},
 {title:'Sadece bizim şakalarımız',items:['Şaka 1 (ekle)','Şaka 2 (ekle)']},
 {title:'Sevdiğim küçük ayrıntılar',items:['Ayrıntı 1 (ekle)','Ayrıntı 2 (ekle)']},
]

// 🎮 QUIZ — answer = doğru seçeneğin sırası (0'dan başlar). Örnek sorular, kendi cevaplarınla değiştir.
export const quiz=[
 {q:'Konuşmaya başladığımız ay hangisi?',options:['Ocak','Şubat','Mart','Nisan'],answer:1,ok:'Evet, her şey 2 Şubat\'ta başladı.'},
 {q:'Sevgili olduğumuz tarih hangisi?',options:['15 Mart','2 Şubat','29 Aralık','1 Ocak'],answer:0,ok:'15 Mart!!'},
 {q:'Soru 3 Lokko Lokko?',options:['Lokkolamak','Nihlemek','Nihh Nihhh','Askiletta'],answer:0,ok:'Doğru Lokkoluyoruz!!'},
]
export const quizResults=['Birlikte daha çok anı biriktirelim. Sonuç mesajını buraya yaz.','Fena değil. Sonuç mesajını buraya yaz.','Beni çok iyi tanıyorsun. Sonuç mesajını buraya yaz.']

// 🌠 GELECEĞİMİZ
export const future=[
 {title:'Gitmek istediğimiz yerler',items:[{t:'Yer 1',d:'Lorem ipsum dolor sit amet.'},{t:'Yer 2',d:'Lorem ipsum dolor sit amet.'}]},
 {title:'Birlikte yapmak istediklerimiz',items:[{t:'Aktivite 1',d:'Lorem ipsum dolor sit amet.'},{t:'Aktivite 2',d:'Lorem ipsum dolor sit amet.'}]},
 {title:'Hatırlamak istediğimiz anlar',items:[{t:'An 1',d:'Lorem ipsum dolor sit amet.'},{t:'An 2',d:'Lorem ipsum dolor sit amet.'}]},
]
export const futureNote='Bölüm sonu kişisel mesajını buraya yaz. Lorem ipsum dolor sit amet.'

// 🎂 29 ARALIK MEKTUBU — paragrafları düzenle
export const birthday={title:'İyi ki doğdun, aşkım.',paragraphs:[
 'İyiki hayatımın bir parçasısın ve bu özel günü benimle paylaşıyorsun. Bunun tarifi açıklanamaz ve o günün güzel geçmesi için elimden geldiği kadarıyla yapabildiğim kadar bir sürü hediye ve bu websiteyi tasarlamaya çalıştım umarım sevmişsindir tekrardan doğum günün kutlu olsun sevgliim seni seviyorum.']}

// ⏳ SAYAÇ — ⚠️ YILLARI KENDİNE GÖRE DÜZELT (YYYY-AA-GG)
export const counter={talkStart:'2026-02-02',loveStart:'2026-03-15',birthday:{month:12,day:29}}
// 🤫 Ana sayfada "Sevgiyle, ..." imzasına tıklayınca çıkan gizli not
export const secretNote='Nihh Nihh.'

// 🌌 YILDIZ HARİTASI (hikâyedeki 15 Mart kartında açılır)
// ⚠️ Yılı, saati ve şehrin koordinatlarını kendine göre düzelt. Şimdiki lat/lng örnek (İstanbul), tz = UTC farkı (Türkiye: 3).
export const sky={date:'2026-03-15',dateLabel:'15 Mart',hour:22,tz:3,lat:41.01,lng:28.98,place:'Şehir adını yaz'}

// 🎁 HEDİYELERİN HİKÂYESİ — her hediye bir blog yazısı gibi açılır. sections: başlık (h) + metin (p, paragraflar \n ile ayrılır)
const sec=[{h:'Fikir nasıl doğdu?',p:'Lorem ipsum dolor sit amet, consectetur adipiscing elit.\nBuraya hikâyeni yaz.'},{h:'Nasıl yaptım?',p:'Lorem ipsum dolor sit amet, adımları buraya yaz.\nHangi malzemeler, hangi araçlar, kaç saat sürdü?'},{h:'En zorlandığım an',p:'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'}]
export const gifts=[
 {id:'h1',title:'Bu web sitesi',tag:'Dijital',date:'29 Aralık',cover:'',intro:'Lorem ipsum dolor sit amet, kısa bir giriş yaz.',sections:sec,note:'Sana notunu buraya yaz.'},
 {id:'h2',title:'Hediye 2 başlığı',tag:'El yapımı',date:'29 Aralık',cover:'',intro:'Lorem ipsum dolor sit amet, kısa bir giriş yaz.',sections:sec,note:'Sana notunu buraya yaz.'},
 {id:'h3',title:'Hediye 3 başlığı',tag:'Sürpriz',date:'29 Aralık',cover:'',intro:'Lorem ipsum dolor sit amet, kısa bir giriş yaz.',sections:sec,note:'Sana notunu buraya yaz.'},
]

// 🃏 ANI EŞLEŞTİRME — her giriş iki kart olur. photo boşsa label yazısı görünür
export const memory=[1,2,3,4,5,6].map(n=>({label:'Anı '+n,photo:'',text:`Anı ${n} için küçük notunu yaz.`}))

// 🎂 Pasta: mum sayısı
export const cake={candles:5}

// 💬 "Bana bir şey söylemek ister misin?" butonu. Boşsa buton görünmez.
// whatsapp: ülke koduyla, + olmadan (örn. 905xxxxxxxxx). Dikkat: site herkese açık olduğundan numara kaynakta görünür.
export const contact={whatsapp:'',email:''}
