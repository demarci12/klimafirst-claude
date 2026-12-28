/** Kerületenként: a jellemző helyzetek (topics.ts) és a kiemelt kerületek saját szövege */
export const districtTopics: Record<string, string[]> = {
  I: ['memlek', 'tarsashaz'], II: ['erdo', 'csaladi'], III: ['tarsashaz', 'csaladi', 'nyaralo'], IV: ['tarsashaz', 'csaladi'],
  V: ['memlek', 'ceg'], VI: ['memlek', 'tarsashaz'], VII: ['memlek', 'tarsashaz'], VIII: ['tarsashaz', 'memlek'],
  IX: ['tarsashaz', 'uj'], X: ['tarsashaz', 'ceg', 'csaladi'], XI: ['tarsashaz', 'uj', 'erdo'], XII: ['erdo', 'csaladi', 'tetoter'],
  XIII: ['tarsashaz', 'uj', 'memlek'], XIV: ['tarsashaz', 'csaladi'], XV: ['tarsashaz', 'csaladi'], XVI: ['csaladi', 'futes', 'tetoter'],
  XVII: ['csaladi', 'futes', 'uj'], XVIII: ['csaladi', 'tarsashaz'], XIX: ['tarsashaz', 'memlek'], XX: ['csaladi', 'tarsashaz'],
  XXI: ['tarsashaz', 'csaladi'], XXII: ['csaladi', 'erdo'], XXIII: ['csaladi', 'ceg'],
};

export const districtLocal: Record<string, string[]> = {
  III: [
    'A III. kerület egyik fele panel, a másik kertváros. Óbuda központjában és Békásmegyeren a lakótelepi lakásoknál a kültéri egység helye dönti el a munkát: erkélyre vagy homlokzatra kerülhet, és ehhez milyen hozzájárulás kell. Csillaghegyen, Testvérhegyen és Ürömhegyen inkább az a kérdés, hány helyiséget hűtsön a rendszer.',
    'A Római-part és a Duna közelében párásabb a levegő, ezért ott a kondenzvíz elvezetésére és a beltéri egység tisztaságára jobban kell figyelni. Ha kellemetlen szagot érez bekapcsoláskor, többnyire nem új gép kell, hanem alapos tisztítás.',
  ],
  X: [
    'Kőbányán egymás mellett állnak a lakótelepek, a kertes utcák és az ipari épületek. Az Újhegyi lakótelepen a magas házak miatt a kültéri egység elérhetősége a legfontosabb szempont: ha csak alpintechnikával közelíthető meg, az a telepítés és a későbbi szerviz árát is befolyásolja. Ezt még a gép megvétele előtt érdemes tisztázni.',
    'Óhegyen és a kertes részeken egyszerűbb a szerelés, itt a szomszéd ablakaitól mért távolság és a kültéri egység hangja számít. A forgalmas utak és telephelyek közelében gyorsabban porosodik a hőcserélő, ezért a klímatisztítást évente javasoljuk.',
  ],
  XI: [
    'Újbuda a főváros legváltozatosabb kerületei közé tartozik. Gazdagréten, Őrmezőn és Kelenföldön a panellakások, Lágymányoson a régebbi társasházak és az új lakóparkok, Sasadon és a Gellérthegyen a hegyoldali villák és családi házak adják a feladatot.',
    'Új építésű lakásnál először azt nézzük meg, van-e előcsövezés, és hova vezet. Panellakásnál a társasház előírásaival kezdünk. Hegyoldali háznál a terep és a megközelítés a döntő. Klímatisztításnál és javításnál a készülék márkája és kora alapján már telefonon meg tudjuk mondani, mire számítson.',
  ],
  XII: [
    'A Hegyvidéken nagyok a szintkülönbségek, sok a fa, és csendesebbek az utcák, mint a belső kerületekben. Svábhegyen, Mártonhegyen, Zugligetben és Virányoson ezért a halk kültéri egység és a jó megközelíthetőség többet ér, mint néhány wattnyi különbség az adatlapon.',
    'A fák alatt álló gépeknél a lomb és a virágpor okozza a legtöbb gondot: ha a klíma egyre gyengébben hűt, sokszor csak a hőcserélőt kell kitisztítani. A Városmajor és a Böszörményi út környékén, a régebbi társasházakban a homlokzati elhelyezés egyeztetése az első lépés.',
  ],
  XIII: [
    'A XIII. kerületben három különböző világ találkozik: Újlipótváros háború előtti bérházai, Angyalföld lakótelepei és a Váci út környékének új lakóparkjai. Ugyanaz a klíma mindháromban más szerelést kíván.',
    'Újlipótvárosban az egységes utcakép miatt az udvari vagy erkélyen belüli elhelyezést vizsgáljuk meg először. Új lakásnál a meglévő előcsövezés állapotát ellenőrizzük. Angyalföldön a társasházi hozzájárulás és a kondenzvíz elvezetése a két leggyakoribb kérdés, a régebbi gépeknél pedig a tisztítás.',
  ],
  XVI: [
    'A XVI. kerület jellegzetesen kertvárosi: Mátyásföldön, Sashalmon, Cinkotán, Árpádföldön és Rákosszentmihályon többségben vannak a családi házak. Itt ritkán az engedély a nehézség. A valódi kérdés az, hogy egy multisplit rendszer vagy két-három külön klíma szolgálja-e ki jobban a házat.',
    'A felső szint és a beépített tetőtér nyáron jóval melegebb a földszintnél, ezért a szinteket külön méretezzük. Ha a klímával tavasszal és ősszel fűteni is szeretne, ezt már az elején jelezze, mert más modellt és máshova szerelt kültéri egységet javaslunk.',
  ],
  XVII: [
    'Rákosmente Budapest egyik legnagyobb területű, kertvárosias kerülete. Rákoskeresztúr központjában lakótelepi lakások is vannak, Rákoshegyen, Rákosligeten, Rákoscsabán és Rákoskerten viszont jellemzően családi házakba kell a klíma.',
    'A kertes házaknál van választási lehetőség: a kültéri egység kerülhet árnyékos falra, távolabb a hálószobától és a szomszédtól. Felújításnál vagy bővítésnél érdemes előre kiépíteni a csövezést azokba a szobákba is, ahová csak később kerül gép.',
  ],
  I: [
    'A budai Várnegyedben és Krisztinavárosban sok a védett vagy régi épület, ezért itt az elhelyezéssel kezdünk, nem a gép márkájával. Az udvari homlokzat vagy a belső erkély gyakran járhatóbb út, mint az utcai oldal. A vastag falak nyáron sokáig tartják a hűvöset, így egy földszinti lakásnak kisebb teljesítmény is elég lehet, mint egy tető alattinak.',
  ],
  II: [
    'A II. kerület a Duna-parttól a budai hegyekig tart. Pasaréten és Rózsadombon villák és kisebb társasházak, Hűvösvölgy felé kertes házak a jellemzők. A nagy üvegfelületű, déli fekvésű nappaliknál a nap jobban számít, mint a négyzetméter, ezért az árnyékolást is beleszámoljuk a méretezésbe.',
  ],
  IV: [
    'Újpesten a városközpont és Káposztásmegyer lakótelepei mellett Megyeren családi házas utcák is vannak. Panellakásban a nappali klímája nyitott ajtóknál a szomszédos szobán is segíthet, a távolabbi hálóba viszont ritkán jut elég hideg levegő. Ezt az alaprajzon közösen végignézzük.',
  ],
  V: [
    'A Belvárosban és Lipótvárosban irodák, üzletek és nagy belmagasságú lakások vannak egymás mellett. Négy méter magas szobánál a légköbméterrel kell számolni, nem az alapterülettel. A szerelésnél a parkolást, a rakodást és a ház csendrendeletét is előre egyeztetjük, mert ezek itt a munkaidőt is meghatározzák.',
  ],
  VI: [
    'Terézváros nagy része zárt sorú, régi bérház, az Andrássy út környéke pedig kiemelten védett utcakép. A körfolyosós házakban a kültéri egység hangja az udvarban felerősödik, ezért a halk éjszakai üzemmód itt nem extra, hanem alapfeltétel.',
  ],
  VII: [
    'Erzsébetvárosban a szűk belső udvarok és az utcai zaj egyszerre jelentenek feladatot. Aki nyitott ablaknál nem tud aludni a forgalom vagy a szórakozóhelyek miatt, annak a hálószobai gép halk fokozata a legfontosabb adat. Rövid távra kiadott lakásnál az egyszerű kezelés és a gyakoribb tisztítás is szempont.',
  ],
  VIII: [
    'Józsefvárosban a Palotanegyed régi házai, a Corvin-negyed új lakásai és a Tisztviselőtelep kertes villái három külön feladatot adnak. Új lakásnál az előcsövezést ellenőrizzük, régi bérháznál a falazatot és az elektromos hálózatot, a Tisztviselőtelepen pedig a homlokzat megőrzését.',
  ],
  IX: [
    'Ferencváros belső részén felújított bérházak és új társasházak váltják egymást, a Soroksári út mentén irodák is működnek. A belső udvarra néző új lakásoknál gyakran kijelölt helye van a kültéri egységnek. Ha ettől eltérne, azt a társasházzal a vásárlás előtt kell tisztázni.',
  ],
  XIV: [
    'Zuglóban a Bosnyák tér és az Örs vezér tere környékén lakótelepi lakások, Herminamezőn és Alsórákoson társasházi villák és családi házak vannak. Régi gép cseréjénél nem mindig használható a meglévő cső: a hűtőközeg típusa és a cső állapota dönti el, ezt a felmérésnél megnézzük.',
  ],
  XV: [
    'Újpalota nagy panellakótelep, Rákospalota és Pestújhely viszont inkább kertes. Magas panelházban a felsőbb szinteken a szél is terheli a kültéri egységet, ezért a rögzítés és a rezgéscsillapítás különösen fontos. Kertes háznál ugyanez a gép egyszerű fali konzolra kerülhet.',
  ],
  XVIII: [
    'Pestszentlőrincen a Havanna- és a Gloriett-lakótelep lakásai, Pestszentimrén és Szemeretelepen a családi házak adják a jellemző munkát. A repülőtér közelsége miatt sokan alszanak zárt ablaknál, ezért nyáron a hálószoba hűtése itt gyakran előrébb való a nappalinál.',
  ],
  XIX: [
    'Kispesten két világ van egymás mellett: a kispesti lakótelep panelházai és a Wekerletelep védett, egységes utcaképe. A Wekerlén a kültéri egység látható elhelyezésének szabályait előre meg kell nézni, és a kert felőli, takart oldallal érdemes számolni.',
  ],
  XX: [
    'Pesterzsébet központjában lakótelepi lakások, a külsőbb utcákban földszintes családi házak állnak. A régi, sokszor bővített házaknál a helyiségek különböző falazatúak és tájolásúak, ezért szobánként számolunk, és azt is megnézzük, elbírja-e a gépet a meglévő elektromos kör.',
  ],
  XXI: [
    'Csepel sűrűn beépített lakótelepeit, például Csillagtelepet, kertvárosi részek veszik körül, köztük Királyerdő. A sziget szélein, a víz közelében párásabb a levegő, ilyenkor a klíma szárító üzemmódja sokszor kellemesebb, mint az erős hűtés.',
  ],
  XXII: [
    'Budafok, Budatétény és Nagytétény dombos, kertes, sok helyen lejtős telkekkel. A domboldalon épült házaknál az alsó szint hűvös, a felső forró lehet. Ilyenkor a felső szintre kerülő gép többet segít, mint egy nagyobb teljesítményű klíma a földszinti nappaliban.',
  ],
  XXIII: [
    'Soroksár Budapest legdélebbi, falusias beépítésű kerülete a Ráckevei-Duna mellett, telephelyekkel és mezőgazdasági területekkel. A nyílt részeken több por éri a kültéri egységet, a tágas udvarok viszont lehetővé teszik, hogy a gép a hálószobáktól távol, jól tisztítható helyre kerüljön.',
  ],
};
