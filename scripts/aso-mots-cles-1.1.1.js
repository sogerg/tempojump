// ASO 1.1.1 (13/12/2026) : sous-titres et mots-clés des 29 fiches, sans répéter le nom ni le sous-titre.
// Les rangs qui ont motivé ces choix sont dans STATUS.md. Usage : node scripts/aso-mots-cles-1.1.1.js
const fs = require("fs"), path = require("path");
const D = path.join(__dirname, "..", "doc", "store_listings");
const F = {
  fr: ["Calcul & reco de parcours CSO", "distance,obstacle,saut,équitation,cavalier,galop,poney,contrat,plan,barre,calculateur,reconnaissance"],
  "fr-CA": [null, "calcul,parcours,reconnaissance,reco,cso,équitation,équestre,cavalier,galop,poney,contrat,plan,barre"],
  en: ["Show Jumping Course Walk", "calculator,distance,related,striding,canter,combination,equestrian,rider,pony,pole,grid,hunter"],
  "en-GB": ["Showjumping Distances & Poles", "calculator,walk,course,show,jumping,striding,canter,related,combination,equestrian,pony,metronome"],
  "en-AU": ["Showjumping Distances & Poles", "calculator,walk,course,show,jumping,striding,canter,related,combination,equestrian,pony,gridwork"],
  de: ["Parcours abgehen & Distanzen", "Pferd,Galoppsprünge,berechnen,Distanzrechner,Springreiten,Reiten,Reiter,Pony,Turnier,Stangen,Planer"],
  es: ["Calcular Trancos y Distancias", "calculadora,salto,obstáculos,recorrido,galope,hípica,equitación,jinete,poni,pista,barras,concurso"],
  "es-MX": [null, "trancos,calcular,calculadora,distancia,obstaculos,galope,hipica,equitacion,jinete,poni,pista,barras"],
  it: ["Calcolo Distanze e Percorso", "ricognizione,salto,ostacoli,galoppo,equitazione,cavaliere,pony,concorso,barriere,tempi,calcolatore"],
  nl: ["Parcours verkennen & afstanden", "paard,galopsprongen,berekenen,springen,ruiter,paardrijden,pony,wedstrijd,combinatie,balken,galop"],
  pt: ["Calcular Distâncias e Percurso", "calculadora,salto,obstáculos,reconhecimento,galope,equitação,hipismo,cavaleiro,pónei,prova,lances"],
  sv: [null, "galoppsprång,beräkna,banhoppning,hoppning,bana,hinder,ridning,ridsport,ryttare,ponny,tävling,bommar"],
  da: [null, "beregn,beregner,springning,bane,forhindring,ridning,ridesport,rytter,pony,stævne,kombination,bomme"],
  no: [null, "beregn,kalkulator,sprangridning,bane,hinder,ridning,rytter,ponni,stevne,kombinasjon,bommer"],
  fi: [null, "hevonen,laske,laskuri,esteratsastus,rata,ratsastus,ratsastaja,poni,kilpailu,sarja,puomit,askelväli"],
  pl: ["Foule, Odległości i Parkur", "koń,skoki,przeszkody,kalkulator,trasa,plan,jeździectwo,jeździec,kucyk,zawody,drągi,szereg,galop"],
  cs: [null, "kůň,koně,skok,cval,parkur,skákání,výpočet,kalkulačka,jezdectví,jezdec,pony,závody,kavalety,kombinace"],
  hu: [null, "ló,vágta,vágtaugrás,számítás,kalkulátor,díjugratás,pályabejárás,akadály,lovaglás,lovas,póni,verseny"],
  ro: [null, "cal,fulee,calcul,calculator,sărituri,obstacole,parcurs,echitație,hipism,călăreț,ponei,concurs,bare"],
  el: [null, "άλογο,καλπασμός,υπολογισμός,εμπόδια,υπερπήδηση,ιππασία,ιππικός,αναβάτης,πόνι,αγώνας,συνδυασμός"],
  tr: [null, "dörtnal,fule,hesapla,hesaplama,engel,atlama,binicilik,binici,midilli,yarışma,konkur,kombinasyon"],
  ru: [null, "галоп,темпы,расчет,калькулятор,конкур,препятствия,прыжки,конный,всадник,пони,дистанция,просмотр"],
  vi: [null, "tính,cưỡi,nhảy,vượt,chướng ngại,rào,kỵ sĩ,thi đấu,pony,phi,đường đua,luyện tập,mã thuật"],
  th: [null, "คำนวณ,ขี่ม้า,กระโดด,เครื่องกีดขวาง,นักขี่ม้า,โพนี่,แข่งขัน,ควบม้า,กีฬาขี่ม้า,เดินสนาม,ระยะก้าว"],
  hi: [null, "घोड़ा,कदम,गणना,कैलकुलेटर,शो जंपिंग,बाधा,घुड़सवारी,सवार,टट्टू,प्रतियोगिता,सरपट,अश्वारोही"],
  ar: [null, "حساب,حاسبة,خطوة,خيل,خيول,قفز,حواجز,فروسية,فارس,مهر,مسابقة,ركوب,عدو,تدريب,مشي"],
  ko: [null, "승마,장애물,비월,구보,계산기,답사,라이더,기수,포니,대회,말타기,걸음수,콤비네이션,훈련"],
  ja: [null, "歩幅,乗馬,馬術,障害,飛越,駈歩,完歩,下見,騎手,ポニー,競技会,計算機,ライダー,歩数,コンビネーション"],
  zh: [null, "马术,骑马,障碍赛,跳跃,步数,计算器,骑手,小马,比赛,行程,跨度,训练,组合,场地障碍"],
};
const mots = (s) => s.toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter((w) => w.length > 1);
let ko = 0;
for (const [l, [sous, cles]] of Object.entries(F)) {
  const f = path.join(D, l + ".md"); let t = fs.readFileSync(f, "utf8");
  const champ = (titre) => new RegExp("(" + titre.replace(/[()]/g, "\\$&") + "[^\\n]*\\n\\r?\\n?)([^\\r\\n]+)");
  const nom = t.match(champ("## App Name"))[2];
  if (sous) t = t.replace(champ("### Subtitle"), (_, a) => a + sous);
  const st = t.match(champ("### Subtitle"))[2];
  t = t.replace(champ("### Keywords"), (_, a) => a + cles);
  const deja = new Set([...mots(nom), ...mots(st)]);
  const dup = mots(cles).filter((w) => deja.has(w)), tous = cles.split(",");
  const pb = [];
  if ([...cles].length > 100) pb.push("mots-clés " + [...cles].length);
  if ([...st].length > 30) pb.push("sous-titre " + [...st].length);
  if (dup.length) pb.push("répétés " + dup); if (new Set(tous).size !== tous.length) pb.push("doublon interne");
  console.log(l.padEnd(6), String([...st].length).padStart(2), String([...cles].length).padStart(3), st, pb.length ? " <<< " + pb.join(" ; ") : "");
  if (pb.length) ko++; else fs.writeFileSync(f, t);
}
console.log(ko ? ko + " fiche(s) à corriger" : "29 fiches conformes"); process.exit(ko ? 1 : 0);
