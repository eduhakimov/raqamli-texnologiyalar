# QA jurnali — Raqamli texnologiyalar

## Umumiy tekshiruv (2026-11-28)
- Statik tekshiruv (`tekshir.py`, barcha darslar): 0 xato.
- Brauzer (headless Chrome, har bir sahifa): JS xatolar 0; barcha w-py/w-trace/w-sql/w-web vidjet testlari yechim bilan o‘tdi; har sahifadagi tugmalar bosib ko‘rildi — xato yo‘q; 404 resurs yo‘q; buzilgan rasm yo‘q; © va profil havolasi bor.
- Emoji: manbada emoji bor, lekin dvigatel ularni qurishda SVG ikonga aylantiradi — qurilgan sahifada emoji qoldig‘i 0 (faqat dvigatel bezagi ✎ ☰ — dvigatel egasiga xabar berildi).
- Mobil (375px): toshish topildi (sarlavha, pager — dvigatelda tuzatildi; vidjet panjaralari, jadvallar, uzun fayl nomlari) → `tema.css` oxiriga «QA: mobil toshishdan himoya» bloki qo‘shildi. Natija: 0 sahifa toshadi.
- Mazmun: alohida agent barcha darslarni reja.py/kurs.py bilan solishtirdi, test kalitlari, faktlar, imlo tekshirildi; topilmalar qo‘lda tasdiqlanib tuzatildi (pastda).

## Tuzatildi
- a16: 16.3 sarlavhasi reja bilan mos emas edi («tuzilmaga») → «yagona mantiqiy tuzilishga keltirish» (reja.py bo‘yicha aynan).
- a09: «So‘rovda 16 yosh ishtirok etdi» (2 joy) → «16 nafar respondent».
- m17: test izohi inglizcha qolgan («Trace claims…») → o‘zbekcha.
- m01: UTF-8 bayt soni haqidagi noaniq jumla aniqlashtirildi («‘» 3 bayt, «o‘» jami 4 bayt).
## Ataylab qoldirildi
- Ruscha Excel/Word interfeys nomlari (Сводная таблица, СУММ…) — talaba rus interfeysida ishlashi mumkinligi uchun izoh sifatida.
