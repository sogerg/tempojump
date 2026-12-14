// Génère doc/store_listings/nouveautes-1.1.1.json (locale ASC → texte). Aucun prix ni promotion : la
// promotion a des dates, les Nouveautés restent en ligne.
const fs = require('fs');
const T = {
  fr: ['Le clavier se ferme d’une touche et ne cache plus les champs de saisie.', 'PDF de reconnaissance plus lisible : couleurs et marges bien imprimées.', 'L’écran d’abonnement s’ouvre quand tu veux, en touchant le bandeau du haut.'],
  en: ['The keyboard closes with one tap and no longer hides the fields you fill in.', 'Clearer course walk PDF: colours and margins print properly.', 'Open the subscription screen whenever you like by tapping the bar at the top.'],
  de: ['Die Tastatur schließt mit einem Tipp und verdeckt keine Eingabefelder mehr.', 'Besser lesbares PDF der Parcoursbegehung: Farben und Ränder werden richtig gedruckt.', 'Der Abo-Bildschirm öffnet sich jederzeit mit einem Tipp auf die Leiste oben.'],
  es: ['El teclado se cierra con un toque y ya no tapa los campos.', 'PDF del reconocimiento más claro: colores y márgenes bien impresos.', 'La pantalla de suscripción se abre cuando quieras tocando la barra superior.'],
  it: ['La tastiera si chiude con un tocco e non copre più i campi.', 'PDF della ricognizione più leggibile: colori e margini stampati bene.', 'La schermata di abbonamento si apre quando vuoi toccando la barra in alto.'],
  pt: ['O teclado fecha com um toque e já não tapa os campos.', 'PDF do reconhecimento mais legível: cores e margens bem impressas.', 'O ecrã de subscrição abre quando quiser, tocando na barra do topo.'],
  nl: ['Het toetsenbord sluit met één tik en bedekt de invoervelden niet meer.', 'Duidelijkere pdf van de parcoursverkenning: kleuren en marges worden goed afgedrukt.', 'Open het abonnementsscherm wanneer je wilt door op de balk bovenaan te tikken.'],
  da: ['Tastaturet lukkes med ét tryk og skjuler ikke længere felterne.', 'Tydeligere PDF af banegennemgangen: farver og margener udskrives korrekt.', 'Åbn abonnementsskærmen, når du vil, ved at trykke på linjen øverst.'],
  no: ['Tastaturet lukkes med ett trykk og skjuler ikke lenger feltene.', 'Tydeligere PDF av banegåingen: farger og marger skrives ut riktig.', 'Åpne abonnementsskjermen når du vil ved å trykke på linjen øverst.'],
  sv: ['Tangentbordet stängs med ett tryck och döljer inte längre fälten.', 'Tydligare PDF av bangången: färger och marginaler skrivs ut rätt.', 'Öppna prenumerationsskärmen när du vill genom att trycka på raden högst upp.'],
  fi: ['Näppäimistö sulkeutuu yhdellä napautuksella eikä enää peitä kenttiä.', 'Selkeämpi radankävelyn PDF: värit ja marginaalit tulostuvat oikein.', 'Avaa tilausnäyttö milloin haluat napauttamalla yläreunan palkkia.'],
  pl: ['Klawiatura zamyka się jednym dotknięciem i nie zasłania już pól.', 'Czytelniejszy PDF z oglądania parkuru: kolory i marginesy drukują się poprawnie.', 'Ekran subskrypcji otworzysz w każdej chwili, dotykając paska u góry.'],
  cs: ['Klávesnice se zavře jedním klepnutím a už nezakrývá pole.', 'Čitelnější PDF z prohlídky parkuru: barvy a okraje se tisknou správně.', 'Obrazovku předplatného otevřeš kdykoli klepnutím na lištu nahoře.'],
  hu: ['A billentyűzet egy koppintással bezárul, és már nem takarja el a mezőket.', 'Olvashatóbb PDF a pályabejárásról: a színek és margók helyesen nyomtatódnak.', 'Az előfizetési képernyő bármikor megnyitható a felső sávra koppintva.'],
  el: ['Το πληκτρολόγιο κλείνει με ένα άγγιγμα και δεν κρύβει πια τα πεδία.', 'Πιο ευανάγνωστο PDF αναγνώρισης: χρώματα και περιθώρια τυπώνονται σωστά.', 'Άνοιξε την οθόνη συνδρομής όποτε θέλεις αγγίζοντας τη γραμμή στην κορυφή.'],
  ru: ['Клавиатура закрывается одним касанием и больше не закрывает поля.', 'PDF просмотра маршрута стал понятнее: цвета и поля печатаются правильно.', 'Экран подписки открывается в любой момент касанием строки вверху.'],
  tr: ['Klavye tek dokunuşla kapanır ve artık alanları gizlemez.', 'Daha okunaklı parkur yürüyüşü PDF’i: renkler ve kenar boşlukları doğru yazdırılır.', 'Üstteki çubuğa dokunarak abonelik ekranını istediğin zaman açabilirsin.'],
  ar: ['تُغلق لوحة المفاتيح بلمسة واحدة ولم تعد تحجب الحقول.', 'ملف PDF للمعاينة أوضح: الألوان والهوامش تُطبع كما يجب.', 'افتح شاشة الاشتراك متى شئت بلمس الشريط العلوي.'],
  ro: ['Tastatura se închide cu o atingere și nu mai acoperă câmpurile.', 'PDF-ul recunoașterii e mai clar: culorile și marginile se tipăresc corect.', 'Deschide ecranul de abonament oricând, atingând bara de sus.'],
  hi: ['कीबोर्ड एक टैप में बंद होता है और अब फ़ील्ड नहीं छिपाता।', 'कोर्स वॉक का PDF अधिक साफ़: रंग और हाशिये सही छपते हैं।', 'ऊपर की पट्टी पर टैप करके सदस्यता स्क्रीन कभी भी खोलें।'],
  ja: ['キーボードをワンタップで閉じられるようになり、入力欄が隠れなくなりました。', '下見のPDFが見やすくなりました。色と余白が正しく印刷されます。', '上部のバーをタップすると、いつでも購読画面を開けます。'],
  ko: ['키보드를 한 번 눌러 닫을 수 있고 입력란을 더 이상 가리지 않습니다.', '답사 PDF가 더 선명해졌습니다. 색상과 여백이 제대로 인쇄됩니다.', '상단 막대를 누르면 언제든지 구독 화면을 열 수 있습니다.'],
  zh: ['键盘一点即可关闭，不再遮挡输入框。', '走路线 PDF 更清晰：颜色和页边距正确打印。', '点按顶部横条即可随时打开订阅页面。'],
  th: ['ปิดแป้นพิมพ์ได้ด้วยการแตะครั้งเดียว และไม่บังช่องกรอกอีกต่อไป', 'PDF การเดินดูสนามอ่านง่ายขึ้น สีและขอบกระดาษพิมพ์ถูกต้อง', 'แตะแถบด้านบนเพื่อเปิดหน้าสมัครสมาชิกได้ทุกเมื่อ'],
  vi: ['Bàn phím đóng lại chỉ với một chạm và không còn che các ô nhập.', 'PDF khảo sát rõ hơn: màu sắc và lề được in đúng.', 'Mở màn hình đăng ký bất cứ lúc nào bằng cách chạm vào thanh trên cùng.'],
};
const asc = { 'ar-SA': 'ar', cs: 'cs', da: 'da', 'de-DE': 'de', el: 'el', 'en-AU': 'en', 'en-GB': 'en', 'en-US': 'en', 'es-ES': 'es', 'es-MX': 'es', fi: 'fi', 'fr-CA': 'fr', 'fr-FR': 'fr', hi: 'hi', hu: 'hu', it: 'it', ja: 'ja', ko: 'ko', 'nl-NL': 'nl', no: 'no', pl: 'pl', 'pt-PT': 'pt', ro: 'ro', ru: 'ru', sv: 'sv', th: 'th', tr: 'tr', vi: 'vi', 'zh-Hans': 'zh' };
const out = {};
for (const [loc, l] of Object.entries(asc)) {
  let l3 = T[l]; if (!l3 || l3.length !== 3) throw new Error('manque ' + loc);
  if (loc === 'en-US') l3 = l3.map((x) => x.replace('colours', 'colors'));
  out[loc] = l3.map((x) => '• ' + x).join('\n');
  if (/android|google|play store|gratuit|free\b/i.test(out[loc])) throw new Error('vocabulaire proscrit ' + loc);
}
fs.writeFileSync('doc/store_listings/nouveautes-1.1.1.json', JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log(Object.keys(out).length, 'locales');
