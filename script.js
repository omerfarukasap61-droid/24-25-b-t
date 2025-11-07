// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Bütünleme Sınavı - 100 Soru)
const questions = [
    {
        qNumber: "1",
        question: "I-Pankreas transplantasyonunun en önemli endikasyonu tip 1 DM'dir.\nII- Böbrek yetmezliği olan DM hastalarında pankreas nakli böbrek nakli ile birlikte yapıldığında daha iyi kontrol sağlanır.\nIII- Pankreas nakli en sık izole pankreas nakli şeklinde yapılır. Nadiren uygun hastalarda böbrek ve pankreas nakli beraber yapılır.\nIV-Pankreas tercihen karın içerisine ve daha sık sağ tarafa yerleştirilir.\nV-Tip 2 DM olup İnsülin direnci düşük ve insülin üretimi az olan hastalarda pankreas nakli bir tedavi seçeneği olarak göz önünde bulundurulabilir.\nPankreas transplantasyonu hakkındaki yukarıdaki bilgilerden doğru olanların hepsinin bir arada verildiği seçenek hangisidir?",
        options: [
            "I-II-IV-V",
            "I-II-III-IV-V",
            "I-II-III-IV",
            "I-II-V",
            "I-II-III-V"
        ],
        correctAnswer: "I-II-IV-V"
    },
    {
        qNumber: "2",
        question: "Hangisi laparoskopik ayarlanabilir gastrik bandın komplikasyonlarından değildir?",
        options: [
            "Stapler hattı kaçağı",
            "Prolapsus",
            "Bandın kayması",
            "Port enfeksiyonu",
            "Migrasyon"
        ],
        correctAnswer: "Stapler hattı kaçağı"
    },
    {
        qNumber: "3",
        question: "I-Perikist vücudun kiste karşı gösterdiği reaksiyon sonucu...\nII-E.granulosus'un neden olduğu kistler en sık akciğerde gözükür.\nIII-Kist hidatik çoğu zaman asemptomatiktir.\nIV-Laboratuvarda lökositoz ve eozinofili tablosu hakimdir.\nV- Serolojik testler tanı ve takipte önemlidir. Negatif olması kist hidatik tanısını dışlar.\nKist hidatik ile ilgili yukarıdaki ifadelerden doğru olanların hepsinin bir arada bulunduğu seçenek hangisidir?",
        options: [
            "I-III",
            "I-II-III-IV-V",
            "I-III-IV-V",
            "I-III-IV",
            "I-II-III-V"
        ],
        correctAnswer: "I-III"
    },
    {
        qNumber: "4",
        question: "62 yaşında... erkek hasta... progresif karın ağrısı, bulantı ve kusma... son 48 saatte herhangi bir dışkılama ya da gaz geçişinin olmadığını belirtiyor... 15 yıl önce geçirdiği kolesistektomi dışında cerrahi öyküsü olmadığını söylüyor... en olası tanı nedir?",
        options: [
            "Intestinal obstrüksiyon",
            "Ülseratif kolit",
            "Irritabl barsak sendromu",
            "Akut apandisit",
            "Gastroenterit"
        ],
        correctAnswer: "Intestinal obstrüksiyon"
    },
    {
        qNumber: "5",
        question: "I-Intussusception\nII-Abdominal operasyon\nIII-Peritonit\nIV-Hipopotasemi\nV-Retroperitoneal kanama\nVI-Bezoar\nYukarıdakilerden paralitik ileus sebebi olanların hepsinin doğru belirtildiği şık hangisidir?",
        options: [
            "II-III-IV-V",
            "I-II-III-IV-V-VI",
            "III-IV-V",
            "I-IV-V",
            "I-V-VI"
        ],
        correctAnswer: "II-III-IV-V"
    },
    {
        qNumber: "6",
        question: "Karaciğerin kan akımı ile ilgili aşağıdaki ifadelerden hangisi doğrudur?",
        options: [
            "Portal hipertansiyon durumunda, normalde kapalı olan portokaval anastomozlar aktifleşerek özofagus varis kanamalarına yol açabilir",
            "Karaciğerin kan akımı vücut ağırlığına bağlı olarak değişir ve ortalama 50-150 ml/kg/dakika arasındadır",
            "Karaciğer kan akımının yaklaşık %75'i hepatik arter, geri kalan kısmı ise portal venden gelir",
            "Portal ven; splanik organlar, mide, pankreas, dalak, ince bağırsak ve sağ kolonun kanını drene eder ve valv içerir",
            "Normal portal ven basıncı 10-15 mmHg arasındadır ve portal hipertansiyonda bu değer 5-10 mmHg seviyelerine düşer"
        ],
        correctAnswer: "Portal hipertansiyon durumunda, normalde kapalı olan portokaval anastomozlar aktifleşerek özofagus varis kanamalarına yol açabilir"
    },
    {
        qNumber: "7",
        question: "I-Tek veya multipl olabilir. Çoğunlukla sağ lobda yerleşir\nII-Etken en sık entamoeba histolyticadır.\nIII-Batın içi enfeksiyonlar... immunsupresif alan hastalarda daha sık gözükür\nIV-Tek, 5 cm'den küçük apselerde anatomik karaciğer rezeksiyonu ilk tercih edilen seçenektir.\nPiyojenik karaciğer apseleri ile ilgili yukarıdaki ifadelerden doğru olanların hepsinin yer aldığı seçenek aşağıdakilerden hangisidir?",
        options: [
            "I-III",
            "I",
            "III-IV",
            "I-II-III",
            "I-IV"
        ],
        correctAnswer: "I-III"
    },
    {
        qNumber: "8",
        question: "Anal fissür ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "Çoğunlukla multipl olurlar",
            "Distal anal kanal yassı epitelinin longitudinal olarak çatlamasıdır",
            "Erkek ve kadınlar arasında eşit sıklıkta görülür. Daha çok 20-40 yaş aralığında gözükür.",
            "Daha çok anal kanalın posterior orta hattında gözükür",
            "Patogenezinde sert feçes travması, iskemi ve internal anal sfinkter spazmı etkindir"
        ],
        correctAnswer: "Çoğunlukla multipl olurlar"
    },
    {
        qNumber: "9",
        question: "I-Internal hemoroid... squamoz epitelle örtülü bölgesinden gelişir\nII-Kabızlık, diyare, gebelik, doğum vb... predispozasyon oluşturan faktörlerdendir.\nIII-Hemoroidal hastalıkta kanama parlak kırmızı renkli, genellikle ağrılı...\nIV-Evre 3 hemoroidal hastalıkta hemoroid pakeler sürekli dışarıda ve irreduktabldır.\nV-Hemoroidal hastalıkta tedavinin ana kuralı konstipasyonun... önlenmesidir...\nHemoroidal hastalık ile ilgili... doğru olanların hepsinin bir arada verildiği seçenek hangisidir?",
        options: [
            "II, V",
            "I, II, V",
            "I, II, III, IV, V",
            "II, III, V",
            "II, III, IV, V"
        ],
        correctAnswer: "II, V"
    },
    {
        qNumber: "10",
        question: "Anal apse ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "En sık gözüken anal apse iskiorektal apsedir",
            "Anal apse gelişen hastaların %15-40'ında fistül gelişir",
            "Anal apse acil cerrahi müdahale gerektiren bir durumdur. Apsenin hızlı ve doğru cerrahi teknikle boşaltılması gerekir.",
            "Erkek cinsiyette daha sık gözükür",
            "Anüs çevresinde bulunan salgı bezlerinin enfeksiyonundan kaynaklanır"
        ],
        correctAnswer: "En sık gözüken anal apse iskiorektal apsedir"
    },
    {
        qNumber: "11",
        question: "I- Kolon ve rektum kanserlerinde klinik genellikle nonspesifiktir...\nII-Kolon ve rektum rezeke edildikten sonra... Hartmann prosedürü olarak isimlendirilir.\nIII-Neoadjuvan kemoradyoterapi lokal ileri kolon kanserinde uygulanan başlangıç tedavisidir.\nIV- Sağ kolon kanserlerinde anemi diğer kolorektal kanserlere göre daha sık gözükür\nV-Hartmann prosedüründe kalıcı kolostomi açılır, daha sonra ostomi kapatılma şansı yoktur\nKolorektal kanserler ile ilgili... doğru olanların hepsinin yer aldığı seçenek hangisidir?",
        options: [
            "I-II-IV",
            "I-II-III-IV-V",
            "I-II-III-IV",
            "I-IV-V",
            "II-III-IV"
        ],
        correctAnswer: "I-II-IV"
    },
    {
        qNumber: "12",
        question: "Sol kolon kanseri nedeni ile opere edilerek sol hemikolektomi ve mezokolik eksizyon uygulanan bir hastanın patoloji raporunda tümörün submukozada olduğu... 23 lenf nodunda metastatik lenf nodu bulunmadığı bildiriliyor. Bu hastanın evresi nedir?",
        options: [
            "Evre 1",
            "Evre 2A",
            "Evre 3A",
            "Evre 3B",
            "Evre 2B"
        ],
        correctAnswer: "Evre 1"
    },
    {
        qNumber: "13",
        question: "Kan değerlerinde hipertiroidi saptanan hastada tiroit bezi ve nodüllerin fonksiyonel durumunu belirlemek amacıyla istenen görüntüleme yöntemi hangisidir?",
        options: [
            "Sintigrafi",
            "MR",
            "BT",
            "Usg",
            "Elastografi"
        ],
        correctAnswer: "Sintigrafi"
    },
    {
        qNumber: "14",
        question: "Aşağıdaki ifadelerden doğru olan ifadeyi işaretleyiniz",
        options: [
            "Fizik muayeneye başlamadan önce hastanın anamnezini almak gerekir",
            "Fizik muayeneye başlamadan önce bize yardımcı olması için tüm kan tahlillerini istememiz gerekir",
            "Fizik muayeneye başlamadan önce bize yardımcı olması için Bilgisayarlı Tomografi çektirmek gerekir",
            "Fizik muayeneye başlarken önce palpasyon ile başlanır sonra oskültasyon ve en son inspeksiyon yapılır",
            "Fizik muayeneye başlamadan önce bize yardımcı olması için PET-BT çektirmek gerekir"
        ],
        correctAnswer: "Fizik muayeneye başlamadan önce hastanın anamnezini almak gerekir"
    },
    {
        qNumber: "15",
        question: "Dijital rektal muayene ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "GİS kanaması düşünülen hastada rektal tuşe fizik muayenenin önemli bir parçası değildir",
            "Anal kanalda ele gelen kitle olup olmadığı değerlendirilmelidir",
            "Fekal inkontinans durumlarında anal sfinkterlerdeki kas tonusu değerlendirilmelidir",
            "GİS kanamadan şüphelenilen hastalarda hematokezya ve ya melena olup olmadığı değerlendirilebilir",
            "İşlem öncesi hastaya muayenenin nasıl yapılacağı ve neden yapılacağı konusunda bilgi verilmelidir"
        ],
        correctAnswer: "GİS kanaması düşünülen hastada rektal tuşe fizik muayenenin önemli bir parçası değildir"
    },
    {
        qNumber: "16",
        question: "Aşağıdaki ifadelerden yanlış olanı işaretleyiniz",
        options: [
            "Intrauterin dönemde emriyogenezis esnasında pankreasın dorsal ve ventral kısmının birleşmemesine annuler pankreas denir",
            "Pankreas batın içerisinde retroperitoneal yerleşimli bir organımızdır",
            "Pankreas dokusunun normal anatomik olan bulunması gereken yerin dışında başka bir organ içinde bulunmasına ektopik pankreas denir.",
            "Ektopik pankreas en sık mide, duodenum ve ileumda bulunur",
            "Akut pankreatitin en sık nedeni safra yolu taşları ve alkol kullanımıdır"
        ],
        correctAnswer: "Intrauterin dönemde emriyogenezis esnasında pankreasın dorsal ve ventral kısmının birleşmemesine annuler pankreas denir"
    },
    {
        qNumber: "17",
        question: "Kasık fıtıkları için yanlışı işaretleyiniz?",
        options: [
            "Olguların yüzde 30'u bilateraldir",
            "Erkeklerin %27'sinde, kadınların %3'ünde yaşam boyu kasık fıtığı gelişme riski vardır",
            "Yaşlandıkça kasık fıtığı görülme sıklığı artar",
            "Bir tarafta kasık fıtığı olanların, yüzde 12'sinde sonradan karşı tarafta kasık fıtığı gelişebilir.",
            "Kasık fıtıklarının inkarserasyon ve strangülasyon görülme oranı yüzde 10 kadardır"
        ],
        correctAnswer: "Olguların yüzde 30'u bilateraldir"
    },
    {
        qNumber: "18",
        question: "Umblikal herniler için yanlış olanı işaretleyiniz?",
        options: [
            "Genellikle akkizdirler",
            "Büyük ve bulgu veren defektler primer, açık yada laparoskopik olarak meshli yada meshsiz kapatılırlar",
            "Önemli bir bölümü çocuklarda 2 yaşına gelinceye kadar spontan olarak kapanabilirler",
            "Sıklıkla inkarserasyon yada strangülasyona maruz kalabilirler",
            "Küçük defektler bulgu vermeyebilir ve tedavileri gerekmez"
        ],
        correctAnswer: "Genellikle akkizdirler"
    },
    {
        qNumber: "19",
        question: "Femoral herniler için yanlış olanı işaretleyiniz?",
        options: [
            "Anteriorda conjuan tendon yer alır",
            "Femoral kanaldan çıkarlar",
            "Medialde lakünar ligament bulunur.",
            "Lateralde femoral ven vardır",
            "Posteriorda Cooper ligament yer alır"
        ],
        correctAnswer: "Anteriorda conjuan tendon yer alır"
    },
    {
        qNumber: "20",
        question: "Aşağıdakilerden hangisi herediter mide kanserinde en sık görülen genetik bozukluktur?",
        options: [
            "E-cadherin delesyonu",
            "p53 delesyonu",
            "APC delesyonu",
            "COX-2 amplifikasyonu",
            "C-erb B2 overexpresyonu"
        ],
        correctAnswer: "E-cadherin delesyonu"
    },
    {
        qNumber: "21",
        question: "Aşağıdakilerden hangisi Mide Esas (Chief) hücrelerinden salınır?",
        options: [
            "Pepsinojen",
            "Gastrik asit",
            "Mukus",
            "Gastrin",
            "İntrensek faktör"
        ],
        correctAnswer: "Pepsinojen"
    },
    {
        qNumber: "22",
        question: "Aşağıdakilerden hangisi Özofagus squamöz hücreli kanseri için risk faktörleri arasında değildir?",
        options: [
            "Obesite",
            "Alkol",
            "Sigara",
            "Tylosis",
            "Akalazya"
        ],
        correctAnswer: "Obesite"
    },
    {
        qNumber: "23",
        question: "Aşağıdakilerden hangisi özofagusun mide sıvısına artmış maruziyetini göstermede diğerlerinden daha önemlidir?",
        options: [
            "pH metre",
            "İmpedans",
            "Özofagus transit sintigrafisi",
            "Özofageal manometre",
            "Endoskopi"
        ],
        correctAnswer: "pH metre"
    },
    {
        qNumber: "24",
        question: "Akut apandisit tanısına yardımcı sınıflandırmalardan biri olan Alvarado skorunun belirlenmesinde aşağıdaki seçeneklerden hangisi kullanılmaz?",
        options: [
            "Tüm abdomen bilgisayarlı tomografi incelemesi",
            "Batın muayenesi",
            "Hastadan anamnez alınması",
            "Ateş ölçümü",
            "Tam kan sayımı"
        ],
        correctAnswer: "Tüm abdomen bilgisayarlı tomografi incelemesi"
    },
    {
        qNumber: "25",
        question: "Reylold pentadı gelişen koledokolitiazis hastası aşağıdaki klinik tablolardan hangisi içine girmiş kabul edilmelidir?",
        options: [
            "Sepsis",
            "Beyin ödemi",
            "Sağ kalp yetmezliği",
            "Pulmoner ödem",
            "Pulmoner emboli"
        ],
        correctAnswer: "Sepsis"
    },
    {
        qNumber: "26",
        question: "54 yaşındaki erkek hasta akut kolesistit nedeni ile ameliyat ediliyor... safra kesesi patolojisinde fundus bölgesinde T3 adenokarsinom raporlanıyor... Hastanın takibi nasıl yapılmalıdır?",
        options: [
            "Tekrar ameliyat önerilerek safra kesesi yatağına komşu karaciğer rezeksiyonu ve ana safra yolları civarına lenf nodu diseksiyonu yapılmalıdır",
            "Hastaya ek bir tedavi yapılmadan üç ay aralıklarla kontrole çağrılmalıdır",
            "Hastaya Gemsitabin bazlı kemoterapi verilmelidir",
            "Tekrar ameliyat önerilerek sağ hepatektomi ana safra yolları eksizyonu lenf nodu diseksiyonu ve hepatikojejunostomi yapılmalıdır",
            "Hastaya radyoterapi verilmelidir."
        ],
        correctAnswer: "Tekrar ameliyat önerilerek safra kesesi yatağına komşu karaciğer rezeksiyonu ve ana safra yolları civarına lenf nodu diseksiyonu yapılmalıdır"
    },
    {
        qNumber: "27",
        question: "Hangi fizik muayene bulgusu akut kolesistitte inspirasyonla artan sağ üst kadran palpasyon ağrısını gösterir?",
        options: [
            "Murphy",
            "Rovsing",
            "Mc Burney",
            "Psoas",
            "Cullen"
        ],
        correctAnswer: "Murphy"
    },
    {
        qNumber: "28",
        question: "Diferansiye tiroid kanserlerinde, ameliyat sonrası uzun dönemde hastalık nüksü takibinde hangisi kullanılır?",
        options: [
            "Tiroglobulin",
            "Prokalsitonin",
            "Kalsitonin",
            "Tiroksin",
            "ACE"
        ],
        correctAnswer: "Tiroglobulin"
    },
    {
        qNumber: "29",
        question: "Kabızlık şikayeti ile acil servise başvuran 70 yaşında erkek hastanın... Ayakta direkt batın grafisinde \"kahve çekirdeği-ters U görünümü\" olan hastada öncelikle hangi tanı düşünülür?",
        options: [
            "Sigmoid Volvulus",
            "Divertikülit",
            "Akut Kolesistit",
            "Rektal Prolapsus",
            "Rektosel"
        ],
        correctAnswer: "Sigmoid Volvulus"
    },
    {
        qNumber: "30",
        question: "Meme kanseri ve memedeki lezyonlar ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "Memede kitle ile başvuran 44 yaş kadın hastada... Luminal A meme kanseridir... Hasta için uygulanacak olan tedavi neoadjuvan kemoterapi ile başlamalıdır",
            "LCIS kanser öncüsü değildir, riskin arttığını gösterir. Tedavide yoğun izlem bir seçenek olduğu gibi bilateral total mastektomi de uygulanabilir",
            "25 yaş kadın hastada... DCIS tespit edildi... Meme koruyucu cerrahi uygulanacak cerrahi tedavi için yeterlidir",
            "Geniş memeye sahip olmak, daha önce meme kanseri tanısı almak, ailede meme kanseri hikayesi olmak ve ileri yaş meme kanseri için risk faktörleridir.",
            "İnflamatuar meme kanseri deride kızarıklık ve ödem ile gider kötü prognozludur ve mastit ile karışabilir"
        ],
        correctAnswer: "Memede kitle ile başvuran 44 yaş kadın hastada... Luminal A meme kanseridir... Hasta için uygulanacak olan tedavi neoadjuvan kemoterapi ile başlamalıdır"
    },
    {
        qNumber: "31",
        question: "Memenin enfeksiyöz ve inflamatuar hastalıklarından olmayan hangisidir?",
        options: [
            "Memenin paget hastalığı",
            "Zuska hastalığı",
            "Zona Zoster",
            "Hidradenitis supurativa",
            "Mondor hastalığı"
        ],
        correctAnswer: "Memenin paget hastalığı"
    },
    {
        qNumber: "32",
        question: "Tarama amaçlı çekilen mamografisi BIRADS 1 olarak bildirilen hasta için aşağıdakilerden hangisi doğrudur?",
        options: [
            "Negatif demektir. Yıllık mamografi ile takibe devam edilir.",
            "Yaklaşık % 2'lik malignite ihtimali vardır. Oran düşük olmakla beraber biyopsi alınması için yönlendirilir",
            "Malignite şüphesinin kuvvetli olduğunu gösterir. Biyopsi alınması için yönlendirilir",
            "Yetersiz tetkik demektir. İleri merkezde mamografi konsülte edilmeli yada meme ultrasonografi ile desteklenmelidir.",
            "Malignite ihtimali yoktur ancak yakın takip gerektiren benign lezyonlar mevcuttur. Ultrasonografi ile desteklenmeli, 4-6 ay sonra ultrasonografi ve yıllık mamografi ile takip edilmelidir."
        ],
        correctAnswer: "Negatif demektir. Yıllık mamografi ile takibe devam edilir."
    },
    {
        qNumber: "33",
        question: "Servikal smear örneklemesinde LGSIL gelen hastaya İkinci yaklaşım ne olmalıdır?",
        options: [
            "Kolposkopi",
            "TAH+BSO",
            "Konizasyon",
            "Kriyo",
            "Progesteron tedavisi"
        ],
        correctAnswer: "Kolposkopi"
    },
    {
        qNumber: "34",
        question: "İki yıldır evli olan 27 yaşındaki kadın hasta son 6 aydır adet kanama miktarında azalma... 4 ay önce sekiz haftalık missed abortus için dilatasyon ve küretaj yapıldığı... Bu hastada tanı ve tedavi için en uygun seçenekler hangisinde birlikte verilmiştir?",
        options: [
            "Histerosalpingografi - Histeroskopi",
            "Manyetik rezonans görüntüleme - Laparoskopi",
            "Laparoskopi - Histeroskopi",
            "Salin infüzyon histerosografi - Histerosalpingografi",
            "Salin infüzyon histerosografi - Laparoskopi"
        ],
        correctAnswer: "Histerosalpingografi - Histeroskopi"
    },
    {
        qNumber: "35",
        question: "Oral kontraseptif kullanımı hangisinde sakıncalıdır?",
        options: [
            "Servikal displazi",
            "Romatoid artrit",
            "Demir eksikliği anemisi",
            "Süt emzirmeyen anne",
            "Ailede Over Ca Hikayesi"
        ],
        correctAnswer: "Servikal displazi"
    },
    {
        qNumber: "36",
        question: "Trombofilili kadınlarda kontrasepsiyon ve tromboemboli riski ile ilgili aşağıdakilerden hangisi yanlıştır?",
        options: [
            "Minipil yerine depomedroksiprogesteron asetat tercihi riski azaltır",
            "Östrojenin dozu arttıkça risk artar",
            "Östrojenin transdermal kullanımında risk daha fazladır",
            "Progestin komponenti levonorgestrel veya norethindrone ise risk daha azdır",
            "Östrojenin veriliş yolu tromboemboli riskini etkiler"
        ],
        correctAnswer: "Minipil yerine depomedroksiprogesteron asetat tercihi riski azaltır"
    },
    {
        qNumber: "37",
        question: "Aşağıdakilerden hangisi plasanta dekolmanı komplikasyonlarından değildir?",
        options: [
            "Fetal makrozomi",
            "Dissemine intravasküler koagülasyon",
            "Couvelaire uterus",
            "Fetal hipoksi veya asfiksi",
            "Oligohydramnios"
        ],
        correctAnswer: "Fetal makrozomi"
    },
    {
        qNumber: "38",
        question: "Aşağıdaki kontraseptif yöntemlerden hangisinin emziren kadınlarda uygun değildir?",
        options: [
            "Kombine oral kontraseptif (Estrojen+progesteron)",
            "Rahim içi araç",
            "Mini pil",
            "Servikal cap",
            "Kondom"
        ],
        correctAnswer: "Kombine oral kontraseptif (Estrojen+progesteron)"
    },
    {
        qNumber: "39",
        question: "Fetal kalp atım hızı paternleri ile ilgili aşağıdakilerden hangisi doğrudur?",
        options: [
            "Normal bazal seviye 110-160 bpm arasındadır",
            "Non-Stress Test (NST) de akselerasyon olması fetal distresi gösterir.",
            "NST de variable deselerasyon olması fetal iyilik halinin devam ettiğini gösterir",
            "NST de geç deselerasyon olması fetal iyilik halinin devam ettiğini gösterir",
            "NST de erken deselerasyon olması fetal iyilik halinin bozulduğunu gösterir"
        ],
        correctAnswer: "Normal bazal seviye 110-160 bpm arasındadır"
    },
    {
        qNumber: "40",
        question: "Aşağıdaki distozi nedenlerinden hangisi uterus disfonksiyonu sonucu oluşmaz?",
        options: [
            "Android pelvis",
            "Hipotonik uterus kontraksiyonu",
            "Epidural aneljezi",
            "Koryoamnionit",
            "Bandle Halkası"
        ],
        correctAnswer: "Android pelvis"
    },
    {
        qNumber: "41",
        question: "Amenore nedir?",
        options: [
            "Üç siklus adet görmeme",
            "Kanamanın uzun süre ve fazla olması",
            "Ağrılı adet görme",
            "35 günden fazla aralıklarla adet görme",
            "24 günden az aralıklarla adet görme"
        ],
        correctAnswer: "Üç siklus adet görmeme"
    },
    {
        qNumber: "42",
        question: "Postmenapozal kanama tanısıyla endometrial biyopsi aldığımız bir kadında en sık hangi sonucu bekleriz?",
        options: [
            "Atrofi",
            "Endometrium kanseri",
            "Polip",
            "Leiomyom",
            "Endometrial hiperplazi"
        ],
        correctAnswer: "Atrofi"
    },
    {
        qNumber: "43",
        question: "Aşağıdakilerden hangisine heparin karşılaşma testi ile tanı konabilir?",
        options: [
            "Septik pelvik tromboflebit",
            "Mastit",
            "Atelektazi",
            "Parametrial flegmon",
            "Toksik şok sendromu"
        ],
        correctAnswer: "Septik pelvik tromboflebit"
    },
    {
        qNumber: "44",
        question: "Aşağıdakilerden hangisi omuz takılması için risk faktörü değildir?",
        options: [
            "Preeklampsi",
            "Fetal makrozomi",
            "Maternal diyabet",
            "Postterm gebelik",
            "Multiparite"
        ],
        correctAnswer: "Preeklampsi"
    },
    {
        qNumber: "45",
        question: "Preeklampsi için aşağıdakilerden hangisi yanlış olarak ifade edilmiştir?",
        options: [
            "Tanısı için proteinürinin olması şarttır",
            "Tüm gebeliklerde gelişmekle birlikte nulliparlarda daha sıktır",
            "Eklamptik kriz en sık doğum öncesi dönemde gelişir",
            "Bilinen en etkin tedavisi doğumdur",
            "Plasenta dekolmanı riski normalden fazladır"
        ],
        correctAnswer: "Tanısı için proteinürinin olması şarttır"
    },
    {
        qNumber: "46",
        question: "Trizomi 21'li fetüs bulunan bir gebede aşağıdakilerden hangisi doğru değildir?",
        options: [
            "Serum HCG düzeyi azalır",
            "Serum AFP düzeyi azalır",
            "Serum inhibin A düzeyi artar",
            "Serum PAPP-A düzeyi azalır",
            "Serum E3 düzeyi azalır"
        ],
        correctAnswer: "Serum HCG düzeyi azalır"
    },
    {
        qNumber: "47",
        question: "Vulvada bıçak kesiği şeklinde ülser (ileri vakalarda fistül) aşağıdaki hangi sistemik hastalık için tipiktir?",
        options: [
            "Crohn hastalığı",
            "Behçet hastalığı",
            "Sistemik Lupus Eritematozus",
            "Tip 2 Diyabet",
            "Sjögren Hastalığı"
        ],
        correctAnswer: "Crohn hastalığı"
    },
    {
        qNumber: "48",
        question: "Menopoz döneminde bir kadının vajinal phı aşağıdakilerden hangisi ile uyumludur?",
        options: [
            "6-7.5",
            "3-3.5",
            "4-5.5",
            "5-6",
            "2-4.5"
        ],
        correctAnswer: "6-7.5"
    },
    {
        qNumber: "49",
        question: "Aşağıdakilerden hangisi bakteriyal vajinozis risk faktörlerinden değildir?",
        options: [
            "Prezervatif kullanımı",
            "Vajinanın antiseptik ile yıkanması",
            "Sigara",
            "Çok sayıda cinsel partner",
            "Erken yaşta cinsel ilişki"
        ],
        correctAnswer: "Prezervatif kullanımı"
    },
    {
        qNumber: "50",
        question: "1983 yılında Amsel ve arkadaşlarının bakteriyel vajinozis için tanımladığı 3 kriter hangisinde doğru olarak verilmiştir?\nI. Islak preparatta clue cell görünümü\nII. Whiff koku testinde uçucu amin salınımına bağlı balık kokusu\nIII. > 4.5 Vajinal ph\nIV. < 4.5 Vajinal ph",
        options: [
            "I-II-III",
            "I-II-IV",
            "I-III-IV",
            "II-III-IV",
            "I-II"
        ],
        correctAnswer: "I-II-III"
    },
    {
        qNumber: "51",
        question: "Aşağıdakilerden hangisi Aşırı Aktif Mesanenin 1. Basamak Tedavisi olan Yaşam Tarzı Değişiklikleri için uygun değildir?",
        options: [
            "Hastaya sıkışma hissinin olmaması için az su içmesi önerilmelidir.",
            "Hastanın sigarayı bırakması önerilmelidir",
            "Hastanın kafein alımını sınırlandırması önerilmelidir.",
            "Hasta kilo vermesi için teşvik edilmelidir.",
            "Hastaya pelvik tabanını güçlendirmesi için egzersiz öğretilmelidir."
        ],
        correctAnswer: "Hastaya sıkışma hissinin olmaması için az su içmesi önerilmelidir."
    },
    {
        qNumber: "52",
        question: "Aşağıdaki operasyonlardan hangisi apikal pelvik organ prolapsusu için altın standart cerrahidir?",
        options: [
            "Sakrokolpopeksi",
            "Burch Kolposüspansiyon",
            "Marshall-Marchetti-Krantz",
            "TVT (tension-free vaginal tape)",
            "TOT (tension-free transobturator tape)"
        ],
        correctAnswer: "Sakrokolpopeksi"
    },
    {
        qNumber: "53",
        question: "Aşırı aktif mesanenin medikal tedavisinde beta-3 adrenerjik agonist olarak kullanılan ajan aşağıdakilerden hangisidir?",
        options: [
            "Mirabegron",
            "Duloksetin",
            "Oksibutinin",
            "Trospiyum Klorür",
            "Solifenasin"
        ],
        correctAnswer: "Mirabegron"
    },
    {
        qNumber: "54",
        question: "Postpartum kanamanın önlenmesi kapsamında aşağıdaki yaklaşımlardan hangisinin yapılması kontrindikedir?",
        options: [
            "20 Ünite oksitosin IV bolus",
            "1000 cc IV sıvı içine 20 ünite oksitosin IV infüzyon",
            "Metilergonovin 0.2 mg IM",
            "Uterin fundal masaj",
            "200 microgram misoprostol vaginal/rektal"
        ],
        correctAnswer: "20 Ünite oksitosin IV bolus"
    },
    {
        qNumber: "55",
        question: "Postpartum kanamada kullanılan karboprost trometamin PG F2 üzerine olan etkisi hangisinde doğru verilmiştir?",
        options: [
            "Azaltır",
            "Etkilemez",
            "Önce 10 oranında arttırır sonra azaltır",
            "Önce 20 oranında arttırır sonra azaltır",
            "Önce 30 oranında arttırır sonra arttırır"
        ],
        correctAnswer: "Azaltır"
    },
    {
        qNumber: "56",
        question: "Şekilde verilen transvaginal sonografik görüntülemede over olduğu anlaşılan görüntüde ön tanınız hangisinide doğru verilmiştir?",
        options: [
            "Ovarian fibroma",
            "Leiomyoma uteri",
            "Seröz kist adenom",
            "Müsinöz kist adenom",
            "Granüloza hücreli tümör"
        ],
        correctAnswer: "Ovarian fibroma"
    },
    {
        qNumber: "57",
        question: "Şekilde verilen pelvik muayene bulgusuna göre en olası tanı hangisinde doğru verilmiştir?",
        options: [
            "Serviks Ca",
            "CIN 3",
            "Servikal kondiloma",
            "Servikal erozyon",
            "Servikal myoma"
        ],
        correctAnswer: "Serviks Ca"
    },
    {
        qNumber: "58",
        question: "Şekilde verilen makat doğum'da hekim hangi manevrayı yapmaya çalışmaktadır?",
        options: [
            "Pinard manevrası",
            "Kristellor manevrası",
            "Müller manevrası",
            "Lövset manevrası",
            "Prag manevrası"
        ],
        correctAnswer: "Pinard manevrası"
    },
    {
        qNumber: "59",
        question: "Sağlık Bakanlığı Gebe Takip Kılavuzuna göre hangi gebenin bir üst kuruluşa sevk edilmesi gerekmektedir?",
        options: [
            "Gebenin fetüs hareketlerini hissetmemesi",
            "Gebenin hemoglobin değerinin 11 g/dl",
            "Gebede HPV (+) ve sitolojinin normal olması",
            "Gebe tansiyonunun 120/80 mmHg olarak ölçülmesi",
            "Gebenin bir önceki gebeliğinde vajinal yolla doğum öyküsü varken"
        ],
        correctAnswer: "Gebenin fetüs hareketlerini hissetmemesi"
    },
    {
        qNumber: "60",
        question: "Gebelikte hipertansiyonun en sık nedeni aşağıdakilerden hangisidir?",
        options: [
            "Preeklampsi",
            "Kronik hipertansiyon",
            "Gestasyonel hipertansiyon",
            "HELLP sendromu",
            "Superimpoze preeklampsi"
        ],
        correctAnswer: "Preeklampsi"
    },
    {
        qNumber: "61",
        question: "Şekilde verilen makat doğumda hekim hangi manevrayı yapmaya çalışmaktadır?",
        options: [
            "Wiegand-Martin Winckel",
            "Mauriceau-Smellie-Veit Manevrası",
            "Prague manevrası",
            "Lövset manevrası",
            "Pinard manevrası"
        ],
        correctAnswer: "Wiegand-Martin Winckel"
    },
    {
        qNumber: "62",
        question: "Aşağıdakilerden hangisi endometrit risk faktörlerinden değildir?",
        options: [
            "Yüksek sosyoekonomik statü",
            "EMR",
            "Uzamış eylem",
            "Koryoamnionit",
            "Elle halas"
        ],
        correctAnswer: "Yüksek sosyoekonomik statü"
    },
    {
        qNumber: "63",
        question: "İkiz gebelikte 5. günde segmentasyon (ovulasyondan sonra zigot segmentasyon aşaması arasındaki zaman) olduğu durumda hangi klinik durum daha olasıdır?",
        options: [
            "Monokoryonik diamniyotik gebelik",
            "Dikoryonik diamniyotik gebelik",
            "Monokoryonik monoamniyotik gebelik",
            "Yapışık ikiz",
            "Parazitik ikiz"
        ],
        correctAnswer: "Monokoryonik diamniyotik gebelik"
    },
    {
        qNumber: "64",
        question: "Tek yumurta ikizliği ile ilgili aşağıdakilerden hangisi doğru değildir?",
        options: [
            "Mutlaka tek plasenta vardır",
            "Bölünme blastomer döneminde gerçekleşebilir",
            "Bölünme blastula safhasında ortaya çıkabilir",
            "Bölünme embryo plağı döneminde ortaya çıkabilir",
            "Tek yumurta ikizleri tüm doğumların %0.25'ini oluşturur"
        ],
        correctAnswer: "Mutlaka tek plasenta vardır"
    },
    {
        qNumber: "65",
        question: "Pelvik ağrı ile ilişkilendirilmiş \"çekirdek hastalık\" veya \"klinik problem\" başlıkları içinde \"acil durumu tanımlayarak ilk tedavisini yapabilmeli...\" düzeyine de sahip olan seçeneği bulunuz (UÇEP-2020 kapsamında)!",
        options: [
            "Üriner sistem taş hastalığı",
            "Üriner sistem enfeksiyonları",
            "Premenstrüel sendrom",
            "Pelvik enflamatuvar hastalık",
            "Pelvik ağrı sendromu"
        ],
        correctAnswer: "Üriner sistem taş hastalığı"
    },
    {
        qNumber: "66",
        question: "Üriner sistem taş hastalığında aşağıdakilerden hangisi cerrahi endikasyon oluşturmaz?",
        options: [
            "Üriner sistem taşına ek olarak unilateral veya bilateral çift toplayıcı sistem mevcut olması",
            "Üriner sistem taşlarına bağlı inatçı kolik ağrı şikayeti",
            "Üriner sistem taşına bağlı piyonefroz ya da ürosepsis riski olması durumu",
            "Üriner sistem taşının yaptığı obstrüksiyona bağlı gelişecek akut böbrek yetmezliği riski durumu",
            "Çapı 7 mm olan üreter taşı olması durumu"
        ],
        correctAnswer: "Üriner sistem taşına ek olarak unilateral veya bilateral çift toplayıcı sistem mevcut olması"
    },
    {
        qNumber: "67",
        question: "Üriner sistem taş hastalığı ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "İntravenöz piyelografinin kolik ağrı sırasında tanı değeri yüksektir.",
            "Gut hastalığı, malabsorbsiyon, distal renal tübüler asidoz taş oluşumuna yatkınlık yaratan hastalıklardandır.",
            "Süpersatürasyon, nükleasyon ve agregasyon taş oluşumu teorileri arasında yer almaktadır",
            "Magnezyum, sitrat, sülfatlar, pirofosfat taş oluşumu inhibitörleri arasında yer almaktadır.",
            "Kalıtım, cinsiyet ve obezite taş oluşumunda etkili epidemiyolojik faktörlerdir."
        ],
        correctAnswer: "İntravenöz piyelografinin kolik ağrı sırasında tanı değeri yüksektir."
    },
    {
        qNumber: "68",
        question: "Doğru ifadelerin bulunduğu seçenek hangisidir?\nI) Unilateral renal agenezi 1/5.000-10.000 doğumda görülür ve erkeklerde daha sıktır.\nII) En sık görülen ektopik böbrek türü at nalı böbrektir\nIII) Böbrek füzyon anomalilerine iskelet sistemi anomalileri eşlik edebilir.\nIV) Hipospadias cerrahi tedavisinde serbest greftler kullanılmaz.\nV) Epispadias ile birlikte inkontinans görülmez.",
        options: [
            "I-III",
            "II-III-IV",
            "I-V",
            "III-IV",
            "IV-V"
        ],
        correctAnswer: "I-III"
    },
    {
        qNumber: "69",
        question: "At nalı böbrek ile ilgili ifadelerden hangisi yanlıştır?",
        options: [
            "Tanı konulduğunda mutlaka cerrahi müdahale yapılması gerekir.",
            "Böbrek füzyon anomalileri arasında en sık görülenidir.",
            "Üreteropelvik darlık ve vezikoüretral reflü gibi patolojiler eşlik edebilir",
            "Obstrüksiyona sebep olarak taş oluşumu, hidronefroz ve hematüri görülebilir",
            "At nalı böbrekte birleşme yerine istmus adı verilir."
        ],
        correctAnswer: "Tanı konulduğunda mutlaka cerrahi müdahale yapılması gerekir."
    },
    {
        qNumber: "70",
        question: "Erkekte fertilite potansiyelini kötü yönde etkileyebilen durumları en iyi tanımlayan seçeneği bulunuz\nI. sigara\nII. obezite\nIII. egzersiz",
        options: [
            "I ve II",
            "I ve III",
            "I",
            "II",
            "I, II, III"
        ],
        correctAnswer: "I ve II"
    },
    {
        qNumber: "71",
        question: "Erektil disfonksiyon varlığında akla gelmesi gereken sorunlar listesini en iyi tanımlayan seçeneği bulunuz.\nI. Kardiyolojik sorunlar\nII. Endokrinolojik sorunlar\nIII. Nörolojik sorunlar",
        options: [
            "I ve II ve III",
            "yalnızca I",
            "I ve II",
            "I ve III",
            "II ve III"
        ],
        correctAnswer: "I ve II ve III"
    },
    {
        qNumber: "72",
        question: "İntraskrotal ekstratestiküler kitle tanımına uyanları en iyi tanımlayan seçeneği bulunuz\nI. Inguinal herni\nII. varikosel\nIII. hidrosel\nIV. spermatik kord kisti",
        options: [
            "I ve II ve III ve IV",
            "yalnızca I",
            "yalnızca III",
            "I ve III",
            "II ve III"
        ],
        correctAnswer: "I ve II ve III ve IV"
    },
    {
        qNumber: "73",
        question: "Obstüktif üropatiyle ilgili aşağıdaki ifadelerden hangisi/ hangileri doğru değildir?\nI. Akut üriner retansiyonlar genellikle asemptomatiktir\nII. Üst üriner sistem obstrüksiyonunda kolik ağrı olabilir.\nIII. Hastanın kullandığı ilaçlar da potansiyel bir retansiyon sebebi olarak akılda tutulmalıdır.\nIV. Suprapubik aspirasyon yapılırken sterilite şartlarına özen gösterilmesi zaruri değildir",
        options: [
            "I ve IV",
            "I, II ve III",
            "II ve III",
            "I, III ve IV",
            "II, III ve IV"
        ],
        correctAnswer: "I ve IV"
    },
    {
        qNumber: "74",
        question: "Genitoüriner sistem travmaları ile ilgili aşağıdaki ifadelerden hangisi/hangileri doğrudur?\nI. Grade V böbrek yaralanmalarında laserasyon toplayıcı sisteme uzanır.\nII. İçinde hematom ile birlikte segmental renal arter veya ven hasarı Grade IV olarak sınıflandırılır.\nIII. Üreter travmalarının çoğu iyatrojenik şekilde oluşur",
        options: [
            "I, II ve III",
            "I ve III",
            "II ve III",
            "Yalnız I",
            "Yalnız III"
        ],
        correctAnswer: "I, II ve III"
    },
    {
        qNumber: "75",
        question: "Genitoüriner sistem travmaları ile ilgili aşağıdaki ifadelerden hangisi/hangileri doğrudur?\nI. Grade I böbrek yaralanması subkapsüler hematomu tanımlar.\nII. Mesane rüptüründe en iyi tanı yöntemi sistografidir.\nIII. Penil fraktür vakalarının çoğu acil servise idrar yapamama şikayeti ile başvurur.\nIV. Skrotum travmasına bağlı tunika vajinalisin iki yaprağının arasına kan toplanmasına travmatik hidrosel denir",
        options: [
            "I ve II",
            "I, II ve III",
            "I ve IV",
            "II ve III",
            "I, II ve IV"
        ],
        correctAnswer: "I ve II"
    },
    {
        qNumber: "76",
        question: "Üriner sistemin nonspesifik enfeksiyonları ile ilgili aşağıdaki ifadelerden hangisi/hangileri doğrudur?\nI. Sistit tedavisinden sonra iki hafta içinde aynı bakteri ile gelişen enfeksiyona reenfeksiyon denir.\nII. 50 yaşından sonra... BPH nedeniyle erkeklerde... daha sık görülür.\nIII. Patojenler en sık asendan yolla enfeksiyona sebebiyet verirler.\nIV. Patogenezde en sık izole edilen... enterokoklardır.\nV. Pollaküri/noktüri UÇEP'de... semptomlardandır",
        options: [
            "III ve V",
            "I, III ve V",
            "II, III ve IV",
            "II, IV ve V",
            "I, II, III ve V"
        ],
        correctAnswer: "III ve V"
    },
    {
        qNumber: "77",
        question: "Üriner sistemin nonspesifik enfeksiyonları ile ilgili... hangisi/hangileri doğrudur?\nI. 3 yaşında ateşli ÜSE geçiren... 10 günlük... tedavi vermek yeterlidir.\nII. Gebelerde... tedavi 7 güne tamamlanmalıdır.\nIII. EAU kılavuzuna göre... 3 günlük trimetoprim/sulfmetaksazol... yeterlidir.\nIV. ...gebede... kinolon grubu... geçmemiz gerekir.",
        options: [
            "II ve III",
            "I, II ve III",
            "II, III ve IV",
            "I, II ve IV",
            "I ve III"
        ],
        correctAnswer: "II ve III"
    },
    {
        qNumber: "78",
        question: "Üretritler için aşağıdaki önermelerden hangisi/hangileri doğrudur?\nI. Gonokoksik üretritlerde ilk seçenek antibiyotik kinolon grubu olmalıdır.\nII. Gonokoksik üretritli bir hastaya tedavi verirken mutlaka non-gonokoksik üretritleri de kapsamalıdır.\nIII. Antibiyotik tedavisi başlamadan önce mutlaka tanı kültür ile doğrulanmalıdır.",
        options: [
            "Yalnız II",
            "Yalnız I",
            "I ve II",
            "II ve III",
            "I, II ve III"
        ],
        correctAnswer: "Yalnız II"
    },
    {
        qNumber: "79",
        question: "CYBE ile ilgili etken hastalık eşleştirmelerinden hangisi yanlıştır?",
        options: [
            "Şankroid - HSV Tip 2",
            "Condyloma Accuminata - HPV",
            "Lenfogranuloma Venorum - Clamydia Trachomatis",
            "Sifiliz - Treponema Pallidum",
            "Üretrit - Neisseria Gonorrhoeae"
        ],
        correctAnswer: "Şankroid - HSV Tip 2"
    },
    {
        qNumber: "80",
        question: "BPH ile ilgili aşağıdaki önermelerden hangisi/hangileri doğrudur?\nI. Prostat bezinin fizik incelemesi yalnızca rektal yoldan yapılabilir.\nII. Prostat bezinin hacmi ne kadar artarsa... semptomları o derecede fazla olur.\nIII. Prostat bezi hiperplazisi için... androjenlerin bulunması gerekir.\nIV. BPH hastaları tedavisiz kaldığında... KBY ile başvurabilirler.",
        options: [
            "I, III ve IV",
            "I ve II",
            "I, II ve III",
            "II, III ve IV",
            "I, II, III ve IV"
        ],
        correctAnswer: "I, III ve IV"
    },
    {
        qNumber: "81",
        question: "BPH tedavisi ile ilgili aşağıdaki önermelerden hangisi/hangileri doğrudur?\nI. Akut üriner retansiyon ve cerrahi riskini azaltan medikal ajan PDE5 inhibitörü... \nII. Alfa blokörler... yalnızca semptomatik iyileşme sağlarlar.\nIII. Tekrarlayan üriner enfeksiyon kesin cerrahi endikasyonlardandır.\nIV. Konservatif izlemde... kabız kalmaması... önerilmelidir",
        options: [
            "II, III ve IV",
            "I ve II",
            "I, II ve IV",
            "I, III ve IV",
            "I, II, III ve IV"
        ],
        correctAnswer: "II, III ve IV"
    },
    {
        qNumber: "82",
        question: "UÇEP 2020'de Obstrüktif Üropati ile ilişkilendirilmeyen semptom hangisi/hangileridir?\nI. Pelvik kitle\nII. Pollaküri\nIII. Dizüri\nIV. Kolik ağrı",
        options: [
            "II ve III",
            "I, II ve III",
            "I ve IV",
            "I, III ve IV",
            "II, III ve IV"
        ],
        correctAnswer: "II ve III"
    },
    {
        qNumber: "83",
        question: "Prostat kanseri ile ilgili aşağıdakilerden hangisi/hangileri doğrudur?\nI. Prostat kanseri tanısı için en önemli yöntemler parmakla rektal muayene ve serum PSA düzeyi ölçümüdür\nII. Prostat kanserlerinin en sık semptomu ağrısız hematüridir.\nIII. Prostat kanserleri için en önemli risk faktörü yaş ve ırktır.",
        options: [
            "I ve III",
            "Yalnız I",
            "I, II ve III",
            "I ve II",
            "II ve III"
        ],
        correctAnswer: "I ve III"
    },
    {
        qNumber: "84",
        question: "Aşağıdakilerden hangisi/hangileri böbrek tümörleri için doğrudur?\nI. Tüm hastalara cerrahi öncesi iğne biyopsisi ile tanı konulmalıdır.\nII. Böbreğin kistik lezyonlarının değerlendirilmesinde Bosniak klasifikasyonu kullanılır.\nIII. Wilms tümörü malign karakterli bir tümördür.",
        options: [
            "II ve III",
            "Yalnız I",
            "I ve II",
            "Yalnız II",
            "I, II ve III"
        ],
        correctAnswer: "II ve III"
    },
    {
        qNumber: "85",
        question: "Aşağıdakilerden hangisi/hangileri hematüri ile ilgili doğru bir tanımlamadır?\nI. Hematüri ile gelen her hastada travma öncelikle sorgulanmalıdır.\nII. Hematüriye sıklıkla hemotokezya eşlik eder.\nIII. Aksi kanıtlanmadıkça hematüriler üriner sistem kaynaklı bir tümörün belirtisi olarak kabul edilmelidir",
        options: [
            "I ve III",
            "I, II ve III",
            "Yalnız I",
            "Yalnız II",
            "Yalnız III"
        ],
        correctAnswer: "I ve III"
    },
    {
        qNumber: "86",
        question: "Aşağıdakilerden hangisi ürolojik acillerden biri değildir?",
        options: [
            "Vezikoüreteral reflü",
            "Fournier Gangreni",
            "Priapizm",
            "Parafimozis",
            "Akut üriner retansiyon"
        ],
        correctAnswer: "Vezikoüreteral reflü"
    },
    {
        qNumber: "87",
        question: "Testis tümörleri ile ilgili olarak aşağıdakilerden hangisi/hangileri doğrudur?\nI. AFP tüm hastaların %50-70'inde yükselir.\nII. LDH koryokarsinomda yükselmez.\nIII. Serum yarılanma ömrü AFP= 3-4 gün, hCG = 2-3 gündür\nIV. hCG seminomda yükselebilir.",
        options: [
            "I ve IV",
            "I, II ve IV",
            "II, III ve IV",
            "I ve III",
            "II ve III"
        ],
        correctAnswer: "I ve IV"
    },
    {
        qNumber: "88",
        question: "Testis tümörleri ile ilgili aşağıdaki histolojik tiplerden hangisi/hangileri germ hücreli testis tümörü sınıfına girer?\nI. Disgerminom\nII. Koryokarsinom\nIII. Leydig hücreli tümör\nIV. Sertoli hücreli tümör",
        options: [
            "I ve II",
            "Yalnız I",
            "II, III ve IV",
            "I, II, III ve IV",
            "I, III ve IV"
        ],
        correctAnswer: "I ve II"
    },
    {
        qNumber: "89",
        question: "Aşağıdaki önermelerden hangisi/hangileri prostat kanserleri için doğrudur?\nI. Prostatta en sık malign histolojik tip adenokanserdir\nII. Nöroendokrin prostat kanserlerinde serum PSA değeri yükselmeyebilir.\nIII. Günümüzde prostat kanserlerinin çoğu radyoterapi ile tedavi edilmektedir.\nIV. Aktif izlemin prostat kanserinin tedavisinde yeri yoktur",
        options: [
            "I ve II",
            "Yalnız I",
            "Yalnız II",
            "I, II ve III",
            "I, II ve IV"
        ],
        correctAnswer: "I ve II"
    },
    {
        qNumber: "90",
        question: "Aşağıdakilerden hangisi/hangileri mesane tümörleri ile ilgili olarak doğru bir tanımlamadır?\nI. Schistosoma haematobium enfeksiyonu... risk faktörüdür.\nII. En sık görülen histopatolojik tipi ürotelyal karsinoma...\nIII. En önemli tanısal değerlendirme yöntemi sistoskopidir.\nIV. Tüm hastalarda üst üriner sistem değerlendirilmelidir.",
        options: [
            "I, II, III ve IV",
            "II, III ve IV",
            "II ve III",
            "I, III ve IV",
            "I, II ve III"
        ],
        correctAnswer: "I, II, III ve IV"
    },
    {
        qNumber: "91",
        question: "Mesane tümörleri ile ilgili aşağıdakilerden hangisi yanlıştır?",
        options: [
            "E.coli enfeksiyonu predispozan faktörlerden biridir.",
            "Hastaların yaklaşık yarısında tütün kullanımı mevcuttur",
            "En sık olarak üreter orifisleri ve trigon çevresinde izlenir",
            "T2 mesane tümörlerinin tedavisinde Radikal sistektomi en uygun seçenektir.",
            "Intravezikal BCG kasa invaze olmayan ürotelyal mesane tümörlerinin tedavisinde kullanılmaktadır"
        ],
        correctAnswer: "E.coli enfeksiyonu predispozan faktörlerden biridir."
    },
    {
        qNumber: "92",
        question: "Alt üriner sistem disfonksiyonları ile ilgili yanlış ifadelerin bulunduğu seçenek hangisidir?\nI) İdrarın depolanma fazında... α-1 adrenerjik uyarım...\nII) İdrarın boşaltım fazında, β-2 ve β-3 uyarımın kesilmesi...\nIII) ...kompliyans denir.\nIV) İdrarın boşaltım fazında parasempatik uyarım detrüsör relaksasyonuna sebep olur.\nV) İdrarın depolanma fazında... parasempatik uyarım engellenir.",
        options: [
            "II-IV",
            "I-II-III",
            "II-III-IV",
            "IV-V",
            "I-V"
        ],
        correctAnswer: "II-IV"
    },
    {
        qNumber: "93",
        question: "Alt üriner sistem disfonksiyonları ile ilgili doğru ifadelerin bulunduğu seçenek hangisidir?\nI) ...1. basamak değerlendirilmesinde ürodinami yer alır.\nII) Kadınlarda demans ve kognitif bozukluklar stres tip... risk faktörleri...\nIII) ...artifisiyal üriner sfinkter takılması kadınlarda bir cerrahi tedavi seçeneği değildir.\nIV) Aşırı aktif mesane hastalarında sıkışma tipi idrar kaçırma görülür.\nV) Stres tip idrar kaçırma tedavisinde kegel egzersizlerinin... etkisi yoktur.",
        options: [
            "II-IV",
            "I-V",
            "III-IV-V",
            "I-III-V",
            "I-II"
        ],
        correctAnswer: "II-IV"
    },
    {
        qNumber: "94",
        question: "Üretral kateterizasyonla ilgili ifadelerden hangisi yanlıştır?",
        options: [
            "Double (çift) J stent konulması sık kullanılan üretral kateterizasyon yöntemlerinden birisidir",
            "Kullanılan kateterlerin boyutları French (Fr) skalası ile belirtilir",
            "Kateterizasyon sırasında direnç varsa zorlanmamalı ve obstrüksiyon seviyesi belirlenmelidir",
            "Üretra darlığı, zorlu bir üretral kateterizasyon işlemi sonrası gelişebilecek bir komplikasyondur",
            "Üretral kateterizasyon yapılamayan hastalarda, perkütan sistostomi konulması alternatif bir üriner diversiyon metodudur"
        ],
        correctAnswer: "Double (çift) J stent konulması sık kullanılan üretral kateterizasyon yöntemlerinden birisidir"
    },
    {
        qNumber: "95",
        question: "Hangisi fleksible sistoskop aletinin avantajlarından birisi değildir?",
        options: [
            "Irrigasyon kanalının daha geniş olması nedeniyle daha iyi görüş sağlar",
            "Sistoskopun distal ucu 180°ye kadar dönebilir",
            "Daha az invaziv bir işlem olup hasta konforu daha iyidir",
            "Yüksek mesane boynunda aletin mesaneye daha kolay geçmesini sağlar",
            "Mesanenin her alanının iyi değerlendirilebilmesini sağlar."
        ],
        correctAnswer: "Irrigasyon kanalının daha geniş olması nedeniyle daha iyi görüş sağlar"
    },
    {
        qNumber: "96",
        question: "Anensefali için aşağıdakilerden hangisi doğrudur?",
        options: [
            "Santral sinir sisteminin en sık anomalilerindendir",
            "Nadiren prenatal US ile tanısı konulabilir",
            "Kafa tabanı kemik yapıları yoktur",
            "Beyin parankimi normaldir.",
            "Terminasyon endikasyonu yoktur."
        ],
        correctAnswer: "Santral sinir sisteminin en sık anomalilerindendir"
    },
    {
        qNumber: "97",
        question: "Over kistlerinin sonografik değerlendirilmesinde aşağıdaki bulgulardan hangisi malignite açısından risk oluşturmaz?",
        options: [
            "Retiküler görünüm",
            "Solid bileşen",
            "Kalın düzensiz septalar",
            "Mural nodül",
            "Düzensiz kontur"
        ],
        correctAnswer: "Retiküler görünüm"
    },
    {
        qNumber: "98",
        question: "Memede ağrı şikâyetiyle ultrasonografik inceleme yapılan 33 yaşındaki bayanda sağ meme alt iç kadranda 8x19 mm boyutunda... BI-RADS kategorisi ve buna uygun öneri nasıl olmalıdır?",
        options: [
            "BI-RADS 3 (muhtemel benign), 6 ay sonra USG kontrolü önerilir",
            "BI-RADS 0 (ileri tetkik gerekliliği), Meme MRG ile değerlendirilmesi önerilir",
            "BI-RADS 2 (benign), 1 yıl sonra kontrol USG önerilir",
            "BI-RADS 4 (şüpheli), histopatolojik tanı önerilir",
            "BI-RADS 2 (benign), rutin taramaların devamı önerilir"
        ],
        correctAnswer: "BI-RADS 3 (muhtemel benign), 6 ay sonra USG kontrolü önerilir"
    },
    {
        qNumber: "99",
        question: "Akut divertikülit düşünülen hastada en uygun görüntüleme yöntemi aşağılardan hangisidir?",
        options: [
            "BT (Bilgisayarlı Tomografi)",
            "Ayakta direkt batın garfisi",
            "USG (Ultrasonografi)",
            "MRG (Manyetik Rezonans Görüntüleme)",
            "Doppler USG"
        ],
        correctAnswer: "BT (Bilgisayarlı Tomografi)"
    },
    {
        qNumber: "100",
        question: "Dizüri şikayeti olan ve üriner sistem enfeksiyonu tanısı düşünülen bir hasta hakkında doğru ifadelerin bulunduğu seçenek hangisidir?\nI) Hamile olan kadınlarda gelişen... komplike... kabul edilir.\nII) Florokinon grubu antibiyotikler... profilaksi amacıyla kullanılır.\nIII) Üriner sistem enfeksiyonlarında en sık... asendan yayılımdır.\nIV) Hastanın idrar kültüründe vankomisin dirençli enterekok... panik bir değer değildir.\nV) Üriner sistem enfeksiyonu tanısında altın standart idrar kültürüdür.",
        options: [
            "I-III-V",
            "I-III",
            "II-V",
            "I-V",
            "II-III-IV"
        ],
        correctAnswer: "I-III-V"
    }
];


let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    shuffledQuestions.forEach(q => {
        q.options.sort(() => Math.random() - 0.5);
    });
    
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru metninden numarayı ayır
    const questionText = question.question.substring(question.question.indexOf('-') + 1).trim();
    
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${questionText.replace(/\n/g, '<br>')}`;
    
    question.options.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score} / ${questions.length}`;
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
