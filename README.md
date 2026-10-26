# LensBattle

**Fotoğraf Yarışması ve Keşif Platformu**

**Ege Üniversitesi** · Tire Kutsan Meslek Yüksekokulu · Bilgisayar Programcılığı
**Proje Dersi Raporu** · Teslim Tarihi: 23.10.2026

| | |
|---|---|
| **Proje Adı** | LensBattle — Fotoğraf Yarışması ve Keşif Platformu |
| **GitHub Repo URL** | [githup reposu](https://github.com/UlasKuzgunDev/LensBattle) |
| **Öğrenci Bilgileri** |  60250000070 - Ulaş Kuzgun<br> 60250000039 - Yunus Sapan |

---

## A. Sistem Gereksinimleri

### 1. Projenin Amacı ve Kapsamı

**Çözülen problem:** Sosyal medyada bir fotoğrafın öne çıkması çoğunlukla fotoğrafın kalitesine değil, paylaşan hesabın takipçi sayısına ve platform algoritmasına bağlıdır. Takipçisi az olan yetenekli fotoğrafçılar görünürlük kazanamamaktadır.

**Çözüm:** LensBattle, fotoğrafların yalnızca kendi başarısıyla değerlendirildiği bir web platformudur. Her gün yeni bir tema açılır, kullanıcılar bu temaya uygun fotoğraf yükler ve diğer kullanıcılar fotoğrafları sahibini görmeden, ikili karşılaştırma yöntemiyle oylar. Profesyonel makine ve telefon fotoğrafları ayrı kategorilerde yarışır.

**Kapsam dahilinde olanlar:**

- Kullanıcı kaydı, girişi, e-posta doğrulaması ve SMS ile telefon doğrulaması
- Günlük temaların oluşturulması ve temaya fotoğraf yüklenmesi
- Profesyonel / telefon kategori ayrımı
- Sahibi gizli, iki fotoğrafın yan yana gösterildiği oylama sistemi
- Fotoğraflara açıklama, yarışma bittikten sonra yorum ekleme
- Seviye, puan ve rozet sistemi; başarılı fotoğrafların vitrinde sergilenmesi
- Moderasyon (şikayet ve içerik kaldırma) ve yönetim paneli

**Kapsam dışında olanlar (bu proje döneminde yapılmayacak):**

- Reklam gösterimi
- Sosyal medya için otomatik paylaşım şablonları
- Ödül ve ekipman hediyesi dağıtımı
- Uygulama içi fotoğraf düzenleme araçları
- Anlık (push) bildirimler

### 2. Kullanıcı Profilleri / Aktörler

| Rol | Açıklama |
|---|---|
| Misafir | Kayıt olmamış ziyaretçi |
| Üye | Kayıtlı ve e-postası doğrulanmış kullanıcı |
| Premium Üye | Pro üyeliği olan kullanıcı |
| Moderatör | İçerik denetiminden sorumlu kullanıcı |
| Admin | Sistem yöneticisi |

### 3. Fonksiyonel Gereksinimler (User Stories)

| # | Kullanıcı Hikayesi |
|---|---|
| 1 | Bir **Ziyaretçi** olarak, e-posta adresimle kayıt olup gelen bağlantıyla hesabımı doğrulamak istiyorum, böylece platforma güvenli şekilde üye olabileyim. |
| 2 | Bir **Üye** olarak, telefon numaramı SMS ile gelen kodla doğrulamak istiyorum, böylece hesabım sahte hesaplardan ayrılsın ve oylarım geçerli sayılsın. |
| 3 | Bir **Üye** olarak, e-posta ve şifremle giriş yapmak, şifremi unuttuğumda e-posta ile sıfırlamak istiyorum, böylece hesabıma her zaman erişebileyim. |
| 4 | Bir **Üye** olarak, günün temasına kategori (profesyonel/telefon) seçerek fotoğraf yüklemek istiyorum, böylece eşit ekipmanlı kişilerle yarışabileyim. |
| 5 | Bir **Üye** olarak, yüklediğim fotoğrafa başlık ve açıklama eklemek istiyorum, böylece fotoğrafın hikayesini anlatabileyim. |
| 6 | Bir **Üye** olarak, sahibini görmeden yan yana iki fotoğraftan birini seçerek oy vermek istiyorum, böylece fotoğrafları yalnızca kalitelerine göre değerlendireyim. |
| 7 | Bir **Üye** olarak, aldığım oylarla puan kazanıp seviye atlamak ve rozet almak istiyorum, böylece gelişimimi takip edebileyim ve motive olayım. |
| 8 | Bir **Üye** olarak, yarışma bittikten sonra fotoğraflara yorum yazmak istiyorum, böylece diğer fotoğrafçılarla fikir alışverişi yapabileyim. |
| 9 | Bir **Üye** olarak, uygunsuz bir fotoğrafı şikayet etmek istiyorum, böylece platform temiz ve güvenli kalsın. |
| 10 | Bir **Misafir** olarak, üye olmadan vitrindeki kazanan fotoğrafları görmek istiyorum, böylece platformu tanıyıp üye olmaya karar verebileyim. |
| 11 | Bir **Premium Üye** olarak, fotoğraflarımın kaç kez gösterildiğini ve kazanma oranını görmek istiyorum, böylece hangi tarzın daha başarılı olduğunu anlayabileyim. |
| 12 | Bir **Moderatör** olarak, şikayet edilen içerikleri listeleyip kaldırmak istiyorum, böylece kurallara aykırı içerikleri hızlıca temizleyebileyim. |
| 13 | Bir **Admin** olarak, ileri tarihli günlük temalar ve sponsorlu yarışmalar oluşturmak istiyorum, böylece yarışmalar her gün kesintisiz açılsın. |
| 14 | Bir **Admin** olarak, kullanıcılara moderatör veya premium rolü atamak istiyorum, böylece yetkileri merkezi olarak yönetebileyim. |

### 4. Fonksiyonel Olmayan Gereksinimler

| Kalite Özelliği | Gereksinim |
|---|---|
| Güvenlik | Şifreler veritabanında bcrypt ile hash'lenerek saklanır. Her işlemde rol tabanlı yetki kontrolü yapılır. CSRF ve SQL injection'a karşı Rails'in yerleşik korumaları kullanılır. Doğrulama kodları süreli ve tek kullanımlıktır. |
| Adillik / Gizlilik | Oylama ekranında fotoğraf sahibinin adı, profili ve takipçi bilgisi sunucudan hiç gönderilmez. Kullanıcı kendi fotoğrafına oy veremez, aynı fotoğraf çiftine yalnızca bir kez oy verebilir. |
| Dosya Güvenliği | Yalnızca JPEG, PNG ve WebP kabul edilir; dosya boyutu sınırlıdır (ör. 10 MB). Yüklenen dosyanın türü içerikten kontrol edilir. |
| Performans | Fotoğraflar yüklenirken küçük boyutlu önizleme sürümleri oluşturulur; oylama ekranı bu sürümleri kullanarak hızlı açılır. Sayfaların normal bağlantıda birkaç saniye içinde yüklenmesi hedeflenir. |
| Uyumluluk / Erişilebilirlik | Arayüz mobil uyumludur (responsive). Güncel Chrome, Firefox, Edge ve Safari tarayıcılarında çalışır. Görsellerde alternatif metin desteği bulunur. |
| Yasal Uyum | Telefon ve e-posta gibi kişisel veriler KVKK'ya uygun şekilde, yalnızca doğrulama amacıyla saklanır. |

### 5. Harici Arayüz Gereksinimleri

| Harici Yapı | Kullanım Amacı ve Yöntem |
|---|---|
| E-posta servisi (SMTP) | Kayıt doğrulama bağlantısı ve şifre sıfırlama e-postaları. Rails'in Action Mailer modülü ile bir SMTP sağlayıcısı (ör. Gmail SMTP veya Brevo) üzerinden gönderilir. |
| SMS servisi | Telefon numarası doğrulama kodu gönderimi. Rails'ten HTTP API üzerinden Twilio (resmi Ruby gem'i mevcut) veya Netgsm gibi Türk SMS sağlayıcılarıyla entegre edilir. |
| Dosya depolama | Fotoğraflar Rails Active Storage ile geliştirme aşamasında yerel diskte, ileride S3 uyumlu bir bulut depolamada tutulur. |

---

## B. Dizayn Raporu

### 1. Kullanım Senaryoları (Use-Case Scenarios)

#### Use-Case Diyagramı

![Use-Case Diyagramı](./images/use-case.png)

#### Senaryo 1: Kayıt Olma ve Hesap Doğrulama

- **Aktör:** Misafir
- **Ön Koşul:** Kullanıcının sistemde kayıtlı bir hesabı yoktur.
- **Ana Akış:**
  1. Misafir kayıt sayfasını açar.
  2. Kullanıcı adı, e-posta, telefon ve şifre bilgilerini girer.
  3. Sistem bilgileri doğrular ve hesabı "doğrulanmamış" olarak oluşturur.
  4. Sistem e-posta adresine doğrulama bağlantısı gönderir.
  5. Kullanıcı bağlantıya tıklar, e-posta doğrulanır.
  6. Sistem telefona SMS ile 6 haneli kod gönderir, kullanıcı kodu girer.
  7. Hesap aktif hale gelir ve kullanıcı Üye rolüyle giriş yapar.
- **Alternatif Akış:** E-posta zaten kayıtlıysa veya kodun süresi dolduysa sistem hata mesajı gösterir ve yeni kod gönderme seçeneği sunar.

#### Senaryo 2: Günün Temasına Fotoğraf Yükleme

- **Aktör:** Üye / Premium Üye
- **Ön Koşul:** Kullanıcı giriş yapmış ve hesabı doğrulanmıştır; aktif bir günlük tema vardır.
- **Ana Akış:**
  1. Kullanıcı ana sayfada günün temasını görür ve "Katıl" butonuna basar.
  2. Fotoğraf dosyasını seçer.
  3. Kategori olarak "Profesyonel" veya "Telefon" seçer.
  4. Başlık ve açıklama ekler.
  5. Sistem dosya türünü ve boyutunu kontrol eder, önizleme sürümlerini oluşturur.
  6. Fotoğraf yarışmaya eklenir ve oylama havuzuna girer.
- **Alternatif Akış:** Üyenin günlük katılım hakkı dolmuşsa sistem uyarı verir ve Premium üyeliği önerir. Dosya geçersizse yükleme reddedilir.

#### Senaryo 3: Gizli Oylama

- **Aktör:** Üye / Premium Üye
- **Ön Koşul:** Kullanıcı giriş yapmıştır; aktif temada en az iki fotoğraf vardır.
- **Ana Akış:**
  1. Kullanıcı oylama sayfasını açar.
  2. Sistem aynı kategoriden, kullanıcıya ait olmayan ve daha önce oylanmamış iki fotoğrafı sahip bilgisi olmadan gösterir.
  3. Kullanıcı beğendiği fotoğrafa tıklar.
  4. Sistem oyu kaydeder, kazanan fotoğrafın sahibinin puanını günceller.
  5. Puan eşiği aşıldıysa sahibine seviye veya rozet verilir.
  6. Sistem yeni bir fotoğraf çifti gösterir.
- **Alternatif Akış:** Gösterilecek yeni çift kalmadıysa sistem "Bu temadaki tüm fotoğrafları oyladınız" mesajı gösterir.

#### Senaryo 4: Şikayet Edilen İçeriğin Kaldırılması

- **Aktör:** Moderatör
- **Ön Koşul:** Moderatör giriş yapmıştır; en az bir bekleyen şikayet vardır.
- **Ana Akış:**
  1. Moderatör moderasyon panelini açar.
  2. Bekleyen şikayetleri tarih sırasına göre listeler.
  3. Bir şikayeti seçip ilgili fotoğrafı ve şikayet nedenini inceler.
  4. "Kaldır" kararı verir ve gerekçe yazar.
  5. Sistem fotoğrafı yarışmadan çıkarır, şikayeti kapatır ve fotoğraf sahibine e-posta ile bildirim gönderir.
- **Alternatif Akış:** Şikayet yersizse moderatör "Reddet" seçeneğini seçer; fotoğraf yarışmada kalır ve şikayet kapatılır.

### 2. ERD / UML Sınıf Diyagramları

Sistemdeki ana sınıflar:

| Sınıf | Özellikler | Temel Metotlar |
|---|---|---|
| Kullanici | kullaniciAdi, eposta, telefon, sifreHash, rol, puan, seviye, epostaDogrulandi, telefonDogrulandi | kayitOl(), girisYap(), epostaDogrula(), telefonDogrula(), profilGuncelle() |
| Tema | baslik, aciklama, tarih, sponsorlu, aktifMi | olustur(), aktifTemayiGetir(), kapat() |
| Fotograf | baslik, aciklama, kategori, dosya, puan, gosterimSayisi, durum | yukle(), sil(), puanEkle() |
| Oy | oylayan, kazananFotograf, kaybedenFotograf, tarih | oyVer(), ciftGetir() |
| Yorum | icerik, tarih | ekle(), sil() |
| Rozet | ad, aciklama, gerekenPuan | kontrolEt(), ver() |
| Sikayet | neden, durum, tarih | olustur(), sonuclandir() |

**İlişkiler:** Kullanici — Fotograf (bir kullanıcının birden çok fotoğrafı), Tema — Fotograf, Kullanici — Oy, Fotograf — Oy, Fotograf — Yorum, Kullanici — Rozet (çoka çok), Fotograf — Sikayet.

**Kalıtım:** PremiumUye ➔ Uye ➔ Kullanici, Moderator ➔ Kullanici, Admin ➔ Kullanici.

### 3. UI/UX Tasarımları

Arayüz tasarımları Figma ile hazırlanacaktır. Planlanan ana ekranlar:

- **Ana sayfa / Vitrin:** günün teması, kalan süre ve öne çıkan kazanan fotoğraflar
- **Kayıt / Giriş / Doğrulama** ekranları
- **Fotoğraf yükleme:** dosya seçimi, kategori, başlık ve açıklama
- **Oylama ekranı:** yan yana iki fotoğraf, sahip bilgisi olmadan, tek tıkla oy
- **Profil:** seviye, puan, rozetler ve yüklenen fotoğraflar (Premium için istatistikler)
- **Moderasyon ve Admin panelleri:** şikayet listesi, tema ve kullanıcı yönetimi

![Giriş ekranı ve ana sayfa (oylama) ekranı tasarımı](./images/arayuz.png)

### 4. Kullanılan Teknolojiler

| Katman | Teknoloji |
|---|---|
| Backend | Ruby on Rails |
| Frontend | HTML, CSS, JavaScript, Bootstrap 6 (Rails ERB şablonları) |
| Veritabanı | PostgreSQL |
| Dosya işleme | Active Storage + image_processing |
| Araçlar | Git & GitHub, Draw.io, Figma |
