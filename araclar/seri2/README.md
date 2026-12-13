# Seri 2: Su Altı Analiz (üretim scripti)

`su-alti-yuzme` klasöründeki DJI su altı çekimlerinden 5 bölümlük dikey seri üretir:
- 2160x3840 (4K dikey), 30 fps; video donar ve üzerine çizgi, nokta ve etiket çizilir (ASS çizimleri)
- Orijinal sesli sürüm ve "Cem (Enhanced)" Türkçe TTS ile seslendirmeli sürüm
- Kapaklar (1080x1920 JPG)

Mac'te çalıştırma:
```
cd ~/Desktop/su-alti-yuzme/SERI2_SU_ALTI_ANALIZ/_kaynak
python3 seri2.py specs.json            # tüm bölümler
python3 seri2.py specs.json --covers   # kapaklar
python3 seri2.py specs.json --frames   # çizim koordinatlarını seçmek için ızgaralı kareler
python3 seri2.py specs.json --vo       # sadece seslendirme
```
`specs.json` içindeki çizim koordinatları 1080x1920 düzlemindedir.
