/* =====================================================================
   Algemene woorden voor het Imposter-spel ("andere dingen").
   Wordt ingeladen NA data.js, alleen op imposter.html.
   Per woord 3 hints; de imposter krijgt er 1 willekeurige van.
   Bewust breed: veel kleine categorieën met elk een paar woorden.
   ===================================================================== */

const WORDS = {

  // ---- Fastfood ----
  "Pizza":["Italiaans","uit de oven","in punten gesneden"],
  "Hamburger":["broodje","fastfood","met augurk"],
  "Kapsalon":["uit Rotterdam","friet","in een bakje"],

  // ---- Hollandse kost ----
  "Stroopwafel":["op je kopje thee","van de markt","kleverig"],
  "Hagelslag":["op brood","chocolade","typisch Nederlands"],
  "Stamppot":["winters","met rookworst","kuiltje jus"],

  // ---- Wereldkeuken ----
  "Sushi":["Japans","rauwe vis","met stokjes"],
  "Tajine":["Marokkaans","stoofgerecht","puntdeksel"],
  "Baklava":["mierzoet","laagjes deeg","met noten"],

  // ---- Drinken ----
  "Koffie":["cafeïne","'s ochtends","bonen"],
  "Cola":["frisdrank","bubbels","in een blikje"],
  "Thee":["heet water","zakje","met honing"],

  // ---- Groente & fruit ----
  "Banaan":["krom","schil","apen"],
  "Watermeloen":["groen van buiten","rood van binnen","zomer"],
  "Ui":["tranen","laagjes","snijden"],

  // ---- Films ----
  "Titanic":["schip","ijsberg","liefdesverhaal"],
  "Home Alone":["kerst","inbrekers","valstrikken"],
  "The Lion King":["Afrika","Disney","troonopvolger"],

  // ---- Filmsterren ----
  "Jackie Chan":["vechtsport","uit Hongkong","doet eigen stunts"],
  "Tom Cruise":["Mission: Impossible","Top Gun","rent in elke film"],
  "Will Smith":["Men in Black","begon als rapper","The Fresh Prince"],

  // ---- Tekenfilmfiguren ----
  "SpongeBob":["geel","woont in een ananas","onder water"],
  "Mickey Mouse":["grote ronde oren","Disney","rode broek"],
  "Shrek":["groen","moeras","pratende ezel"],

  // ---- Superhelden ----
  "Spider-Man":["webben","New York","gebeten door een spin"],
  "Batman":["vleermuis","rijk","geen superkrachten"],
  "Superman":["cape","vliegt","kryptoniet"],

  // ---- Muziek ----
  "Michael Jackson":["King of Pop","moonwalk","één witte handschoen"],
  "Shakira":["Colombiaans","heupen","Waka Waka"],
  "André Hazes":["volkszanger","Amsterdam","Bloed, zweet en tranen"],

  // ---- Uit de geschiedenis ----
  "Albert Einstein":["genie","wild haar","relativiteit"],
  "Napoleon":["Franse keizer","Waterloo","hand in zijn jas"],
  "Cleopatra":["koningin","het oude Egypte","farao"],

  // ---- Sporters (geen voetbal) ----
  "Max Verstappen":["Formule 1","Nederlands","wereldkampioen"],
  "Usain Bolt":["sprinter","Jamaicaans","bliksemgebaar"],
  "Muhammad Ali":["bokser","zwaargewicht","zweven als een vlinder"],

  // ---- Sporten ----
  "Tennis":["racket","net","Wimbledon"],
  "Schaatsen":["ijs","Elfstedentocht","klapschaats"],
  "Boksen":["handschoenen","ring","rondes"],

  // ---- Spelletjes ----
  "Monopoly":["straten kopen","gevangenis","ruzie in de familie"],
  "Schaken":["koning","zwart en wit","mat"],
  "Uno":["kaarten","kleuren","laatste kaart roepen"],

  // ---- Videogames ----
  "Minecraft":["blokken","bouwen","creeper"],
  "Fortnite":["honderd spelers","dansjes","laatste die overblijft"],
  "Super Mario":["loodgieter","rode pet","snor"],

  // ---- Speelgoed ----
  "LEGO":["blokjes","Deens","pijn onder je voet"],
  "Rubiks kubus":["zes kleuren","draaien","hersenkraker"],
  "Jojo":["touwtje","op en neer","rage"],

  // ---- Apps ----
  "WhatsApp":["blauwe vinkjes","groepsapp","groen"],
  "TikTok":["korte filmpjes","dansjes","eindeloos scrollen"],
  "Google Maps":["route","blauw bolletje","navigatie"],

  // ---- Winkels & ketens ----
  "IKEA":["Zweeds","zelf in elkaar zetten","blauw-geel"],
  "Albert Heijn":["supermarkt","bonuskaart","blauw"],
  "McDonald's":["gele M","drive-through","Happy Meal"],

  // ---- Elektronica ----
  "Smartphone":["in je broekzak","scherm","opladen"],
  "Laptop":["toetsenbord","opklapbaar","op schoot"],
  "Koptelefoon":["muziek","over je oren","ruisonderdrukking"],

  // ---- Keuken ----
  "Magnetron":["opwarmen","piept","draaiplateau"],
  "Waterkoker":["kookt","klikt af","kalk"],
  "Airfryer":["hete lucht","zonder olie","mandje"],

  // ---- Badkamer ----
  "Wc-rol":["velletjes","kartonnen kokertje","op het kleinste kamertje"],
  "Tandenborstel":["twee keer per dag","haartjes","met pasta"],
  "Douche":["straal","zingen","warm water"],

  // ---- Woonkamer ----
  "Afstandsbediening":["knopjes","batterijen","altijd kwijt"],
  "Bank":["kussens","tv kijken","hoek"],
  "Gordijn":["raam","open of dicht","stof"],

  // ---- Schoonmaak ----
  "Stofzuiger":["lawaai","slang","snoer"],
  "Bezem":["vegen","steel","heks"],
  "Wasmachine":["trommel","centrifugeren","sokken raken kwijt"],

  // ---- Kleding ----
  "Spijkerbroek":["denim","blauw","knopen of rits"],
  "Sokken":["per paar","gaten","in je schoenen"],
  "Stropdas":["knoop","om je nek","net pak"],

  // ---- Accessoires ----
  "Zonnebril":["donkere glazen","zomer","op je neus"],
  "Horloge":["pols","wijzers","bandje"],
  "Paraplu":["regen","uitklapbaar","waait om"],

  // ---- Vervoer ----
  "Fiets":["trappers","bel","ketting"],
  "Trein":["rails","perron","vertraging"],
  "Vliegtuig":["vleugels","boarding","turbulentie"],

  // ---- Onderweg ----
  "Stoplicht":["rood, oranje, groen","wachten","kruispunt"],
  "Rotonde":["rondjes","voorrang","verkeer"],
  "Tankstation":["benzine","pomp","langs de snelweg"],

  // ---- Beroepen ----
  "Tandarts":["boor","mond open","halfjaarlijkse controle"],
  "Brandweerman":["slang","sirene","helm"],
  "Kapper":["schaar","spiegel","praatje maken"],
  "Piloot":["cockpit","uniform","opstijgen"],
  "Bakker":["vroeg op","oven","deeg"],
  "Scheidsrechter":["fluitje","kaarten","altijd de schuld"],

  // ---- School ----
  "Rekenmachine":["cijfers","knopjes","wiskunde"],
  "Schoolbord":["krijt","juf of meester","uitvegen"],
  "Rugzak":["schouders","rits","boeken"],

  // ---- Kantoor ----
  "Paperclip":["metaal","gebogen","papieren bij elkaar"],
  "Printer":["inkt","papier loopt vast","kantoor"],
  "Nietmachine":["klik","bureau","navullen"],

  // ---- Gereedschap ----
  "Hamer":["spijker","slaan","steel"],
  "Schroevendraaier":["kruiskop","draaien","gereedschapskist"],
  "Ladder":["sporten","omhoog","ongeluk als je eronderdoor loopt"],

  // ---- Muziekinstrumenten ----
  "Gitaar":["zes snaren","kampvuur","akkoorden"],
  "Piano":["toetsen","zwart en wit","pedalen"],
  "Drumstel":["stokken","bekkens","lawaai"],

  // ---- Huisdieren ----
  "Hond":["blaft","uitlaten","kwispelt"],
  "Kat":["spint","negen levens","snorharen"],
  "Goudvis":["kom","oranje","huisdier"],

  // ---- Wilde dieren ----
  "Giraffe":["lange nek","vlekken","savanne"],
  "Pinguïn":["zuidpool","kan niet vliegen","waggelt"],
  "Kameel":["bulten","woestijn","spuugt"],

  // ---- Kleine beestjes ----
  "Mug":["zoemt","jeuk","zomernacht"],
  "Spin":["web","acht poten","in de hoek van de kamer"],
  "Slak":["huisje","traag","slijm"],

  // ---- Landen ----
  "Japan":["rijzende zon","Tokio","kersenbloesem"],
  "Egypte":["de Nijl","farao's","woestijn"],
  "Brazilië":["carnaval","Amazone","samba"],

  // ---- Steden ----
  "Parijs":["stad van de liefde","Frankrijk","de Seine"],
  "New York":["wolkenkrabbers","gele taxi's","Vrijheidsbeeld"],
  "Istanbul":["twee continenten","Bosporus","Turkije"],

  // ---- Bezienswaardigheden ----
  "Eiffeltoren":["ijzer","driehonderd meter","lift naar boven"],
  "Piramides":["farao's","driehoek","duizenden jaren oud"],
  "Chinese Muur":["duizenden kilometers","stenen","eeuwenoud"],

  // ---- Nederland ----
  "Efteling":["sprookjesbos","Kaatsheuvel","achtbanen"],
  "Schiphol":["vliegtuigen","koffers","bij Amsterdam"],
  "Windmolen":["wieken","wind","polder"],

  // ---- Natuur ----
  "Vulkaan":["lava","uitbarsting","berg"],
  "Waterval":["naar beneden","rivier","nevel"],
  "Woestijn":["zand","heet","oase"],

  // ---- Weer ----
  "Regenboog":["zeven kleuren","na de regen","pot met goud"],
  "Onweer":["bliksem","donder","tellen"],
  "Sneeuwpop":["wortel","winter","smelt"],

  // ---- Ruimte ----
  "Maan":["nacht","eb en vloed","astronauten"],
  "Raket":["lancering","aftellen","ruimte"],
  "Zon":["heet","ster","zonnebrand"],

  // ---- Lichaam ----
  "Neus":["ruiken","midden in je gezicht","verkouden"],
  "Tand":["wit","poetsen","wisselen"],
  "Baard":["kin","scheren","haar"],

  // ---- Feestdagen ----
  "Sinterklaas":["5 december","stoomboot","cadeautjes"],
  "Koningsdag":["oranje","vrijmarkt","27 april"],
  "Suikerfeest":["einde van de ramadan","zoetigheid","nieuwe kleren"],

  // ---- Uitjes ----
  "Bioscoop":["groot scherm","popcorn","donker"],
  "Dierentuin":["kooien","dagje uit","verzorgers"],
  "Kermis":["botsauto's","suikerspin","reuzenrad"],

  // ---- Vakantie ----
  "Camping":["tent","haringen","afwassen in een teiltje"],
  "Koffer":["wieltjes","inpakken","bagageband"],
  "Strand":["zand","zee","handdoek"],

  // ---- Winkelen ----
  "Pinpas":["piep","code","contactloos"],
  "Kassabon":["papiertje","ruilen","lang"],
  "Winkelwagen":["muntje","wieltjes","supermarkt"],

  // ---- Verhalen ----
  "Roodkapje":["wolf","grootmoeder","mandje"],
  "Pinokkio":["houten pop","lange neus","liegen"],
  "Harry Potter":["tovenaar","bril","litteken"],

  // ---- Plekken in de buurt ----
  "Ziekenhuis":["dokters","bezoekuur","witte jassen"],
  "Bibliotheek":["boeken lenen","stilte","pasje"],
  "Sportschool":["gewichten","abonnement","zweten"],

  // ---- Tuin ----
  "Trampoline":["springen","net eromheen","veren"],
  "Barbecue":["kolen","rook","zomeravond"],
  "Grasmaaier":["lawaai","zaterdagochtend","gazon"],

  // ---- Baby & kind ----
  "Luier":["baby","verschonen","stinkt"],
  "Knuffel":["zacht","mee naar bed","pluche"],
  "Schommel":["heen en weer","speeltuin","duwen"],

  // ---- Post & berichten ----
  "Brievenbus":["klep","post","oranje"],
  "Pakketje":["bezorger","karton","track-and-trace"],
  "Emoji":["gezichtje","in een berichtje","duimpje"],

  // ---- Hobby's ----
  "Vissen":["hengel","geduld","dobber"],
  "Breien":["wol","twee naalden","oma"],
  "Puzzel":["stukjes","randje eerst","duizend"]
};