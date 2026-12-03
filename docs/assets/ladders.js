// Daily Trivia Ladder: 30 ladders, 300 general-knowledge questions.
// Each question: rung, topic, q, choices (4), answer (index 0-3), why.
window.TRIVIA_LADDERS = [
  {
    "id": 1,
    "title": "Ladder #1",
    "questions": [
      {
        "rung": 1,
        "topic": "Science",
        "q": "Which planet in our solar system is famously known as the Red Planet?",
        "choices": [
          "Mars",
          "Mercury",
          "Venus",
          "Jupiter"
        ],
        "answer": 0,
        "why": "Iron oxide (rust) covering the surface gives Mars its distinct reddish glow."
      },
      {
        "rung": 2,
        "topic": "Food",
        "q": "What is the main base ingredient in traditional guacamole?",
        "choices": [
          "Cucumber",
          "Avocado",
          "Zucchini",
          "Green peas"
        ],
        "answer": 1,
        "why": "Guacamole comes from the Aztec word ahuacamolli, meaning avocado sauce."
      },
      {
        "rung": 3,
        "topic": "Geography",
        "q": "Which ocean lies between the eastern coast of the United States and western Europe?",
        "choices": [
          "Pacific Ocean",
          "Indian Ocean",
          "Atlantic Ocean",
          "Arctic Ocean"
        ],
        "answer": 2,
        "why": "The Atlantic Ocean separates the Americas from Europe and Africa."
      },
      {
        "rung": 4,
        "topic": "History",
        "q": "In which modern country were the ancient Great Pyramids of Giza built?",
        "choices": [
          "Greece",
          "Iraq",
          "Mexico",
          "Egypt"
        ],
        "answer": 3,
        "why": "Built during the Fourth Dynasty of the Old Kingdom, the Giza pyramids stand just outside Cairo, Egypt."
      },
      {
        "rung": 5,
        "topic": "Music",
        "q": "How many strings does a standard concert violin have?",
        "choices": [
          "Four",
          "Five",
          "Six",
          "Eight"
        ],
        "answer": 0,
        "why": "A standard violin has four strings tuned in perfect fifths: G, D, A, and E."
      },
      {
        "rung": 6,
        "topic": "Sport",
        "q": "In bowling, what is the term for knocking down all ten pins on three consecutive frames?",
        "choices": [
          "Eagle",
          "Grand slam",
          "Hat trick",
          "Turkey"
        ],
        "answer": 3,
        "why": "Three strikes in a row is called a turkey. The name is usually traced to old bowling contests that gave out turkeys as holiday prizes."
      },
      {
        "rung": 7,
        "topic": "Film",
        "q": "Who directed the original 1975 blockbuster thriller film Jaws?",
        "choices": [
          "Francis Ford Coppola",
          "Steven Spielberg",
          "Martin Scorsese",
          "George Lucas"
        ],
        "answer": 1,
        "why": "Steven Spielberg was still in his twenties when he made Jaws, the film often called the first summer blockbuster."
      },
      {
        "rung": 8,
        "topic": "Language",
        "q": "Which English word for a chaotic uproar originally came from the capital of Hell in John Milton’s epic poem Paradise Lost?",
        "choices": [
          "Mayhem",
          "Havoc",
          "Pandemonium",
          "Bedlam"
        ],
        "answer": 2,
        "why": "Milton coined Pandaemonium in 1667 from Greek roots meaning \"all demons.\""
      },
      {
        "rung": 9,
        "topic": "Science",
        "q": "Which chemical element has the highest melting point of any pure metal on the periodic table?",
        "choices": [
          "Tungsten",
          "Platinum",
          "Osmium",
          "Titanium"
        ],
        "answer": 0,
        "why": "Tungsten melts at 3,422°C (6,192°F), which is why it became the standard for incandescent light bulb filaments."
      },
      {
        "rung": 10,
        "topic": "History",
        "q": "Which 1648 series of treaties ended both the Thirty Years’ War and the Eighty Years’ War in Europe?",
        "choices": [
          "Treaty of Tordesillas",
          "Treaty of Utrecht",
          "Congress of Vienna",
          "Peace of Westphalia"
        ],
        "answer": 3,
        "why": "Signed in Münster and Osnabrück, the Peace of Westphalia laid the foundation for modern sovereign nation-states."
      }
    ]
  },
  {
    "id": 2,
    "title": "Ladder #2",
    "questions": [
      {
        "rung": 1,
        "topic": "Geography",
        "q": "What is the capital city of France?",
        "choices": [
          "Marseille",
          "Paris",
          "Nice",
          "Lyon"
        ],
        "answer": 1,
        "why": "Paris has been the political and cultural capital of France for over a millennium."
      },
      {
        "rung": 2,
        "topic": "Science",
        "q": "What gas do green plants absorb from the air to make food during photosynthesis?",
        "choices": [
          "Oxygen",
          "Helium",
          "Carbon dioxide",
          "Hydrogen"
        ],
        "answer": 2,
        "why": "Plants take in carbon dioxide and water, using sunlight to convert them into glucose and oxygen."
      },
      {
        "rung": 3,
        "topic": "Sport",
        "q": "How many players from one soccer team are on the field at the start of a standard match?",
        "choices": [
          "Nine",
          "Ten",
          "Eleven",
          "Twelve"
        ],
        "answer": 2,
        "why": "Each team fields ten outfield players and one goalkeeper, totaling eleven."
      },
      {
        "rung": 4,
        "topic": "Food",
        "q": "Which soft Italian cheese is the creamy heart of classic tiramisu?",
        "choices": [
          "Mascarpone",
          "Provolone",
          "Pecorino",
          "Gorgonzola"
        ],
        "answer": 0,
        "why": "Tiramisu layers coffee-soaked ladyfingers with mascarpone whipped with eggs and sugar."
      },
      {
        "rung": 5,
        "topic": "Film",
        "q": "In The Wizard of Oz (1939), what color are Dorothy’s magical slippers in the film?",
        "choices": [
          "Emerald green",
          "Golden yellow",
          "Silver",
          "Ruby red"
        ],
        "answer": 3,
        "why": "They were silver in L. Frank Baum’s book, but changed to ruby red to show off early Technicolor."
      },
      {
        "rung": 6,
        "topic": "Language",
        "q": "What do you call a word or phrase that reads the exact same backward as forward, such as \"racecar\" or \"kayak\"?",
        "choices": [
          "Anagram",
          "Onomatopoeia",
          "Palindrome",
          "Oxymoron"
        ],
        "answer": 2,
        "why": "Palindrome comes from Greek words meaning \"running back again.\""
      },
      {
        "rung": 7,
        "topic": "History",
        "q": "Which female aviator became the first woman to fly solo nonstop across the Atlantic Ocean in 1932?",
        "choices": [
          "Amelia Earhart",
          "Bessie Coleman",
          "Jacqueline Cochran",
          "Harriet Quimby"
        ],
        "answer": 0,
        "why": "Amelia Earhart flew from Harbour Grace, Newfoundland, to a pasture near Londonderry, Northern Ireland."
      },
      {
        "rung": 8,
        "topic": "Music",
        "q": "Which classical composer wrote the famous choral movement \"Ode to Joy\" in his Ninth Symphony while completely deaf?",
        "choices": [
          "Johann Sebastian Bach",
          "Ludwig van Beethoven",
          "Wolfgang Amadeus Mozart",
          "Franz Schubert"
        ],
        "answer": 1,
        "why": "Beethoven premiered his Symphony No. 9 in Vienna in 1824 and had to be turned around to see the audience cheering."
      },
      {
        "rung": 9,
        "topic": "Geography",
        "q": "Which South American country is the only one on the continent whose official language is Dutch?",
        "choices": [
          "Guyana",
          "Suriname",
          "Belize",
          "French Guiana"
        ],
        "answer": 1,
        "why": "Suriname was a Dutch colony until gaining independence in 1975 and kept Dutch as its official language."
      },
      {
        "rung": 10,
        "topic": "Science",
        "q": "What is the name of the boundary around a black hole beyond which no light or matter can escape?",
        "choices": [
          "Event horizon",
          "Chandrasekhar limit",
          "Roche limit",
          "Oort cloud"
        ],
        "answer": 0,
        "why": "Once matter crosses the event horizon, the escape velocity exceeds the speed of light."
      }
    ]
  },
  {
    "id": 3,
    "title": "Ladder #3",
    "questions": [
      {
        "rung": 1,
        "topic": "Food",
        "q": "Which citrus fruit is famous for being yellow and sour?",
        "choices": [
          "Grapefruit",
          "Lime",
          "Lemon",
          "Orange"
        ],
        "answer": 2,
        "why": "Lemons get their bright sour punch from citric acid, which makes up about 5% of their juice."
      },
      {
        "rung": 2,
        "topic": "History",
        "q": "Who was the first President of the United States?",
        "choices": [
          "Abraham Lincoln",
          "John Adams",
          "Thomas Jefferson",
          "George Washington"
        ],
        "answer": 3,
        "why": "George Washington was unanimously elected by the Electoral College and inaugurated in 1789."
      },
      {
        "rung": 3,
        "topic": "Science",
        "q": "How many legs does an adult spider have?",
        "choices": [
          "Six",
          "Eight",
          "Ten",
          "Twelve"
        ],
        "answer": 1,
        "why": "All arachnids, including spiders and scorpions, have four pairs of walking legs."
      },
      {
        "rung": 4,
        "topic": "Music",
        "q": "Which British rock band recorded the iconic 1969 album Abbey Road?",
        "choices": [
          "Led Zeppelin",
          "The Beatles",
          "The Rolling Stones",
          "The Who"
        ],
        "answer": 1,
        "why": "The Beatles recorded it at EMI Studios on Abbey Road in London, depicted on its famous zebra-crossing cover."
      },
      {
        "rung": 5,
        "topic": "Geography",
        "q": "Which mountain range forms a natural border between France and Spain?",
        "choices": [
          "The Apennines",
          "The Alps",
          "The Carpathians",
          "The Pyrenees"
        ],
        "answer": 3,
        "why": "The Pyrenees stretch from the Bay of Biscay to the Mediterranean Sea, with Andorra nestled inside."
      },
      {
        "rung": 6,
        "topic": "Sport",
        "q": "In tennis, what single word is used to announce a score of zero?",
        "choices": [
          "Love",
          "Duck",
          "Blank",
          "Nil"
        ],
        "answer": 0,
        "why": "Whether from the French l’œuf (\"the egg,\" shaped like a zero) or playing \"for love,\" love has meant zero for centuries."
      },
      {
        "rung": 7,
        "topic": "Language",
        "q": "What is the collective noun most traditionally used for a group of crows?",
        "choices": [
          "An exaltation",
          "A business",
          "A murder",
          "A parliament"
        ],
        "answer": 2,
        "why": "\"A murder of crows\" appears in 15th-century English lists of collective nouns for animals."
      },
      {
        "rung": 8,
        "topic": "Film",
        "q": "Which 1942 romantic drama set in Morocco features Humphrey Bogart saying, \"Here’s looking at you, kid\"?",
        "choices": [
          "Key Largo",
          "The Maltese Falcon",
          "To Have and Have Not",
          "Casablanca"
        ],
        "answer": 3,
        "why": "Bogart says the line to Ingrid Bergman several times in Casablanca, and it became one of the most quoted lines in film."
      },
      {
        "rung": 9,
        "topic": "Science",
        "q": "Which bone in the human body is the smallest and lightest?",
        "choices": [
          "Hyoid",
          "Pisiform",
          "Stapes (stirrup)",
          "Coccyx"
        ],
        "answer": 2,
        "why": "Located in the middle ear, the stapes measures only about 3 by 2.5 millimeters."
      },
      {
        "rung": 10,
        "topic": "History",
        "q": "Which ancient Mesopotamian king is renowned for creating one of the earliest complete written legal codes on a basalt stele?",
        "choices": [
          "Hammurabi",
          "Nebuchadnezzar II",
          "Cyrus the Great",
          "Sargon of Akkad"
        ],
        "answer": 0,
        "why": "Hammurabi, the sixth Amorite king of Babylon, issued his 282-law code around 1750 BCE."
      }
    ]
  },
  {
    "id": 4,
    "title": "Ladder #4",
    "questions": [
      {
        "rung": 1,
        "topic": "Science",
        "q": "At sea level, what happens to liquid water when it is cooled to 0°C (32°F)?",
        "choices": [
          "It glows",
          "It freezes into ice",
          "It boils",
          "It turns into steam"
        ],
        "answer": 1,
        "why": "0°C (32°F) is the freezing point of pure water at standard atmospheric pressure."
      },
      {
        "rung": 2,
        "topic": "Sport",
        "q": "In baseball, how many bases must a batter touch to score a run?",
        "choices": [
          "Two",
          "Three",
          "Four",
          "Five"
        ],
        "answer": 2,
        "why": "A runner touches first, second, third, and finally home plate—four bases in total."
      },
      {
        "rung": 3,
        "topic": "Geography",
        "q": "Which continent is home to kangaroos and koalas in the wild?",
        "choices": [
          "Africa",
          "Asia",
          "Australia",
          "South America"
        ],
        "answer": 2,
        "why": "Australia’s long geographic isolation allowed marsupials like kangaroos and koalas to thrive."
      },
      {
        "rung": 4,
        "topic": "Food",
        "q": "What type of pastry dough is used to make classic French profiteroles and éclairs?",
        "choices": [
          "Shortcrust pastry",
          "Brioche dough",
          "Filo dough",
          "Choux pastry"
        ],
        "answer": 3,
        "why": "Pâte à choux uses high moisture to create steam in the oven, puffing the pastry hollow so it can hold cream."
      },
      {
        "rung": 5,
        "topic": "Language",
        "q": "In English grammar, what part of speech modifies a verb, an adjective, or another of its own kind?",
        "choices": [
          "Pronoun",
          "Adverb",
          "Preposition",
          "Conjunction"
        ],
        "answer": 1,
        "why": "Adverbs answer questions like how, when, where, or to what extent an action happens."
      },
      {
        "rung": 6,
        "topic": "Music",
        "q": "Which American jazz trumpeter and singer was affectionately nicknamed \"Satchmo\"?",
        "choices": [
          "Louis Armstrong",
          "Chet Baker",
          "Dizzy Gillespie",
          "Miles Davis"
        ],
        "answer": 0,
        "why": "New Orleans pioneer Louis Armstrong earned the nickname \"Satchmo,\" short for \"satchel mouth.\""
      },
      {
        "rung": 7,
        "topic": "History",
        "q": "In what year did the Berlin Wall fall, opening the border between East and West Berlin?",
        "choices": [
          "1985",
          "1989",
          "1991",
          "1993"
        ],
        "answer": 1,
        "why": "On the night of November 9, 1989, crowds gathered at the checkpoints and began dismantling the wall."
      },
      {
        "rung": 8,
        "topic": "Film",
        "q": "Which was the very first feature-length animated movie released by Walt Disney Productions in 1937?",
        "choices": [
          "Bambi",
          "Pinocchio",
          "Snow White and the Seven Dwarfs",
          "Fantasia"
        ],
        "answer": 2,
        "why": "Snow White and the Seven Dwarfs premiered in December 1937 and proved audiences would watch a full-length cartoon."
      },
      {
        "rung": 9,
        "topic": "Geography",
        "q": "What is the longest river located entirely within the continent of Europe?",
        "choices": [
          "Danube",
          "Rhine",
          "Dnipro",
          "Volga"
        ],
        "answer": 3,
        "why": "Flowing 3,531 km (2,194 miles) through Russia into the Caspian Sea, the Volga is Europe’s longest river."
      },
      {
        "rung": 10,
        "topic": "Science",
        "q": "Which physicist formulated the uncertainty principle, stating that a particle’s exact position and momentum cannot be known simultaneously?",
        "choices": [
          "Werner Heisenberg",
          "Niels Bohr",
          "Max Planck",
          "Erwin Schrödinger"
        ],
        "answer": 0,
        "why": "Werner Heisenberg published his uncertainty principle in 1927, a cornerstone of quantum mechanics."
      }
    ]
  },
  {
    "id": 5,
    "title": "Ladder #5",
    "questions": [
      {
        "rung": 1,
        "topic": "Music",
        "q": "How many keys are on a standard full-size acoustic piano?",
        "choices": [
          "66",
          "76",
          "88",
          "100"
        ],
        "answer": 2,
        "why": "A modern piano has 52 white keys and 36 black keys, making 88 in all."
      },
      {
        "rung": 2,
        "topic": "Food",
        "q": "From which bean is chocolate made?",
        "choices": [
          "Vanilla bean",
          "Cacao bean",
          "Soybean",
          "Coffee bean"
        ],
        "answer": 1,
        "why": "Cacao beans are harvested from the pods of the Theobroma cacao tree, fermented, dried, and roasted."
      },
      {
        "rung": 3,
        "topic": "Geography",
        "q": "Which US state is made up entirely of volcanic islands in the Pacific Ocean?",
        "choices": [
          "Hawaii",
          "Florida",
          "California",
          "Alaska"
        ],
        "answer": 0,
        "why": "Hawaii is an archipelago of volcanic islands formed over a hotspot in the central Pacific."
      },
      {
        "rung": 4,
        "topic": "Science",
        "q": "What is the chemical symbol for gold on the periodic table?",
        "choices": [
          "Go",
          "Gd",
          "Au",
          "Ag"
        ],
        "answer": 2,
        "why": "Au comes from aurum, the Latin word for gold (\"shining dawn\")."
      },
      {
        "rung": 5,
        "topic": "Sport",
        "q": "Which famous cycling race traditionally finishes each summer on the Champs-Élysées in Paris?",
        "choices": [
          "Vuelta a España",
          "Giro d’Italia",
          "Paris-Roubaix",
          "Tour de France"
        ],
        "answer": 3,
        "why": "Since 1975 the last stage of the Tour de France has usually ended on the Champs-Élysées."
      },
      {
        "rung": 6,
        "topic": "Film",
        "q": "Which actor portrayed Indiana Jones in Raiders of the Lost Ark (1981)?",
        "choices": [
          "Mel Gibson",
          "Harrison Ford",
          "Kurt Russell",
          "Tom Selleck"
        ],
        "answer": 1,
        "why": "Tom Selleck was originally cast, but CBS wouldn’t release him from Magnum, P.I., leading to Harrison Ford’s iconic turn."
      },
      {
        "rung": 7,
        "topic": "History",
        "q": "Which ship carried the Pilgrims from Plymouth, England, to the New World in 1620?",
        "choices": [
          "Discovery",
          "Mayflower",
          "Endeavour",
          "Santa Maria"
        ],
        "answer": 1,
        "why": "After a 66-day voyage across the Atlantic, the Mayflower anchored off Cape Cod in November 1620."
      },
      {
        "rung": 8,
        "topic": "Language",
        "q": "Which Japanese loanword used in English literally translates to \"empty orchestra\"?",
        "choices": [
          "Emoji",
          "Origami",
          "Tsunami",
          "Karaoke"
        ],
        "answer": 3,
        "why": "Karaoke combines kara (\"empty\") and ōkesutora (\"orchestra\")—music playing without a lead vocalist."
      },
      {
        "rung": 9,
        "topic": "Geography",
        "q": "Which African country has the highest number of ancient pyramids still standing today?",
        "choices": [
          "Ethiopia",
          "Mali",
          "Sudan",
          "Egypt"
        ],
        "answer": 2,
        "why": "Sudan has over 200 Nubian pyramids built by the rulers of the Kushite kingdoms, nearly double Egypt’s count."
      },
      {
        "rung": 10,
        "topic": "Science",
        "q": "What is the name of the process by which a solid changes directly into a gas without first becoming a liquid?",
        "choices": [
          "Sublimation",
          "Condensation",
          "Deposition",
          "Transpiration"
        ],
        "answer": 0,
        "why": "Dry ice (solid carbon dioxide) turning directly into vapor at room temperature is a classic example of sublimation."
      }
    ]
  },
  {
    "id": 6,
    "title": "Ladder #6",
    "questions": [
      {
        "rung": 1,
        "topic": "Language",
        "q": "How many letters are in the standard English alphabet?",
        "choices": [
          "24",
          "25",
          "26",
          "27"
        ],
        "answer": 2,
        "why": "From A to Z, the modern English alphabet contains 26 letters (5 vowels and 21 consonants)."
      },
      {
        "rung": 2,
        "topic": "Science",
        "q": "Which organ in the human body is responsible for pumping blood?",
        "choices": [
          "Liver",
          "Heart",
          "Lungs",
          "Stomach"
        ],
        "answer": 1,
        "why": "The human heart beats roughly 100,000 times a day to circulate blood through the body."
      },
      {
        "rung": 3,
        "topic": "Food",
        "q": "Nigiri, a slice of fish pressed onto a small mound of rice, is a classic dish from which country?",
        "choices": [
          "Thailand",
          "South Korea",
          "China",
          "Japan"
        ],
        "answer": 3,
        "why": "Nigiri sushi took shape in Edo (now Tokyo), Japan, in the early 1800s as a fast street snack."
      },
      {
        "rung": 4,
        "topic": "Geography",
        "q": "What is the largest desert in the world that is NOT located in the polar regions?",
        "choices": [
          "Sahara Desert",
          "Gobi Desert",
          "Mojave Desert",
          "Kalahari Desert"
        ],
        "answer": 0,
        "why": "Spanning 9.2 million square kilometers across North Africa, the Sahara is the largest hot desert on Earth."
      },
      {
        "rung": 5,
        "topic": "Film",
        "q": "In the Star Wars original trilogy, what is the relationship between Darth Vader and Luke Skywalker?",
        "choices": [
          "Brothers",
          "Master and clone",
          "Father and son",
          "Uncle and nephew"
        ],
        "answer": 2,
        "why": "Vader delivers the famous revelation \"No, I am your father\" in The Empire Strikes Back (1980)."
      },
      {
        "rung": 6,
        "topic": "History",
        "q": "Who painted the ceiling of the Sistine Chapel in Vatican City between 1508 and 1512?",
        "choices": [
          "Raphael",
          "Leonardo da Vinci",
          "Donatello",
          "Michelangelo"
        ],
        "answer": 3,
        "why": "Michelangelo Buonarroti painted the intricate frescoes standing on high wooden scaffolding he designed himself."
      },
      {
        "rung": 7,
        "topic": "Sport",
        "q": "What is the exact official distance of a modern marathon race in miles and yards?",
        "choices": [
          "24 miles, 500 yards",
          "25 miles flat",
          "26 miles, 385 yards",
          "27 miles, 100 yards"
        ],
        "answer": 2,
        "why": "The distance comes from the 1908 London Olympics course, which ran from Windsor Castle to the royal box, and became the official standard in 1921."
      },
      {
        "rung": 8,
        "topic": "Music",
        "q": "Which Italian musical term instructs a performer to pluck the strings of a violin or cello with their fingers instead of using the bow?",
        "choices": [
          "Arpeggio",
          "Pizzicato",
          "Staccato",
          "Glissando"
        ],
        "answer": 1,
        "why": "Pizzicato translates roughly to \"pinched\" or \"plucked\" in Italian."
      },
      {
        "rung": 9,
        "topic": "Food",
        "q": "Which spice, harvested by hand from the stigmas of the Crocus sativus flower, is the most expensive spice in the world by weight?",
        "choices": [
          "Vanilla",
          "Cardamom",
          "Saffron",
          "Sumac"
        ],
        "answer": 2,
        "why": "It takes roughly 75,000 crocus blossoms—each producing just three crimson threads—to yield one pound of saffron."
      },
      {
        "rung": 10,
        "topic": "Geography",
        "q": "Which two landlocked countries in the world are \"doubly landlocked,\" meaning they are surrounded entirely by other landlocked countries?",
        "choices": [
          "Liechtenstein and Uzbekistan",
          "Nepal and Bhutan",
          "Switzerland and Austria",
          "Bolivia and Paraguay"
        ],
        "answer": 0,
        "why": "Liechtenstein in Central Europe and Uzbekistan in Central Asia are the only two doubly landlocked nations on Earth."
      }
    ]
  },
  {
    "id": 7,
    "title": "Ladder #7",
    "questions": [
      {
        "rung": 1,
        "topic": "Science",
        "q": "What force pulls objects down toward the center of the Earth?",
        "choices": [
          "Gravity",
          "Friction",
          "Inertia",
          "Magnetism"
        ],
        "answer": 0,
        "why": "Gravity is the attractive force between all masses, keeping our feet on the ground and the Moon in orbit."
      },
      {
        "rung": 2,
        "topic": "Geography",
        "q": "In which city would you find the Big Ben clock tower and the River Thames?",
        "choices": [
          "Dublin",
          "Manchester",
          "Edinburgh",
          "London"
        ],
        "answer": 3,
        "why": "The Elizabeth Tower (housing the Great Bell, Big Ben) stands at the north end of the Palace of Westminster in London."
      },
      {
        "rung": 3,
        "topic": "Sport",
        "q": "Which sport uses terms like \"slam dunk,\" \"free throw,\" and \"three-pointer\"?",
        "choices": [
          "Volleyball",
          "Handball",
          "Basketball",
          "Water polo"
        ],
        "answer": 2,
        "why": "Invented by Dr. James Naismith in 1891, basketball scores 1, 2, or 3 points per basket."
      },
      {
        "rung": 4,
        "topic": "History",
        "q": "Which ancient civilization built the mountain citadel of Machu Picchu in the Andes?",
        "choices": [
          "Olmec",
          "Inca",
          "Maya",
          "Aztec"
        ],
        "answer": 1,
        "why": "Built in the 15th century under Inca Emperor Pachacuti, Machu Picchu sits high in the Peruvian Andes."
      },
      {
        "rung": 5,
        "topic": "Food",
        "q": "What is the main grain used to make traditional Italian polenta?",
        "choices": [
          "Oats",
          "Barley",
          "Wheat",
          "Corn (maize)"
        ],
        "answer": 3,
        "why": "Modern polenta is made by slowly simmering coarsely ground yellow or white cornmeal."
      },
      {
        "rung": 6,
        "topic": "Language",
        "q": "In literature, what is a 14-line poem written in iambic pentameter called?",
        "choices": [
          "Sonnet",
          "Villanelle",
          "Haiku",
          "Limerick"
        ],
        "answer": 0,
        "why": "Perfected by Petrarch and Shakespeare, the sonnet comes from the Italian sonetto (\"little song\")."
      },
      {
        "rung": 7,
        "topic": "Film",
        "q": "Which 1994 film won Tom Hanks his second consecutive Academy Award for Best Actor?",
        "choices": [
          "Saving Private Ryan",
          "Philadelphia",
          "Forrest Gump",
          "Apollo 13"
        ],
        "answer": 2,
        "why": "Hanks won for Philadelphia (1993) and followed it immediately with Forrest Gump (1994)."
      },
      {
        "rung": 8,
        "topic": "Music",
        "q": "Which legendary guitar player famously set his Fender Stratocaster on fire at the 1967 Monterey Pop Festival?",
        "choices": [
          "Jeff Beck",
          "Jimi Hendrix",
          "Jimmy Page",
          "Eric Clapton"
        ],
        "answer": 1,
        "why": "Jimi Hendrix ended his set with \"Wild Thing\" by kneeling over his guitar and igniting it with lighter fluid."
      },
      {
        "rung": 9,
        "topic": "Science",
        "q": "Which metal melts at about 29.8°C (85.6°F), low enough to melt in the warmth of your hand?",
        "choices": [
          "Gallium",
          "Bismuth",
          "Cadmium",
          "Cobalt"
        ],
        "answer": 0,
        "why": "Gallium is solid on a cool shelf but turns liquid just above room temperature."
      },
      {
        "rung": 10,
        "topic": "History",
        "q": "Which Byzantine Emperor commissioned the massive codification of Roman law known as the Corpus Juris Civilis in the 6th century?",
        "choices": [
          "Basil II",
          "Constantine I",
          "Justinian I",
          "Heraclius"
        ],
        "answer": 2,
        "why": "The Code of Justinian still forms the bedrock of civil law traditions across continental Europe and beyond."
      }
    ]
  },
  {
    "id": 8,
    "title": "Ladder #8",
    "questions": [
      {
        "rung": 1,
        "topic": "Food",
        "q": "What do bees collect from flowers to make honey?",
        "choices": [
          "Tree bark",
          "Nectar",
          "Soil",
          "Morning dew"
        ],
        "answer": 1,
        "why": "Honeybees gather sugary flower nectar and fan it with their wings in the hive to evaporate water into thick honey."
      },
      {
        "rung": 2,
        "topic": "Science",
        "q": "What is the center of an atom called, where protons and neutrons are found?",
        "choices": [
          "Shell",
          "Crust",
          "Membrane",
          "Nucleus"
        ],
        "answer": 3,
        "why": "Discovered by Ernest Rutherford in 1911, the dense atomic nucleus contains nearly all of an atom’s mass."
      },
      {
        "rung": 3,
        "topic": "History",
        "q": "Which country gifted the Statue of Liberty to the United States in the 1880s?",
        "choices": [
          "Spain",
          "France",
          "Italy",
          "United Kingdom"
        ],
        "answer": 1,
        "why": "Designed by Frédéric Auguste Bartholdi with a steel framework by Gustave Eiffel, it was a gift from the people of France."
      },
      {
        "rung": 4,
        "topic": "Music",
        "q": "Which family of orchestra instruments includes the flute, clarinet, oboe, and bassoon?",
        "choices": [
          "Brass",
          "Strings",
          "Percussion",
          "Woodwinds"
        ],
        "answer": 3,
        "why": "Woodwinds produce sound by splitting air across an edge (flute) or vibrating a single or double reed."
      },
      {
        "rung": 5,
        "topic": "Geography",
        "q": "What is the capital city of Canada?",
        "choices": [
          "Ottawa",
          "Montreal",
          "Vancouver",
          "Toronto"
        ],
        "answer": 0,
        "why": "Queen Victoria chose Ottawa as the capital in 1857, partly because it sat between English- and French-speaking Canada."
      },
      {
        "rung": 6,
        "topic": "Film",
        "q": "In Citizen Kane (1941), what turns out to be the meaning of Charles Foster Kane’s dying word, \"Rosebud\"?",
        "choices": [
          "His first newspaper",
          "An opera house",
          "His childhood sled",
          "A racehorse"
        ],
        "answer": 2,
        "why": "The final shot reveals \"Rosebud\" painted on the wooden sled Kane was riding the day he was taken from his childhood home."
      },
      {
        "rung": 7,
        "topic": "Sport",
        "q": "In golf, what is the score called when a player completes a hole in three strokes under par?",
        "choices": [
          "Birdie",
          "Bogey",
          "Albatross (Double Eagle)",
          "Eagle"
        ],
        "answer": 2,
        "why": "One under is a birdie, two under is an eagle, and the rare three under par is an albatross (or double eagle)."
      },
      {
        "rung": 8,
        "topic": "Language",
        "q": "What is a word formed by blending the sounds and meanings of two others, such as \"brunch\" (breakfast + lunch) or \"smog\" (smoke + fog)?",
        "choices": [
          "Malapropism",
          "Portmanteau",
          "Spoonerism",
          "Euphemism"
        ],
        "answer": 1,
        "why": "Lewis Carroll coined this linguistic usage in Through the Looking-Glass, likening it to a two-compartment portmanteau suitcase."
      },
      {
        "rung": 9,
        "topic": "Science",
        "q": "Which moon of Saturn is the only moon in our solar system known to have a dense, nitrogen-rich atmosphere and liquid surface lakes?",
        "choices": [
          "Titan",
          "Io",
          "Ganymede",
          "Enceladus"
        ],
        "answer": 0,
        "why": "Titan has a thick golden haze and stable surface lakes and rivers made of liquid methane and ethane."
      },
      {
        "rung": 10,
        "topic": "History",
        "q": "Which battle in 1066 saw William the Conqueror defeat King Harold Godwinson to claim the English throne?",
        "choices": [
          "Battle of Bosworth Field",
          "Battle of Agincourt",
          "Battle of Stamford Bridge",
          "Battle of Hastings"
        ],
        "answer": 3,
        "why": "Fought on October 14, 1066, the Battle of Hastings ushered in Norman rule over England."
      }
    ]
  },
  {
    "id": 9,
    "title": "Ladder #9",
    "questions": [
      {
        "rung": 1,
        "topic": "Geography",
        "q": "How many continents are conventionally taught in the standard seven-continent model?",
        "choices": [
          "Five",
          "Six",
          "Seven",
          "Eight"
        ],
        "answer": 2,
        "why": "Africa, Antarctica, Asia, Australia/Oceania, Europe, North America, and South America make seven."
      },
      {
        "rung": 2,
        "topic": "Food",
        "q": "What kind of food is cheddar?",
        "choices": [
          "Bread",
          "Cheese",
          "Sausage",
          "Apple"
        ],
        "answer": 1,
        "why": "Cheddar is a firm cow’s-milk cheese that originated in the English village of Cheddar in Somerset."
      },
      {
        "rung": 3,
        "topic": "Science",
        "q": "What is the largest mammal ever known to have lived on Earth?",
        "choices": [
          "Blue Whale",
          "Colossal Squid",
          "African Elephant",
          "Giraffe"
        ],
        "answer": 0,
        "why": "Blue whales can reach about 30 meters (98 feet) long, bigger than any known dinosaur."
      },
      {
        "rung": 4,
        "topic": "Sport",
        "q": "What are the five interlocking colored rings on the Olympic flag meant to represent?",
        "choices": [
          "Five ancient sports",
          "Five inhabited continents united",
          "Five Greek gods",
          "Five founding cities"
        ],
        "answer": 1,
        "why": "Designed by Pierre de Coubertin in 1913, the five rings represent the union of the five inhabited parts of the world."
      },
      {
        "rung": 5,
        "topic": "Language",
        "q": "Who wrote the tragic play Romeo and Juliet?",
        "choices": [
          "Charles Dickens",
          "Christopher Marlowe",
          "Geoffrey Chaucer",
          "William Shakespeare"
        ],
        "answer": 3,
        "why": "William Shakespeare wrote the famous tragedy of the star-crossed lovers of Verona in the mid-1590s."
      },
      {
        "rung": 6,
        "topic": "Music",
        "q": "Which soul singer became celebrated worldwide as the \"Queen of Soul\" with hits like \"Respect\" and \"Think\"?",
        "choices": [
          "Diana Ross",
          "Tina Turner",
          "Aretha Franklin",
          "Etta James"
        ],
        "answer": 2,
        "why": "Aretha Franklin won 18 Grammy Awards and was the first woman inducted into the Rock & Roll Hall of Fame."
      },
      {
        "rung": 7,
        "topic": "Film",
        "q": "Which 1999 science-fiction film directed by the Wachowskis popularized the slow-motion \"bullet time\" camera effect?",
        "choices": [
          "Dark City",
          "Blade Runner",
          "The Matrix",
          "Minority Report"
        ],
        "answer": 2,
        "why": "The Matrix used a ring of still cameras firing sequentially around Keanu Reeves to freeze and rotate the action."
      },
      {
        "rung": 8,
        "topic": "History",
        "q": "Which Polish-born scientist remains the only person in history to win Nobel Prizes in two different scientific fields (Physics and Chemistry)?",
        "choices": [
          "Marie Curie",
          "Rosalind Franklin",
          "Irène Joliot-Curie",
          "Lise Meitner"
        ],
        "answer": 0,
        "why": "Marie Skłodowska Curie won the Physics prize in 1903 and the Chemistry prize in 1911 for discovering polonium and radium."
      },
      {
        "rung": 9,
        "topic": "Geography",
        "q": "Which strait separates the Asian part of Turkey from the European part at Istanbul?",
        "choices": [
          "Strait of Malacca",
          "Bosphorus Strait",
          "Strait of Gibraltar",
          "Strait of Hormuz"
        ],
        "answer": 1,
        "why": "The Bosphorus connects the Black Sea to the Sea of Marmara and divides Istanbul across two continents."
      },
      {
        "rung": 10,
        "topic": "Science",
        "q": "What is the name of the mathematical sequence in which each number is the sum of the two preceding ones (0, 1, 1, 2, 3, 5, 8, 13...)?",
        "choices": [
          "Fourier series",
          "Pascal sequence",
          "Euler progression",
          "Fibonacci sequence"
        ],
        "answer": 3,
        "why": "Introduced to Western mathematics by Leonardo of Pisa (Fibonacci) in his 1202 book Liber Abaci."
      }
    ]
  },
  {
    "id": 10,
    "title": "Ladder #10",
    "questions": [
      {
        "rung": 1,
        "topic": "Science",
        "q": "Which star is at the center of our solar system?",
        "choices": [
          "The Sun",
          "Alpha Centauri",
          "Sirius",
          "Polaris"
        ],
        "answer": 0,
        "why": "The Sun contains 99.86% of all the mass in our solar system and keeps all the planets in orbit."
      },
      {
        "rung": 2,
        "topic": "Sport",
        "q": "In American football, how many points is a touchdown worth before the extra-point kick?",
        "choices": [
          "Two",
          "Three",
          "Six",
          "Seven"
        ],
        "answer": 2,
        "why": "A touchdown scores 6 points, followed by a chance for a 1-point kick or a 2-point conversion."
      },
      {
        "rung": 3,
        "topic": "Food",
        "q": "What vegetable are French fries made from?",
        "choices": [
          "Celery",
          "Carrot",
          "Potato",
          "Turnip"
        ],
        "answer": 2,
        "why": "Russet potatoes are favored for French fries because their high starch and low moisture make them crispy outside and fluffy inside."
      },
      {
        "rung": 4,
        "topic": "Film",
        "q": "What is the name of the toy cowboy voiced by Tom Hanks in Pixar’s Toy Story?",
        "choices": [
          "Buzz Lightyear",
          "Woody",
          "Jessie",
          "Bullseye"
        ],
        "answer": 1,
        "why": "Sheriff Woody Pride has been the pull-string leader of Andy’s room since the original 1995 film."
      },
      {
        "rung": 5,
        "topic": "Geography",
        "q": "Which country is shaped remarkably like a high-heeled boot kicking the island of Sicily?",
        "choices": [
          "Portugal",
          "Greece",
          "Croatia",
          "Italy"
        ],
        "answer": 3,
        "why": "The Italian Peninsula juts into the Mediterranean with Puglia forming the heel and Calabria forming the toe."
      },
      {
        "rung": 6,
        "topic": "History",
        "q": "Which famous ocean liner sank on its maiden voyage in April 1912 after striking an iceberg in the North Atlantic?",
        "choices": [
          "RMS Titanic",
          "RMS Lusitania",
          "HMHS Britannic",
          "RMS Queen Mary"
        ],
        "answer": 0,
        "why": "Bound from Southampton to New York City, the Titanic sank in the early hours of April 15, 1912."
      },
      {
        "rung": 7,
        "topic": "Music",
        "q": "In classical music notation, what does the Italian dynamic marking \"fortissimo\" (ff) mean?",
        "choices": [
          "Very soft",
          "Very loud",
          "Sweetly and smoothly",
          "Gradually slower"
        ],
        "answer": 1,
        "why": "Forte means loud, and the suffix -issimo intensifies it to \"very loud.\""
      },
      {
        "rung": 8,
        "topic": "Language",
        "q": "Which figure of speech pairs two contradictory terms side by side, such as \"deafening silence\" or \"bittersweet\"?",
        "choices": [
          "Metonymy",
          "Synecdoche",
          "Oxymoron",
          "Hyperbole"
        ],
        "answer": 2,
        "why": "Oxymoron itself comes from Greek roots meaning \"sharp\" (oxys) and \"dull\" (mōros)."
      },
      {
        "rung": 9,
        "topic": "Food",
        "q": "What is the Japanese culinary term for the fifth basic taste, often described as savory or meaty and triggered by glutamates?",
        "choices": [
          "Koji",
          "Dashi",
          "Shio",
          "Umami"
        ],
        "answer": 3,
        "why": "Chemist Kikunae Ikeda found glutamate in kelp broth in 1908 and named its taste umami, roughly \"pleasant savory taste.\""
      },
      {
        "rung": 10,
        "topic": "Science",
        "q": "Which layer of Earth’s atmosphere sits directly above the troposphere and houses the protective ozone layer?",
        "choices": [
          "Mesosphere",
          "Thermosphere",
          "Exosphere",
          "Stratosphere"
        ],
        "answer": 3,
        "why": "Extending from roughly 10 to 50 km above Earth, the stratosphere absorbs ultraviolet radiation via its ozone layer."
      }
    ]
  },
  {
    "id": 11,
    "title": "Ladder #11",
    "questions": [
      {
        "rung": 1,
        "topic": "Food",
        "q": "What is the main liquid ingredient in a cup of hot tea besides tea leaves?",
        "choices": [
          "Vinegar",
          "Water",
          "Maple syrup",
          "Olive oil"
        ],
        "answer": 1,
        "why": "Freshly boiled or heated water infuses the flavor from cured Camellia sinensis tea leaves."
      },
      {
        "rung": 2,
        "topic": "Geography",
        "q": "On which continent is the country of Brazil located?",
        "choices": [
          "South America",
          "Africa",
          "North America",
          "Europe"
        ],
        "answer": 0,
        "why": "Brazil is the largest country in South America, covering nearly half the continent’s land area."
      },
      {
        "rung": 3,
        "topic": "Science",
        "q": "How many colors are traditionally listed in the visible rainbow spectrum (ROYGBIV)?",
        "choices": [
          "Five",
          "Seven",
          "Nine",
          "Twelve"
        ],
        "answer": 1,
        "why": "Isaac Newton divided the spectrum into seven colors: Red, Orange, Yellow, Green, Blue, Indigo, and Violet."
      },
      {
        "rung": 4,
        "topic": "Music",
        "q": "Which pop icon released the best-selling 1982 album Thriller?",
        "choices": [
          "Stevie Wonder",
          "Lionel Richie",
          "Michael Jackson",
          "Prince"
        ],
        "answer": 2,
        "why": "Produced by Quincy Jones, Michael Jackson’s Thriller became the best-selling album in recording history."
      },
      {
        "rung": 5,
        "topic": "History",
        "q": "Which document, sealed by King John of England at Runnymede in 1215, established that the king was subject to the law?",
        "choices": [
          "Domesday Book",
          "Bill of Rights",
          "Magna Carta",
          "Edict of Nantes"
        ],
        "answer": 2,
        "why": "The Magna Carta (\"Great Charter\") limited royal power and became a foundation for constitutional liberty."
      },
      {
        "rung": 6,
        "topic": "Sport",
        "q": "Which Grand Slam tennis tournament is played every summer on outdoor grass courts?",
        "choices": [
          "French Open",
          "Wimbledon",
          "US Open",
          "Australian Open"
        ],
        "answer": 1,
        "why": "Founded in 1877 at the All England Club in London, Wimbledon is the oldest tennis tournament and the only Major still on grass."
      },
      {
        "rung": 7,
        "topic": "Film",
        "q": "Who composed the unforgettable two-note shark theme for Jaws as well as the scores for Star Wars and Jurassic Park?",
        "choices": [
          "John Williams",
          "Danny Elfman",
          "Ennio Morricone",
          "Hans Zimmer"
        ],
        "answer": 0,
        "why": "John Williams has won five Oscars and received over 50 Academy Award nominations across six decades."
      },
      {
        "rung": 8,
        "topic": "Language",
        "q": "What is the name of the mark (¨) placed over a vowel in German words like \"über\" or \"schön\" to indicate a change in vowel sound?",
        "choices": [
          "Tilde",
          "Circumflex",
          "Cedilla",
          "Umlaut"
        ],
        "answer": 3,
        "why": "Umlaut literally means \"altered sound\" in German."
      },
      {
        "rung": 9,
        "topic": "Science",
        "q": "Which blood type is known as the \"universal donor\" for red blood cells because it lacks A, B, and Rh antigens?",
        "choices": [
          "A negative",
          "O negative",
          "B positive",
          "AB positive"
        ],
        "answer": 1,
        "why": "O-negative red blood cells can be safely transfused into patients of any blood group during emergencies."
      },
      {
        "rung": 10,
        "topic": "Geography",
        "q": "What is the name of the deepest known point in Earth’s oceans, located at the southern end of the Mariana Trench?",
        "choices": [
          "Horizon Deep",
          "Puerto Rico Trench",
          "Challenger Deep",
          "Java Trench"
        ],
        "answer": 2,
        "why": "Named after the British Royal Navy survey ship HMS Challenger, Challenger Deep plunges nearly 11,000 meters (36,000 feet)."
      }
    ]
  },
  {
    "id": 12,
    "title": "Ladder #12",
    "questions": [
      {
        "rung": 1,
        "topic": "Science",
        "q": "Which natural satellite orbits the Earth and lights up our night sky?",
        "choices": [
          "The Moon",
          "Europa",
          "Halley’s Comet",
          "Phobos"
        ],
        "answer": 0,
        "why": "Earth’s Moon orbits at an average distance of about 384,400 km (238,855 miles) and drives our ocean tides."
      },
      {
        "rung": 2,
        "topic": "Food",
        "q": "On a classic Margherita pizza, what are the three signature toppings that match the colors of the Italian flag?",
        "choices": [
          "Pineapple, ham, and cheddar",
          "Mushrooms, onions, and spinach",
          "Pepperoni, sausage, and olives",
          "Tomato, mozzarella, and fresh basil"
        ],
        "answer": 3,
        "why": "The story goes that a Naples pizza maker made it in 1889 for Queen Margherita, matching the red, white and green of the flag."
      },
      {
        "rung": 3,
        "topic": "Geography",
        "q": "Which famous bell in Philadelphia, Pennsylvania, is known for its large crack?",
        "choices": [
          "Union Bell",
          "Freedom Bell",
          "Liberty Bell",
          "Independence Chime"
        ],
        "answer": 2,
        "why": "First cast in 1752 and recast in 1753, the Liberty Bell is inscribed \"Proclaim Liberty Throughout All the Land.\""
      },
      {
        "rung": 4,
        "topic": "Sport",
        "q": "In which winter sport do players slide polished granite stones across a sheet of ice while teammates sweep the path with brooms?",
        "choices": [
          "Bobsled",
          "Curling",
          "Skeleton",
          "Luge"
        ],
        "answer": 1,
        "why": "Originating in 16th-century Scotland, curling uses sweeping to warm the ice slightly so the 44-pound granite stone curls toward the target."
      },
      {
        "rung": 5,
        "topic": "Language",
        "q": "Which 19th-century British novelist created the unforgettable characters Ebenezer Scrooge, Oliver Twist, and David Copperfield?",
        "choices": [
          "Arthur Conan Doyle",
          "Jane Austen",
          "Thomas Hardy",
          "Charles Dickens"
        ],
        "answer": 3,
        "why": "Charles Dickens serialized his novels in weekly and monthly magazines, captivating Victorian readers."
      },
      {
        "rung": 6,
        "topic": "Music",
        "q": "Which stringed instrument is the largest and lowest-pitched member of the standard orchestral string section?",
        "choices": [
          "Double bass",
          "Cello",
          "Harpsichord",
          "Viola"
        ],
        "answer": 0,
        "why": "Standing around six feet tall, the double bass (or contrabass) anchors the harmony of both symphony orchestras and jazz combos."
      },
      {
        "rung": 7,
        "topic": "History",
        "q": "Which astronaut stepped onto the lunar surface on July 20, 1969, and declared, \"That’s one small step for [a] man, one giant leap for mankind\"?",
        "choices": [
          "Buzz Aldrin",
          "John Glenn",
          "Neil Armstrong",
          "Michael Collins"
        ],
        "answer": 2,
        "why": "Apollo 11 Commander Neil Armstrong became the first human to walk on the Moon at Tranquility Base."
      },
      {
        "rung": 8,
        "topic": "Film",
        "q": "Which 1954 Japanese masterpiece directed by Akira Kurosawa inspired the American Western remake The Magnificent Seven?",
        "choices": [
          "Yojimbo",
          "Rashomon",
          "Ran",
          "Seven Samurai"
        ],
        "answer": 3,
        "why": "Seven Samurai pioneered the team-assembly action plot where villagers hire seven masterless warriors to defend their harvest."
      },
      {
        "rung": 9,
        "topic": "Science",
        "q": "What is the name of the seismic scale introduced in 1979 that modern seismologists use to measure the total energy released by large earthquakes (replacing the older Richter scale)?",
        "choices": [
          "Moment magnitude scale",
          "Mohs scale",
          "Fujita scale",
          "Beaufort scale"
        ],
        "answer": 0,
        "why": "Developed by Thomas C. Hanks and Hiroo Kanamori, the moment magnitude scale (Mw) doesn’t saturate even on massive earthquakes."
      },
      {
        "rung": 10,
        "topic": "History",
        "q": "Which ancient library in Egypt, founded under the Ptolemaic dynasty in the 3rd century BCE, was the most famous center of scholarship in the classical Mediterranean world?",
        "choices": [
          "Library of Celsus",
          "Library of Alexandria",
          "Library of Ashurbanipal",
          "Library of Pergamum"
        ],
        "answer": 1,
        "why": "Part of the Mouseion research institution, the Great Library of Alexandria housed hundreds of thousands of papyrus scrolls."
      }
    ]
  },
  {
    "id": 13,
    "title": "Ladder #13",
    "questions": [
      {
        "rung": 1,
        "topic": "Sport",
        "q": "What color card does a soccer referee hold up to send a player off the field for a serious foul?",
        "choices": [
          "Blue",
          "Green",
          "White",
          "Red"
        ],
        "answer": 3,
        "why": "Introduced at the 1970 World Cup inspired by traffic lights, yellow means caution and red means immediate dismissal."
      },
      {
        "rung": 2,
        "topic": "Food",
        "q": "What sweet breakfast syrup is tapped directly from the trunks of certain North American trees in early spring?",
        "choices": [
          "Corn syrup",
          "Agave nectar",
          "Maple syrup",
          "Molasses"
        ],
        "answer": 2,
        "why": "It takes about 40 gallons of clear sugar-maple sap boiled down to yield 1 gallon of pure maple syrup."
      },
      {
        "rung": 3,
        "topic": "Science",
        "q": "What do you call a scientist who studies stars, planets, and galaxies outside Earth?",
        "choices": [
          "Astronomer",
          "Geologist",
          "Botanist",
          "Zoologist"
        ],
        "answer": 0,
        "why": "Astronomy comes from the Greek astron (\"star\") and nomos (\"law\" or \"arrangement\")."
      },
      {
        "rung": 4,
        "topic": "Geography",
        "q": "Which famous waterfall straddles the international border between New York State and Ontario, Canada?",
        "choices": [
          "Angel Falls",
          "Niagara Falls",
          "Victoria Falls",
          "Iguazu Falls"
        ],
        "answer": 1,
        "why": "Niagara Falls consists of three cataracts—Horseshoe Falls, American Falls, and Bridal Veil Falls—draining Lake Erie into Lake Ontario."
      },
      {
        "rung": 5,
        "topic": "Film",
        "q": "In the Back to the Future trilogy, what make of stainless-steel car does Doc Brown turn into a time machine?",
        "choices": [
          "Mustang",
          "Pontiac Firebird",
          "Corvette",
          "DeLorean"
        ],
        "answer": 3,
        "why": "The gull-wing DeLorean DMC-12 needed to hit 88 miles per hour to activate the flux capacitor."
      },
      {
        "rung": 6,
        "topic": "Music",
        "q": "Which Austrian city is celebrated as the classical music capital where Mozart, Beethoven, Haydn, and Schubert all lived and worked?",
        "choices": [
          "Munich",
          "Vienna",
          "Prague",
          "Zurich"
        ],
        "answer": 1,
        "why": "Vienna was the seat of the Habsburg Empire and patronized generations of great European composers."
      },
      {
        "rung": 7,
        "topic": "History",
        "q": "Who led the famous Carthaginian army—complete with war elephants—across the snowy Alps to invade Roman Italy in 218 BCE?",
        "choices": [
          "Pyrrhus of Epirus",
          "Scipio Africanus",
          "Hannibal Barca",
          "Attila"
        ],
        "answer": 2,
        "why": "Hannibal’s daring Alpine crossing caught Rome off guard during the Second Punic War."
      },
      {
        "rung": 8,
        "topic": "Language",
        "q": "Which English word meaning \"a secret or disguised way of writing\" comes from the Arabic word for \"zero\"?",
        "choices": [
          "Cipher",
          "Code",
          "Rune",
          "Glyph"
        ],
        "answer": 0,
        "why": "Both \"cipher\" and \"zero\" trace back to the Arabic sifr (\"empty\" or \"nothing\")."
      },
      {
        "rung": 9,
        "topic": "Food",
        "q": "Which French mother sauce is made by whisking clarified butter into warm egg yolks with a splash of lemon juice or reduction?",
        "choices": [
          "Hollandaise",
          "Béchamel",
          "Espagnole",
          "Velouté"
        ],
        "answer": 0,
        "why": "Hollandaise is an emulsion of butter and egg yolk, famous as the crowning sauce on Eggs Benedict."
      },
      {
        "rung": 10,
        "topic": "Science",
        "q": "Which subatomic particle was predicted in 1964 to explain how other particles acquire mass and was finally confirmed at CERN’s Large Hadron Collider in 2012?",
        "choices": [
          "Positron",
          "Muon",
          "Higgs boson",
          "Tau neutrino"
        ],
        "answer": 2,
        "why": "Detection of the Higgs boson confirmed the existence of the mass-giving Higgs field in the Standard Model of particle physics."
      }
    ]
  },
  {
    "id": 14,
    "title": "Ladder #14",
    "questions": [
      {
        "rung": 1,
        "topic": "Geography",
        "q": "What is the largest country in the world by total land area?",
        "choices": [
          "Canada",
          "China",
          "United States",
          "Russia"
        ],
        "answer": 3,
        "why": "Spanning 11 time zones across Eastern Europe and Northern Asia, Russia covers over 17 million square kilometers."
      },
      {
        "rung": 2,
        "topic": "Science",
        "q": "What part of a plant grows underground to anchor it and absorb water and minerals?",
        "choices": [
          "Leaves",
          "Roots",
          "Petals",
          "Pollen"
        ],
        "answer": 1,
        "why": "Roots anchor the plant in soil, draw up water and dissolved nutrients, and often store energy."
      },
      {
        "rung": 3,
        "topic": "Language",
        "q": "What punctuation mark goes at the end of a direct question in English?",
        "choices": [
          "Period (.)",
          "Exclamation point (!)",
          "Question mark (?)",
          "Comma (,)"
        ],
        "answer": 2,
        "why": "The question mark (or interrogation point) signals an inquiry."
      },
      {
        "rung": 4,
        "topic": "Food",
        "q": "What is tofu made from?",
        "choices": [
          "Soy milk curds",
          "Almond paste",
          "Rice flour",
          "Chickpeas"
        ],
        "answer": 0,
        "why": "First made in China over 2,000 years ago, tofu is produced by coagulating soy milk and pressing the curds into blocks."
      },
      {
        "rung": 5,
        "topic": "Sport",
        "q": "In boxing, how many minutes long is a standard championship round?",
        "choices": [
          "Two minutes",
          "Three minutes",
          "Four minutes",
          "Five minutes"
        ],
        "answer": 1,
        "why": "Under the Marquess of Queensberry rules established in 1867, rounds last three minutes with a one-minute rest between them."
      },
      {
        "rung": 6,
        "topic": "History",
        "q": "Which German goldsmith and inventor introduced movable metal type printing to Europe in the 1450s?",
        "choices": [
          "Desiderius Erasmus",
          "Johannes Gutenberg",
          "Albrecht Dürer",
          "Martin Luther"
        ],
        "answer": 1,
        "why": "Gutenberg’s printing press in Mainz sparked an information revolution, starting with the 42-line Gutenberg Bible."
      },
      {
        "rung": 7,
        "topic": "Music",
        "q": "Which country singer-songwriter wrote and first recorded both \"Jolene\" and \"I Will Always Love You\"?",
        "choices": [
          "Patsy Cline",
          "Loretta Lynn",
          "Tammy Wynette",
          "Dolly Parton"
        ],
        "answer": 3,
        "why": "Dolly Parton has said she wrote both songs on the same day. Whitney Houston later made \"I Will Always Love You\" a worldwide hit."
      },
      {
        "rung": 8,
        "topic": "Film",
        "q": "Which Alfred Hitchcock thriller features a famous crop-duster airplane chase and a climax atop Mount Rushmore?",
        "choices": [
          "Psycho",
          "North by Northwest",
          "Rear Window",
          "Vertigo"
        ],
        "answer": 1,
        "why": "Starring Cary Grant as a mistaken advertising executive on the run, North by Northwest (1959) is a blueprint for modern action thrillers."
      },
      {
        "rung": 9,
        "topic": "Geography",
        "q": "Which sea separates the Arabian Peninsula from northeastern Africa and connects to the Mediterranean via the Suez Canal?",
        "choices": [
          "Red Sea",
          "Black Sea",
          "Arabian Sea",
          "Caspian Sea"
        ],
        "answer": 0,
        "why": "The Red Sea runs from the Gulf of Suez down to the Bab-el-Mandeb strait."
      },
      {
        "rung": 10,
        "topic": "Science",
        "q": "Which organelle inside eukaryotic cells is unique for carrying its own separate circular DNA inherited almost exclusively from the mother?",
        "choices": [
          "Golgi apparatus",
          "Ribosome",
          "Lysosome",
          "Mitochondrion"
        ],
        "answer": 3,
        "why": "Mitochondria evolved from ancient symbiotic bacteria and replicate using their own maternally inherited mitochondrial DNA."
      }
    ]
  },
  {
    "id": 15,
    "title": "Ladder #15",
    "questions": [
      {
        "rung": 1,
        "topic": "Food",
        "q": "Which white crystalline seasoning is chemically known as sodium chloride (NaCl)?",
        "choices": [
          "Baking soda",
          "Cane sugar",
          "Table salt",
          "Black pepper"
        ],
        "answer": 2,
        "why": "Table salt is composed of equal parts sodium and chlorine ions and is essential to both cooking and human biology."
      },
      {
        "rung": 2,
        "topic": "Sport",
        "q": "In which sport do competitors swim, cycle, and run in immediate succession during a single race?",
        "choices": [
          "Pentathlon",
          "Biathlon",
          "Decathlon",
          "Triathlon"
        ],
        "answer": 3,
        "why": "A triathlon combines swimming, road cycling, and distance running without stopping the clock between legs."
      },
      {
        "rung": 3,
        "topic": "Music",
        "q": "What slender handheld stick does an orchestra conductor wave to keep time?",
        "choices": [
          "Bow",
          "Baton",
          "Mallet",
          "Reed"
        ],
        "answer": 1,
        "why": "Conductors use a lightweight baton to make the beat visible to every musician across the stage."
      },
      {
        "rung": 4,
        "topic": "Geography",
        "q": "Which river flows through the heart of Egypt before emptying into the Mediterranean Sea?",
        "choices": [
          "Nile River",
          "Zambezi River",
          "Congo River",
          "Niger River"
        ],
        "answer": 0,
        "why": "For thousands of years, the annual flooding of the Nile deposited rich black silt that sustained Egyptian civilization."
      },
      {
        "rung": 5,
        "topic": "Science",
        "q": "What is the hardest naturally occurring mineral on the Mohs hardness scale?",
        "choices": [
          "Quartz",
          "Topaz",
          "Diamond",
          "Ruby"
        ],
        "answer": 2,
        "why": "Pure carbon arranged in a rigid tetrahedral crystal lattice gives diamond a 10 out of 10 on the Mohs scale."
      },
      {
        "rung": 6,
        "topic": "Film",
        "q": "What is the name of the fictional African nation ruled by T’Challa in Marvel’s Black Panther?",
        "choices": [
          "Wakanda",
          "Genovia",
          "Latveria",
          "Zamunda"
        ],
        "answer": 0,
        "why": "Rich in the fictional metal vibranium, Wakanda debuted in comics in 1966 and onscreen in 2016."
      },
      {
        "rung": 7,
        "topic": "History",
        "q": "Which nurse became known as \"The Lady with the Lamp\" during the Crimean War and pioneered modern evidence-based nursing?",
        "choices": [
          "Mary Seacole",
          "Florence Nightingale",
          "Edith Cavell",
          "Clara Barton"
        ],
        "answer": 1,
        "why": "Florence Nightingale transformed hospital hygiene and used polar-area diagrams to show that most soldiers were dying of disease, not wounds."
      },
      {
        "rung": 8,
        "topic": "Language",
        "q": "In Greek mythology and modern English, what do we call a source of endless, futile labor—named after the king condemned to roll a boulder uphill forever?",
        "choices": [
          "Herculean task",
          "Promethean task",
          "Sisyphean task",
          "Tantalizing task"
        ],
        "answer": 2,
        "why": "King Sisyphus of Corinth was punished in Tartarus by having his boulder roll back to the bottom every time it neared the peak."
      },
      {
        "rung": 9,
        "topic": "Geography",
        "q": "Which sovereign island nation in the Indian Ocean sits east of Madagascar and was the only natural home of the extinct dodo bird?",
        "choices": [
          "Seychelles",
          "Maldives",
          "Comoros",
          "Mauritius"
        ],
        "answer": 3,
        "why": "Dutch sailors encountered the flightless dodo on Mauritius in 1598; within a century the bird was extinct."
      },
      {
        "rung": 10,
        "topic": "Science",
        "q": "What is the name of the phenomenon where the frequency of a wave changes for an observer moving relative to its source (like a passing ambulance siren)?",
        "choices": [
          "Meissner effect",
          "Photoelectric effect",
          "Coriolis effect",
          "Doppler effect"
        ],
        "answer": 3,
        "why": "Austrian physicist Christian Doppler first described how approaching waves bunch up (higher pitch) and receding waves stretch out (lower pitch) in 1842."
      }
    ]
  },
  {
    "id": 16,
    "title": "Ladder #16",
    "questions": [
      {
        "rung": 1,
        "topic": "Science",
        "q": "What do caterpillars transform into after emerging from their chrysalis or cocoon?",
        "choices": [
          "Butterflies or moths",
          "Ladybugs",
          "Dragonflies",
          "Honeybees"
        ],
        "answer": 0,
        "why": "Through complete metamorphosis, a larva (caterpillar) reorganizes into a winged adult butterfly or moth."
      },
      {
        "rung": 2,
        "topic": "Geography",
        "q": "Which city is the capital of Japan?",
        "choices": [
          "Osaka",
          "Sapporo",
          "Tokyo",
          "Kyoto"
        ],
        "answer": 2,
        "why": "Formerly known as Edo, Tokyo became Japan’s imperial capital in 1868."
      },
      {
        "rung": 3,
        "topic": "Food",
        "q": "What nut is the primary ingredient in traditional marzipan?",
        "choices": [
          "Peanut",
          "Almond",
          "Walnut",
          "Cashew"
        ],
        "answer": 1,
        "why": "Marzipan is a smooth confection paste made from finely ground blanched almonds and sugar."
      },
      {
        "rung": 4,
        "topic": "History",
        "q": "In 1903, on the wind-swept dunes near Kitty Hawk, North Carolina, which two brothers made the first controlled, powered airplane flight?",
        "choices": [
          "The Lumière brothers",
          "The Wright brothers",
          "The Brothers Grimm",
          "The Montgolfier brothers"
        ],
        "answer": 1,
        "why": "Orville and Wilbur Wright flew their Wright Flyer four times on December 17, 1903."
      },
      {
        "rung": 5,
        "topic": "Sport",
        "q": "In chess, which is the only piece on the board allowed to jump over other pieces during a normal move?",
        "choices": [
          "Knight",
          "Rook",
          "Bishop",
          "Queen"
        ],
        "answer": 0,
        "why": "Moving in an L-shape (two squares one way and one square perpendicular), the knight hops over any intervening pieces."
      },
      {
        "rung": 6,
        "topic": "Music",
        "q": "Which Swedish pop quartet won the 1974 Eurovision Song Contest with \"Waterloo\" and later inspired the musical Mamma Mia!?",
        "choices": [
          "Ace of Base",
          "A-ha",
          "ABBA",
          "Roxette"
        ],
        "answer": 2,
        "why": "Agnetha, Björn, Benny, and Anni-Frid combined their first initials to form ABBA."
      },
      {
        "rung": 7,
        "topic": "Film",
        "q": "Which 1939 epic set during the American Civil War still holds the record for the highest-grossing film in history when adjusted for inflation?",
        "choices": [
          "Mr. Smith Goes to Washington",
          "Wuthering Heights",
          "Stagecoach",
          "Gone with the Wind"
        ],
        "answer": 3,
        "why": "Starring Vivien Leigh and Clark Gable, Gone with the Wind won eight competitive Oscars."
      },
      {
        "rung": 8,
        "topic": "Language",
        "q": "What is the linguistic term for a sentence that contains every single letter of the alphabet at least once, such as \"The quick brown fox jumps over the lazy dog\"?",
        "choices": [
          "Isogram",
          "Acrostic",
          "Pangram",
          "Syllogism"
        ],
        "answer": 2,
        "why": "From the Greek pan gramma (\"every letter\"), pangrams are used to test keyboards and display typefaces."
      },
      {
        "rung": 9,
        "topic": "Science",
        "q": "Which Italian scientist discovered the four largest moons of Jupiter—Io, Europa, Ganymede, and Callisto—using his homemade telescope in January 1610?",
        "choices": [
          "Johannes Kepler",
          "Galileo Galilei",
          "Christiaan Huygens",
          "Giordano Bruno"
        ],
        "answer": 1,
        "why": "Galileo’s discovery proved that not everything in the heavens orbited Earth; the four moons are still called the Galilean moons."
      },
      {
        "rung": 10,
        "topic": "History",
        "q": "Which ruler of the Mali Empire made a famous 1324 pilgrimage to Mecca, giving away so much gold that its value in Cairo dropped for years?",
        "choices": [
          "Askia the Great",
          "Sundiata Keita",
          "Shaka Zulu",
          "Mansa Musa"
        ],
        "answer": 3,
        "why": "Mansa Musa ruled Mali at its peak and funded famous mosques and centers of learning in Timbuktu."
      }
    ]
  },
  {
    "id": 17,
    "title": "Ladder #17",
    "questions": [
      {
        "rung": 1,
        "topic": "Language",
        "q": "What is the opposite of the word \"ancient\"?",
        "choices": [
          "Modern",
          "Rusty",
          "Old",
          "Antique"
        ],
        "answer": 0,
        "why": "While ancient refers to the distant past, modern describes the present or recent times."
      },
      {
        "rung": 2,
        "topic": "Food",
        "q": "Which dairy product is made by churning cream until the fat separates from the buttermilk?",
        "choices": [
          "Skim milk",
          "Yogurt",
          "Kefir",
          "Butter"
        ],
        "answer": 3,
        "why": "Agitation breaks the membranes around milkfat globules so they clump together into solid butter."
      },
      {
        "rung": 3,
        "topic": "Science",
        "q": "How many planets are in our solar system (following the 2006 reclassification of Pluto as a dwarf planet)?",
        "choices": [
          "Seven",
          "Eight",
          "Nine",
          "Ten"
        ],
        "answer": 1,
        "why": "Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune make eight major planets."
      },
      {
        "rung": 4,
        "topic": "Geography",
        "q": "Which US national park, located mostly in Wyoming, is home to the Old Faithful geyser?",
        "choices": [
          "Grand Canyon",
          "Yellowstone",
          "Glacier",
          "Yosemite"
        ],
        "answer": 1,
        "why": "Established in 1872, Yellowstone was the world’s very first national park and contains over half of Earth’s active geysers."
      },
      {
        "rung": 5,
        "topic": "Music",
        "q": "What is the highest of the four standard human singing voice types (above alto, tenor, and bass)?",
        "choices": [
          "Soprano",
          "Falsetto",
          "Baritone",
          "Contralto"
        ],
        "answer": 0,
        "why": "Soprano comes from the Italian sopra (\"above\") and carries the highest vocal melody line."
      },
      {
        "rung": 6,
        "topic": "Sport",
        "q": "In cricket and baseball alike, what do you call the player who stands directly behind the batter or stumps to catch balls that pass by?",
        "choices": [
          "Umpire / Referee",
          "Shortstop / Slip",
          "Catcher / Wicket-keeper",
          "Pitcher / Bowler"
        ],
        "answer": 2,
        "why": "Baseball’s catcher and cricket’s wicket-keeper both wear padded gloves and crouched gear behind the striking zone."
      },
      {
        "rung": 7,
        "topic": "Film",
        "q": "Which 1991 thriller starring Jodie Foster and Anthony Hopkins became only the third movie in history to sweep the \"Big Five\" Academy Awards?",
        "choices": [
          "Goodfellas",
          "Schindler’s List",
          "Unforgiven",
          "The Silence of the Lambs"
        ],
        "answer": 3,
        "why": "It joined It Happened One Night (1934) and One Flew Over the Cuckoo’s Nest (1975) in winning Picture, Director, Actor, Actress, and Screenplay."
      },
      {
        "rung": 8,
        "topic": "History",
        "q": "Which explorer led the first expedition to successfully circumnavigate the globe between 1519 and 1522 (completed by Juan Sebastián Elcano after the captain’s death in the Philippines)?",
        "choices": [
          "Ferdinand Magellan",
          "Vasco da Gama",
          "Bartolomeu Dias",
          "Francis Drake"
        ],
        "answer": 0,
        "why": "Magellan charted the strait at the tip of South America into the Pacific before Elcano brought the ship Victoria back to Spain."
      },
      {
        "rung": 9,
        "topic": "Science",
        "q": "What unit of electrical resistance is symbolized by the uppercase Greek letter omega (Ω)?",
        "choices": [
          "Watt",
          "Volt",
          "Ohm",
          "Ampere"
        ],
        "answer": 2,
        "why": "Named after German physicist Georg Simon Ohm, who discovered that current equals voltage divided by resistance."
      },
      {
        "rung": 10,
        "topic": "Geography",
        "q": "Which capital city sits at the highest elevation above sea level of any national seat of government in the world (at roughly 3,640 meters / 11,942 feet)?",
        "choices": [
          "Quito, Ecuador",
          "La Paz, Bolivia",
          "Thimphu, Bhutan",
          "Bogotá, Colombia"
        ],
        "answer": 1,
        "why": "While Sucre is Bolivia’s constitutional capital, La Paz serves as the seat of government high in the Altiplano."
      }
    ]
  },
  {
    "id": 18,
    "title": "Ladder #18",
    "questions": [
      {
        "rung": 1,
        "topic": "Science",
        "q": "Which sense relies on your eardrums and inner ear?",
        "choices": [
          "Taste",
          "Sight",
          "Hearing",
          "Smell"
        ],
        "answer": 2,
        "why": "Sound waves vibrate the eardrum and tiny middle-ear bones, which the cochlea converts into nerve signals for hearing."
      },
      {
        "rung": 2,
        "topic": "Sport",
        "q": "On a standard dartboard or archery target, what is the very center circle called?",
        "choices": [
          "Sideline",
          "Bullseye",
          "Corner pocket",
          "End zone"
        ],
        "answer": 1,
        "why": "Hitting the dead center of the target is a bullseye, worth 50 points on a standard clock dartboard."
      },
      {
        "rung": 3,
        "topic": "Food",
        "q": "Which green herb is the star ingredient in classic Genovese pesto sauce?",
        "choices": [
          "Sweet basil",
          "Dill",
          "Rosemary",
          "Sage"
        ],
        "answer": 0,
        "why": "Traditional Pesto alla Genovese crushes fresh basil leaves with pine nuts, garlic, Parmigiano-Reggiano, Pecorino, and olive oil."
      },
      {
        "rung": 4,
        "topic": "Geography",
        "q": "Which canal cuts across the narrow isthmus of Central America to connect the Atlantic and Pacific oceans?",
        "choices": [
          "Suez Canal",
          "Erie Canal",
          "Kiel Canal",
          "Panama Canal"
        ],
        "answer": 3,
        "why": "Opened in 1914, the 51-mile Panama Canal lifts ships over the continental divide using a system of giant locks."
      },
      {
        "rung": 5,
        "topic": "History",
        "q": "In ancient Rome, what were the professional fighters who battled in arenas like the Colosseum called?",
        "choices": [
          "Spartans",
          "Centurions",
          "Gladiators",
          "Hoplites"
        ],
        "answer": 2,
        "why": "Gladiator comes from the gladius, the short Roman sword many of them wielded."
      },
      {
        "rung": 6,
        "topic": "Film",
        "q": "Which 2019 South Korean black comedy thriller directed by Bong Joon-ho became the first non-English-language film to win the Academy Award for Best Picture?",
        "choices": [
          "Oldboy",
          "Minari",
          "Train to Busan",
          "Parasite"
        ],
        "answer": 3,
        "why": "Parasite won four Oscars in 2020, including Best Picture and Best Director, after also winning the Cannes Palme d’Or."
      },
      {
        "rung": 7,
        "topic": "Language",
        "q": "Which everyday English word for a light rain coat was named after the Scottish chemist who patented waterproof rubberized fabric in 1823?",
        "choices": [
          "Mackintosh",
          "Wellington",
          "Raglan",
          "Cardigan"
        ],
        "answer": 0,
        "why": "Charles Macintosh sandwiched liquid rubber between two layers of cloth, giving his name (with an added k) to the Mackintosh coat."
      },
      {
        "rung": 8,
        "topic": "Music",
        "q": "Which baroque composer wrote The Four Seasons, a set of four violin concertos depicting Spring, Summer, Autumn, and Winter?",
        "choices": [
          "George Frideric Handel",
          "Antonio Vivaldi",
          "Domenico Scarlatti",
          "Arcangelo Corelli"
        ],
        "answer": 1,
        "why": "Known as \"The Red Priest\" for his flaming hair, Venetian virtuoso Antonio Vivaldi published The Four Seasons in 1725."
      },
      {
        "rung": 9,
        "topic": "Science",
        "q": "Which vitamin is uniquely synthesized by the human skin when exposed to ultraviolet B (UVB) rays from sunlight?",
        "choices": [
          "Vitamin C",
          "Vitamin A",
          "Vitamin K",
          "Vitamin D"
        ],
        "answer": 3,
        "why": "Often nicknamed the \"sunshine vitamin,\" Vitamin D helps the body absorb calcium for strong bones."
      },
      {
        "rung": 10,
        "topic": "History",
        "q": "Which multilingual stone slab, discovered by French soldiers in Egypt in 1799, enabled Jean-François Champollion to finally decipher ancient Egyptian hieroglyphs?",
        "choices": [
          "Palermo Stone",
          "Rosetta Stone",
          "Cyrus Cylinder",
          "Behistun Inscription"
        ],
        "answer": 1,
        "why": "Inscribed in 196 BCE with the same decree in Hieroglyphs, Demotic, and Ancient Greek, the Rosetta Stone unlocked ancient Egyptian writing."
      }
    ]
  },
  {
    "id": 19,
    "title": "Ladder #19",
    "questions": [
      {
        "rung": 1,
        "topic": "Food",
        "q": "What is the main ingredient in traditional hummus?",
        "choices": [
          "Chickpeas (garbanzo beans)",
          "Lima beans",
          "Red lentils",
          "Black beans"
        ],
        "answer": 0,
        "why": "In Arabic, hummus literally means \"chickpeas,\" which are blended with tahini, lemon juice, and garlic."
      },
      {
        "rung": 2,
        "topic": "Geography",
        "q": "What is the tallest mountain peak on Earth measured from sea level?",
        "choices": [
          "Mount Kilimanjaro",
          "Mount Fuji",
          "Mount Everest",
          "Mont Blanc"
        ],
        "answer": 2,
        "why": "Rising 8,848.86 meters (29,031.7 feet) in the Himalayas on the Nepal-Tibet border, Everest is Earth’s highest summit."
      },
      {
        "rung": 3,
        "topic": "Music",
        "q": "Which brass instrument uses a long telescoping slide instead of valves to change pitch?",
        "choices": [
          "French horn",
          "Trombone",
          "Tuba",
          "Trumpet"
        ],
        "answer": 1,
        "why": "Trombone means \"large trumpet\" in Italian; players extend and retract the slide across seven positions."
      },
      {
        "rung": 4,
        "topic": "Science",
        "q": "What is the chemical formula for carbon dioxide?",
        "choices": [
          "H2O",
          "CO",
          "CO2",
          "O2"
        ],
        "answer": 2,
        "why": "One carbon atom bonded to two oxygen atoms forms CO2."
      },
      {
        "rung": 5,
        "topic": "Language",
        "q": "In Mary Shelley’s famous 1818 Gothic novel, who is Victor Frankenstein?",
        "choices": [
          "The scientist who creates the creature",
          "The monster itself",
          "A vampire hunter",
          "A London detective"
        ],
        "answer": 0,
        "why": "Victor Frankenstein is the ambitious young scientist; his creation goes unnamed throughout the novel."
      },
      {
        "rung": 6,
        "topic": "Sport",
        "q": "How many pockets are on a standard pool (pocket billiards) table?",
        "choices": [
          "Four",
          "Six",
          "Eight",
          "Ten"
        ],
        "answer": 1,
        "why": "A regulation pool table has four corner pockets and two side pockets."
      },
      {
        "rung": 7,
        "topic": "Film",
        "q": "Which iconic silent-film comedian wore a tight coat, baggy pants, a bowler hat, and a toothbrush mustache as \"The Little Tramp\"?",
        "choices": [
          "Stan Laurel",
          "Harold Lloyd",
          "Buster Keaton",
          "Charlie Chaplin"
        ],
        "answer": 3,
        "why": "Charlie Chaplin introduced The Tramp in 1914 and made him a global icon in classics like City Lights and The Gold Rush."
      },
      {
        "rung": 8,
        "topic": "History",
        "q": "Which Renaissance genius filled thousands of notebook pages with mirror-script sketches of flying machines, anatomy, and hydraulics alongside painting The Last Supper?",
        "choices": [
          "Caravaggio",
          "Leonardo da Vinci",
          "Titian",
          "Sandro Botticelli"
        ],
        "answer": 1,
        "why": "Leonardo, who was left-handed, wrote much of his notes in mirror script, from right to left."
      },
      {
        "rung": 9,
        "topic": "Geography",
        "q": "Which tectonic fault line runs roughly 1,200 kilometers (750 miles) through California, marking the boundary between the Pacific and North American plates?",
        "choices": [
          "Cascadia Trench",
          "Wasatch Fault",
          "San Andreas Fault",
          "New Madrid Fault"
        ],
        "answer": 2,
        "why": "The San Andreas Fault is a strike-slip boundary responsible for the 1906 San Francisco earthquake."
      },
      {
        "rung": 10,
        "topic": "Science",
        "q": "Which element has the atomic number 1 and makes up roughly 75% of all normal matter in the universe by mass?",
        "choices": [
          "Carbon",
          "Lithium",
          "Helium",
          "Hydrogen"
        ],
        "answer": 3,
        "why": "With just one proton and one electron, hydrogen forged in the Big Bang fuels the stars through nuclear fusion."
      }
    ]
  },
  {
    "id": 20,
    "title": "Ladder #20",
    "questions": [
      {
        "rung": 1,
        "topic": "Science",
        "q": "Which flightless black-and-white birds are famous for waddling across the ice in Antarctica?",
        "choices": [
          "Penguins",
          "Flamingos",
          "Ostriches",
          "Peacocks"
        ],
        "answer": 0,
        "why": "While penguins are flightless in the air, their stiff flippers make them agile flyers underwater."
      },
      {
        "rung": 2,
        "topic": "Sport",
        "q": "What piece of equipment do rowers and kayakers pull through the water to move their boat forward?",
        "choices": [
          "Sail",
          "Oar or paddle",
          "Rudder",
          "Anchor"
        ],
        "answer": 1,
        "why": "Rowers use oars mounted in oarlocks, while kayakers and canoeists hold free paddles."
      },
      {
        "rung": 3,
        "topic": "Geography",
        "q": "What is the capital city of Italy, home to the ancient Colosseum?",
        "choices": [
          "Milan",
          "Venice",
          "Rome",
          "Florence"
        ],
        "answer": 2,
        "why": "Nicknamed \"The Eternal City,\" Rome has been continuously inhabited for nearly three thousand years."
      },
      {
        "rung": 4,
        "topic": "Food",
        "q": "What gives sourdough bread its characteristic tangy flavor and airy rise without commercial baker’s yeast?",
        "choices": [
          "A fermented starter of wild yeast and lactic acid bacteria",
          "Buttermilk and soda",
          "Lemon zest",
          "Vinegar and baking powder"
        ],
        "answer": 0,
        "why": "Wild yeasts lift the dough while friendly lactobacilli produce lactic and acetic acids that give sourdough its tang."
      },
      {
        "rung": 5,
        "topic": "Music",
        "q": "Which singer, born Farrokh Bulsara, was the charismatic frontman of the rock band Queen?",
        "choices": [
          "David Bowie",
          "Robert Plant",
          "Elton John",
          "Freddie Mercury"
        ],
        "answer": 3,
        "why": "Freddie Mercury wrote \"Bohemian Rhapsody\" and \"We Are the Champions\" for Queen."
      },
      {
        "rung": 6,
        "topic": "Film",
        "q": "In The Godfather (1972), which actor won an Oscar for portraying the aging patriarch Don Vito Corleone?",
        "choices": [
          "Al Pacino",
          "Robert De Niro",
          "James Caan",
          "Marlon Brando"
        ],
        "answer": 3,
        "why": "Both Marlon Brando (in Part I) and Robert De Niro (in Part II) won Oscars for playing Vito Corleone at different ages."
      },
      {
        "rung": 7,
        "topic": "Language",
        "q": "In Arthur Conan Doyle’s detective stories, what is the street address of Sherlock Holmes and Dr. Watson’s London flat?",
        "choices": [
          "10 Downing Street",
          "221B Baker Street",
          "4 Privet Drive",
          "12 Grimmauld Place"
        ],
        "answer": 1,
        "why": "Mrs. Hudson rented the upstairs study at 221B Baker Street to Holmes and Watson starting in A Study in Scarlet (1887)."
      },
      {
        "rung": 8,
        "topic": "History",
        "q": "Which 1914 assassination in Sarajevo triggered the chain of alliance declarations that started World War I?",
        "choices": [
          "Archduke Franz Ferdinand",
          "Otto von Bismarck",
          "King Alexander I",
          "Tsar Nicholas II"
        ],
        "answer": 0,
        "why": "The assassination of Austro-Hungarian heir Archduke Franz Ferdinand and his wife Sophie on June 28, 1914 set off the July Crisis."
      },
      {
        "rung": 9,
        "topic": "Science",
        "q": "What is the name of the region around a star where temperatures could allow liquid water on a planet's surface?",
        "choices": [
          "Lagrange point",
          "Circumstellar habitable (Goldilocks) zone",
          "Kuiper belt",
          "Van Allen belt"
        ],
        "answer": 1,
        "why": "Nicknamed the Goldilocks zone because conditions are neither too hot nor too cold for liquid surface water."
      },
      {
        "rung": 10,
        "topic": "Geography",
        "q": "Which river passes through the greatest number of different sovereign countries (10 nations) on its journey from Germany’s Black Forest to the Black Sea?",
        "choices": [
          "Mekong",
          "Nile",
          "Danube",
          "Rhine"
        ],
        "answer": 2,
        "why": "The Danube flows through or borders 10 countries and passes directly through four national capitals: Vienna, Bratislava, Budapest, and Belgrade."
      }
    ]
  },
  {
    "id": 21,
    "title": "Ladder #21",
    "questions": [
      {
        "rung": 1,
        "topic": "Food",
        "q": "Which red fruit (botanically a berry, though cooked as a vegetable) is the base of ketchup and marinara sauce?",
        "choices": [
          "Pomegranate",
          "Tomato",
          "Cranberry",
          "Radish"
        ],
        "answer": 1,
        "why": "Native to western South America, tomatoes became the backbone of marinara sauce and modern tomato ketchup."
      },
      {
        "rung": 2,
        "topic": "Science",
        "q": "About how many hours long is one day on Earth?",
        "choices": [
          "12 hours",
          "24 hours",
          "30 hours",
          "365 hours"
        ],
        "answer": 1,
        "why": "One solar day, from noon to noon, averages 24 hours."
      },
      {
        "rung": 3,
        "topic": "Geography",
        "q": "Which country is famous for maple leaves on its national flag?",
        "choices": [
          "Ireland",
          "Switzerland",
          "Canada",
          "Brazil"
        ],
        "answer": 2,
        "why": "Canada adopted its red-and-white single maple leaf flag on February 15, 1965."
      },
      {
        "rung": 4,
        "topic": "Sport",
        "q": "In table tennis (ping-pong), how many points does a player normally need to win a single game (assuming at least a two-point lead)?",
        "choices": [
          "7 points",
          "11 points",
          "15 points",
          "25 points"
        ],
        "answer": 1,
        "why": "In 2001, the International Table Tennis Federation lowered games from 21 points down to 11 to make matches faster and more exciting."
      },
      {
        "rung": 5,
        "topic": "Language",
        "q": "Which Greek poet is credited with composing the ancient epic poems The Iliad and The Odyssey?",
        "choices": [
          "Homer",
          "Sophocles",
          "Aristophanes",
          "Euripides"
        ],
        "answer": 0,
        "why": "Homer’s two epics of the Trojan War and Odysseus’s ten-year voyage home stand at the dawn of Western literature."
      },
      {
        "rung": 6,
        "topic": "History",
        "q": "Which South African anti-apartheid leader spent 27 years in prison before becoming his country’s first Black president in 1994?",
        "choices": [
          "Oliver Tambo",
          "Desmond Tutu",
          "Steve Biko",
          "Nelson Mandela"
        ],
        "answer": 3,
        "why": "Released in 1990, Nelson Mandela won the 1993 Nobel Peace Prize and led South Africa’s peaceful transition to full democracy."
      },
      {
        "rung": 7,
        "topic": "Music",
        "q": "Which American composer and bandleader wrote the jazz standards \"Mood Indigo\" and \"Sophisticated Lady\"?",
        "choices": [
          "Count Basie",
          "Glenn Miller",
          "Duke Ellington",
          "Benny Goodman"
        ],
        "answer": 2,
        "why": "Edward Kennedy \"Duke\" Ellington led his orchestra for about 50 years and first became famous at Harlem's Cotton Club."
      },
      {
        "rung": 8,
        "topic": "Film",
        "q": "In 1927, which movie became the first feature-length motion picture with synchronized singing and spoken dialogue (\"Wait a minute, wait a minute, you ain’t heard nothin’ yet!\")?",
        "choices": [
          "The General",
          "Wings",
          "Sunrise",
          "The Jazz Singer"
        ],
        "answer": 3,
        "why": "Starring Al Jolson, The Jazz Singer heralded the end of the silent era and the rise of the \"talkies.\""
      },
      {
        "rung": 9,
        "topic": "Science",
        "q": "Which law of thermodynamics states that the total entropy (disorder) of an isolated system always increases over time?",
        "choices": [
          "Zeroth law",
          "First law",
          "Second law",
          "Third law"
        ],
        "answer": 2,
        "why": "The Second Law of Thermodynamics explains why heat flows spontaneously from hotter objects to colder ones and defines the arrow of time."
      },
      {
        "rung": 10,
        "topic": "Geography",
        "q": "Which tiny European microstate is completely enclosed within the borders of Italy and claims to be the world’s oldest surviving sovereign republic (founded in 301 CE)?",
        "choices": [
          "San Marino",
          "Liechtenstein",
          "Monaco",
          "Andorra"
        ],
        "answer": 0,
        "why": "Perched on Mount Titano, San Marino was founded by a Christian stonemason named Marinus in 301 CE."
      }
    ]
  },
  {
    "id": 22,
    "title": "Ladder #22",
    "questions": [
      {
        "rung": 1,
        "topic": "Science",
        "q": "What is a baby dog called?",
        "choices": [
          "Calf",
          "Puppy",
          "Foal",
          "Kitten"
        ],
        "answer": 1,
        "why": "Puppy comes from the Old French poupée, meaning a little doll or plaything."
      },
      {
        "rung": 2,
        "topic": "Music",
        "q": "How many musicians perform together in a duet?",
        "choices": [
          "One",
          "Two",
          "Three",
          "Four"
        ],
        "answer": 1,
        "why": "A solo has one performer, a duet has two, a trio has three, and a quartet has four."
      },
      {
        "rung": 3,
        "topic": "Food",
        "q": "What breakfast dish is made by soaking slices of bread in beaten eggs and milk before frying them in a pan?",
        "choices": [
          "French toast",
          "Eggs Benedict",
          "Hash browns",
          "Bagel"
        ],
        "answer": 0,
        "why": "Known in France as pain perdu (\"lost bread\") because it revives day-old bread."
      },
      {
        "rung": 4,
        "topic": "Geography",
        "q": "Which European city is famous for having winding canals and gondolas instead of cars in its historic center?",
        "choices": [
          "Athens",
          "Vienna",
          "Venice",
          "Madrid"
        ],
        "answer": 2,
        "why": "Built across 118 small islands in a shallow lagoon, Venice connects its neighborhoods with over 400 footbridges."
      },
      {
        "rung": 5,
        "topic": "History",
        "q": "Who was the famous Queen of Ancient Egypt who allied with both Julius Caesar and Mark Antony?",
        "choices": [
          "Nefertiti",
          "Cleopatra VII",
          "Hatshepsut",
          "Boudica"
        ],
        "answer": 1,
        "why": "Cleopatra VII Philopator was the last active ruler of the Ptolemaic Kingdom of Egypt before Rome annexed it in 30 BCE."
      },
      {
        "rung": 6,
        "topic": "Sport",
        "q": "In track and field, how many individual events make up the Olympic decathlon?",
        "choices": [
          "Seven",
          "Eight",
          "Ten",
          "Twelve"
        ],
        "answer": 2,
        "why": "Deca means ten in Greek; athletes compete in four track events and six field events over two days."
      },
      {
        "rung": 7,
        "topic": "Film",
        "q": "Which director is known for whimsical, meticulously symmetrical films like The Grand Budapest Hotel, Moonrise Kingdom, and Fantastic Mr. Fox?",
        "choices": [
          "Guillermo del Toro",
          "Tim Burton",
          "Spike Jonze",
          "Wes Anderson"
        ],
        "answer": 3,
        "why": "Wes Anderson’s signature visual style uses pastel palettes, deadpan humor, and centered planimetric framing."
      },
      {
        "rung": 8,
        "topic": "Language",
        "q": "What do we call a mild or indirect word substituted for one considered too harsh or blunt, such as saying \"passed away\" instead of \"died\"?",
        "choices": [
          "Hyperbole",
          "Alliteration",
          "Euphemism",
          "Litotes"
        ],
        "answer": 2,
        "why": "Euphemism comes from the Greek euphēmismos, meaning \"use of words of good omen.\""
      },
      {
        "rung": 9,
        "topic": "Science",
        "q": "Which British scientist discovered penicillin in 1928 after noticing that a mold contaminating a Petri dish killed the surrounding bacteria?",
        "choices": [
          "Alexander Fleming",
          "Edward Jenner",
          "Joseph Lister",
          "Louis Pasteur"
        ],
        "answer": 0,
        "why": "Returning from vacation to his St. Mary’s Hospital lab, Fleming spotted Penicillium notatum dissolving Staphylococcus colonies."
      },
      {
        "rung": 10,
        "topic": "History",
        "q": "In which 480 BCE naval battle did an outnumbered alliance of Greek city-states led by Themistocles lure and defeat the Persian fleet of King Xerxes I?",
        "choices": [
          "Battle of Marathon",
          "Battle of Actium",
          "Battle of Plataea",
          "Battle of Salamis"
        ],
        "answer": 3,
        "why": "Fought in the narrow straits between Piraeus and Salamis Island, the Greek trireme victory turned the tide of the Second Persian Invasion."
      }
    ]
  },
  {
    "id": 23,
    "title": "Ladder #23",
    "questions": [
      {
        "rung": 1,
        "topic": "Geography",
        "q": "Which direction on a compass points opposite to North?",
        "choices": [
          "Northwest",
          "South",
          "West",
          "East"
        ],
        "answer": 1,
        "why": "North and South lie 180 degrees apart along Earth’s meridian lines."
      },
      {
        "rung": 2,
        "topic": "Food",
        "q": "Popcorn is popped from kernels of which plant?",
        "choices": [
          "Wheat",
          "Corn (maize)",
          "Barley",
          "Rice"
        ],
        "answer": 1,
        "why": "A tiny drop of water trapped inside the hard starch hull of a flint-corn kernel turns to steam when heated until it pops inside out."
      },
      {
        "rung": 3,
        "topic": "Sport",
        "q": "What surface is the sport of ice hockey played on?",
        "choices": [
          "Ice",
          "Clay",
          "Grass",
          "Sand"
        ],
        "answer": 0,
        "why": "Players skate on a sheet of frozen ice using curved sticks to shoot a vulcanized rubber puck."
      },
      {
        "rung": 4,
        "topic": "Science",
        "q": "Which planet in our solar system is famous for its bright, expansive system of icy rings?",
        "choices": [
          "Mars",
          "Mercury",
          "Saturn",
          "Venus"
        ],
        "answer": 2,
        "why": "While all four gas giants have rings, Saturn’s rings of water ice are by far the brightest and widest."
      },
      {
        "rung": 5,
        "topic": "Film",
        "q": "What is the name of the ring-bearing Hobbit played by Elijah Wood in The Lord of the Rings trilogy?",
        "choices": [
          "Samwise Gamgee",
          "Peregrin Took",
          "Bilbo Baggins",
          "Frodo Baggins"
        ],
        "answer": 3,
        "why": "Frodo inherits the One Ring from his cousin Bilbo and carries it to Mount Doom with Samwise Gamgee."
      },
      {
        "rung": 6,
        "topic": "Language",
        "q": "What is the meaning of the Latin phrase \"Carpe diem,\" popularized by the Roman poet Horace?",
        "choices": [
          "Seize the day",
          "Buyer beware",
          "In wine there is truth",
          "Time flies"
        ],
        "answer": 0,
        "why": "Horace wrote \"Carpe diem, quam minimum credula postero\"—\"Pluck the day, trusting as little as possible in the next.\""
      },
      {
        "rung": 7,
        "topic": "Music",
        "q": "Which famous cellist, born in Paris to Chinese parents, has recorded Bach's six cello suites three times?",
        "choices": [
          "Itzhak Perlman",
          "Joshua Bell",
          "Yo-Yo Ma",
          "Lang Lang"
        ],
        "answer": 2,
        "why": "Yo-Yo Ma has won many Grammy Awards and founded the Silkroad Ensemble."
      },
      {
        "rung": 8,
        "topic": "History",
        "q": "Which Native American woman accompanied the Lewis and Clark Expedition from North Dakota to the Pacific Ocean as an interpreter and guide?",
        "choices": [
          "Wilma Mankiller",
          "Sacagawea",
          "Sarah Winnemucca",
          "Pocahontas"
        ],
        "answer": 1,
        "why": "Carrying her infant son Jean Baptiste on her back, Lemhi Shoshone woman Sacagawea helped the Corps of Discovery negotiate for horses across the Rockies."
      },
      {
        "rung": 9,
        "topic": "Food",
        "q": "What is the name of the chemical reaction between amino acids and reducing sugars that gives seared steaks, toasted bread, and roasted coffee their brown crust and rich flavor?",
        "choices": [
          "Saponification",
          "Pasteurization",
          "Fermentation",
          "Maillard reaction"
        ],
        "answer": 3,
        "why": "Named after French chemist Louis-Camille Maillard, who described the browning reaction in 1912."
      },
      {
        "rung": 10,
        "topic": "Science",
        "q": "What is the name of the bright supergiant star that marks the right shoulder (or left as viewed from Earth) of the constellation Orion and glows distinctly orange-red?",
        "choices": [
          "Aldebaran",
          "Antares",
          "Rigel",
          "Betelgeuse"
        ],
        "answer": 3,
        "why": "Betelgeuse is a red supergiant hundreds of times wider than the Sun, while blue-white Rigel marks Orion's opposite foot."
      }
    ]
  },
  {
    "id": 24,
    "title": "Ladder #24",
    "questions": [
      {
        "rung": 1,
        "topic": "Science",
        "q": "How many days are in a regular (non-leap) calendar year?",
        "choices": [
          "300",
          "350",
          "365",
          "400"
        ],
        "answer": 2,
        "why": "Earth takes about 365.24 days to orbit the Sun, so most years have 365 days and a leap year adds a 366th day about every four years."
      },
      {
        "rung": 2,
        "topic": "Food",
        "q": "Which hot beverage is brewed from roasted and ground beans and often topped with steamed milk in a latte?",
        "choices": [
          "Coffee",
          "Apple cider",
          "Chamomile tea",
          "Lemonade"
        ],
        "answer": 0,
        "why": "A caffè latte pairs one or two shots of rich espresso coffee with steamed milk."
      },
      {
        "rung": 3,
        "topic": "Language",
        "q": "In fairy tales, which three words traditionally open the story?",
        "choices": [
          "In summary today",
          "Happily ever after",
          "Once upon a time",
          "To be continued"
        ],
        "answer": 2,
        "why": "\"Once upon a time\" has opened English folktales since at least the 14th century."
      },
      {
        "rung": 4,
        "topic": "Geography",
        "q": "Which giant coral ecosystem off the northeast coast of Australia is the largest living structure on Earth?",
        "choices": [
          "Galápagos Marine Reserve",
          "Great Barrier Reef",
          "Florida Keys",
          "Belize Barrier Reef"
        ],
        "answer": 1,
        "why": "Stretching over 2,300 kilometers (1,400 miles) along the Queensland coast, the Great Barrier Reef can even be seen from orbit."
      },
      {
        "rung": 5,
        "topic": "Sport",
        "q": "Which Jamaican sprinter holds the men’s world records in both the 100-meter (9.58s) and 200-meter (19.19s) dashes?",
        "choices": [
          "Usain Bolt",
          "Michael Johnson",
          "Yohan Blake",
          "Carl Lewis"
        ],
        "answer": 0,
        "why": "Usain Bolt set both world records at the 2009 World Championships in Berlin and won eight Olympic gold medals."
      },
      {
        "rung": 6,
        "topic": "Music",
        "q": "In which southern US city—famous for Bourbon Street and the French Quarter—was jazz music born around the turn of the 20th century?",
        "choices": [
          "Nashville",
          "Memphis",
          "Austin",
          "New Orleans"
        ],
        "answer": 3,
        "why": "New Orleans blended ragtime, blues, brass band marches, and Afro-Caribbean rhythms into early jazz."
      },
      {
        "rung": 7,
        "topic": "History",
        "q": "Which wall across northern Britain was ordered built in 122 CE by its namesake Roman Emperor to mark the northern frontier of the Roman Empire?",
        "choices": [
          "Offa’s Dyke",
          "Hadrian’s Wall",
          "Antonine Wall",
          "Aurelian Walls"
        ],
        "answer": 1,
        "why": "Hadrian’s Wall ran 73 miles from the banks of the River Tyne to the Solway Firth."
      },
      {
        "rung": 8,
        "topic": "Film",
        "q": "Who directed and co-wrote the 1994 crime film Pulp Fiction, winning the Palme d’Or at Cannes and an Oscar for Best Original Screenplay?",
        "choices": [
          "Coen Brothers",
          "David Fincher",
          "Quentin Tarantino",
          "Paul Thomas Anderson"
        ],
        "answer": 2,
        "why": "Quentin Tarantino wove three nonlinear Los Angeles stories together with Roger Avary."
      },
      {
        "rung": 9,
        "topic": "Geography",
        "q": "What is the name of the imaginary line at approximately 180° longitude in the middle of the Pacific Ocean where crossing westward advances the calendar by one full day?",
        "choices": [
          "Tropic of Capricorn",
          "Prime Meridian",
          "International Date Line",
          "Arctic Circle"
        ],
        "answer": 2,
        "why": "Sitting opposite the Greenwich Prime Meridian, the International Date Line zigzags around island groups so countries keep a single calendar date."
      },
      {
        "rung": 10,
        "topic": "Science",
        "q": "Which Austrian monk discovered the fundamental laws of genetic inheritance in the 1850s and 1860s by crossbreeding nearly 29,000 pea plants in his monastery garden?",
        "choices": [
          "Gregor Mendel",
          "Thomas Hunt Morgan",
          "Charles Darwin",
          "Alfred Russel Wallace"
        ],
        "answer": 0,
        "why": "Gregor Mendel identified dominant and recessive traits in Brno long before chromosomes or DNA were discovered."
      }
    ]
  },
  {
    "id": 25,
    "title": "Ladder #25",
    "questions": [
      {
        "rung": 1,
        "topic": "Sport",
        "q": "How many wheels are on a standard bicycle?",
        "choices": [
          "One",
          "Two",
          "Three",
          "Four"
        ],
        "answer": 1,
        "why": "The prefix bi- means two (unlike a one-wheeled unicycle or three-wheeled tricycle)."
      },
      {
        "rung": 2,
        "topic": "Geography",
        "q": "Which continent lies at the very bottom of the globe, surrounding the South Pole?",
        "choices": [
          "Europe",
          "North America",
          "Asia",
          "Antarctica"
        ],
        "answer": 3,
        "why": "Antarctica is Earth’s southernmost continent, containing about 90% of the world’s ice."
      },
      {
        "rung": 3,
        "topic": "Science",
        "q": "What liquid metal was historically used inside glass thermometers because it expands evenly with temperature?",
        "choices": [
          "Silver",
          "Mercury",
          "Copper",
          "Iron"
        ],
        "answer": 1,
        "why": "Mercury remains liquid across a wide range of temperatures, though modern household thermometers now use safe alcohol or digital sensors."
      },
      {
        "rung": 4,
        "topic": "Food",
        "q": "Croissants and baguettes are iconic baked goods associated with which country?",
        "choices": [
          "Germany",
          "Greece",
          "Russia",
          "France"
        ],
        "answer": 3,
        "why": "While the crescent shape traces back to Austrian kipferl, French bakers perfected the flaky laminated puff pastry croissant and crisp baguette."
      },
      {
        "rung": 5,
        "topic": "Film",
        "q": "In Singin’ in the Rain (1952), which actor-dancer performs the joyful title song while splashing through puddles with an umbrella?",
        "choices": [
          "Donald O’Connor",
          "Fred Astaire",
          "Gene Kelly",
          "Cary Grant"
        ],
        "answer": 2,
        "why": "Gene Kelly also co-directed the film and choreographed its dance numbers."
      },
      {
        "rung": 6,
        "topic": "History",
        "q": "Which American civil rights hero refused to give up her seat on a segregated bus in Montgomery, Alabama, on December 1, 1955?",
        "choices": [
          "Rosa Parks",
          "Harriet Tubman",
          "Coretta Scott King",
          "Sojourner Truth"
        ],
        "answer": 0,
        "why": "Rosa Parks’s courageous stand sparked the 381-day Montgomery Bus Boycott and a Supreme Court ruling ending bus segregation."
      },
      {
        "rung": 7,
        "topic": "Language",
        "q": "Which fictional island nation populated by tiny six-inch-tall people does Lemuel Gulliver wash ashore on in Part I of Jonathan Swift’s Gulliver’s Travels?",
        "choices": [
          "Brobdingnag",
          "Lilliput",
          "Utopia",
          "Laputa"
        ],
        "answer": 1,
        "why": "Swift’s 1726 satire gave English the adjective \"Lilliputian,\" meaning tiny or petty."
      },
      {
        "rung": 8,
        "topic": "Music",
        "q": "Which Russian composer wrote the beloved Christmas ballet The Nutcracker as well as Swan Lake and Sleeping Beauty?",
        "choices": [
          "Pyotr Ilyich Tchaikovsky",
          "Igor Stravinsky",
          "Sergei Prokofiev",
          "Dmitri Shostakovich"
        ],
        "answer": 0,
        "why": "Tchaikovsky premiered The Nutcracker in St. Petersburg in December 1892, showcasing the silvery sound of the newly invented celesta."
      },
      {
        "rung": 9,
        "topic": "Geography",
        "q": "Which country holds more than half of the world's larger lakes?",
        "choices": [
          "Brazil",
          "Finland",
          "Russia",
          "Canada"
        ],
        "answer": 3,
        "why": "A 2016 global survey put about 62% of the world's lakes larger than 10 hectares in Canada, many carved by Ice Age glaciers."
      },
      {
        "rung": 10,
        "topic": "Science",
        "q": "What is the name of the absolute zero temperature scale whose units match the size of degrees Celsius, starting at 0 K (-273.15°C)?",
        "choices": [
          "Rankine scale",
          "Réaumur scale",
          "Kelvin scale",
          "Fahrenheit scale"
        ],
        "answer": 2,
        "why": "Named after physicist William Thomson, 1st Baron Kelvin, 0 Kelvin marks the theoretical point where thermal motion ceases."
      }
    ]
  },
  {
    "id": 26,
    "title": "Ladder #26",
    "questions": [
      {
        "rung": 1,
        "topic": "Food",
        "q": "Which long, curved yellow fruit grows in bunches in tropical climates and is peeled by hand?",
        "choices": [
          "Apple",
          "Banana",
          "Strawberry",
          "Peach"
        ],
        "answer": 1,
        "why": "Bananas grow in hanging clusters called \"hands,\" with each individual banana called a \"finger.\""
      },
      {
        "rung": 2,
        "topic": "Science",
        "q": "What do magnets have two of—one at each end—that either attract or repel other magnets?",
        "choices": [
          "Batteries",
          "Wings",
          "Poles (North and South)",
          "Mirrors"
        ],
        "answer": 2,
        "why": "Every magnet has a north pole and a south pole; opposite poles attract while like poles repel."
      },
      {
        "rung": 3,
        "topic": "Music",
        "q": "Which percussion instrument consists of wooden or metal bars struck with mallets and begins with the letter X?",
        "choices": [
          "Xylophone",
          "Snare drum",
          "Tambourine",
          "Triangle"
        ],
        "answer": 0,
        "why": "Xylophone comes from Greek words meaning \"wood\" (xylon) and \"sound\" (phōnē)."
      },
      {
        "rung": 4,
        "topic": "Geography",
        "q": "In which city is the famous Sydney Opera House, with its white sail-shaped roof shells, located?",
        "choices": [
          "Auckland",
          "Sydney",
          "Brisbane",
          "Melbourne"
        ],
        "answer": 1,
        "why": "Designed by Danish architect Jørn Utzon, the Sydney Opera House sits on Bennelong Point in Sydney Harbour, Australia."
      },
      {
        "rung": 5,
        "topic": "History",
        "q": "Which trade route network connected China and the Far East with the Mediterranean world for over 1,500 years, named after a prized Chinese fabric?",
        "choices": [
          "Incense Route",
          "Spice Trail",
          "Amber Road",
          "Silk Road"
        ],
        "answer": 3,
        "why": "Caravans traveled the Silk Road carrying silk, porcelain, paper, spices, and ideas across Eurasia."
      },
      {
        "rung": 6,
        "topic": "Language",
        "q": "Who wrote the classic American novel To Kill a Mockingbird, published in 1960?",
        "choices": [
          "Carson McCullers",
          "Flannery O’Connor",
          "Eudora Welty",
          "Harper Lee"
        ],
        "answer": 3,
        "why": "Nelle Harper Lee won the Pulitzer Prize for her story of young Scout Finch and her lawyer father Atticus in Alabama."
      },
      {
        "rung": 7,
        "topic": "Sport",
        "q": "In which stadium in New York City—nicknamed \"The House That Ruth Built\"—did Babe Ruth, Lou Gehrig, and Joe DiMaggio play home games?",
        "choices": [
          "Ebbets Field",
          "Wrigley Field",
          "Yankee Stadium",
          "Fenway Park"
        ],
        "answer": 2,
        "why": "Opened in the Bronx in 1923, the original Yankee Stadium was funded largely by the huge crowds Babe Ruth drew."
      },
      {
        "rung": 8,
        "topic": "Film",
        "q": "Which legendary Italian composer created the whistling theme and soaring score for The Good, the Bad and the Ugly (1966)?",
        "choices": [
          "Ennio Morricone",
          "Giorgio Moroder",
          "Nino Rota",
          "Nicola Piovani"
        ],
        "answer": 0,
        "why": "Ennio Morricone scored over 400 films, turning Sergio Leone’s Spaghetti Westerns into sonic icons."
      },
      {
        "rung": 9,
        "topic": "Science",
        "q": "What is the common name for the astronomical phenomenon Aurora Borealis, caused by charged solar particles colliding with gases in Earth’s upper atmosphere?",
        "choices": [
          "Shooting stars",
          "Northern Lights",
          "Sun dogs",
          "Zodiacal light"
        ],
        "answer": 1,
        "why": "The name means \"dawn of the north,\" after Aurora, the Roman goddess of the dawn, and Boreas, the Greek north wind."
      },
      {
        "rung": 10,
        "topic": "History",
        "q": "Which pre-Columbian Mesoamerican civilization developed a sophisticated written hieroglyphic script and used the concept of zero in their Long Count calendar centuries before Europe?",
        "choices": [
          "Inca",
          "Toltec",
          "Maya",
          "Zapotec"
        ],
        "answer": 2,
        "why": "Classic Maya scribes independently invented a shell-shaped symbol for zero by the 4th century CE and recorded detailed astronomical tables."
      }
    ]
  },
  {
    "id": 27,
    "title": "Ladder #27",
    "questions": [
      {
        "rung": 1,
        "topic": "Science",
        "q": "What do humans breathe in from the air to stay alive?",
        "choices": [
          "Neon",
          "Steam",
          "Helium",
          "Oxygen"
        ],
        "answer": 3,
        "why": "Air is about 78% nitrogen and 21% oxygen; our lungs transfer that oxygen into the bloodstream to power our cells."
      },
      {
        "rung": 2,
        "topic": "Geography",
        "q": "Which famous tower in Italy leans to one side because its foundation settled in soft soil during construction?",
        "choices": [
          "CN Tower",
          "Leaning Tower of Pisa",
          "Eiffel Tower",
          "Tower of London"
        ],
        "answer": 1,
        "why": "Begun in 1173 as the freestanding bell tower of Pisa Cathedral, it started tilting before builders even reached the third floor."
      },
      {
        "rung": 3,
        "topic": "Sport",
        "q": "Which piece of protective gear do baseball batters, cyclists and American football players wear on their heads?",
        "choices": [
          "Helmet",
          "Goggles",
          "Shin guard",
          "Life vest"
        ],
        "answer": 0,
        "why": "Hard-shell helmets absorb impact energy to protect the skull and brain."
      },
      {
        "rung": 4,
        "topic": "Food",
        "q": "Which Mexican dish consists of a folded or rolled tortilla filled with seasoned meats, beans, or vegetables?",
        "choices": [
          "Taco",
          "Paella",
          "Pierogi",
          "Risotto"
        ],
        "answer": 0,
        "why": "Corn and flour tortillas form the wrap for tacos, burritos, and enchiladas across Mexican cuisine."
      },
      {
        "rung": 5,
        "topic": "Language",
        "q": "In the Harry Potter series, what is the name of the school of witchcraft and wizardry that Harry attends?",
        "choices": [
          "Beauxbatons",
          "Ilvermorny",
          "Hogwarts",
          "Durmstrang"
        ],
        "answer": 2,
        "why": "Hogwarts School of Witchcraft and Wizardry sits in the Scottish Highlands and divides students into four houses."
      },
      {
        "rung": 6,
        "topic": "Music",
        "q": "How many semitones (half steps) make up one full octave in standard Western twelve-tone music?",
        "choices": [
          "Eight",
          "Ten",
          "Twelve",
          "Sixteen"
        ],
        "answer": 2,
        "why": "If you count every white and black piano key from C up to the next C (excluding the top C), there are 12 equal semitones."
      },
      {
        "rung": 7,
        "topic": "Film",
        "q": "Which actress won four Academy Awards for Best Actress—more than any other performer in history—for Morning Glory, Guess Who’s Coming to Dinner, The Lion in Winter, and On Golden Pond?",
        "choices": [
          "Meryl Streep",
          "Katharine Hepburn",
          "Ingrid Bergman",
          "Bette Davis"
        ],
        "answer": 1,
        "why": "Katharine Hepburn won four Best Actress Oscars between 1934 and 1982 across a 60-year Hollywood career."
      },
      {
        "rung": 8,
        "topic": "History",
        "q": "In 1922, which British archaeologist discovered the nearly intact tomb of the boy pharaoh Tutankhamun in Egypt’s Valley of the Kings?",
        "choices": [
          "Heinrich Schliemann",
          "Flinders Petrie",
          "Arthur Evans",
          "Howard Carter"
        ],
        "answer": 3,
        "why": "Peering inside by candlelight when Lord Carnarvon asked if he saw anything, Howard Carter replied, \"Yes, wonderful things!\""
      },
      {
        "rung": 9,
        "topic": "Geography",
        "q": "Which island nation in the North Atlantic sits directly atop the Mid-Atlantic Ridge where the North American and Eurasian tectonic plates are pulling apart?",
        "choices": [
          "Malta",
          "Iceland",
          "Faroe Islands",
          "Ireland"
        ],
        "answer": 1,
        "why": "At Thingvellir National Park in Iceland, you can walk directly down the rift valley between the two diverging continents."
      },
      {
        "rung": 10,
        "topic": "Science",
        "q": "What is the name of the physical constant (approximately 6.626 × 10⁻³⁴ joule-seconds) that links the energy of a photon to its electromagnetic frequency?",
        "choices": [
          "Planck’s constant",
          "Faraday constant",
          "Boltzmann constant",
          "Avogadro’s number"
        ],
        "answer": 0,
        "why": "Max Planck introduced the constant h in 1900 (E = hf), showing that energy is emitted in discrete packets called quanta."
      }
    ]
  },
  {
    "id": 28,
    "title": "Ladder #28",
    "questions": [
      {
        "rung": 1,
        "topic": "Language",
        "q": "Which of these words is a synonym for \"joyful\"?",
        "choices": [
          "Angry",
          "Hungry",
          "Happy",
          "Sleepy"
        ],
        "answer": 2,
        "why": "Synonyms are words with the same or very similar meanings, like joyful, happy, and cheerful."
      },
      {
        "rung": 2,
        "topic": "Food",
        "q": "What do you call dried grapes?",
        "choices": [
          "Dates",
          "Prunes",
          "Figs",
          "Raisins"
        ],
        "answer": 3,
        "why": "When grapes are dried in the sun or in dehydrators, their sugars concentrate into sweet raisins (prunes are dried plums)."
      },
      {
        "rung": 3,
        "topic": "Science",
        "q": "Which large ringed or striped cat is the biggest wild member of the feline family?",
        "choices": [
          "Ocelot",
          "Tiger",
          "Cheetah",
          "Lynx"
        ],
        "answer": 1,
        "why": "Adult Siberian and Bengal tigers are the largest wild cats on Earth."
      },
      {
        "rung": 4,
        "topic": "Music",
        "q": "Which iconic guitarist and singer became known as \"The King of Rock and Roll\" with hits like \"Hound Dog\" and \"Jailhouse Rock\"?",
        "choices": [
          "Buddy Holly",
          "Johnny Cash",
          "Chuck Berry",
          "Elvis Presley"
        ],
        "answer": 3,
        "why": "From Tupelo, Mississippi, and Memphis’s Sun Studio, Elvis Presley brought rock and roll into the global mainstream in the 1950s."
      },
      {
        "rung": 5,
        "topic": "Geography",
        "q": "Which two South American countries share the southern tip of the continent, an area known as Patagonia and Tierra del Fuego?",
        "choices": [
          "Peru and Bolivia",
          "Brazil and Uruguay",
          "Chile and Argentina",
          "Colombia and Venezuela"
        ],
        "answer": 2,
        "why": "The Andes Mountains divide Patagonia between western Chile and eastern Argentina all the way down to Cape Horn."
      },
      {
        "rung": 6,
        "topic": "Sport",
        "q": "In chess, what is the special move called in which the king moves two squares toward a rook and that rook hops over to the square the king crossed?",
        "choices": [
          "Castling",
          "En passant",
          "Forking",
          "Zugzwang"
        ],
        "answer": 0,
        "why": "Castling is the only move in chess where a player moves two pieces at once, tucking the king to safety and activating the rook."
      },
      {
        "rung": 7,
        "topic": "History",
        "q": "Which famed speech by President Abraham Lincoln began with the words \"Four score and seven years ago\" in November 1863?",
        "choices": [
          "Emancipation Proclamation",
          "Gettysburg Address",
          "Second Inaugural Address",
          "House Divided Speech"
        ],
        "answer": 1,
        "why": "In about 270 words, spoken at the dedication of the Soldiers' National Cemetery in Gettysburg, Lincoln redefined the purpose of the Civil War."
      },
      {
        "rung": 8,
        "topic": "Film",
        "q": "Which Japanese animation studio, co-founded by Hayao Miyazaki and Isao Takahata, produced Spirited Away, My Neighbor Totoro, and Princess Mononoke?",
        "choices": [
          "Toei Animation",
          "Kyoto Animation",
          "Studio Ghibli",
          "Madhouse"
        ],
        "answer": 2,
        "why": "Founded in Tokyo in 1985, Studio Ghibli won the Academy Award for Best Animated Feature for Spirited Away (2001)."
      },
      {
        "rung": 9,
        "topic": "Food",
        "q": "Protected European designation rules dictate that true sparkling \"Champagne\" can only come from the Champagne region of France; what is the corresponding Italian sparkling wine made primarily from the Glera grape in Veneto and Friuli?",
        "choices": [
          "Chianti",
          "Barolo",
          "Amarone",
          "Prosecco"
        ],
        "answer": 3,
        "why": "Produced across northeastern Italy mostly via the tank (Charmat) method, Prosecco is crisp, aromatic, and bubbly."
      },
      {
        "rung": 10,
        "topic": "Science",
        "q": "Which spacecraft, launched by NASA in September 1977, became the first human-made object in history to cross the heliopause and enter interstellar space in 2012?",
        "choices": [
          "Voyager 1",
          "Cassini",
          "Pioneer 10",
          "New Horizons"
        ],
        "answer": 0,
        "why": "Carrying the Golden Record of Earth’s sounds and greetings, Voyager 1 is now more than 24 billion kilometers from home."
      }
    ]
  },
  {
    "id": 29,
    "title": "Ladder #29",
    "questions": [
      {
        "rung": 1,
        "topic": "Geography",
        "q": "Which ocean is the largest and deepest on Earth?",
        "choices": [
          "Arctic Ocean",
          "Atlantic Ocean",
          "Pacific Ocean",
          "Indian Ocean"
        ],
        "answer": 2,
        "why": "Covering more than 30% of Earth’s entire surface, the Pacific Ocean is larger than all of Earth’s landmasses combined."
      },
      {
        "rung": 2,
        "topic": "Science",
        "q": "What is the solid state of water called?",
        "choices": [
          "Fog",
          "Dew",
          "Steam",
          "Ice"
        ],
        "answer": 3,
        "why": "When water freezes into ice, its molecules lock into a hexagonal crystal lattice that is less dense than liquid water—which is why ice cubes float."
      },
      {
        "rung": 3,
        "topic": "Food",
        "q": "Which sweet food made by bees can last for thousands of years when sealed?",
        "choices": [
          "Honey",
          "Strawberry jam",
          "Peanut butter",
          "Cream cheese"
        ],
        "answer": 0,
        "why": "Low moisture and natural acidity make sealed honey very hard for bacteria to spoil."
      },
      {
        "rung": 4,
        "topic": "Sport",
        "q": "How many holes are played in a standard full round of golf?",
        "choices": [
          "9 holes",
          "12 holes",
          "18 holes",
          "24 holes"
        ],
        "answer": 2,
        "why": "In 1764, the Old Course at St Andrews in Scotland combined several holes to set the world standard at 18."
      },
      {
        "rung": 5,
        "topic": "Film",
        "q": "Which 1993 Steven Spielberg adventure film brought cloned dinosaurs to life on the fictional island of Isla Nublar?",
        "choices": [
          "King Kong",
          "Jurassic Park",
          "Godzilla",
          "The Lost World"
        ],
        "answer": 1,
        "why": "Based on Michael Crichton’s novel, Jurassic Park combined Stan Winston’s animatronics with groundbreaking CGI."
      },
      {
        "rung": 6,
        "topic": "Music",
        "q": "Which woodwind instrument made of brass was invented in the 1840s by Belgian instrument maker Adolphe Sax?",
        "choices": [
          "Saxophone",
          "Cornet",
          "Clarinet",
          "Sousaphone"
        ],
        "answer": 0,
        "why": "Even though its body is made of brass, the saxophone uses a single wooden cane reed, classifying it as a woodwind."
      },
      {
        "rung": 7,
        "topic": "Language",
        "q": "Which epic Anglo-Saxon poem, the oldest surviving long poem in Old English, tells of a Geatish hero who battles the monster Grendel, Grendel’s mother, and a dragon?",
        "choices": [
          "Sir Gawain and the Green Knight",
          "Beowulf",
          "Paradise Lost",
          "The Canterbury Tales"
        ],
        "answer": 1,
        "why": "Preserved in a single medieval manuscript that narrowly survived a 1731 fire, Beowulf dates back more than a thousand years."
      },
      {
        "rung": 8,
        "topic": "History",
        "q": "Which famous ancient trade city in southern Jordan—carved directly into rose-red sandstone cliffs by the Nabataeans—is nicknamed the \"Rose City\"?",
        "choices": [
          "Carthage",
          "Persepolis",
          "Palmyra",
          "Petra"
        ],
        "answer": 3,
        "why": "Petra’s iconic rock-cut facade Al-Khazneh (\"The Treasury\") and ingenious water-conduit systems made it a thriving desert crossroads."
      },
      {
        "rung": 9,
        "topic": "Science",
        "q": "What is the name of the double-helix molecule whose structure was famously solved in 1953 by Watson, Crick, Wilkins, and Rosalind Franklin’s X-ray diffraction Photo 51?",
        "choices": [
          "Insulin",
          "Hemoglobin",
          "Deoxyribonucleic acid (DNA)",
          "Adenosine triphosphate (ATP)"
        ],
        "answer": 2,
        "why": "Rosalind Franklin’s crystal clear X-ray image Photo 51 provided the key geometric proof of DNA’s double-helix staircase."
      },
      {
        "rung": 10,
        "topic": "Geography",
        "q": "Which body of water in Central Asia, shrinking dramatically since the 1960s after the Amu Darya and Syr Darya rivers were diverted for irrigation, was once the fourth-largest lake in the world?",
        "choices": [
          "Dead Sea",
          "Lake Baikal",
          "Aral Sea",
          "Lake Balkhash"
        ],
        "answer": 2,
        "why": "Straddling Kazakhstan and Uzbekistan, the Aral Sea’s retreat left fishing boats stranded miles across dry desert sand."
      }
    ]
  },
  {
    "id": 30,
    "title": "Ladder #30",
    "questions": [
      {
        "rung": 1,
        "topic": "Sport",
        "q": "What piece of footwear with blades on the bottom do figure skaters wear to glide on an ice rink?",
        "choices": [
          "Ice skates",
          "Flip-flops",
          "Snowshoes",
          "Rollerblades"
        ],
        "answer": 0,
        "why": "Figure skates feature a curved steel blade with serrated toe picks at the front for jumps and spins."
      },
      {
        "rung": 2,
        "topic": "Language",
        "q": "Which vowel comes first in the English alphabet?",
        "choices": [
          "O",
          "A",
          "I",
          "E"
        ],
        "answer": 1,
        "why": "A is both the very first letter and the first vowel of the Latin and English alphabets."
      },
      {
        "rung": 3,
        "topic": "Geography",
        "q": "Which US city is nicknamed \"The Big Apple\" and is home to Central Park and Times Square?",
        "choices": [
          "Chicago",
          "Boston",
          "Los Angeles",
          "New York City"
        ],
        "answer": 3,
        "why": "Sports writer John J. Fitz Gerald popularized \"The Big Apple\" for New York City in the 1920s, and jazz musicians made it famous."
      },
      {
        "rung": 4,
        "topic": "Science",
        "q": "Which nocturnal flying mammals use echolocation (bouncing high-pitched sound waves off objects) to navigate and catch insects in the dark?",
        "choices": [
          "Sugar gliders",
          "Bats",
          "Owls",
          "Flying squirrels"
        ],
        "answer": 1,
        "why": "Bats are the only mammals capable of sustained true flight, and most microbats hunt using ultrasonic echolocation."
      },
      {
        "rung": 5,
        "topic": "Food",
        "q": "Which classic Spanish rice dish from Valencia is cooked in a wide, shallow two-handled pan and golden-tinted with saffron?",
        "choices": [
          "Paella",
          "Couscous",
          "Jambalaya",
          "Biryani"
        ],
        "answer": 0,
        "why": "Paella takes its name from the Valencian word for the wide shallow pan used to develop its crispy toasted bottom crust (socarrat)."
      },
      {
        "rung": 6,
        "topic": "History",
        "q": "Which medieval Venetian merchant and traveler spent 17 years in China at the court of Mongol ruler Kublai Khan and dictated his famous travelogue in 1298?",
        "choices": [
          "Amerigo Vespucci",
          "Ibn Battuta",
          "Marco Polo",
          "Leif Erikson"
        ],
        "answer": 2,
        "why": "The Travels of Marco Polo showed medieval Europeans paper money, burning coal and the sheer size of Asia."
      },
      {
        "rung": 7,
        "topic": "Music",
        "q": "In which city in England did John Lennon, Paul McCartney, George Harrison, and Ringo Starr grow up and form The Beatles?",
        "choices": [
          "Birmingham",
          "Sheffield",
          "Manchester",
          "Liverpool"
        ],
        "answer": 3,
        "why": "Honing their craft at Liverpool’s Cavern Club and in Hamburg, the \"Fab Four\" put Merseybeat on the world map."
      },
      {
        "rung": 8,
        "topic": "Film",
        "q": "Which 1962 historical epic directed by David Lean—starring Peter O’Toole in the title role—famously cuts from a man blowing out a match directly to a desert sunrise?",
        "choices": [
          "Doctor Zhivago",
          "Bridge on the River Kwai",
          "Lawrence of Arabia",
          "Ben-Hur"
        ],
        "answer": 2,
        "why": "Filmed in 70mm Super Panavision, Lawrence of Arabia won seven Oscars and contains one of cinema’s most celebrated match cuts."
      },
      {
        "rung": 9,
        "topic": "Science",
        "q": "What is the name of the geological supercontinent that assembled around 335 million years ago and began breaking apart around 200 million years ago into today’s continents?",
        "choices": [
          "Gondwana",
          "Rodinia",
          "Laurasia",
          "Pangaea"
        ],
        "answer": 3,
        "why": "Coined by Alfred Wegener from Greek for \"all Earth,\" Pangaea united nearly all of Earth’s landmass into one giant continent."
      },
      {
        "rung": 10,
        "topic": "History",
        "q": "Which 1815 battle in present-day Belgium marked the final military defeat of French Emperor Napoleon Bonaparte by forces under the Duke of Wellington and Marshal Blücher?",
        "choices": [
          "Battle of Leipzig",
          "Battle of Waterloo",
          "Battle of Trafalgar",
          "Battle of Austerlitz"
        ],
        "answer": 1,
        "why": "Fought on June 18, 1815, Waterloo ended Napoleon’s \"Hundred Days\" return from Elba and reshaped European history."
      }
    ]
  }
];
