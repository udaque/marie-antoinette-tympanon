const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const codes=['ko','en','fr','de'];
let savedLang;
try{savedLang=localStorage.getItem('lang')}catch{}
let lang=new URLSearchParams(location.search).get('lang')||savedLang||navigator.language.slice(0,2);
if(!codes.includes(lang))lang='ko';
const t=(...a)=>a[codes.indexOf(lang)]||a[0];
const strings={
 titles:['마리 앙투아네트의<br>음악 인형','Marie Antoinette’s<br>musical automaton','L’automate musicien<br>de Marie-Antoinette','Marie Antoinettes<br>Musikautomat'],
 hero:['작은 망치 두 개와 마흔여섯 줄의 현.<br>인형에 새겨진 여덟 곡의 원곡을 찾아갑니다.','Two small hammers, forty-six strings.<br>Trace the origins of the eight tunes on the cylinder.','Deux petits marteaux, quarante-six cordes.<br>Sur la piste des huit airs inscrits sur le cylindre.','Zwei kleine Hämmer, 46 Saiten.<br>Auf den Spuren der acht Melodien auf der Walze.'],
 credit:['6.3 아스트라로 찾은 결과','Findings with 6.3 Astra','Résultats obtenus avec 6.3 Astra','Recherche mit 6.3 Astra'],
 listen:['악보와 연주','Listen & read','Écoute et partitions','Hören & lesen'],research:['조사 노트','Research','Recherche','Recherche'],sources:['출처','Sources','Sources','Quellen'],
 eight:['여덟 곡','Eight airs','Huit airs','Acht Stücke'],all:['8곡 이어 듣기','Play all eight','Écouter les huit airs','Alle acht abspielen'],cancel:['이어 듣기 해제','End playlist','Arrêter la liste','Abspielfolge beenden'],
 whole:['전체 악보','Full score','Partition entière','Ganze Partitur'],match:['선율 비교','Compare melodies','Comparer les airs','Melodien vergleichen'],
 both:['A → B 이어 듣기','A → B in turn','A puis B','A → B nacheinander'],onlyA:['A만','A only','A seul','Nur A'],onlyB:['B만','B only','B seul','Nur B'],
 align:['비교 조성·속도 맞추기','Align pitch and tempo','Ajuster tonalité et tempo','Tonhöhe und Tempo angleichen'],
 confirmed:['원곡 확인','Identified','Identifié','Identifiziert'],unknown:['미상','Unknown','Inconnu','Unbekannt'],similar:['부분 유사','Similar','Similitude','Ähnlich'],clue:['원곡 후보','Possible source','Piste','Hypothese'],
 play:['재생','Play','Lecture','Abspielen'],pause:['일시 정지','Pause','Pause','Pause'],next:['다음 곡','Next air','Air suivant','Nächstes Stück'],prev:['이전 곡','Previous air','Air précédent','Vorheriges Stück'],
 copy:['링크 복사','Copy link','Copier le lien','Link kopieren'],copied:['링크를 복사했습니다','Link copied','Lien copié','Link kopiert'],print:['악보 인쇄','Print score','Imprimer','Drucken'],
 seek:['재생 위치','Position','Position','Position'],speed:['재생 속도','Speed','Vitesse','Tempo'],repeat:['반복','Repeat','En boucle','Wiederholen'],
 score:['채보 자료','Transcription','Relevé','Transkription'],record:['원전 기록','Source record','Notice','Quellennachweis'],notes:['청취 메모','Listening notes','À l’écoute','Hörhinweise'],
 a:['인형의 주선율','Automaton melody','Mélodie de l’automate','Melodie der Figur'],comp:['대조 구절','Excerpt','Extrait','Ausschnitt'],
 bar:['마디','bars','mesures','Takte'],keyD:['라장조','D major','Ré majeur','D-Dur'],keyE:['마장조','E major','Mi majeur','E-Dur'],keyF:['바장조','F major','Fa majeur','F-Dur'],keyG:['사장조','G major','Sol majeur','G-Dur'],key6:['조표 ♯ 2개','Two sharps','Deux dièses','Zwei Kreuze'],
 synth:['합성 연주 · 음표를 누르면 그 자리부터 재생됩니다.','Synthesized playback · Select a note to start there.','Son de synthèse · Touchez une note pour partir de là.','Synthetischer Klang · Zum Starten eine Note wählen.'],
 matchHint:['색으로 표시한 음은 조를 옮겼을 때 음높이가 겹치는 구간입니다.','Color marks matching pitches after transposition.','La couleur indique les hauteurs communes après transposition.','Farbe markiert die nach Transposition gleichen Tonhöhen.'],
 aligned:['B의 소리만 조정합니다. 악보는 원래 조와 음가를 유지합니다.','Only B’s sound is adjusted. Both scores retain their original keys and note values.','Seul le son de B est ajusté. Les partitions gardent leur tonalité et leurs valeurs de notes.','Nur der Klang von B wird angepasst. Tonart und Notenwerte in den Noten bleiben erhalten.'],
 raw:['두 구절을 악보에 적힌 높이와 음 길이로 재생합니다.','Both excerpts play as written at the same quarter-note pulse.','Les extraits sont joués comme écrits, à la même pulsation à la noire.','Beide Ausschnitte erklingen wie notiert im gleichen Viertelpuls.'],
 fail:['재생할 수 없습니다. 소리 설정을 확인해 주세요.','Playback unavailable. Check audio settings.','Lecture impossible. Vérifiez le son.','Wiedergabe nicht möglich. Bitte Audio prüfen.'],
 alt:['두 손의 망치로 팀파논을 연주하는 자동인형','The automaton playing the dulcimer with two hammers','L’automate frappe le tympanon avec deux marteaux','Die Figur spielt mit zwei Schlägeln auf dem Hackbrett'],
};
const T=k=>t(...strings[k]);
const status=a=>T(['clue','unknown','unknown','similar','confirmed','unknown','similar','similar'][a.id-1]);
const translations={
en:[
['The first eleven notes also appear in an anonymous march, Nouvelle Marche.','Start at bar 3 of the oboe part. The first eleven pitches match, and halving the march’s note values also aligns the first ten durations. The march holds the eleventh note while the figure moves on. The catalogue excerpt ends there.','Anonymous · Correlly collection, after 1768','Oboe from bar 3 · pp. 6–7'],
['The two hands trade short notes in this dance in E major.','The right hand runs up and back down by step. The left hand fills the gaps. Similar rising figures turned up in the search, but none matched the rhythm that follows.'],
['Two sustained notes open this air. A similar march comes too late.','After two long notes the melody leaps upward. A passage in Pariser Marsch has the same intervals in a different meter. Its presumed composer, Lambert von Babo, was born in 1790, six years after the automaton was built.','Attributed to Lambert von Babo · manuscript, 1825–1849','Vocal excerpt'],
['The first twelve notes follow the same intervals as a sonata by Koželuh.','After transposition the pitches coincide. The sonata takes four bars with rests where the figure takes two. Even at comparable speeds, the long notes fall in different places.','Leopold Koželuh · manuscript, 1797','Upper keyboard line · first four bars'],
['The shepherdess’s aria from Act II of Gluck’s Armide.','The museum and the Gluck catalogue identify this piece. Compare the vocal line in G major in the 1904 thematic catalogue. The figure holds the end of bar one and adds descending notes in bar two.','Christoph Willibald Gluck · Armide, 1777','Vocal line · 1904 catalogue, p. 137'],
['Listen for chromatic steps and repeated notes in a slow triple meter.','The 1995 account likened the mood to a funeral pavan. That description is not a documented title. Listen for both hands rapidly repeating notes in the middle section.'],
['Thirteen pitches match Hiller’s Die Jagd after transposition, but the meter differs.','The figure leaves a rest before each of the first three notes. Hiller’s tune moves in even eighth notes. The same pattern also occurs in another song, so it cannot establish the source.','Johann Adam Hiller · manuscript, 1770–1830','Tenor excerpt · 1.35.1'],
['A passage in an opera by Guglielmi differs in rhythm and ending.','Both melodies drop in leaps and climb by step. The violin begins at once, while the figure waits one beat. The opera manuscript dates to about 1786, after the automaton was built.','Pietro Alessandro Guglielmi · manuscript, c. 1786','First violin · 1.9.1']
],
fr:[
['Les onze premières notes se retrouvent dans une marche anonyme, la Nouvelle Marche.','À partir de la troisième mesure du hautbois, onze hauteurs coïncident. En divisant par deux les valeurs de la marche, les dix premières durées concordent aussi. La marche tient la onzième note, tandis que l’automate enchaîne. Ici s’arrête l’extrait du catalogue.','Anonyme · recueil de Correlly, après 1768','Hautbois dès la mesure 3 · p. 6–7'],
['Dans cette danse en mi majeur, les deux mains se répondent.','La main droite monte puis redescend par degrés conjoints. La gauche ponctue les silences. Plusieurs débuts se ressemblent, mais le rythme qui suit diffère.'],
['Deux longues notes ouvrent cet air. Une marche similaire est plus tardive.','La mélodie bondit après deux longues notes. Un passage de Pariser Marsch reprend les intervalles dans une autre mesure. Son auteur présumé, Lambert von Babo, est né en 1790, six ans après la fabrication de l’automate.','Attribué à Lambert von Babo · copie de 1825–1849','Extrait de la partie chantée'],
['Les douze premières notes suivent les mêmes intervalles que dans une sonate de Koželuh.','Après transposition, les hauteurs coïncident. La sonate répartit le motif sur quatre mesures avec des silences, l’automate sur deux. Même à des vitesses comparables, les notes longues tombent à des endroits différents.','Leopold Koželuh · copie de 1797','Partie supérieure du clavier · mesures 1 à 4'],
['L’air de la bergère au deuxième acte d’Armide de Gluck.','Le musée et le catalogue Gluck identifient cet air. Comparez la partie vocale en sol majeur du catalogue thématique de 1904. L’automate tient la fin de la première mesure puis ajoute des notes descendantes à la deuxième.','Christoph Willibald Gluck · Armide, 1777','Voix · catalogue de 1904, p. 137'],
['Des demi-tons et des notes répétées dans un mouvement lent à trois temps.','En 1995, l’auteur de l’article a comparé l’atmosphère à une pavane funèbre. Le titre reste inconnu. Au milieu du morceau, les deux mains répètent très vite les mêmes notes.'],
['Treize notes coïncident avec Die Jagd de Hiller après transposition, mais la mesure diffère.','L’automate fait précéder chacune des trois premières notes d’un silence. Hiller emploie des croches régulières. Le motif existe aussi dans un autre chant, ce qui empêche de conclure.','Johann Adam Hiller · copie de 1770–1830','Ténor · extrait 1.35.1'],
['Un air de Guglielmi s’en rapproche, mais le rythme et la fin diffèrent.','Les deux mélodies descendent par sauts avant de remonter par degrés conjoints. Le violon commence aussitôt, l’automate attend un temps. La copie de l’opéra date de 1786 environ, après la fabrication de l’automate.','Pietro Alessandro Guglielmi · copie vers 1786','Premier violon · 1.9.1']
],
de:[
['Die ersten elf Töne finden sich auch in der anonymen Nouvelle Marche.','Ab Takt 3 der Oboe stimmen elf Tonhöhen überein. Halbiert man die Notenwerte des Marsches, passen auch die ersten zehn Tondauern. Beim elften Ton hält die Oboe inne, während die Figur weiterspielt. Hier endet der Katalogauszug.','Anonym · Sammlung Correlly, nach 1768','Oboe ab Takt 3 · S. 6–7'],
['In diesem Tanz in E-Dur wechseln sich die Hände mit kurzen Tönen ab.','Die rechte Hand steigt schrittweise auf und ab. Die linke füllt die Pausen. Ähnliche Aufgänge sind häufig, doch der anschließende Rhythmus stimmt bei keinem Fund überein.'],
['Zwei lange Töne eröffnen das Stück. Ein ähnlicher Marsch entstand später.','Nach zwei langen Tönen springt die Melodie nach oben. Im Pariser Marsch finden sich die gleichen Intervalle in einer anderen Taktart. Der mutmaßliche Komponist Lambert von Babo wurde 1790 geboren, sechs Jahre nach dem Bau des Automaten.','Lambert von Babo zugeschrieben · Abschrift 1825–1849','Gesangsstimme · Auszug'],
['Die ersten zwölf Töne folgen denselben Intervallen wie in einer Sonate von Koželuh.','Nach der Transposition stimmen die Tonhöhen überein. In der Sonate umfasst die Phrase vier Takte mit Pausen, bei der Figur zwei. Auch bei angeglichenem Tempo liegen die langen Töne an anderen Stellen.','Leopold Koželuh · Abschrift 1797','Oberstimme · Takte 1–4'],
['Die Arie der Schäferin aus dem zweiten Akt von Glucks Armide.','Die Zuordnung stammt vom Museum und aus dem Gluck-Werkverzeichnis. Vergleichen Sie die Gesangsstimme in G-Dur aus dem Katalog von 1904. Die Figur hält den letzten Ton des ersten Taktes und ergänzt im zweiten eine absteigende Linie.','Christoph Willibald Gluck · Armide, 1777','Gesang · Katalog von 1904, S. 137'],
['Halbtonschritte und Tonwiederholungen im langsamen Dreiertakt.','Der Artikel von 1995 vergleicht die Stimmung mit einer Trauerpavane. Der Werktitel bleibt unbekannt. Im Mittelteil wiederholen beide Hände sehr rasch einzelne Töne.'],
['Dreizehn Töne stimmen nach Transposition mit Hillers Die Jagd überein. Die Taktart weicht ab.','Vor jedem der ersten drei Töne macht die Figur eine Pause. Hiller verwendet gleichmäßige Achtel. Da das Motiv auch in einem anderen Lied vorkommt, lässt sich die Herkunft nicht sicher bestimmen.','Johann Adam Hiller · Abschrift 1770–1830','Tenorstimme · Auszug 1.35.1'],
['In einer Oper von Guglielmi findet sich ein ähnliches Motiv mit anderem Rhythmus und Schluss.','Beide Melodien springen abwärts und steigen dann schrittweise an. Die Violine setzt sofort ein, die Figur wartet einen Schlag. Die Opernabschrift stammt aus der Zeit um 1786, nach dem Bau des Automaten.','Pietro Alessandro Guglielmi · Abschrift um 1786','Erste Violine · 1.9.1']
]};
const textNodes=$$('#research h2,#research h3,#research p,#research .textlink,#sources h2,#sources p,#sources li:not(:last-child) small');
const copyText={ko:textNodes.map(n=>n.textContent),
en:['Tracing the tunes','How does it remember eight pieces?',
'Clockmaker Peter Kinzing and cabinetmaker David Roentgen built the figure in 1784. Cams and pins on a rotating cylinder guide the arms and time the blows of two hammers that strike the dulcimer strings. Delivered to the French court in 1785, the automaton now belongs to the Musée des Arts et Métiers in Paris.',
'One identification and seven open questions','The museum identifies Air V as an aria by Gluck. For the others, we searched the opening passages indexed by RISM using the intervals between notes. We checked rhythm, meter and dates. A run of matching pitches alone cannot establish a source.',
'Has this been reported before?','The identification of Air V is established. Linking Air I to Nouvelle Marche is a hypothesis from this investigation. As of 29 December 2026, we found no earlier report of this link in the museum description, the 1995 article, the Gluck catalogue or public searches in Korean, English, French and German. Unpublished and unindexed research may exist. Priority remains unknown.',
'The next clue is in Switzerland','The fourth piece in the wind collection in the Upper Engadine archive is Nouvelle Marche. The second has a similar title in reverse order, Marche Nouvelle. Note lengths diverge just as the catalogue excerpt ends. The rest of pages 6–7 still needs to be checked.',
'Archive entry KAOE ID-4230240 ↗','Sources & sound','The two staves represent the two hammers of the 1784 cylinder. Numbering and readings follow the 1995 restoration account. The browser synthesizes a struck-string sound at illustrative tempos with added resonance. This is a listening aid, not a recording of the object.',
'Automaton and musical cylinder, 1784','The Music Box, vol. 17, no. 1, spring 1995, pp. 13–15','Identification of the aria from Armide','Interval search. Each comparison links to its source.'],
fr:['Retrouver les airs','Comment retenir huit morceaux ?',
'En 1784, l’horloger Peter Kinzing et l’ébéniste David Roentgen ont construit cet automate. Sur un cylindre en rotation, des cames et des picots guident les bras et règlent la frappe des marteaux sur les cordes du tympanon. Livré à la cour de France en 1785, il est conservé au Musée des Arts et Métiers à Paris.',
'Un air identifié, sept questions ouvertes','Le musée attribue le cinquième air à Gluck. Pour les autres, nous avons recherché des suites d’intervalles dans les incipits du RISM, puis comparé les rythmes, les mesures et les dates. Des hauteurs identiques ne suffisent pas à établir une filiation.',
'Ce rapprochement était-il déjà connu ?','L’identification du cinquième air est établie. Le lien entre le premier air et la Nouvelle Marche est une hypothèse de cette enquête. Au 29 décembre 2026, nous n’avons trouvé aucune mention antérieure de ce lien dans la notice du musée, l’article de 1995, le catalogue Gluck ou les résultats publics en coréen, anglais, français et allemand. Des travaux inédits ou non indexés peuvent exister. La priorité reste inconnue.',
'La piste suisse','La Nouvelle Marche est la quatrième pièce du recueil pour vents conservé aux archives de Haute-Engadine. Le titre de la deuxième inverse les mots, Marche Nouvelle. Les durées divergent à la fin de l’incipit. Il reste à vérifier les pages 6 et 7 dans leur intégralité.',
'Notice KAOE ID-4230240 ↗','Sources et son','Les deux portées représentent les deux marteaux programmés sur le cylindre de 1784. La numérotation et la lecture suivent le compte rendu de 1995. Le navigateur produit un son de cordes frappées, avec un tempo et une résonance donnés à titre indicatif. Il ne s’agit pas d’un enregistrement de l’automate.',
'Automate et cylindre, 1784','The Music Box, vol. 17, n° 1, printemps 1995, p. 13–15','Identification de l’air d’Armide','Recherche par intervalles. Chaque comparaison renvoie à sa source.'],
de:['Den Melodien auf der Spur','Wie merkt sich die Figur acht Stücke?',
'Der Uhrmacher Peter Kinzing und der Kunsttischler David Roentgen bauten die Figur 1784. Nocken und Stifte auf einer rotierenden Walze steuern die Arme und bestimmen, wann die beiden Schlägel die Saiten des Hackbretts anschlagen. Der Automat kam 1785 an den französischen Hof und befindet sich heute im Musée des Arts et Métiers in Paris.',
'Eine Zuordnung und sieben offene Fragen','Das Museum führt das fünfte Stück auf eine Arie von Gluck zurück. Für die übrigen Stücke suchten wir im RISM nach Intervallfolgen und verglichen Rhythmus, Takt und Datierung. Eine gemeinsame Tonfolge reicht für eine Zuordnung nicht aus.',
'War der Zusammenhang schon bekannt?','Die Zuordnung des fünften Stücks ist bekannt. Die Verbindung zwischen dem ersten Stück und der Nouvelle Marche ist eine Hypothese dieser Untersuchung. Bis zum 29. Dezember 2026 fanden wir weder im Museumskatalog, im Artikel von 1995 und im Gluck-Werkverzeichnis noch bei öffentlichen Recherchen auf Koreanisch, Englisch, Französisch und Deutsch einen früheren Hinweis darauf. Unveröffentlichte oder nicht erfasste Arbeiten sind möglich. Die Priorität ist ungeklärt.',
'Eine Spur in der Schweiz','Die Nouvelle Marche steht an vierter Stelle der Bläsersammlung im Kulturarchiv Oberengadin. Beim zweiten Stück ist die Wortfolge umgekehrt, Marche Nouvelle. Am Ende des Katalogauszugs weichen die Notenwerte ab. Die vollständigen Seiten 6 und 7 stehen zum Vergleich noch aus.',
'Katalogeintrag KAOE ID-4230240 ↗','Quellen und Klang','Die zwei Notensysteme geben die Bewegungen der beiden Schlägel nach der Walze von 1784 wieder. Nummerierung und Lesart folgen dem Bericht von 1995. Der Browser erzeugt einen Saitenklang mit beispielhaftem Tempo und Nachhall. Die Originalfigur wurde dafür nicht aufgenommen.',
'Automat und Spielwalze von 1784','The Music Box, Bd. 17, Nr. 1, Frühjahr 1995, S. 13–15','Zuordnung der Arie aus Armide','Intervallsuche. Jeder Vergleich verweist auf die jeweilige Quelle.']};
function translate(){
 document.documentElement.lang=lang;
 $('#language').value=lang;
 document.title=T('titles').replace('<br>',' ')+' · Tympanon';
 [['h1','titles'],['.heroCopy p','hero'],['.rail-head h2','eight'],['#whole','whole'],['#match','match'],['#choices button','both'],['[data-sound=A]','onlyA'],['[data-sound=B]','onlyB']].forEach(([q,k])=>$(q).innerHTML=T(k));
 $('.heroCopy .by').innerHTML='<i>✧</i>'+T('credit');
 $('figure img').alt=T('alt');
 $$('nav a').forEach((n,i)=>n.textContent=T(['listen','research','sources'][i]));
 $('#compareTools label').lastChild.textContent=T('align');
 textNodes.forEach((n,i)=>n.textContent=copyText[lang][i]);
 $('#photo small').lastChild.textContent=' · '+t('화면에 맞춰 표시 영역 조정','cropped to fit','recadrage à l’écran','Ausschnitt je nach Bildschirm');
 $('#source').textContent=T('score')+' ↗';
 for(const id of ['share','print','prev','next','repeat','seek','speed','tracks','modes','choices']){
   const v=T(({share:'copy',tracks:'eight',modes:'listen',choices:'match'})[id]||id);
   $('#'+id).setAttribute('aria-label',v);if(id!=='tracks'&&id!=='modes'&&id!=='choices')$('#'+id).title=v;
 }
}

