// Texte promotionnel App Store de l'offre du 01/01 au 31/03/2027 (modifiable sans examen).
// À poser le 01/01 sur la version en vente, à retirer le 01/04 (rappels datés dans docs/rappels).
// « plus de 30 % » : la remise va de 32 à 35 % selon le pays.
const fs = require('fs');
const T = {
  fr: 'Du 1er janvier au 31 mars : plus de 30 % de réduction sur la première année de l’abonnement annuel. Et toujours 30 jours gratuits à la première ouverture.',
  en: 'January 1 to March 31: more than 30% off your first year with the yearly plan. And still free for 30 days from first launch.',
  de: '1. Januar bis 31. März: über 30 % Rabatt auf das erste Jahr im Jahresabo. Und weiterhin 30 Tage gratis ab dem ersten Start.',
  es: 'Del 1 de enero al 31 de marzo: más del 30 % de descuento en el primer año del plan anual. Y siempre 30 días gratis desde la primera apertura.',
  it: 'Dal 1° gennaio al 31 marzo: oltre il 30% di sconto sul primo anno del piano annuale. E sempre 30 giorni gratis dal primo avvio.',
  pt: 'De 1 de janeiro a 31 de março: mais de 30 % de desconto no primeiro ano do plano anual. E sempre 30 dias grátis desde a primeira abertura.',
  nl: '1 januari t/m 31 maart: ruim 30% korting op het eerste jaar van het jaarabonnement. En nog steeds 30 dagen gratis vanaf de eerste start.',
  da: '1. januar til 31. marts: over 30 % rabat på det første år med årsabonnementet. Og stadig 30 dage gratis fra første åbning.',
  no: '1. januar til 31. mars: over 30 % rabatt på det første året med årsabonnement. Og fortsatt 30 dager gratis fra første åpning.',
  sv: '1 januari till 31 mars: över 30 % rabatt på första året med årsabonnemanget. Och fortfarande 30 dagar gratis från första starten.',
  fi: '1.1.–31.3.: yli 30 % alennus vuositilauksen ensimmäisestä vuodesta. Ja edelleen 30 päivää ilmaiseksi ensimmäisestä avauksesta.',
  pl: 'Od 1 stycznia do 31 marca: ponad 30% zniżki na pierwszy rok planu rocznego. I nadal 30 dni za darmo od pierwszego uruchomienia.',
  cs: 'Od 1. ledna do 31. března: sleva přes 30 % na první rok ročního předplatného. A stále 30 dní zdarma od prvního spuštění.',
  hu: 'Január 1. és március 31. között: több mint 30% kedvezmény az éves előfizetés első évére. És továbbra is 30 nap ingyen az első indítástól.',
  el: '1 Ιανουαρίου έως 31 Μαρτίου: πάνω από 30% έκπτωση στον πρώτο χρόνο της ετήσιας συνδρομής. Και πάντα 30 ημέρες δωρεάν από το πρώτο άνοιγμα.',
  ru: 'С 1 января по 31 марта: скидка более 30 % на первый год годовой подписки. И по-прежнему 30 дней бесплатно с первого запуска.',
  tr: '1 Ocak – 31 Mart: yıllık planın ilk yılında %30’dan fazla indirim. Ve ilk açılıştan itibaren yine 30 gün ücretsiz.',
  ar: 'من 1 يناير إلى 31 مارس: خصم يزيد على 30% على السنة الأولى من الاشتراك السنوي. ولا تزال أول 30 يومًا مجانية منذ أول تشغيل.',
  ro: '1 ianuarie – 31 martie: peste 30% reducere la primul an al abonamentului anual. Și în continuare 30 de zile gratuite de la prima deschidere.',
  hi: '1 जनवरी से 31 मार्च: वार्षिक प्लान के पहले साल पर 30% से ज़्यादा की छूट। और पहली बार खोलने से 30 दिन अब भी मुफ़्त।',
  ja: '1月1日〜3月31日：年間プランの初年度が30％以上お得。初回起動から30日間の無料期間もこれまで通りです。',
  ko: '1월 1일~3월 31일: 연간 요금제 첫해 30% 이상 할인. 첫 실행부터 30일 무료도 그대로입니다.',
  zh: '1月1日至3月31日：年度订阅首年优惠超过30%。首次打开后仍可免费使用30天。',
  th: '1 ม.ค. – 31 มี.ค.: ลดมากกว่า 30% ในปีแรกของแพ็กเกจรายปี และยังใช้ฟรี 30 วันนับจากการเปิดครั้งแรก',
  vi: 'Từ 1/1 đến 31/3: giảm hơn 30% cho năm đầu của gói năm. Và vẫn miễn phí 30 ngày kể từ lần mở đầu tiên.',
};
const asc = JSON.parse(fs.readFileSync('doc/store_listings/nouveautes-1.1.1.json', 'utf8'));
const code = (l) => ({ 'ar-SA': 'ar', 'zh-Hans': 'zh' })[l] || l.slice(0, 2);
const out = {};
for (const l of Object.keys(asc)) { const x = T[code(l)]; if (!x || [...x].length > 170) throw new Error(l + ' ' + (x && [...x].length)); out[l] = x; }
fs.writeFileSync('doc/store_listings/promo-hiver-2027.json', JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log(Object.keys(out).length, 'locales');
