/* =========================================
   LEARN GERMAN
   ========================================= */

const words = [

  // BASICS
  ["Hallo", "hello", "Basics", ""],
  ["Tschüss", "goodbye", "Basics", ""],
  ["Danke", "thank you", "Basics", ""],
  ["Bitte", "please / you're welcome", "Basics", ""],
  ["Ja", "yes", "Basics", ""],
  ["Nein", "no", "Basics", ""],
  ["Morgen", "morning", "Basics", "der"],
  ["Abend", "evening", "Basics", "der"],
  ["Nacht", "night", "Basics", "die"],
  ["Tag", "day", "Basics", "der"],
  ["Freund", "friend", "Basics", "der"],
  ["Freundin", "female friend", "Basics", "die"],
  ["Familie", "family", "Basics", "die"],
  ["Name", "name", "Basics", "der"],
  ["Haus", "house", "Basics", "das"],

  // PEOPLE
  ["Mann", "man", "People", "der"],
  ["Frau", "woman", "People", "die"],
  ["Kind", "child", "People", "das"],
  ["Junge", "boy", "People", "der"],
  ["Mädchen", "girl", "People", "das"],
  ["Vater", "father", "People", "der"],
  ["Mutter", "mother", "People", "die"],
  ["Bruder", "brother", "People", "der"],
  ["Schwester", "sister", "People", "die"],
  ["Sohn", "son", "People", "der"],
  ["Tochter", "daughter", "People", "die"],
  ["Lehrer", "teacher", "People", "der"],
  ["Lehrerin", "female teacher", "People", "die"],
  ["Arzt", "doctor", "People", "der"],
  ["Ärztin", "female doctor", "People", "die"],

  // FOOD
  ["Brot", "bread", "Food", "das"],
  ["Käse", "cheese", "Food", "der"],
  ["Milch", "milk", "Food", "die"],
  ["Butter", "butter", "Food", "die"],
  ["Ei", "egg", "Food", "das"],
  ["Fleisch", "meat", "Food", "das"],
  ["Fisch", "fish", "Food", "der"],
  ["Reis", "rice", "Food", "der"],
  ["Suppe", "soup", "Food", "die"],
  ["Salat", "salad", "Food", "der"],
  ["Zucker", "sugar", "Food", "der"],
  ["Salz", "salt", "Food", "das"],

  // FRUITS
  ["Apfel", "apple", "Fruits", "der"],
  ["Banane", "banana", "Fruits", "die"],
  ["Orange", "orange", "Fruits", "die"],
  ["Zitrone", "lemon", "Fruits", "die"],
  ["Erdbeere", "strawberry", "Fruits", "die"],
  ["Kirsche", "cherry", "Fruits", "die"],
  ["Traube", "grape", "Fruits", "die"],
  ["Birne", "pear", "Fruits", "die"],
  ["Pfirsich", "peach", "Fruits", "der"],
  ["Wassermelone", "watermelon", "Fruits", "die"],

  // VEGETABLES
  ["Tomate", "tomato", "Vegetables", "die"],
  ["Kartoffel", "potato", "Vegetables", "die"],
  ["Karotte", "carrot", "Vegetables", "die"],
  ["Zwiebel", "onion", "Vegetables", "die"],
  ["Gurke", "cucumber", "Vegetables", "die"],
  ["Paprika", "pepper", "Vegetables", "die"],
  ["Salat", "lettuce", "Vegetables", "der"],
  ["Brokkoli", "broccoli", "Vegetables", "der"],
  ["Spinat", "spinach", "Vegetables", "der"],
  ["Knoblauch", "garlic", "Vegetables", "der"],

  // BODY
  ["Kopf", "head", "Body", "der"],
  ["Auge", "eye", "Body", "das"],
  ["Ohr", "ear", "Body", "das"],
  ["Nase", "nose", "Body", "die"],
  ["Mund", "mouth", "Body", "der"],
  ["Zahn", "tooth", "Body", "der"],
  ["Haar", "hair", "Body", "das"],
  ["Gesicht", "face", "Body", "das"],
  ["Hand", "hand", "Body", "die"],
  ["Finger", "finger", "Body", "der"],
  ["Arm", "arm", "Body", "der"],
  ["Bein", "leg", "Body", "das"],
  ["Fuß", "foot", "Body", "der"],
  ["Rücken", "back", "Body", "der"],
  ["Herz", "heart", "Body", "das"],

  // COLORS
  ["Rot", "red", "Colors", ""],
  ["Blau", "blue", "Colors", ""],
  ["Grün", "green", "Colors", ""],
  ["Gelb", "yellow", "Colors", ""],
  ["Schwarz", "black", "Colors", ""],
  ["Weiß", "white", "Colors", ""],
  ["Orange", "orange", "Colors", ""],
  ["Rosa", "pink", "Colors", ""],
  ["Lila", "purple", "Colors", ""],
  ["Braun", "brown", "Colors", ""],

  // PLACES
  ["Schule", "school", "Places", "die"],
  ["Universität", "university", "Places", "die"],
  ["Krankenhaus", "hospital", "Places", "das"],
  ["Bahnhof", "train station", "Places", "der"],
  ["Flughafen", "airport", "Places", "der"],
  ["Supermarkt", "supermarket", "Places", "der"],
  ["Restaurant", "restaurant", "Places", "das"],
  ["Hotel", "hotel", "Places", "das"],
  ["Park", "park", "Places", "der"],
  ["Stadt", "city", "Places", "die"],

  // OBJECTS
  ["Tisch", "table", "Objects", "der"],
  ["Stuhl", "chair", "Objects", "der"],
  ["Bett", "bed", "Objects", "das"],
  ["Tür", "door", "Objects", "die"],
  ["Fenster", "window", "Objects", "das"],
  ["Buch", "book", "Objects", "das"],
  ["Stift", "pen", "Objects", "der"],
  ["Tasche", "bag", "Objects", "die"],
  ["Handy", "mobile phone", "Objects", "das"],
  ["Computer", "computer", "Objects", "der"],
  ["Schlüssel", "key", "Objects", "der"],
  ["Uhr", "clock / watch", "Objects", "die"],

  // CLOTHES
  ["Hemd", "shirt", "Clothes", "das"],
  ["Hose", "trousers", "Clothes", "die"],
  ["Jacke", "jacket", "Clothes", "die"],
  ["Schuh", "shoe", "Clothes", "der"],
  ["Socke", "sock", "Clothes", "die"],
  ["Kleid", "dress", "Clothes", "das"],
  ["Hut", "hat", "Clothes", "der"],
  ["Mütze", "cap / beanie", "Clothes", "die"],

  // ANIMALS
  ["Hund", "dog", "Animals", "der"],
  ["Katze", "cat", "Animals", "die"],
  ["Vogel", "bird", "Animals", "der"],
  ["Pferd", "horse", "Animals", "das"],
  ["Kuh", "cow", "Animals", "die"],
  ["Schwein", "pig", "Animals", "das"],
  ["Hase", "rabbit", "Animals", "der"],
  ["Maus", "mouse", "Animals", "die"],
  ["Fisch", "fish", "Animals", "der"],
  ["Bär", "bear", "Animals", "der"],

  // NATURE
  ["Baum", "tree", "Nature", "der"],
  ["Blume", "flower", "Nature", "die"],
  ["Sonne", "sun", "Nature", "die"],
  ["Mond", "moon", "Nature", "der"],
  ["Stern", "star", "Nature", "der"],
  ["Himmel", "sky", "Nature", "der"],
  ["Wolke", "cloud", "Nature", "die"],
  ["Regen", "rain", "Nature", "der"],
  ["Schnee", "snow", "Nature", "der"],
  ["Wind", "wind", "Nature", "der"],

  // TRANSPORT
  ["Auto", "car", "Transport", "das"],
  ["Bus", "bus", "Transport", "der"],
  ["Zug", "train", "Transport", "der"],
  ["Fahrrad", "bicycle", "Transport", "das"],
  ["Flugzeug", "airplane", "Transport", "das"],
  ["Schiff", "ship", "Transport", "das"],
  ["Taxi", "taxi", "Transport", "das"],
  ["Straße", "street", "Transport", "die"],

  // COMMON VERBS
  ["gehen", "to go", "Verbs", ""],
  ["kommen", "to come", "Verbs", ""],
  ["machen", "to do / make", "Verbs", ""],
  ["sehen", "to see", "Verbs", ""],
  ["hören", "to hear", "Verbs", ""],
  ["sprechen", "to speak", "Verbs", ""],
  ["lesen", "to read", "Verbs", ""],
  ["schreiben", "to write", "Verbs", ""],
  ["essen", "to eat", "Verbs", ""],
  ["trinken", "to drink", "Verbs", ""],
  ["schlafen", "to sleep", "Verbs", ""],
  ["lernen", "to learn", "Verbs", ""],
  ["arbeiten", "to work", "Verbs", ""],
  ["spielen", "to play", "Verbs", ""],
  ["kaufen", "to buy", "Verbs", ""],

  // ADJECTIVES
  ["groß", "big / tall", "Adjectives", ""],
  ["klein", "small", "Adjectives", ""],
  ["gut", "good", "Adjectives", ""],
  ["schlecht", "bad", "Adjectives", ""],
  ["alt", "old", "Adjectives", ""],
  ["jung", "young", "Adjectives", ""],
  ["neu", "new", "Adjectives", ""],
  ["schnell", "fast", "Adjectives", ""],
  ["langsam", "slow", "Adjectives", ""],
  ["schön", "beautiful", "Adjectives", ""],
  ["kalt", "cold", "Adjectives", ""],
  ["warm", "warm", "Adjectives", ""]
];

const additionalWords = [
  // GREETINGS
  ["Guten Morgen", "good morning", "Greetings", ""],
  ["Guten Abend", "good evening", "Greetings", ""],
  ["Gute Nacht", "good night", "Greetings", ""],
  ["Auf Wiedersehen", "goodbye (formal)", "Greetings", ""],
  ["Bis später", "see you later", "Greetings", ""],
  ["Wie geht's?", "how are you?", "Greetings", ""],
  ["Sehr gut", "very well", "Greetings", ""],
  ["Entschuldigung", "excuse me / sorry", "Greetings", ""],

  // TIME
  ["Minute", "minute", "Time", "die"],
  ["Stunde", "hour", "Time", "die"],
  ["Woche", "week", "Time", "die"],
  ["Monat", "month", "Time", "der"],
  ["Jahr", "year", "Time", "das"],
  ["Zeit", "time", "Time", "die"],
  ["Kalender", "calendar", "Time", "der"],
  ["Uhrzeit", "time of day", "Time", "die"],

  // EXTENDED FAMILY
  ["Eltern", "parents", "Family", "die"],
  ["Großvater", "grandfather", "Family", "der"],
  ["Großmutter", "grandmother", "Family", "die"],
  ["Großeltern", "grandparents", "Family", "die"],
  ["Onkel", "uncle", "Family", "der"],
  ["Tante", "aunt", "Family", "die"],
  ["Cousin", "male cousin", "Family", "der"],
  ["Cousine", "female cousin", "Family", "die"],

  // PEOPLE
  ["Nachbar", "male neighbor", "People", "der"],
  ["Nachbarin", "female neighbor", "People", "die"],
  ["Kollege", "male colleague", "People", "der"],
  ["Kollegin", "female colleague", "People", "die"],
  ["Kunde", "customer", "People", "der"],
  ["Gast", "guest", "People", "der"],
  ["Polizist", "police officer", "People", "der"],
  ["Künstler", "artist", "People", "der"],

  // MEALS
  ["Frühstück", "breakfast", "Meals", "das"],
  ["Mittagessen", "lunch", "Meals", "das"],
  ["Abendessen", "dinner", "Meals", "das"],
  ["Nachtisch", "dessert", "Meals", "der"],
  ["Honig", "honey", "Meals", "der"],
  ["Mehl", "flour", "Meals", "das"],
  ["Wurst", "sausage", "Meals", "die"],
  ["Nudel", "noodle", "Meals", "die"],

  // COOKING
  ["Topf", "pot", "Cooking", "der"],
  ["Pfanne", "frying pan", "Cooking", "die"],
  ["Teller", "plate", "Cooking", "der"],
  ["Tasse", "cup", "Cooking", "die"],
  ["Glas", "glass", "Cooking", "das"],
  ["Löffel", "spoon", "Cooking", "der"],
  ["Gabel", "fork", "Cooking", "die"],
  ["Messer", "knife", "Cooking", "das"],

  // DRINKS
  ["Wasser", "water", "Drinks", "das"],
  ["Kaffee", "coffee", "Drinks", "der"],
  ["Tee", "tea", "Drinks", "der"],
  ["Saft", "juice", "Drinks", "der"],
  ["Wein", "wine", "Drinks", "der"],
  ["Bier", "beer", "Drinks", "das"],
  ["Limonade", "lemonade", "Drinks", "die"],
  ["Kakao", "cocoa", "Drinks", "der"],

  // FRUIT
  ["Ananas", "pineapple", "Fruits", "die"],
  ["Mango", "mango", "Fruits", "die"],
  ["Himbeere", "raspberry", "Fruits", "die"],
  ["Blaubeere", "blueberry", "Fruits", "die"],
  ["Melone", "melon", "Fruits", "die"],
  ["Kiwi", "kiwi", "Fruits", "die"],
  ["Aprikose", "apricot", "Fruits", "die"],
  ["Pflaume", "plum", "Fruits", "die"],

  // VEGETABLES
  ["Erbse", "pea", "Vegetables", "die"],
  ["Bohne", "bean", "Vegetables", "die"],
  ["Kürbis", "pumpkin", "Vegetables", "der"],
  ["Pilz", "mushroom", "Vegetables", "der"],
  ["Mais", "corn", "Vegetables", "der"],
  ["Kohl", "cabbage", "Vegetables", "der"],
  ["Sellerie", "celery", "Vegetables", "der"],
  ["Rettich", "radish", "Vegetables", "der"],

  // ROOMS
  ["Küche", "kitchen", "Rooms", "die"],
  ["Schlafzimmer", "bedroom", "Rooms", "das"],
  ["Badezimmer", "bathroom", "Rooms", "das"],
  ["Wohnzimmer", "living room", "Rooms", "das"],
  ["Kinderzimmer", "children's room", "Rooms", "das"],
  ["Büro", "office", "Rooms", "das"],
  ["Flur", "hallway", "Rooms", "der"],
  ["Balkon", "balcony", "Rooms", "der"],

  // FURNITURE
  ["Sofa", "sofa", "Furniture", "das"],
  ["Schreibtisch", "desk", "Furniture", "der"],
  ["Regal", "shelf", "Furniture", "das"],
  ["Schrank", "wardrobe / cabinet", "Furniture", "der"],
  ["Lampe", "lamp", "Furniture", "die"],
  ["Teppich", "rug", "Furniture", "der"],
  ["Spiegel", "mirror", "Furniture", "der"],
  ["Vorhang", "curtain", "Furniture", "der"],

  // HOUSEHOLD
  ["Waschmaschine", "washing machine", "Household", "die"],
  ["Kühlschrank", "refrigerator", "Household", "der"],
  ["Staubsauger", "vacuum cleaner", "Household", "der"],
  ["Besen", "broom", "Household", "der"],
  ["Decke", "blanket", "Household", "die"],
  ["Kissen", "pillow", "Household", "das"],
  ["Seife", "soap", "Household", "die"],
  ["Handtuch", "towel", "Household", "das"],

  // CLOTHING
  ["Pullover", "sweater", "Clothes", "der"],
  ["Rock", "skirt", "Clothes", "der"],
  ["Mantel", "coat", "Clothes", "der"],
  ["Anzug", "suit", "Clothes", "der"],
  ["Bluse", "blouse", "Clothes", "die"],
  ["Stiefel", "boot", "Clothes", "der"],
  ["Handschuh", "glove", "Clothes", "der"],
  ["Schal", "scarf", "Clothes", "der"],

  // ACCESSORIES
  ["Brille", "glasses", "Accessories", "die"],
  ["Ring", "ring", "Accessories", "der"],
  ["Kette", "necklace", "Accessories", "die"],
  ["Ohrring", "earring", "Accessories", "der"],
  ["Geldbörse", "wallet", "Accessories", "die"],
  ["Regenschirm", "umbrella", "Accessories", "der"],
  ["Rucksack", "backpack", "Accessories", "der"],
  ["Armbanduhr", "wristwatch", "Accessories", "die"],

  // ANIMALS
  ["Löwe", "lion", "Animals", "der"],
  ["Elefant", "elephant", "Animals", "der"],
  ["Affe", "monkey", "Animals", "der"],
  ["Fuchs", "fox", "Animals", "der"],
  ["Wolf", "wolf", "Animals", "der"],
  ["Schaf", "sheep", "Animals", "das"],
  ["Ziege", "goat", "Animals", "die"],
  ["Schildkröte", "turtle", "Animals", "die"],

  // BIRDS AND INSECTS
  ["Ente", "duck", "Animals", "die"],
  ["Huhn", "chicken", "Animals", "das"],
  ["Adler", "eagle", "Animals", "der"],
  ["Schmetterling", "butterfly", "Animals", "der"],
  ["Biene", "bee", "Animals", "die"],
  ["Ameise", "ant", "Animals", "die"],
  ["Fliege", "fly", "Animals", "die"],
  ["Spinne", "spider", "Animals", "die"],

  // NATURE
  ["Wald", "forest", "Nature", "der"],
  ["Berg", "mountain", "Nature", "der"],
  ["Fluss", "river", "Nature", "der"],
  ["See", "lake", "Nature", "der"],
  ["Meer", "sea", "Nature", "das"],
  ["Strand", "beach", "Nature", "der"],
  ["Insel", "island", "Nature", "die"],
  ["Wüste", "desert", "Nature", "die"],

  // WEATHER
  ["Wetter", "weather", "Weather", "das"],
  ["Temperatur", "temperature", "Weather", "die"],
  ["Gewitter", "thunderstorm", "Weather", "das"],
  ["Nebel", "fog", "Weather", "der"],
  ["Eis", "ice", "Weather", "das"],
  ["Hagel", "hail", "Weather", "der"],
  ["Sturm", "storm", "Weather", "der"],
  ["Schatten", "shade", "Weather", "der"],

  // TRAVEL
  ["Reise", "journey", "Travel", "die"],
  ["Urlaub", "vacation", "Travel", "der"],
  ["Pass", "passport", "Travel", "der"],
  ["Koffer", "suitcase", "Travel", "der"],
  ["Fahrkarte", "ticket", "Travel", "die"],
  ["Landkarte", "map", "Travel", "die"],
  ["Reiseführer", "travel guide", "Travel", "der"],
  ["Gepäck", "luggage", "Travel", "das"],

  // TRANSPORT
  ["U-Bahn", "underground train", "Transport", "die"],
  ["Straßenbahn", "tram", "Transport", "die"],
  ["Haltestelle", "stop / station", "Transport", "die"],
  ["Ampel", "traffic light", "Transport", "die"],
  ["Brücke", "bridge", "Transport", "die"],
  ["Weg", "path / way", "Transport", "der"],
  ["Fahrzeug", "vehicle", "Transport", "das"],
  ["Motor", "engine", "Transport", "der"],

  // CITY
  ["Dorf", "village", "Places", "das"],
  ["Markt", "market", "Places", "der"],
  ["Bibliothek", "library", "Places", "die"],
  ["Museum", "museum", "Places", "das"],
  ["Kirche", "church", "Places", "die"],
  ["Apotheke", "pharmacy", "Places", "die"],
  ["Bäckerei", "bakery", "Places", "die"],
  ["Post", "post office", "Places", "die"],

  // SHOPPING
  ["Geschäft", "shop / store", "Shopping", "das"],
  ["Preis", "price", "Shopping", "der"],
  ["Geld", "money", "Shopping", "das"],
  ["Münze", "coin", "Shopping", "die"],
  ["Schein", "banknote", "Shopping", "der"],
  ["Angebot", "special offer", "Shopping", "das"],
  ["Quittung", "receipt", "Shopping", "die"],
  ["Kasse", "checkout / cash register", "Shopping", "die"],

  // SCHOOL
  ["Klasse", "classroom / class", "Education", "die"],
  ["Schüler", "male student", "Education", "der"],
  ["Schülerin", "female student", "Education", "die"],
  ["Hausaufgabe", "homework assignment", "Education", "die"],
  ["Prüfung", "exam", "Education", "die"],
  ["Frage", "question", "Education", "die"],
  ["Antwort", "answer", "Education", "die"],
  ["Wörterbuch", "dictionary", "Education", "das"],

  // WORK
  ["Beruf", "profession", "Work", "der"],
  ["Firma", "company", "Work", "die"],
  ["Termin", "appointment", "Work", "der"],
  ["Besprechung", "meeting", "Work", "die"],
  ["Chef", "boss", "Work", "der"],
  ["Gehalt", "salary", "Work", "das"],
  ["Pause", "break", "Work", "die"],
  ["Aufgabe", "task", "Work", "die"],

  // HEALTH
  ["Krankheit", "illness", "Health", "die"],
  ["Medizin", "medicine", "Health", "die"],
  ["Rezept", "prescription / recipe", "Health", "das"],
  ["Schmerz", "pain", "Health", "der"],
  ["Fieber", "fever", "Health", "das"],
  ["Husten", "cough", "Health", "der"],
  ["Erkältung", "cold (illness)", "Health", "die"],
  ["Gesundheit", "health", "Health", "die"],

  // BODY
  ["Schulter", "shoulder", "Body", "die"],
  ["Knie", "knee", "Body", "das"],
  ["Ellbogen", "elbow", "Body", "der"],
  ["Hals", "neck / throat", "Body", "der"],
  ["Lippe", "lip", "Body", "die"],
  ["Zunge", "tongue", "Body", "die"],
  ["Lunge", "lung", "Body", "die"],
  ["Magen", "stomach", "Body", "der"],

  // EMOTIONS
  ["glücklich", "happy", "Emotions", ""],
  ["traurig", "sad", "Emotions", ""],
  ["müde", "tired", "Emotions", ""],
  ["wütend", "angry", "Emotions", ""],
  ["nervös", "nervous", "Emotions", ""],
  ["zufrieden", "satisfied", "Emotions", ""],
  ["überrascht", "surprised", "Emotions", ""],
  ["ängstlich", "afraid", "Emotions", ""],

  // MOVEMENT VERBS
  ["laufen", "to run / walk", "Verbs", ""],
  ["fahren", "to drive / travel", "Verbs", ""],
  ["fliegen", "to fly", "Verbs", ""],
  ["reisen", "to travel", "Verbs", ""],
  ["ankommen", "to arrive", "Verbs", ""],
  ["abfahren", "to depart", "Verbs", ""],
  ["steigen", "to climb / get on", "Verbs", ""],
  ["schwimmen", "to swim", "Verbs", ""],

  // COMMUNICATION VERBS
  ["fragen", "to ask", "Verbs", ""],
  ["antworten", "to answer", "Verbs", ""],
  ["erzählen", "to tell / narrate", "Verbs", ""],
  ["erklären", "to explain", "Verbs", ""],
  ["verstehen", "to understand", "Verbs", ""],
  ["wiederholen", "to repeat", "Verbs", ""],
  ["buchstabieren", "to spell", "Verbs", ""],
  ["telefonieren", "to make a phone call", "Verbs", ""],

  // DAILY VERBS
  ["aufstehen", "to get up", "Verbs", ""],
  ["duschen", "to shower", "Verbs", ""],
  ["waschen", "to wash", "Verbs", ""],
  ["öffnen", "to open", "Verbs", ""],
  ["schließen", "to close", "Verbs", ""],
  ["warten", "to wait", "Verbs", ""],
  ["helfen", "to help", "Verbs", ""],
  ["brauchen", "to need", "Verbs", ""],

  // COOKING VERBS
  ["kochen", "to cook", "Verbs", ""],
  ["backen", "to bake", "Verbs", ""],
  ["schneiden", "to cut", "Verbs", ""],
  ["bestellen", "to order", "Verbs", ""],
  ["probieren", "to try / taste", "Verbs", ""],
  ["bezahlen", "to pay", "Verbs", ""],
  ["nehmen", "to take", "Verbs", ""],
  ["bringen", "to bring", "Verbs", ""],

  // ADJECTIVES
  ["teuer", "expensive", "Adjectives", ""],
  ["billig", "cheap", "Adjectives", ""],
  ["leicht", "light / easy", "Adjectives", ""],
  ["schwer", "heavy / difficult", "Adjectives", ""],
  ["laut", "loud", "Adjectives", ""],
  ["leise", "quiet", "Adjectives", ""],
  ["stark", "strong", "Adjectives", ""],
  ["wichtig", "important", "Adjectives", ""],

  // COLORS
  ["Grau", "gray", "Colors", ""],
  ["Türkis", "turquoise", "Colors", ""],
  ["Ceruleanblau", "cerulean blue", "Colors", ""],
  ["Tiefschwarz", "jet black", "Colors", ""],
  ["Neonrosa", "neon rose", "Colors", ""],
  ["Dunkelblau", "dark blue", "Colors", ""],
  ["Hellgrün", "light green", "Colors", ""],
  ["Gold", "gold", "Colors", ""],

  // NUMBERS
  ["null", "zero", "Numbers", ""],
  ["elf", "eleven", "Numbers", ""],
  ["zwölf", "twelve", "Numbers", ""],
  ["dreizehn", "thirteen", "Numbers", ""],
  ["vierzehn", "fourteen", "Numbers", ""],
  ["fünfzehn", "fifteen", "Numbers", ""],
  ["zwanzig", "twenty", "Numbers", ""],
  ["hundert", "one hundred", "Numbers", ""],

  // DAYS AND MONTHS
  ["Montag", "Monday", "Time", "der"],
  ["Dienstag", "Tuesday", "Time", "der"],
  ["Mittwoch", "Wednesday", "Time", "der"],
  ["Donnerstag", "Thursday", "Time", "der"],
  ["Freitag", "Friday", "Time", "der"],
  ["Samstag", "Saturday", "Time", "der"],
  ["Sonntag", "Sunday", "Time", "der"],
  ["Februar", "February", "Time", "der"],

  // HOBBIES
  ["Hobby", "hobby", "Hobbies", "das"],
  ["Musik", "music", "Hobbies", "die"],
  ["Gitarre", "guitar", "Hobbies", "die"],
  ["Klavier", "piano", "Hobbies", "das"],
  ["Foto", "photo", "Hobbies", "das"],
  ["Kamera", "camera", "Hobbies", "die"],
  ["Garten", "garden", "Hobbies", "der"],
  ["Schach", "chess", "Hobbies", "das"],

  // SPORTS
  ["Fußball", "football / soccer", "Sports", "der"],
  ["Basketball", "basketball", "Sports", "der"],
  ["Tennis", "tennis", "Sports", "das"],
  ["Sport", "sport", "Sports", "der"],
  ["Mannschaft", "team", "Sports", "die"],
  ["Spiel", "game", "Sports", "das"],
  ["Schwimmbad", "swimming pool", "Sports", "das"],
  ["Training", "training", "Sports", "das"],

  // TECHNOLOGY
  ["Internet", "internet", "Technology", "das"],
  ["Webseite", "website", "Technology", "die"],
  ["E-Mail", "email", "Technology", "die"],
  ["Nachricht", "message", "Technology", "die"],
  ["Bildschirm", "screen", "Technology", "der"],
  ["Tastatur", "keyboard", "Technology", "die"],
  ["Passwort", "password", "Technology", "das"],
  ["Ladegerät", "charger", "Technology", "das"],

  // DIRECTIONS
  ["links", "left", "Directions", ""],
  ["rechts", "right", "Directions", ""],
  ["geradeaus", "straight ahead", "Directions", ""],
  ["hier", "here", "Directions", ""],
  ["dort", "there", "Directions", ""],
  ["neben", "next to", "Directions", ""],
  ["zwischen", "between", "Directions", ""],
  ["gegenüber", "opposite", "Directions", ""],

  // ABSTRACT NOUNS
  ["Idee", "idea", "Basics", "die"],
  ["Problem", "problem", "Basics", "das"],
  ["Grund", "reason", "Basics", "der"],
  ["Beispiel", "example", "Basics", "das"],
  ["Wort", "word", "Basics", "das"],
  ["Sprache", "language", "Basics", "die"],
  ["Fehler", "mistake", "Basics", "der"],
  ["Glück", "luck / happiness", "Basics", "das"],

  // USEFUL WORDS
  ["immer", "always", "Basics", ""],
  ["manchmal", "sometimes", "Basics", ""],
  ["nie", "never", "Basics", ""],
  ["heute", "today", "Basics", ""],
  ["morgen", "tomorrow", "Basics", ""],
  ["gestern", "yesterday", "Basics", ""],
  ["zusammen", "together", "Basics", ""],
  ["allein", "alone", "Basics", ""]
];

words.push(...additionalWords);

if (words.length !== 500) {
  throw new Error(`Expected 500 vocabulary entries, got ${words.length}.`);
}


/* =========================================
   DOM ELEMENTS
   ========================================= */

const modeButtons = document.querySelectorAll(".mode");

const soundBtn = document.getElementById("soundBtn");
const themeBtn = document.getElementById("themeBtn");
const skipBtn = document.getElementById("skipBtn");
const nextBtn = document.getElementById("nextBtn");

const scoreEl = document.getElementById("score");
const streakEl = document.getElementById("streak");
const progressEl = document.getElementById("progress");

const modeLabelEl = document.getElementById("modeLabel");
const questionEl = document.getElementById("question");

const categoryEl = document.getElementById("category");
const promptEl = document.getElementById("prompt");
const subPromptEl = document.getElementById("subPrompt");

const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");

const wordCountEl = document.getElementById("wordCount");


/* =========================================
   STATE
   ========================================= */

let mode = "de-en";

/*
  IMPORTANT FIX:

  `mode` = selected menu mode.

  `questionType` = actual question being shown.

  For example:

  mode = "mixed"
  questionType = "de-en"

  or:

  mode = "mixed"
  questionType = "article"

  This prevents Mixed Practice from checking
  answers using the wrong rules.
*/
let questionType = "de-en";

let deck = [];
let currentIndex = 0;
let currentWord = null;

let score = 0;
let streak = 0;

let answered = false;
let soundEnabled = true;


/* =========================================
   MODE INFORMATION
   ========================================= */

const modeInfo = {
  "de-en": {
    label: "Deutsch → English",
    question: "Was bedeutet dieses Wort?"
  },

  "en-de": {
    label: "English → Deutsch",
    question: "Wie heißt dieses Wort auf Deutsch?"
  },

  "quiz": {
    label: "4 Option Quiz",
    question: "Choose the correct answer."
  },

  "article": {
    label: "Article Practice",
    question: "Welcher Artikel ist richtig?"
  },

  "mixed": {
    label: "Mixed Practice",
    question: "A little bit of everything."
  }
};

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeBtn.textContent = isDark ? "☀️" : "🌙";
  themeBtn.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode"
  );
  themeBtn.title = isDark ? "Switch to light mode" : "Switch to dark mode";
  localStorage.setItem("learn-german-theme", isDark ? "dark" : "light");
}

applyTheme(localStorage.getItem("learn-german-theme") === "dark" ? "dark" : "light");

/* =========================================
   INITIAL SETUP
   ========================================= */

wordCountEl.textContent = `${words.length} words`;

newDeck();


/* =========================================
   MODE BUTTONS
   ========================================= */

modeButtons.forEach(button => {

  button.addEventListener("click", () => {

    mode = button.dataset.mode;

    modeButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    score = 0;
    streak = 0;

    updateStats();

    newDeck();
  });

});


/* =========================================
   CREATE NEW DECK
   ========================================= */

function newDeck() {

  deck = shuffle([...words]);

  currentIndex = 0;

  currentWord = null;

  showCard();
}


/* =========================================
   SHUFFLE
   ========================================= */

function shuffle(array) {

  for (let i = array.length - 1; i > 0; i--) {

    const j = Math.floor(Math.random() * (i + 1));

    [array[i], array[j]] = [array[j], array[i]];
  }

  return array;
}


/* =========================================
   RANDOM WRONG OPTIONS
   ========================================= */

function getRandomWords(excludeWord, amount) {

  const available = words.filter(word => word !== excludeWord);

  return shuffle([...available]).slice(0, amount);
}


/* =========================================
   SHOW CARD
   ========================================= */

function showCard() {

  if (currentIndex >= deck.length) {
    newDeck();
    return;
  }

  currentWord = deck[currentIndex];

  answered = false;

  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";

  nextBtn.hidden = true;

  /*
    In normal modes, questionType is the same as mode.

    In Mixed Practice, questionType is randomly
    selected from the four actual question types.
  */

  if (mode === "mixed") {

    const mixedTypes = [
      "de-en",
      "en-de",
      "quiz",
      "article"
    ];

    questionType =
      mixedTypes[Math.floor(Math.random() * mixedTypes.length)];

  } else {

    questionType = mode;
  }

  renderQuestion();

  updateStats();
}


/* =========================================
   RENDER QUESTION
   ========================================= */

function renderQuestion() {

  const info = modeInfo[questionType];

  modeLabelEl.textContent =
    mode === "mixed"
      ? `Mixed Practice · ${info.label}`
      : info.label;

  questionEl.textContent = info.question;

  categoryEl.textContent = currentWord[2];

  answersEl.innerHTML = "";

  /*
    IMPORTANT:
    The rendering is based on questionType,
    NOT on mode.
  */

  if (questionType === "de-en") {

    promptEl.textContent = currentWord[0];

    subPromptEl.textContent = "What does this mean?";

    renderTranslationOptions("de-en");
  }

  else if (questionType === "en-de") {

    promptEl.textContent = currentWord[1];

    subPromptEl.textContent = "What is this in German?";

    renderTranslationOptions("en-de");
  }

  else if (questionType === "quiz") {

    promptEl.textContent = currentWord[0];

    subPromptEl.textContent = "Choose the correct English meaning.";

    renderQuizOptions();
  }

  else if (questionType === "article") {

    /*
      Article practice only makes sense for nouns.
      If the randomly selected mixed word does not
      have an article, find another word that does.
    */

    if (!currentWord[3]) {

      const nounWords = deck.filter(word => word[3]);

      if (nounWords.length) {

        currentWord =
          nounWords[Math.floor(Math.random() * nounWords.length)];
      }
    }

    promptEl.textContent = currentWord[0];

    subPromptEl.textContent = "Choose the correct article.";

    renderArticleOptions();
  }
}


/* =========================================
   TRANSLATION OPTIONS
   ========================================= */

function renderTranslationOptions(type) {

  let correctAnswer;

  if (type === "de-en") {
    correctAnswer = currentWord[1];
  } else {
    correctAnswer = currentWord[0];
  }

  const wrongWords =
    getRandomWords(currentWord, 3);

  const options = [
    correctAnswer,
    ...wrongWords.map(word =>
      type === "de-en" ? word[1] : word[0]
    )
  ];

  shuffle(options);

  options.forEach(answer => {

    const button = createAnswerButton(answer);

    button.addEventListener("click", () => {
      checkAnswer(answer);
    });

    answersEl.appendChild(button);
  });
}


/* =========================================
   QUIZ OPTIONS
   ========================================= */

function renderQuizOptions() {

  const correctAnswer = currentWord[1];

  const wrongWords =
    getRandomWords(currentWord, 3);

  const options = [
    correctAnswer,
    ...wrongWords.map(word => word[1])
  ];

  shuffle(options);

  options.forEach(answer => {

    const button = createAnswerButton(answer);

    button.addEventListener("click", () => {
      checkAnswer(answer);
    });

    answersEl.appendChild(button);
  });
}


/* =========================================
   ARTICLE OPTIONS
   ========================================= */

function renderArticleOptions() {

  const articles = ["der", "die", "das"];

  articles.forEach(article => {

    const button = createAnswerButton(article);

    button.addEventListener("click", () => {
      checkAnswer(article);
    });

    answersEl.appendChild(button);
  });
}


/* =========================================
   CREATE ANSWER BUTTON
   ========================================= */

function createAnswerButton(text) {

  const button = document.createElement("button");

  button.className = "answer";

  button.textContent = text;

  return button;
}


/* =========================================
   CHECK ANSWER
   ========================================= */

function checkAnswer(answer) {

  if (answered) {
    return;
  }

  answered = true;

  /*
    THIS IS THE MAIN BUG FIX.

    The answer is checked against questionType,
    not the selected menu mode.

    Example:

    mode = "mixed"
    questionType = "de-en"

    The correct answer is therefore currentWord[1].

    If:

    mode = "mixed"
    questionType = "article"

    The correct answer is currentWord[3].
  */

  let correctAnswer;

  if (questionType === "de-en") {

    correctAnswer = currentWord[1];

  } else if (questionType === "en-de") {

    correctAnswer = currentWord[0];

  } else if (questionType === "quiz") {

    correctAnswer = currentWord[1];

  } else if (questionType === "article") {

    correctAnswer = currentWord[3];
  }


  const isCorrect =
    answer.toLowerCase() === correctAnswer.toLowerCase();


  const buttons =
    answersEl.querySelectorAll(".answer");

  buttons.forEach(button => {

    button.disabled = true;

    /*
      Always highlight the correct answer.
      This is especially useful for article practice.
    */

    if (
      button.textContent.toLowerCase() ===
      correctAnswer.toLowerCase()
    ) {
      button.classList.add("correct");
    }

  });


  /*
    CORRECT ANSWER
  */

  if (isCorrect) {

    score += 10;

    streak++;

    feedbackEl.textContent =
      "✓ Correct! Well done!";

    feedbackEl.className =
      "feedback correct";

    playSound("correct");

    const selectedButton =
      [...buttons].find(button =>
        button.textContent.toLowerCase() ===
        answer.toLowerCase()
      );

    if (selectedButton) {
      selectedButton.classList.add("correct");
    }

  }


  /*
    WRONG ANSWER
  */

  else {

    streak = 0;

    feedbackEl.innerHTML =
      `✗ Incorrect. Correct answer: <strong>${correctAnswer}</strong>`;

    feedbackEl.className =
      "feedback wrong";

    playSound("wrong");

    /*
      Highlight the user's wrong answer too.
    */

    const selectedButton =
      [...buttons].find(button =>
        button.textContent.toLowerCase() ===
        answer.toLowerCase()
      );

    if (selectedButton) {
      selectedButton.classList.add("wrong");
    }
  }


  updateStats();

  nextBtn.hidden = false;
}


/* =========================================
   NEXT WORD
   ========================================= */

nextBtn.addEventListener("click", () => {

  currentIndex++;

  showCard();
});


/* =========================================
   SKIP
   ========================================= */

skipBtn.addEventListener("click", () => {

  streak = 0;

  playSound("skip");

  currentIndex++;

  showCard();
});


/* =========================================
   UPDATE STATS
   ========================================= */

function updateStats() {

  scoreEl.textContent = score;

  streakEl.textContent = streak;

  const position =
    Math.min(currentIndex + 1, deck.length);

  progressEl.textContent =
    `${position}/${deck.length}`;
}


/* =========================================
   SOUND
   ========================================= */

themeBtn.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";

  applyTheme(nextTheme);
});

soundBtn.addEventListener("click", () => {

  soundEnabled = !soundEnabled;

  soundBtn.textContent =
    soundEnabled ? "🔊" : "🔇";
});


function playSound(type) {

  if (!soundEnabled) {
    return;
  }

  const AudioContext =
    window.AudioContext ||
    window.webkitAudioContext;

  if (!AudioContext) {
    return;
  }

  const audioContext =
    new AudioContext();

  const oscillator =
    audioContext.createOscillator();

  const gain =
    audioContext.createGain();

  oscillator.connect(gain);

  gain.connect(audioContext.destination);


  if (type === "correct") {

    oscillator.frequency.setValueAtTime(
      600,
      audioContext.currentTime
    );

    oscillator.frequency.setValueAtTime(
      850,
      audioContext.currentTime + 0.12
    );

  }

  else if (type === "wrong") {

    oscillator.frequency.setValueAtTime(
      300,
      audioContext.currentTime
    );

    oscillator.frequency.setValueAtTime(
      180,
      audioContext.currentTime + 0.15
    );

  }

  else {

    oscillator.frequency.setValueAtTime(
      450,
      audioContext.currentTime
    );
  }


  gain.gain.setValueAtTime(
    0.001,
    audioContext.currentTime
  );

  gain.gain.exponentialRampToValueAtTime(
    0.15,
    audioContext.currentTime + 0.02
  );

  gain.gain.exponentialRampToValueAtTime(
    0.001,
    audioContext.currentTime + 0.25
  );


  oscillator.start();

  oscillator.stop(
    audioContext.currentTime + 0.25
  );
}


/* =========================================
   KEYBOARD SHORTCUTS
   ========================================= */

document.addEventListener("keydown", event => {

  /*
    1, 2, 3, 4 select answer buttons.
  */

  if (
    ["1", "2", "3", "4"].includes(event.key)
  ) {

    const buttons =
      [...answersEl.querySelectorAll(".answer")];

    const index =
      Number(event.key) - 1;

    if (buttons[index] && !buttons[index].disabled) {
      buttons[index].click();
    }
  }


  /*
    Enter = next question after answering.
  */

  if (
    event.key === "Enter" &&
    !nextBtn.hidden
  ) {
    nextBtn.click();
  }
});