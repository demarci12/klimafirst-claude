export interface Topic { title: string; text: string; link: [string, string] }

/** Helyzetek, amelyek egy adott kerületben vagy városban jellemzően felmerülnek */
export const topics: Record<string, Topic> = {
  csaladi: {
    title: 'Családi ház: egy erős gép vagy több kisebb?',
    text: 'Egyetlen nagy klíma a nappaliban ritkán hűti le a hálószobákat is, mert a hideg levegő nem fordul be a folyosóra. Két-három helyiségnél a multisplit egy kültéri egységgel dolgozik, külön gépekkel viszont az egyik hibája nem állítja le a többit. Az ajánlatban mindkét változatot kiszámoljuk, ha a ház adottságai engedik.',
    link: ['Multi split vagy külön klímák? Összehasonlítás és árak', '/szolgaltatasok/multi-split-klima'],
  },
  futes: {
    title: 'Ha fűteni is szeretne a klímával',
    text: 'Tavasszal és ősszel az inverteres klíma gazdaságosan kiegészítheti a gázfűtést. Téli használathoz a modell fagypont alatti teljesítményét kell nézni, a kültéri egységet pedig úgy elhelyezni, hogy a leolvasztás vize ne fagyjon járdára vagy lépcsőre. A felmérésnél megmondjuk, melyik helyiségnél van ennek értelme.',
    link: ['Fűtés klímával részletesen', '/szolgaltatasok/futes-klimaval'],
  },
  tarsashaz: {
    title: 'Társasház és lakótelepi lakás',
    text: 'A homlokzat a legtöbb házban közös tulajdon, ezért a kültéri egységhez társasházi hozzájárulás kellhet. Vásárlás előtt kérdezze meg a közös képviselőt, hova engedik a gépet, és hogyan kell elvezetni a kondenzvizet. Ha van rá mód, az erkélyen belüli elhelyezés kevesebb egyeztetéssel jár, és később könnyebb a tisztítás is.',
    link: ['Kell-e engedély a kültéri egységhez?', '/tudastar/klima-kulteri-egyseg-engedely'],
  },
  uj: {
    title: 'Új építés vagy felújítás: előbb a csövezés',
    text: 'Amíg nyitva vannak a falak, a hűtőcső, a kábel és a kondenzvíz útja rejtve kiépíthető, a gép pedig később is felkerülhet. Meglévő előcsövezésnél ellenőrizni kell a csőméretet, a tömörséget és a lejtést, mert egy rosszul elhelyezett kiállás a készülék helyét is meghatározza.',
    link: ['A klímatelepítés menete', '/tudastar/klima-telepites-menete'],
  },
  nyaralo: {
    title: 'Vízparti ház, nyaraló, ritkán használt ingatlan',
    text: 'Hosszabb állás után a beltéri egységben por és penész gyűlhet össze, ezért szezon elején érdemes tisztítással és próbaüzemmel kezdeni. Párás környezetben a kondenzvíznek szabadon kell lefolynia. Ha télen távolról indítaná a fűtést, már a gép kiválasztásakor számít a wifi és a gyártó által megadott téli működési tartomány.',
    link: ['Klíma tisztítás és karbantartás', '/szolgaltatasok/klima-tisztitas'],
  },
  memlek: {
    title: 'Régi ház, védett utcakép',
    text: 'Műemléki vagy településképi védelem alatt álló épületnél a látható kültéri egység engedélyhez vagy bejelentéshez kötött lehet. Ilyenkor az udvari homlokzat, a függőfolyosó vagy a tető jöhet szóba. A vastag, régi falakat óvatosan kell átfúrni, ezért a csövek útját a szerelés előtt közösen kijelöljük.',
    link: ['Engedély és elhelyezés', '/tudastar/klima-kulteri-egyseg-engedely'],
  },
  ceg: {
    title: 'Iroda, üzlet, műhely',
    text: 'Üzleti térben nem elég a négyzetméter: a gépek hője, a vevőforgalom és a nyitott ajtó is emeli a hűtési igényt. A beltéri egységet úgy kell elhelyezni, hogy a hideg levegő ne az ott dolgozókra fújjon. A karbantartást a szezon elé érdemes időzíteni, így egy hiba nem a legmelegebb napon derül ki.',
    link: ['Klíma javítás és hibafeltárás', '/szolgaltatasok/klima-javitas'],
  },
  tetoter: {
    title: 'Beépített tetőtér és felső szint',
    text: 'A tető alatt a nappal felmelegedett szerkezet este is sugározza a hőt, ezért itt más teljesítmény kell, mint egy ugyanakkora földszinti szobában. Ferde falnál a beltéri egység csak ott működik jól, ahol fölötte is marad elég hely a levegő beszívásához. Ezt a helyszínen, méréssel döntjük el.',
    link: ['Klíma méretező kalkulátor', '/klima-meretezo-kalkulator'],
  },
  por: {
    title: 'Poros, szeles környezet',
    text: 'A hőcserélőre rakódó por rontja a hűtést és növeli a fogyasztást. A beltéri szűrőt szezonban néhány hetente Ön is kimoshatja, a kültéri egység és a hőcserélő átmosása viszont szakmunka. A gép kapjon szabad légáramlást, és ne közvetlenül a talajra kerüljön.',
    link: ['Mit tartalmaz a tisztítás?', '/szolgaltatasok/klima-tisztitas'],
  },
  erdo: {
    title: 'Hegyoldal, erdő, árnyékos telek',
    text: 'A fák árnyéka nyáron csökkenti a hőterhelést, a lomb és a virágpor viszont eltömheti a kültéri egységet. Lejtős teleknél előre meg kell nézni, létráról biztonságosan elérhető-e a gép, és merre folyik el a kondenzvíz. Csendes környezetben az éjszakai zajszint is fontos választási szempont.',
    link: ['Milyen klímát vegyek?', '/tudastar/milyen-klimat-vegyek'],
  },
};
