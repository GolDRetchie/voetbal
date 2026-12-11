/* =====================================================================
   Algemene woorden voor het Imposter-spel ("andere dingen").
   Wordt ingeladen NA data.js, alleen op imposter.html.
   Per woord een paar korte, vage hints; de imposter krijgt er 1 willekeurige van.
   Bewust breed: veel kleine categorieën met elk een paar woorden.
   ===================================================================== */

const WORDS = {

  // ---- Fastfood ----
  "Pizza":["Italiaans","oven","driehoek"],
  "Hamburger":["broodje","fastfood","vlees"],
  "Kapsalon":["Turks","friet","bakje"],

  // ---- Hollandse kost ----
  "Stroopwafel":["koekje","zoet","rond"],
  "Hagelslag":["brood","zoet","ontbijt"],
  "Stamppot":["winter","aardappel","warm"],

  // ---- Wereldkeuken ----
  "Sushi":["Japans","stokjes"],
  "Tajine":["Marokkaans","stoofgerecht","puntdeksel"],
  "Baklava":["zoet","pistache","veel calorieen"],

  // ---- Drinken ----
  "Koffie":["warm","ochtend","bitter"],
  "Cola":["koud","bubbels","zoet"],
  "Thee":["warm","kopje","kruiden"],

  // ---- Groente & fruit ----
  "Banaan":["geel","fruit","schil"],
  "Watermeloen":["zomer","groot","pitten"],
  "Ui":["groente","laagjes","scherp"],

  // ---- Films ----
  "Titanic":["schip","liefde","ramp"],
  "Home Alone":["kerst","komedie","kind"],
  "The Lion King":["dieren","Disney","Afrika"],

  // ---- Filmsterren ----
  "Jackie Chan":["acteur","vechtsport","Azië"],
  "Tom Cruise":["acteur","actie","Amerikaans"],
  "Will Smith":["acteur","Amerikaans","rapper"],

  // ---- Tekenfilmfiguren ----
  "SpongeBob":["geel","tekenfilm","zee"],
  "Mickey Mouse":["tekenfilm","oren","Disney"],
  "Shrek":["groen","sprookje","animatie"],

  // ---- Superhelden ----
  "Spider-Man":["superheld","rood","stad"],
  "Batman":["superheld","zwart","nacht"],
  "Superman":["superheld","cape","vliegen"],

  // ---- Muziek ----
  "Michael Jackson":["zanger","dansen","Amerikaans"],
  "Shakira":["zangeres","dansen","Latijns-Amerika"],
  "André Hazes":["zanger","Nederlands","Amsterdam"],

  // ---- Uit de geschiedenis ----
  "Albert Einstein":["wetenschapper","slim","Duits"],
  "Napoleon":["Frans","leger","keizer"],
  "Cleopatra":["koningin","Egypte","oudheid"],

  // ---- Sporters (geen voetbal) ----
  "Max Verstappen":["sporter","Nederlands","snelheid"],
  "Usain Bolt":["sporter","snelheid","Jamaica"],
  "Muhammad Ali":["sporter","Amerikaans","vechten"],

  // ---- Sporten ----
  "Tennis":["sport","bal","net"],
  "Schaatsen":["sport","winter","ijs"],
  "Boksen":["sport","vechten","handschoenen"],

  // ---- Spelletjes ----
  "Monopoly":["bordspel","geld","dobbelstenen"],
  "Schaken":["bordspel","denken","twee spelers"],
  "Uno":["spel","kaarten","kleuren"],

  // ---- Videogames ----
  "Minecraft":["game","bouwen","blokken"],
  "Fortnite":["game","schieten","online"],
  "Super Mario":["game","springen","Japans"],

  // ---- Speelgoed ----
  "LEGO":["speelgoed","bouwen","plastic"],
  "Rubiks kubus":["kleuren","draaien","puzzel"],
  "Jojo":["speelgoed","touw","rond"],

  // ---- Apps ----
  "WhatsApp":["app","berichten","groen"],
  "TikTok":["app","filmpjes","jongeren"],
  "Google Maps":["app","kaart","onderweg"],

  // ---- Winkels & ketens ----
  "IKEA":["winkel","meubels","Zweeds"],
  "Albert Heijn":["winkel","boodschappen","blauw"],
  "McDonald's":["fastfood","Amerikaans","geel"],

  // ---- Elektronica ----
  "Smartphone":["scherm","bellen","broekzak"],
  "Laptop":["scherm","toetsenbord","werk"],
  "Koptelefoon":["muziek","oren","geluid"],

  // ---- Keuken ----
  "Magnetron":["keuken","opwarmen","apparaat"],
  "Waterkoker":["keuken","water","heet"],
  "Airfryer":["keuken","apparaat","knapperig"],

  // ---- Badkamer ----
  "Wc-rol":["wit","papier","rond"],
  "Tandenborstel":["badkamer","ochtend","mond"],
  "Douche":["badkamer","water","nat"],

  // ---- Woonkamer ----
  "Afstandsbediening":["knopjes","televisie","batterijen"],
  "Bank":["woonkamer","zitten","zacht"],
  "Gordijn":["raam","stof","donker"],

  // ---- Schoonmaak ----
  "Stofzuiger":["schoonmaken","lawaai","apparaat"],
  "Bezem":["schoonmaken","steel","vloer"],
  "Wasmachine":["kleren","water","apparaat"],

  // ---- Kleding ----
  "Spijkerbroek":["kleding","blauw","benen"],
  "Sokken":["kleding","voeten","paar"],
  "Stropdas":["kleding","nek","netjes"],

  // ---- Accessoires ----
  "Zonnebril":["zomer","ogen","glas"],
  "Horloge":["pols","tijd","sieraad"],
  "Paraplu":["regen","droog","steel"],

  // ---- Vervoer ----
  "Fiets":["wielen","buiten","trappen"],
  "Trein":["vervoer","station","lang"],
  "Vliegtuig":["vervoer","lucht","vakantie"],

  // ---- Onderweg ----
  "Stoplicht":["verkeer","kleuren","wachten"],
  "Rotonde":["verkeer","rond","weg"],
  "Tankstation":["auto","weg","winkeltje"],

  // ---- Beroepen ----
  "Tandarts":["beroep","mond","eng"],
  "Brandweerman":["beroep","rood","water"],
  "Kapper":["beroep","haar","schaar"],
  "Piloot":["beroep","lucht","uniform"],
  "Bakker":["beroep","vroeg","brood"],
  "Scheidsrechter":["sport","fluitje","regels"],

  // ---- School ----
  "Rekenmachine":["school","cijfers","knopjes"],
  "Schoolbord":["school","schrijven","muur"],
  "Rugzak":["tas","school","schouders"],

  // ---- Kantoor ----
  "Paperclip":["kantoor","klein","metaal"],
  "Printer":["kantoor","papier","inkt"],
  "Nietmachine":["kantoor","papier","klik"],

  // ---- Gereedschap ----
  "Hamer":["gereedschap","slaan","klussen"],
  "Schroevendraaier":["gereedschap","draaien","klussen"],
  "Ladder":["klussen","hoog","klimmen"],

  // ---- Muziekinstrumenten ----
  "Gitaar":["muziek","snaren","hout"],
  "Piano":["muziek","toetsen","groot"],
  "Drumstel":["muziek","lawaai","ritme"],

  // ---- Huisdieren ----
  "Hond":["huisdier","vier poten","trouw"],
  "Kat":["huisdier","vier poten","eigenwijs"],
  "Goudvis":["huisdier","water","klein"],

  // ---- Wilde dieren ----
  "Giraffe":["dier","Afrika","lang"],
  "Pinguïn":["vogel","kou","zwart-wit"],
  "Kameel":["dier","woestijn","zand"],

  // ---- Kleine beestjes ----
  "Mug":["insect","zomer","irritant"],
  "Spin":["beestje","poten","eng"],
  "Slak":["beestje","traag","tuin"],

  // ---- Landen ----
  "Japan":["land","Azië","eiland"],
  "Egypte":["land","Afrika","woestijn"],
  "Brazilië":["land","Zuid-Amerika","groot"],

  // ---- Steden ----
  "Parijs":["stad","Europa","toeristen"],
  "New York":["stad","Amerika","druk"],
  "Istanbul":["stad","Turkije","groot"],

  // ---- Bezienswaardigheden ----
  "Eiffeltoren":["bouwwerk","hoog","Frankrijk"],
  "Piramides":["bouwwerk","oud","woestijn"],
  "Chinese Muur":["bouwwerk","lang","Azië"],

  // ---- Nederland ----
  "Efteling":["Nederland","dagje uit","kinderen"],
  "Schiphol":["Nederland","reizen","druk"],
  "Windmolen":["Nederland","wind","draaien"],

  // ---- Natuur ----
  "Vulkaan":["natuur","heet","berg"],
  "Waterval":["natuur","water","hoog"],
  "Woestijn":["natuur","heet","droog"],

  // ---- Weer ----
  "Regenboog":["lucht","kleuren","regen"],
  "Onweer":["lucht","lawaai","storm"],
  "Sneeuwpop":["winter","wit","buiten"],

  // ---- Ruimte ----
  "Maan":["nacht","lucht","rond"],
  "Raket":["ruimte","snel","vuur"],
  "Zon":["lucht","warm","geel"],

  // ---- Lichaam ----
  "Neus":["gezicht","ruiken","lichaam"],
  "Tand":["mond","wit","hard"],
  "Baard":["gezicht","haar","mannen"],

  // ---- Feestdagen ----
  "Sinterklaas":["feest","december","kinderen"],
  "Koningsdag":["feest","oranje","april"],
  "Suikerfeest":["feest","familie","zoet"],

  // ---- Uitjes ----
  "Bioscoop":["uitje","film","donker"],
  "Dierentuin":["uitje","dieren","kinderen"],
  "Kermis":["uitje","lawaai","lichtjes"],

  // ---- Vakantie ----
  "Camping":["vakantie","buiten","slapen"],
  "Koffer":["vakantie","inpakken","zwaar"],
  "Strand":["vakantie","zand","zon"],

  // ---- Winkelen ----
  "Pinpas":["betalen","plastic","portemonnee"],
  "Kassabon":["winkel","papier","betalen"],
  "Winkelwagen":["winkel","wielen","duwen"],

  // ---- Verhalen ----
  "Roodkapje":["sprookje","bos","meisje"],
  "Pinokkio":["sprookje","hout","jongen"],
  "Harry Potter":["boek","magie","jongen"],

  // ---- Plekken in de buurt ----
  "Ziekenhuis":["gebouw","zorg","wit"],
  "Bibliotheek":["gebouw","stil","lezen"],
  "Sportschool":["gebouw","zweten","abonnement"],

  // ---- Tuin ----
  "Trampoline":["tuin","springen","kinderen"],
  "Barbecue":["tuin","zomer","vlees"],
  "Grasmaaier":["tuin","lawaai","groen"],

  // ---- Baby & kind ----
  "Luier":["baby","wit","vies"],
  "Knuffel":["zacht","kind","bed"],
  "Schommel":["speeltuin","kind","buiten"],

  // ---- Post & berichten ----
  "Brievenbus":["post","straat","klep"],
  "Pakketje":["post","doos","deur"],
  "Emoji":["telefoon","geel","gezichtje"],

  // ---- Hobby's ----
  "Vissen":["hobby","water","geduld"],
  "Breien":["hobby","wol","oma"],
  "Puzzel":["hobby","stukjes","tafel"]
};