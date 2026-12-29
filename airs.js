// Reading of the two hammer lines of the 1784 cylinder, Musée des Arts et Métiers 07501-0001.
// ABC notation, sixteenth-note units. Each array entry contains one bar per hand.
const airs=[];
function add(meter,key,bpm,segments){
  const hands=[[],[]];
  for (const [repeat,hi,lo] of segments) {
    for(let j=0;j<repeat;j++){
      hands[0].push(...hi.split('|')); hands[1].push(...lo.split('|'));
    }
  }
  airs.push({meter,key,bpm,hands});
}
add(2,'D',86,[
[2,"d'2aa a2g2|f2ff f2e2|d2ef g2f2|e2ee e2e2|f^gab a2g2|a2ee c4",
"D2F2 F2E2|D2A2 A2G2|F2ED C2D2|A6 C2|D4 E4|A2c2 A4"],
[2,"e2ee e2za|gfed d2c2|d2df f2e2|f2fa a2g2|zd'bg fedc|d2dd d4",
"A2c2 A2F2|G2^G2 A4|F2D2 A4|D2DF F2E2|D2G2 A2A2|FDFA F4"]
]);
add(2,'E',84,[
[1,"e4 fgab|a2g2 b2b2|agfe e2d2|z2e2 z2f2|g2^a2 b2g2|fedc c2z2",
"z2E2 C4|E4 G4|A4 B4|G4 F4|E2C2 B,2E2|F4 z2B2"],
[1,"e4 fgab|a2g2 b2b2|agfe e2d2|z2e2 z2f2|g2^a2 b2g2|fedc z4",
"z2E2 C4|E4 G4|A4 B4|G4 F4|E2C2 B,2E2|F4 B4"],
[2,"z2b2 b=agf|z2a2 a2g2|e2d2 f2e2|zg zf za zg|a2e'2- e'bag|gfed e4",
"C4 F4|B,2F2 E4|G2F2 A2G2|E2C2 F2E2|G4 A4|B4 E4"]
]);
add(3,'D',108,[
[2,"d12|e12|z2f2 a2b2 c'2d'2|b4 a8|g4 e4 f4|z2e2 z2c2 z2d2|e2f2 g4 f4|f8 e4",
"z4 D4 F4|z4 A4 c4|d12|G4 F4 D4|E4 C4 D4|G4 E4 F4|C8 D4|A12"],
[2,"a4 g2e2 f4|e4 g4 f4|z2b2 c'2d'2 e'2d'2|d'4 c'2b2 a4|z2b2 z2c'2 z2d'2|e'2d'2 c'2b2 a2g2|f4 g2e2 d2c2|c8 d4",
"z4 c4 d4|c4 A4 d4|G8 ^G4|A12|G4 E4 D4|C12|D4 G4 A4|D12"]
]);
add(3,'E',85,[
[2,"e2eg f2d2 e4|g2gb a2f2 g4|gb^ac' b2g2 fedc|d2dc c4 d4",
"E4 C4 E4|E4 B,4 E4|E4 z2E2 F4|B2B^A A4 B4"],
[1,"d2de f4 d4|e2ef g2f2 e4|gabc' b2g2 gfed|e2ed d4 e4",
"B2Bc d4 B4|G2GA B2A2 G4|EFGA G4 A2GF|G2GF F4 G4"],
[1,"d2de f4 d4|e2ef g2f2 e4|gabc' b2g2 gfed|e2ed d4 e4",
"B2Bc d4 B4|G2GA B2A2 G4|EFGA G4 A2GF|G2GF F4 E4"]
]);
add(3,'D',94,[
[1,"f2g2 f2e2 d4|a4 g2f2 e2d2|e2f2 e2d2 z2g2|g4 f2e2 f2g2|a4 b2c'2 d'2e'2|d'2c'2 b2a2 g2f2|g2e2 d4 e4|e4 f2e2 f2g2",
"D8 F2D2|E12|A8 c4|d8 A2G2|F8 E4|E4 A4 B4|G4 A4 A4|D8 D2E2"],
[1,"a4 b2c'2 d'2e'2|d'2c'2 b2a2 g2f2|g2e2 d4 c4|c2d2 z2e2 f2g2|a2b2 a4 f2g2|a2b2 a4 e2a2|b2c'2 d'2b2 c'2a2|b2=g2 e2d2 c2d2",
"F8 D4|A4 =G4 ^G2=G2|G4 A4 A4|C12|d4 z2d2 z4|c4 z2c2 c4|d4 B4 =G4|E12"],
[1,"c2e2 a2z2 c'2b2|b4 ^g2b2 d'2c'2|e'2c'2 a4 ^g4|a8 ^g2=g2|f2g2 f2e2 d4|a4 g2f2 e2d2|e2f2 e2d2 z2g2|g4 f2e2 f2g2",
"A4 A2A2 z4|E2E2 z4 C4|C4 E4 E4|A12|D8 F2D2|E12|A8 c4|d8 A2G2"],
[1,"a4 b2c'2 d'2e'2|d'2c'2 b2a2 g2f2|g2e2 d4 e4|e4 f2e2 f2g2|a4 b2c'2 d'2e'2|d'2c'2 b2a2 g2f2|g2e2 d4 c4|d12",
"F8 D4|A4 A4 ^G4|=G4 A4 A4|D4 z4 D2E2|F8 D4|A4 =G4 ^G2=G2|G4 A4 A4|D12"]
]);
add(3,'D',74,[
[1,"b4 d'4 c'4|c'2b2 ^a2b2 b4|g4 f4 e4|d2e2 f2g2 f4|z2f2 z2=a2 z2d'2|z2c'2 z2b2 z2a2|z2b2 a2g2 f2e2|d12",
"B,8 F4|G8 D4|E4 F4 ^A4|B,8 D4|D4 C4 B,4|A4 G4 F4|G4 A8|z4 D4 E4"],
[1,"z4 a4 f4|z2e2 f2g2 f2e2|z2d2 z2e2 z2f2|eeee eeez z4|g4 ^a4 c'4|z2d'2 z2^a2 z2b2|z2e'2 d'2c'2 b2^a2|b12",
"F8 D2F2|A8 ^A4|B,4 C4 D4|dddd ddd=c ^c4|z4 C4 =A4|B,4 F4 G4|E4 F4 F4|B4 F4 B,4"]
]);
add(3,'D',105,[
[2,"z2d2 z2f2 z2e2|d2f2 a4 g4|f4 a4 d'4|c'2b2 a8|b2c'2 d'2b2 a4|g8 f4|b2a2 g4 f4|f8 e4",
"D4 A4 G4|F8 E4|D8 F4|A8 A4|G8 F4|E4 C4 D4|G8 ^G4|A12"],
[2,"z2a2 z2^g2 z2=g2|z2f2 z2e2 z2f2|z2b2 z2c'2 z2d'2|d'8 c'4|z2g2 z2f2 z2e2|z2a2 z2g2 z2f2|e2g2 f4 e2d2|d12",
"A4 B4 c4|d4 c4 d4|G4 E4 D4|z4 A4 A4|B4 A4 G4|F4 E4 D4|G4 A4 A4|D12"]
]);
add(4,'D',98,[
[2,"z4 d'6a2 z2f2|z4 d6e2 f2g2|a2g2f2e2 f4 d4|z2a2 b2c'2- c'2b2c'2d'2-|d'2c'2d'2e'2 e'4 c'4|c'2b2a2^g2 a8",
"D8 A4 F4|D8 A8|A8 D8|A8 ^G8|A12 ^G4|A4 E4 A8"],
[1,"z4 a4 =g2f2e2d2|z2e2z2f2 f4 e4|z2a2g2f2 f4 e4|z2a2z2c'2 z2b2z2a2|a2b2c'2d'2 c'2b2a2g2|f2e2d2c2 c4 d4",
"A8 G2F2E2D2|C4 D4 A8|F4 G4 A8|F4 D4 A4 G4|G8 G8|A8 D8"],
[1,"z4 a4 g2f2e2d2|z2e2z2f2 f4 e4|z2a2g2f2 f4 e4|z2a2z2c'2 z2b2z2a2|a2b2c'2d'2 c'2b2a2g2|f2e2d2c2 c4 d4",
"A8 G2F2E2D2|C4 D4 A8|F4 G4 A8|F4 D4 A4 G4|G8 G8|A8 D8"]
]);

const gluck='https://s9.imslp.org/files/imglnks/usimg/e/e7/IMSLP357388-PMLP577203-bub_gb_2UQQAAAAYAAJ_wotquenne_catalog_Gluck_de.pdf#page=148';
const findings=[
['원곡 후보','인형의 첫 열한 음이 익명의 행진곡 〈Nouvelle Marche〉와 겹칩니다.',
'행진곡의 앞 두 마디를 지나면 인형과 같은 높이의 음이 11개 이어집니다. 행진곡 음 길이를 절반으로 줄이면 처음 10음의 리듬도 같습니다. 다음 음을 행진곡은 길게 끌고 인형은 짧게 칩니다. 여기에서 공개된 발췌가 끝납니다.',
{title:'Nouvelle Marche',credit:'작곡가 미상 · Correlly 편곡집, 1768년 이후',id:'1001369823',ref:'오보에 3마디부터 · 6–7쪽',count:3,meter:4,key:'D',shift:0,ratio:2,part:"d'4a2a2 a4g4|f4f2f2 f4e4|d8",end:'d2',match:11}],
['미상','양손이 짧은 음을 주고받는 마장조 춤곡입니다.',
'오른손이 한 음씩 올라갔다 내려오고, 짧게 쉬는 동안 왼손이 박을 채웁니다. 비슷한 상행 음형은 여럿 있지만 뒤따르는 리듬까지 맞는 자료를 확인하지 못했습니다.'],
['미상','긴 두 음으로 시작합니다. 비슷한 선율의 행진곡은 제작 연대와 맞지 않습니다.',
'첫 두 마디를 긴 음으로 채우고 셋째 마디부터 위로 뛰어오릅니다. 〈Pariser Marsch〉에 음정 간격이 같은 구절이 있지만 박자가 다릅니다. 이 곡의 작곡자로 추정되는 바보는 인형이 만들어지고 6년 뒤인 1790년에 태어났습니다.',
{title:'Pariser Marsch',credit:'람베르트 폰 바보 추정 · 1825–1849년 필사본',id:'453011218',ref:'노래 성부 중 일부분',count:4,meter:4,key:'F',shift:9,ratio:1,part:'F2G2|A6c2 d2e2 f2d2|c8',match:9}],
['부분 유사','코젤루흐의 소나타와 처음 열두 음의 움직임이 같습니다.',
'조를 옮기면 두 선율이 같은 높이로 진행합니다. 소나타가 네 마디에 걸쳐 쉬어 가는 구절을 인형은 두 마디로 연주합니다. 박을 맞춰도 음을 길게 끄는 자리가 다릅니다.',
{title:'Sonata in F · PosK XII:23',credit:'레오폴트 코젤루흐 · 1797년 필사본',id:'550509621',ref:'건반 상성부 · 첫 4마디',count:2,meter:3,key:'F',shift:11,ratio:2,part:'F4 F4 A4|G2E2 F4 z4|A4 A4 c4|B2G2 A4 z4',match:12}],
['원곡 확인','글루크의 오페라 《아르미드》 2막에 등장하는 목동 소녀의 아리아입니다.',
'소장 박물관과 글루크 작품목록에서 확인한 곡입니다. 1904년 주제목록의 사장조 선율과 비교해 보세요. 인형은 첫 마디 끝을 길게 누르고 둘째 마디의 빈자리를 하행하는 음들로 채웁니다.',
{title:'On s’étonnerait moins',credit:'크리스토프 빌리발트 글루크 · Armide, 1777',url:gluck,ref:'1904년 주제목록 137쪽 · 노래 성부',count:5,meter:3,key:'G',shift:7,ratio:1,part:'B2c2 B2A2 G2d2|d4 c4 z4|A2B2 A2G2 F3c|c4 B2z2 z2c2|d4 e2f2 g2a2',match:6}],
['미상','느린 세 박자에 반음이 섞입니다. 중간의 반복음에 귀 기울여 보세요.',
'1995년 해설에서는 이 곡의 분위기를 장송 파반느에 비유했습니다. 곡명으로 확인된 표현은 아닙니다. 가운데 부분에서 빠르게 반복하는 두 손의 음이 특히 두드러집니다.'],
['부분 유사','힐러의 《사냥》과 열세 음의 간격이 겹치지만 박자는 다릅니다.',
'인형은 쉼표 사이에 세 음을 놓습니다. 힐러의 노래는 같은 음형을 일정한 8분음표로 이어 갑니다. 같은 구절이 다른 노래에도 나타나므로 이 일치만으로 곡명을 정하기 어렵습니다.',
{title:'Die Jagd',credit:'요한 아담 힐러 · 1770–1830년 필사본',id:'200044611',ref:'테너 성부 · 1.35.1 중 발췌',count:4,meter:2,key:'G',shift:7,ratio:0.5,part:"G2B2 A2G2|B2d2 c2B2|d2g2 f2e2|d6",match:13}],
['부분 유사','굴리엘미의 오페라에서 닮은 선율이 나옵니다. 끝맺음과 리듬이 다릅니다.',
'높은 음에서 차례로 뛰어 내려온 뒤 한 음씩 올라갑니다. 비교곡은 곧바로 시작하지만 인형은 한 박 쉬고 들어옵니다. 비교한 오페라 필사본은 1786년경 자료로, 인형 제작 이후의 기록입니다.',
{title:'L’inganno amoroso',credit:'피에트로 알레산드로 굴리엘미 · 1786년경 필사본',id:'270001136',ref:'제1바이올린 · 1.9.1 중 발췌',count:3,meter:4,key:'D',shift:12,ratio:1,part:'d8 A8|F2z2 D4 E4 F4|G8 A2G2F2E2|D2z2',match:11}]
];
airs.forEach((a,i)=>{
  [a.status,a.intro,a.observation,a.other]=findings[i];
  a.id=i+1; a.roman=['I','II','III','IV','V','VI','VII','VIII'][i];
  a.url='https://mbsgb.org.uk/TMB/V17_B1.pdf#page='+(i<2?15:i<5?16:17);
  if(a.other) a.other.url ||= 'https://rism.online/sources/'+a.other.id;
});
