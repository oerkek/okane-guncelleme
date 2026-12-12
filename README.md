# OkanE File Manager: güncelleme deposu

Bu depo, uygulamanın **arayüzünü** (ekranlar, butonlar, metinler, seçim kuralları, filtreler) barındırır.
Burada `www/` klasöründe yaptığınız her değişiklik otomatik olarak imzalanır ve yayınlanır.
Telefondaki uygulama açılışta yeni sürümü kendisi indirir. **Yeni APK kurmanız gerekmez.**

## Bir kerelik kurulum (yaklaşık 5 dakika)

1. GitHub'da yeni bir depo açın, örneğin `okane-guncelleme`. Depo **public** olmalıdır (ücretsiz GitHub Pages için).
2. Bu klasördeki her şeyi depoya yükleyin (`www/`, `tools/`, `.github/`, `NOTES.txt` ve bu dosya).
   Web'den yüklerken `.github` klasörü gizli olduğu için görünmeyebilir. Görünmezse
   GitHub'da **Add file → Create new file** ile `.github/workflows/publish.yml` dosyasını oluşturup içeriği yapıştırın.
3. **Settings → Secrets and variables → Actions → New repository secret**
   - Ad: `UPDATE_PRIVATE_KEY`
   - Değer: `update_private.pem` dosyasının **tüm içeriği** (`-----BEGIN PRIVATE KEY-----` satırı dahil).
4. **Settings → Pages → Build and deployment → Source: GitHub Actions** seçin.
5. **Actions** sekmesinden “Arayüz güncellemesini yayınla” iş akışını bir kez **Run workflow** ile çalıştırın.
6. Yayın adresiniz şuna benzer: `https://KULLANICI-ADINIZ.github.io/okane-guncelleme/`
   Telefonda **OkanE → Ayarlar → Güncelleme adresi** alanına bu adresi yazın, **Kontrol et**'e basın.

## Güncelleme yayınlamak

1. `www/` içindeki dosyaları düzenleyin (`app.js`, `style.css`, `index.html`).
2. İsterseniz `NOTES.txt` dosyasına yenilikleri yazın. Bu metin uygulamada görünür.
3. Değişikliği `main` dalına kaydedin (commit). Gerisini GitHub Actions halleder.

Sürüm numarası otomatik artar. Telefon açılışta yeni sürümü indirir ve üstte **“Yeni arayüz hazır · Yenile”** yazar.

## Güvenlik

- Uygulama yalnızca **sizin özel anahtarınızla imzalanmış** paketleri kabul eder. Başka biri sahte güncelleme gönderemez.
- `update_private.pem` dosyasını kimseyle paylaşmayın ve depoya dosya olarak yüklemeyin. Yalnızca gizli anahtar (secret) olarak ekleyin.
- Yeni arayüz açılmazsa (ör. hatalı kod), uygulama 12 saniye içinde otomatik olarak yerleşik arayüze döner.

## Ne zaman yeni APK gerekir?

Yalnızca telefonun yeni bir **yerel yeteneği** gerekirse yeni APK gerekir (ör. bildirim, arka planda otomatik tarama, yeni bir izin).
Böyle bir durumda:
- `MIN_NATIVE` dosyası oluşturup içine yeni çekirdek sürümünü yazın. Eski uygulamalar o arayüzü indirmez, bozulmaz.
- `apk.json` dosyası ekleyin: `{"versionCode": 2, "versionName": "1.1.0", "url": "https://.../OkanE.apk"}`.
  Uygulama kullanıcıya “Yeni uygulama sürümü var · İndir” gösterir.
