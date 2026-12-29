// Génère doc/store_listings/nouveautes-1.2.0.json (locale ASC → texte). Aucun prix ni promotion.
const fs = require('fs');
const T = {
  fr: ['Le plan de parcours s’enregistre tout seul, au fur et à mesure, et peut être supprimé.', 'Journal : le formulaire occupe toute la page, et une confirmation évite de perdre une saisie.', 'Montures, séances et plans mieux protégés sur le téléphone.'],
  en: ['Your course plan saves itself as you go, and can now be deleted.', 'Journal: the form fills the page, and a confirmation keeps you from losing what you typed.', 'Mounts, sessions and plans are better protected on your phone.'],
  de: ['Der Parcoursplan speichert sich laufend von selbst und lässt sich jetzt löschen.', 'Tagebuch: Das Formular füllt die ganze Seite, und eine Rückfrage schützt vor verlorenen Eingaben.', 'Pferde, Einträge und Pläne sind auf dem Telefon besser geschützt.'],
  es: ['El croquis se guarda solo a medida que avanzas y ahora se puede eliminar.', 'Diario: el formulario ocupa toda la página y una confirmación evita perder lo escrito.', 'Monturas, recorridos y croquis mejor protegidos en el teléfono.'],
  it: ['Il grafico si salva da solo man mano e ora si può eliminare.', 'Diario: il modulo occupa tutta la pagina e una conferma evita di perdere i dati inseriti.', 'Cavalli, percorsi e grafici meglio protetti sul telefono.'],
  pt: ['O croqui do percurso guarda-se sozinho à medida que avança e já pode ser eliminado.', 'Diário: o formulário ocupa a página inteira e uma confirmação evita perder o que escreveu.', 'Cavalos, percursos e croquis mais bem protegidos no telemóvel.'],
  br: ['O croqui do percurso é salvo sozinho conforme você avança e agora pode ser excluído.', 'Diário: o formulário ocupa a página inteira e uma confirmação evita perder o que foi digitado.', 'Cavalos, percursos e croquis mais bem protegidos no celular.'],
  nl: ['Je parcoursplan wordt vanzelf bewaard terwijl je tekent en kan nu worden verwijderd.', 'Logboek: het formulier vult de hele pagina en een bevestiging voorkomt dat je invoer verliest.', 'Paarden, ritten en plannen zijn beter beschermd op je telefoon.'],
  da: ['Baneskitsen gemmes af sig selv undervejs og kan nu slettes.', 'Logbog: formularen fylder hele siden, og en bekræftelse forhindrer, at indtastninger går tabt.', 'Heste, starter og skitser er bedre beskyttet på telefonen.'],
  no: ['Baneskissen lagres av seg selv underveis og kan nå slettes.', 'Loggbok: skjemaet fyller hele siden, og en bekreftelse hindrer at det du har skrevet går tapt.', 'Hester, runder og skisser er bedre beskyttet på telefonen.'],
  sv: ['Banskissen sparas av sig själv medan du ritar och kan nu raderas.', 'Loggbok: formuläret fyller hela sidan och en bekräftelse hindrar att det du skrivit försvinner.', 'Hästar, starter och skisser är bättre skyddade i telefonen.'],
  fi: ['Ratasuunnitelma tallentuu itsestään työn edetessä, ja sen voi nyt poistaa.', 'Päiväkirja: lomake täyttää koko sivun, ja vahvistus estää kirjoitetun katoamisen.', 'Hevoset, merkinnät ja suunnitelmat ovat puhelimessa paremmin suojassa.'],
  pl: ['Plan parkuru zapisuje się sam na bieżąco i można go teraz usunąć.', 'Dziennik: formularz zajmuje całą stronę, a potwierdzenie chroni przed utratą wpisanych danych.', 'Konie, starty i plany są lepiej chronione w telefonie.'],
  cs: ['Plánek parkuru se průběžně ukládá sám a nově ho lze smazat.', 'Deník: formulář zabírá celou stránku a potvrzení brání ztrátě zadaných údajů.', 'Koně, starty a plánky jsou v telefonu lépe chráněné.'],
  hu: ['A pályarajz munka közben magától mentődik, és mostantól törölhető.', 'Versenynapló: az űrlap kitölti az oldalt, és megerősítés óvja a beírt adatokat.', 'A lovak, a startok és a rajzok jobban védettek a telefonon.'],
  ro: ['Schița parcursului se salvează singură pe măsură ce lucrezi și poate fi acum ștearsă.', 'Jurnal: formularul ocupă toată pagina, iar o confirmare te ferește de pierderea datelor scrise.', 'Caii, parcursurile și schițele sunt mai bine protejate pe telefon.'],
  tr: ['Parkur krokisi siz çizdikçe kendiliğinden kaydedilir ve artık silinebilir.', 'Günlük: form tüm sayfayı kaplar, onay sorusu yazılanların kaybolmasını önler.', 'Atlar, parkurlar ve krokiler telefonda daha iyi korunur.'],
  el: ['Το σχεδιάγραμμα της διαδρομής αποθηκεύεται μόνο του και μπορεί πλέον να διαγραφεί.', 'Ημερολόγιο: η φόρμα καλύπτει όλη τη σελίδα και μια επιβεβαίωση προστατεύει όσα έχουν γραφτεί.', 'Άλογα, συμμετοχές και σχεδιαγράμματα προστατεύονται καλύτερα στο τηλέφωνο.'],
  ru: ['Схема маршрута сохраняется сама по ходу работы, и теперь её можно удалить.', 'Журнал: форма занимает всю страницу, а запрос подтверждения не даёт потерять введённое.', 'Лошади, маршруты и схемы лучше защищены на телефоне.'],
  ar: ['يُحفظ مسار الشوط تلقائيًا أثناء العمل، ويمكن الآن حذفه.', 'السجل: يملأ النموذج الصفحة كاملة، ورسالة تأكيد تمنع ضياع ما كُتب.', 'عند اختيار العربية داخل التطبيق، تُعرض الصفحات من اليمين إلى اليسار.'],
  hi: ['कोर्स मैप काम के साथ-साथ अपने आप सहेजा जाता है और अब हटाया भी जा सकता है।', 'लॉगबुक: फ़ॉर्म पूरे पेज पर खुलता है और पुष्टि का सवाल लिखी हुई जानकारी को खोने से बचाता है।', 'घोड़े, प्रविष्टियाँ और मैप फ़ोन पर बेहतर सुरक्षित हैं।'],
  ja: ['経路図は作業中に自動で保存され、削除もできるようになりました。', '走行記録：入力画面がページ全体に表示され、確認メッセージで入力内容の消失を防ぎます。', '馬、走行記録、経路図のデータ保護を強化しました。'],
  ko: ['코스 배치도가 작업하는 동안 자동으로 저장되며, 이제 삭제할 수도 있습니다.', '주행 일지: 입력 양식이 전체 화면으로 열리고, 확인 메시지가 입력 내용의 손실을 막아 줍니다.', '마필, 주행 기록, 배치도 데이터를 더 안전하게 보호합니다.'],
  zh: ['路线图会在绘制过程中自动保存，现在也可以删除。', '日志：表单占满整页，离开前会先确认，避免丢失已输入的内容。', '马匹、记录和路线图在手机上得到更好的保护。'],
  th: ['แผนผังสนามบันทึกเองระหว่างทำงาน และลบได้แล้ว', 'บันทึก: แบบฟอร์มแสดงเต็มหน้า และมีคำถามยืนยันเพื่อไม่ให้ข้อมูลที่พิมพ์ไว้หายไป', 'ข้อมูลม้า รอบการแข่งขัน และแผนผังได้รับการปกป้องดีขึ้นในโทรศัพท์'],
  vi: ['Sơ đồ lộ trình tự lưu trong lúc vẽ và giờ đã có thể xóa.', 'Nhật ký: biểu mẫu chiếm trọn trang, có hỏi xác nhận để không mất nội dung đã nhập.', 'Ngựa, lượt thi và sơ đồ được bảo vệ tốt hơn trên điện thoại.'],
};
const asc = { 'ar-SA': 'ar', cs: 'cs', da: 'da', 'de-DE': 'de', el: 'el', 'en-AU': 'en', 'en-GB': 'en', 'en-US': 'en', 'es-ES': 'es', 'es-MX': 'es', fi: 'fi', 'fr-CA': 'fr', 'fr-FR': 'fr', hi: 'hi', hu: 'hu', it: 'it', ja: 'ja', ko: 'ko', 'nl-NL': 'nl', no: 'no', pl: 'pl', 'pt-BR': 'br', 'pt-PT': 'pt', ro: 'ro', ru: 'ru', sv: 'sv', th: 'th', tr: 'tr', vi: 'vi', 'zh-Hans': 'zh' };
const out = {};
for (const [loc, l] of Object.entries(asc)) {
  const l3 = T[l]; if (!l3 || l3.length !== 3) throw new Error('manque ' + loc);
  out[loc] = l3.map((x) => '• ' + x).join('\n');
  if (/android|google|play store|gratuit|free\b/i.test(out[loc])) throw new Error('vocabulaire proscrit ' + loc);
}
fs.writeFileSync('doc/store_listings/nouveautes-1.2.0.json', JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log(Object.keys(out).length, 'locales');
