# CLAUDE.md

Bu depo, bir **yüzme Shorts kanalını** büyütüp gelire dönüştürmek için hazırlanmış bir kittir: strateji ve içerik rehberleri (Markdown) ile video üretim araçları (Bash + Python + ffmpeg).

## Dil ve üslup

- Depo sahibiyle ve tüm dosyalarda **Türkçe** yaz. Türkçe karakterleri (ç, ğ, ı, İ, ö, ş, ü) asla ASCII'ye çevirme.
- Ekran yazıları ve kancalar BÜYÜK HARF olduğunda Türkçe büyütme kuralına uy: `i → İ`, `ı → I` (Python'da `str.upper()` bunu yanlış yapar; elle yaz).
- Kısa, net, uygulanabilir yaz. Rehberlerdeki ton: samimi koç dili, "sen" hitabı.
- İzlenme, gelir veya abone sayısı **garanti etme**. YouTube kuralları (YPP eşikleri, Shorts süresi, müzik, "reused content") değişkendir; bunlardan söz ederken güncel kaynağı kontrol et ve tarih ver.

## Depo yapısı

| Yol | Ne |
|---|---|
| `README.md` | Kitin özeti ve hızlı başlangıç |
| `01-strateji.md` | YPP şartları, gelir kaynakları, kanal konumu, 90 günlük plan |
| `02-shorts-fikirleri.md` | Çekime hazır Shorts fikirleri (Kanca, Akış, Süre tablosu; ⭐ = yüksek potansiyel) |
| `03-baslik-aciklama-etiket.md` | Başlık kalıpları, açıklama şablonu, hashtag setleri, sabit yorum |
| `04-cekim-ve-kurgu.md` | Telefonla çekim, kurgu kuralları, ses, kapak, yasal/etik uyarılar |
| `araclar/shorts_yap.sh` | Yatay videodan 1080x1920 Short üreten tek komutluk ffmpeg scripti |
| `araclar/seri2/seri2.py` | "Su Altı Analiz" serisini üreten Python scripti (4K dikey, dondurma + çizim, TTS seslendirme, kapak) |
| `araclar/seri2/specs.json` | Seri 2'nin bölüm tanımları (kanca, segmentler, çizimler, seslendirme) |
| `.claude/agents/` | Bu depo için özel Claude ajanları (aşağıda) |

## Araçlar hakkında bilinmesi gerekenler

- `shorts_yap.sh`: `set -euo pipefail`, metin `textfile` ile verilir (Türkçe karakter ve kaçış sorunu olmasın diye). Ortam değişkenleri: `MOD=crop|blur`, `YAVAS`, `KANCA_SN`, `FONT`. Windows'ta Git Bash/WSL ile, Mac/Linux'ta doğrudan çalışır.
- `seri2.py` **macOS'a özeldir**: `say -v "Cem (Enhanced)" -r 185` ile Türkçe TTS, `/System/Library/Fonts/Supplemental` altındaki Arial Black, libass'lı ffmpeg ister. Bu ortamda (bulut/Linux) uçtan uca çalıştırılamaz; değişiklikleri sözdizimi ve mantık düzeyinde doğrula (`python3 -m py_compile`, JSON kontrolü).
- `specs.json` kuralları:
  - Koordinatlar **1080x1920** düzlemindedir (video 4K'ya ölçeklenir).
  - `clip` 1'den başlar; kaynaktaki `dji_export_*.mov` dosyalarının isim sırasıdır.
  - Hareketli segment: `start`, `end`, isteğe bağlı `speed` → süre = `(end - start) / speed`. Dondurma segmenti: `t` + `dur` (ve `start` yok).
  - `vo`: `[[saniye_ofseti, "cümle"], ...]`; her cümlenin süresi bir sonraki cümleye (veya bölüm sonuna) kadardır. 185 kelime/dk ≈ saniyede ~3 kelime; script sığmayan cümleyi hızlandırır ve `tempo > 1.25` ise `<-- UZUN` uyarısı verir. Cümleleri **slot süresi × 2.5 kelimeyi** geçmeyecek şekilde yaz (ideali saniyede ~2 kelime; Türkçe kelimeler uzun).
  - Çizim tipleri: `line`, `arrow`, `dot`, `ring`, `tag`; renkler: `green`, `red`, `yellow`, `cyan`, `white`, `black`. Etiket stilleri: `Label`, `Good` (✅, "ding" sesi), `Bad` (❌, "buzz" sesi). Yazı konumları: `mid`, `top`, `low`, `bottom`, `big`.
- Üretilen videolar, ara dosyalar (`_tmp/`, `seslendirmeli/`, `kapaklar/`) ve ham çekimler **depoya girmez**.

## Çalışma kuralları

- Bir dosyayı değiştirmeden önce oku; rehberlerdeki mevcut tablo ve başlık biçimini koru.
- Yeni Shorts fikri eklerken `02-shorts-fikirleri.md` tablosunun sütunlarını (Kanca | Akış | Süre) aynen kullan; kanca 2–3 saniyede okunabilmeli (≈ 8 kelimeyi geçmesin).
- Başkasının videosunu kesip yüklemeyi öneren içerik yazma (YPP'de "reused content" reddi). Çocuk içeren havuz çekimleri, havuz kuralları ve müzik telifi için `04-cekim-ve-kurgu.md`'deki uyarılara uy.
- Script değiştirdikten sonra en azından: `bash -n araclar/shorts_yap.sh`, `python3 -m py_compile araclar/seri2/seri2.py`, `python3 -c "import json;json.load(open('araclar/seri2/specs.json'))"`.
- Commit mesajları Türkçe ve kısa olsun (ör. "Seri 2: 4. bölümde seslendirme kısaltıldı").

## Özel ajanlar (`.claude/agents/`)

İş bunlardan birine uyuyorsa Claude ilgili ajana devreder; istersen adıyla da çağırabilirsin ("shorts-senarist ile 5 yeni fikir yaz").

| Ajan | Ne zaman |
|---|---|
| `shorts-senarist` | Yeni Shorts fikri, kanca, sahne akışı, seslendirme metni, yeni seri bölümü |
| `baslik-seo` | Başlık, açıklama, hashtag, sabit yorum, kapak yazısı |
| `video-muhendisi` | `shorts_yap.sh`, `seri2.py`, `specs.json` değişikliği; ffmpeg hatası ayıklama |
| `kod-inceleyici` | Script/specs değişikliklerini commit veya PR öncesi gözden geçirme |
| `arastirmaci` | Güncel YouTube kuralları, trendler, yüzme tekniği iddialarının doğrulanması |
