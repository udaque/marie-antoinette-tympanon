# 마리 앙투아네트의 음악 인형

[한국어](https://udaque.github.io/marie-antoinette-tympanon/?lang=ko) · [English](https://udaque.github.io/marie-antoinette-tympanon/?lang=en) · [Français](https://udaque.github.io/marie-antoinette-tympanon/?lang=fr) · [Deutsch](https://udaque.github.io/marie-antoinette-tympanon/?lang=de)

**6.3 아스트라로 찾은 결과**

1784년에 제작된 *La Joueuse de tympanon*의 여덟 곡을 두 성부 악보와 합성 연주로 살펴봅니다. [1번의 선율 비교](https://udaque.github.io/marie-antoinette-tympanon/?lang=ko&air=1&view=compare#listen)에서 인형의 주선율과 비교곡을 차례로 들을 수 있습니다. 색칠한 음은 조를 맞추면 높이가 같은 음입니다. 원래 조와 음 길이는 악보에서 확인할 수 있습니다.

| 번호 | 조사 결과 | 비교 자료 |
| --- | --- | --- |
| I | 원곡 후보 | [Nouvelle Marche](https://rism.online/sources/1001369823) |
| II | 미상 | 검증할 만한 대조 악절을 찾지 못함 |
| III | 미상. 작곡가의 추정 생몰연대와 맞지 않음 | [Pariser Marsch](https://rism.online/sources/453011218) |
| IV | 부분 유사 | [Kozeluch, Sonata in F](https://rism.online/sources/550509621) |
| V | 박물관이 확인한 원곡 | [Gluck, Armide, II, « On s’étonnerait moins »](https://www.gluck-gesamtausgabe.de/gwv/werkregister/eintrag/work-242.html) |
| VI | 미상 | 검증할 만한 대조 악절을 찾지 못함 |
| VII | 부분 유사 | [Hiller, Die Jagd](https://rism.online/sources/200044611) |
| VIII | 부분 유사 | [Guglielmi, L’inganno amoroso](https://rism.online/sources/270001136) |

## 1번과 선행 연구

[스위스 오버엥가딘 문화기록보관소의 관악곡집](https://search.kulturarchiv.ch/item/40698/) 중 네 번째 곡인 *Nouvelle Marche*의 오보에 3마디부터 인형의 첫 11음과 음높이가 같습니다. 행진곡의 음 길이를 절반으로 줄이면 첫 10음의 리듬도 같습니다. 11번째 음의 길이는 다릅니다. 이후 구절은 원본 6–7쪽과 추가 대조해야 합니다.

박물관 설명, 1995년 기사, 글루크 작품목록과 네 언어의 공개 검색에서 이 연결을 제안한 선행 기록을 확인하지 못했습니다. 원곡의 정체와 최초 발견 여부는 모두 미확정입니다. 2026년 12월 29일 조사 기준입니다.

## 기보와 재생

- [파리 국립공예기술박물관 소장품 07501-0001](https://www.arts-et-metiers.net/musee/automate-joueuse-de-tympanon)에 남은 1784년 연주 원통의 두 망치 성부를 [A. W. J. G. Ord-Hume의 1995년 복원 소개 기사](https://mbsgb.org.uk/TMB/V17_B1.pdf#page=15)를 참고해 입력했습니다. 악보 판독 과정에 오차가 있을 수 있습니다.
- 비교 구절은 각 곡의 소장 기록에 제시된 옛 악보의 첫머리와 알프레드 보트켄의 1904년 글루크 주제목록 137쪽을 사용했습니다.
- `airs.js`에 기보와 비교 설정, `languages.js`에 번역, `app.js`에 악보 표시와 Web Audio 재생 코드가 있습니다. 템포와 잔향은 청취를 위해 정했습니다. 실제 인형의 녹음은 사용하지 않았습니다.
- 정적 사이트입니다. 별도 빌드 없이 저장소 루트를 웹 서버로 열 수 있습니다. GitHub Pages는 main 브랜치의 루트를 사용합니다.

## 사진 및 라이브러리

- [Female Dulcimer player-CnAM](https://commons.wikimedia.org/wiki/File:Female_Dulcimer_player-CnAM.jpg) © Als33120, 2016, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). 위키미디어에서 제공하는 사진을 사용했으며 화면에 따라 보이는 영역이 달라집니다. 사진에는 동일한 라이선스가 적용됩니다.
- [abcjs](https://github.com/paulrosen/abcjs) 6.5.2, [MIT](vendor/abcjs-license.md).
- Noto Serif KR, [SIL Open Font License](vendor/Noto-OFL.txt).

