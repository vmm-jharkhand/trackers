/* hindi.js – English → Hindi product names for Hindi signage (AM demo, 23 Dec 2026).
   Order: whole phrase → word list below (retail words, spelling as in the Hindi artwork) → hi-words.txt (sound-based) → letter by letter.
   Words that do not come from the checked list are returned in `check`, so the user looks at them before printing. */
(function (g) {
  'use strict';
  const W = {}, P = {};
  const add = (o, s) => s.trim().split(/\s*[|\n]\s*/).forEach(x => { const i = x.indexOf('='); if (i > 0) o[x.slice(0, i).trim()] = x.slice(i + 1).trim(); });

  /* phrases (longest match first) */
  add(P, `
WATER BOTTLE=पानी की बोतल|SOFT TOYS=सॉफ्ट खिलौने|SOFT TOY=सॉफ्ट खिलौना|BATTERY OPERATED CARS=बैटरी से चलने वाली कार|BATTERY OPERATED CAR=बैटरी से चलने वाली कार|BATTERY OPERATED=बैटरी से चलने वाला
DOOR MATS=डोर मैट|DOOR MAT=डोर मैट|BATH TOWEL=बाथ टॉवल|DOUBLE BEDSHEET=डबल बेडशीट|DOUBLE BED SHEET=डबल बेडशीट|SINGLE BED SHEET=सिंगल बेडशीट|BED SHEET=बेडशीट|BED SHEETS=बेडशीट
LAUNDRY BASKET=कपड़ों की टोकरी|CLOTH BASKET=कपड़ों की टोकरी|STAINLESS STEEL=स्टेनलेस स्टील|S S=एस एस|NON STICK=नॉन स्टिक|NON-STICK=नॉन स्टिक|T SHIRT=टी-शर्ट|T SHIRTS=टी-शर्ट|T-SHIRT=टी-शर्ट|T-SHIRTS=टी-शर्ट|TSHIRT=टी-शर्ट
MEMORY FOAM PILLOW=मेमोरी फोम तकिया|MEMORY FOAM PILLOWS=मेमोरी फोम तकिए|MUSTARD OIL=सरसों का तेल|SUNFLOWER OIL=सनफ्लावर तेल|SOYABEAN OIL=सोयाबीन तेल|COCONUT OIL=नारियल तेल|OLIVE OIL=ऑलिव ऑयल|HAIR OIL=हेयर ऑयल|EDIBLE OIL=खाने का तेल|RICE BRAN OIL=राइस ब्रान तेल
BASMATI RICE=बासमती चावल|CHANA DAL=चना दाल|MOONG DAL=मूंग दाल|TOOR DAL=तूर दाल|ARHAR DAL=अरहर दाल|MASOOR DAL=मसूर दाल|URAD DAL=उड़द दाल|KABULI CHANA=काबुली चना|WHEAT FLOUR=गेहूं का आटा|TURMERIC POWDER=हल्दी पाउडर|CHILLI POWDER=मिर्च पाउडर|CORIANDER POWDER=धनिया पाउडर
FACE WASH=फेस वॉश|HAND WASH=हैंड वॉश|BODY WASH=बॉडी वॉश|DISH WASH=डिश वॉश|TOOTH PASTE=टूथपेस्ट|TOOTH BRUSH=टूथब्रश|DRY FRUITS=ड्राई फ्रूट्स|DRY FRUIT=ड्राई फ्रूट|FULL SLEEVE=फुल स्लीव|FULL SLEEVES=फुल स्लीव|HALF SLEEVE=हाफ स्लीव|HALF SLEEVES=हाफ स्लीव
ROUND NECK=राउंड नेक|V NECK=वी नेक|V-NECK=वी नेक|AIR FRYER=एयर फ्रायर|GAS STOVE=गैस स्टोव|WALL CLOCK=दीवार घड़ी|WRIST WATCH=कलाई घड़ी|SCHOOL BAG=स्कूल बैग|HAND BAG=हैंड बैग|LUNCH BOX=लंच बॉक्स|TIE BACKS=टाई बैक|TIE BACK=टाई बैक
PLAYING CARDS=प्लेइंग कार्ड्स|TERMS AND CONDITIONS=नियम एवं शर्तें|MRP=MRP|X MAS=क्रिसमस|X-MAS=क्रिसमस|NEW YEAR=न्यू ईयर|STEEL LUNCH BOX=स्टील लंच बॉक्स|PRESSURE COOKER=प्रेशर कुकर|MIXER GRINDER=मिक्सर ग्राइंडर|OIL BURNER=ऑयल बर्नर|SPIN MOP=स्पिन मॉप|STEEL WATER BOTTLE=स्टील पानी की बोतल|FIRST CROP=फर्स्ट क्रॉप`);

  /* words */
  add(W, `
MEN=मेन|MENS=मेन्स|MEN'S=मेन्स|LADIES=लेडीज|LADY=लेडी|LADIES'=लेडीज|WOMEN=वीमेन|WOMENS=वीमेन्स|WOMEN'S=वीमेन्स|KIDS=किड्स|KID=किड|KID'S=किड्स|BOY=बॉय|BOYS=बॉयज|GIRL=गर्ल|GIRLS=गर्ल्स|INFANT=इन्फैंट|INFANTS=इन्फैंट|BABY=बेबी|TODDLER=टॉडलर|UNISEX=यूनिसेक्स|JUNIOR=जूनियर|ADULT=एडल्ट|TEEN=टीन
SHIRT=शर्ट|SHIRTS=शर्ट|TEE=टी|TEES=टी|SWEATSHIRT=स्वेटशर्ट|SWEATSHIRTS=स्वेटशर्ट|SWEATER=स्वेटर|SWEATERS=स्वेटर|JACKET=जैकेट|JACKETS=जैकेट|HOODIE=हुडी|HOODIES=हुडी|HOODED=हुडेड|HOOD=हुड|COAT=कोट|BLAZER=ब्लेज़र|SUIT=सूट|SUITS=सूट|WAISTCOAT=वेस्टकोट|SHRUG=श्रग|CARDIGAN=कार्डिगन|PULLOVER=पुलओवर|PONCHO=पोंचो|SHAWL=शॉल|STOLE=स्टोल|SCARF=स्कार्फ|MUFFLER=मफलर|THERMAL=थर्मल|THERMALS=थर्मल|INNER=इनर|WARMER=वार्मर
JEANS=जींस|JEAN=जींस|DENIM=डेनिम|TROUSER=ट्राउजर|TROUSERS=ट्राउजर|PANT=पैंट|PANTS=पैंट|CHINOS=चिनोज|CARGO=कार्गो|JOGGER=जॉगर|JOGGERS=जॉगर्स|SHORTS=शॉर्ट्स|SHORT=शॉर्ट|CAPRI=कैप्री|BERMUDA=बरमूडा|PYJAMA=पायजामा|PYJAMAS=पायजामा|PAJAMA=पायजामा|LOWER=लोअर|LOWERS=लोअर|TRACK=ट्रैक|TRACKSUIT=ट्रैकसूट|TRACKPANT=ट्रैक पैंट|LEGGING=लेगिंग|LEGGINGS=लेगिंग्स|JEGGING=जेगिंग|JEGGINGS=जेगिंग्स|PALAZZO=पलाज़ो|PLAZO=प्लाज़ो
KURTA=कुर्ता|KURTAS=कुर्ते|KURTI=कुर्ती|KURTIS=कुर्तियां|SAREE=साड़ी|SAREES=साड़ियां|SARI=साड़ी|SALWAR=सलवार|DUPATTA=दुपट्टा|LEHENGA=लहंगा|CHOLI=चोली|BLOUSE=ब्लाउज|PETTICOAT=पेटीकोट|DHOTI=धोती|SHERWANI=शेरवानी|ETHNIC=एथनिक|GOWN=गाउन|DRESS=ड्रेस|DRESSES=ड्रेस|FROCK=फ्रॉक|FROCKS=फ्रॉक|SKIRT=स्कर्ट|SKIRTS=स्कर्ट|TOP=टॉप|TOPS=टॉप्स|TUNIC=ट्यूनिक|JUMPSUIT=जंपसूट|DUNGAREE=डंगरी|ROMPER=रोम्पर|NIGHTY=नाइटी|NIGHT=नाइट|NIGHTWEAR=नाइटवियर|SLEEPWEAR=स्लीपवियर|NIGHTSUIT=नाइट सूट
VEST=बनियान|VESTS=बनियान|BRIEF=ब्रीफ|BRIEFS=ब्रीफ|TRUNK=ट्रंक|TRUNKS=ट्रंक|BOXER=बॉक्सर|BOXERS=बॉक्सर|BRA=ब्रा|BRAS=ब्रा|PANTY=पैंटी|PANTIES=पैंटी|LINGERIE=लॉन्जरी|CAMISOLE=कैमिसोल|SLIP=स्लिप|SOCKS=मोजे|SOCK=मोजे|HANDKERCHIEF=रूमाल|HANKY=रूमाल|HANKIES=रूमाल|GLOVES=दस्ताने|CAP=कैप|CAPS=कैप|HAT=हैट|TIE=टाई|BELT=बेल्ट|BELTS=बेल्ट|WALLET=वॉलेट|WALLETS=वॉलेट
COTTON=कॉटन|WOOL=वूल|WOOLLEN=ऊनी|WOOLEN=ऊनी|SILK=सिल्क|LINEN=लिनन|POLYESTER=पॉलिएस्टर|RAYON=रेयॉन|FLEECE=फ्लीस|VELVET=वेलवेट|LEATHER=लेदर|NYLON=नायलॉन|KNIT=निट|KNITTED=निटेड|WOVEN=वोवन|JACQUARD=जैक्वार्ड|MICROFIBER=माइक्रोफाइबर|MICROFIBRE=माइक्रोफाइबर|FABRIC=फैब्रिक|CLOTH=कपड़ा|CLOTHES=कपड़े|JUTE=जूट|FOAM=फोम|FUR=फर|SHERPA=शेरपा|QUILTED=क्विल्टेड|DOWN=डाउन
ROUND=राउंड|NECK=नेक|COLLAR=कॉलर|POLO=पोलो|SLEEVE=स्लीव|SLEEVES=स्लीव|SLEEVELESS=स्लीवलेस|FULL=फुल|HALF=हाफ|PRINTED=प्रिंटेड|PRINT=प्रिंट|PLAIN=प्लेन|SOLID=सॉलिड|CHECK=चेक|CHECKS=चेक|CHECKED=चेक्ड|STRIPED=स्ट्राइप्ड|STRIPE=स्ट्राइप|EMBROIDERED=कढ़ाई वाला|EMBROIDERY=कढ़ाई|FORMAL=फॉर्मल|FORMALS=फॉर्मल्स|CASUAL=कैजुअल|PARTY=पार्टी|WEAR=वियर|WINTER=विंटर|WINTERWEAR=विंटरवियर|SUMMER=समर|ACTIVE=एक्टिव|ACTIVEWEAR=एक्टिववियर|SPORTS=स्पोर्ट्स|SPORT=स्पोर्ट|SPORTSWEAR=स्पोर्ट्सवियर|SLIM=स्लिम|FIT=फिट|REGULAR=रेगुलर|OVERSIZED=ओवरसाइज्ड|STRETCH=स्ट्रेच|STRETCHABLE=स्ट्रेचेबल|REVERSIBLE=रिवर्सिबल|WASHABLE=वॉशेबल|WATERPROOF=वॉटरप्रूफ
SHOE=जूते|SHOES=जूते|FOOTWEAR=फुटवियर|SANDAL=सैंडल|SANDALS=सैंडल|SLIPPER=चप्पल|SLIPPERS=चप्पल|CHAPPAL=चप्पल|CHAPPALS=चप्पल|FLIP=फ्लिप|FLOP=फ्लॉप|FLOPS=फ्लॉप|SNEAKER=स्नीकर|SNEAKERS=स्नीकर्स|BOOT=बूट|BOOTS=बूट|LOAFER=लोफर|LOAFERS=लोफर|HEEL=हील|HEELS=हील्स|BELLY=बेली|BELLIES=बेली|BALLERINA=बैलेरिना|CLOG=क्लॉग|CLOGS=क्लॉग्स|SLIDER=स्लाइडर|SLIDERS=स्लाइडर|FLOATER=फ्लोटर|FLOATERS=फ्लोटर|RUNNING=रनिंग|WALKING=वॉकिंग|CANVAS=कैनवास|FLAT=फ्लैट|FLATS=फ्लैट
BAG=बैग|BAGS=बैग|HANDBAG=हैंडबैग|HANDBAGS=हैंडबैग|BACKPACK=बैकपैक|BACKPACKS=बैकपैक|TROLLEY=ट्रॉली|LUGGAGE=लगेज|SUITCASE=सूटकेस|DUFFLE=डफल|DUFFEL=डफल|SLING=स्लिंग|TOTE=टोट|CLUTCH=क्लच|PURSE=पर्स|POUCH=पाउच|TRAVEL=ट्रैवल|CABIN=केबिन|RUCKSACK=रकसैक|SCHOOL=स्कूल|COLLEGE=कॉलेज|OFFICE=ऑफिस|LAPTOP=लैपटॉप|UMBRELLA=छाता|UMBRELLAS=छाते|RAINCOAT=रेनकोट|ACCESSORIES=एक्सेसरीज|ACCESSORY=एक्सेसरी
WATCH=घड़ी|WATCHES=घड़ियां|CLOCK=घड़ी|SUNGLASS=धूप का चश्मा|SUNGLASSES=धूप का चश्मा|GOGGLES=गॉगल्स|JEWELLERY=ज्वेलरी|JEWELRY=ज्वेलरी|EARRING=ईयररिंग|EARRINGS=ईयररिंग्स|NECKLACE=नेकलेस|BANGLE=चूड़ी|BANGLES=चूड़ियां|BRACELET=ब्रेसलेट|RING=रिंग|RINGS=रिंग्स|HAIR=हेयर|CLIP=क्लिप|CLIPS=क्लिप|BAND=बैंड|BANDS=बैंड|RUBBER=रबर|COMB=कंघी|MIRROR=आईना|COSMETIC=कॉस्मेटिक|COSMETICS=कॉस्मेटिक्स|LIPSTICK=लिपस्टिक|KAJAL=काजल|EYELINER=आईलाइनर|NAIL=नेल|POLISH=पॉलिश|PERFUME=परफ्यूम|PERFUMES=परफ्यूम|DEO=डियो|DEODORANT=डियोडोरेंट|MAKEUP=मेकअप|KIT=किट|COMPACT=कॉम्पैक्ट|FOUNDATION=फाउंडेशन|BEAUTY=ब्यूटी|TRIMMER=ट्रिमर|SHAVER=शेवर|DRYER=ड्रायर|STRAIGHTENER=स्ट्रेटनर
BEDSHEET=बेडशीट|BEDSHEETS=बेडशीट|BED=बेड|SHEET=शीट|SHEETS=शीट|SINGLE=सिंगल|DOUBLE=डबल|KING=किंग|QUEEN=क्वीन|PILLOW=तकिया|PILLOWS=तकिए|COVER=कवर|COVERS=कवर|CUSHION=कुशन|CUSHIONS=कुशन|BLANKET=कंबल|BLANKETS=कंबल|QUILT=रजाई|QUILTS=रजाई|COMFORTER=कम्फर्टर|COMFORTERS=कम्फर्टर|DOHAR=दोहर|MATTRESS=गद्दा|TOPPER=टॉपर|PROTECTOR=प्रोटेक्टर|CURTAIN=पर्दा|CURTAINS=पर्दे|CARPET=कालीन|CARPETS=कालीन|RUG=गलीचा|RUGS=गलीचे|MAT=मैट|MATS=मैट|DOOR=डोर|WINDOW=विंडो|TOWEL=टॉवल|TOWELS=टॉवल|BATH=बाथ|HAND=हैंड|FACE=फेस|NAPKIN=नैपकिन|NAPKINS=नैपकिन|TABLE=टेबल|SOFA=सोफा|DIWAN=दीवान|FURNISHING=फर्निशिंग|FURNITURE=फर्नीचर|CHAIR=कुर्सी|CHAIRS=कुर्सियां|STOOL=स्टूल|RACK=रैक|SHELF=शेल्फ|ALMIRAH=अलमारी|WARDROBE=वॉर्डरोब|RUNNER=रनर|BATHROBE=बाथरोब|BATHROOM=बाथरूम|KITCHEN=किचन|HOME=होम|HOUSEHOLD=हाउसहोल्ड|DECOR=डेकोर|ROOM=रूम|WALL=वॉल|FLOOR=फ्लोर|GARDEN=गार्डन|OUTDOOR=आउटडोर|INDOOR=इनडोर
BOTTLE=बोतल|BOTTLES=बोतलें|CONTAINER=कंटेनर|CONTAINERS=कंटेनर|JAR=जार|JARS=जार|BASKET=बास्केट|BASKETS=बास्केट|BUCKET=बाल्टी|BUCKETS=बाल्टी|MUG=मग|MUGS=मग|TUB=टब|DUSTBIN=डस्टबिन|BIN=बिन|BINS=बिन|CRATE=क्रेट|BOX=बॉक्स|BOXES=बॉक्स|TIFFIN=टिफिन|LUNCH=लंच|CASSEROLE=कैसरोल|CASSEROLES=कैसरोल|FLASK=फ्लास्क|JUG=जग|GLASS=ग्लास|GLASSES=ग्लास|TUMBLER=टम्बलर|TUMBLERS=टम्बलर|CUP=कप|CUPS=कप|SAUCER=सॉसर|PLATE=प्लेट|PLATES=प्लेटें|BOWL=बाउल|BOWLS=बाउल|SPOON=चम्मच|SPOONS=चम्मच|FORK=कांटा|FORKS=कांटे|KNIFE=चाकू|KNIVES=चाकू|CUTLERY=कटलरी|CUTTER=कटर|CHOPPER=चॉपर|PEELER=पीलर|GRATER=कद्दूकस|LIGHTER=लाइटर|THALI=थाली|KATORI=कटोरी|TRAY=ट्रे|TRAYS=ट्रे|SERVING=सर्विंग|DINNER=डिनर|DINNERSET=डिनर सेट|DINNERWARE=डिनरवेयर|CROCKERY=क्रॉकरी|MELAMINE=मेलामाइन|OPAL=ओपल|OPALWARE=ओपलवेयर|CERAMIC=सिरेमिक|BONE=बोन|CHINA=चाइना|PORCELAIN=पोर्सलेन
COOKER=कुकर|COOKERS=कुकर|PRESSURE=प्रेशर|PAN=पैन|PANS=पैन|FRY=फ्राई|FRYING=फ्राइंग|KADAI=कढ़ाई|KADHAI=कढ़ाई|KARAHI=कढ़ाई|TAWA=तवा|TAVA=तवा|POT=पॉट|POTS=पॉट|HANDI=हांडी|SAUCEPAN=सॉसपैन|SAUCE=सॉस|COOKWARE=कुकवेयर|COOKWARESET=कुकवेयर सेट|BAKEWARE=बेकवेयर|IDLI=इडली|MAKER=मेकर|LID=लिड|LIDS=लिड|HANDLE=हैंडल|INDUCTION=इंडक्शन|BASE=बेस|BOTTOM=बॉटम|GRANITE=ग्रेनाइट|TRIPLY=ट्राइप्लाई|HARD=हार्ड|ANODISED=एनोडाइज्ड|ANODIZED=एनोडाइज्ड|ALUMINIUM=एल्यूमीनियम|ALUMINUM=एल्यूमीनियम|STEEL=स्टील|STAINLESS=स्टेनलेस|IRON=आयरन|CAST=कास्ट|COPPER=कॉपर|BRASS=पीतल|PLASTIC=प्लास्टिक|WOODEN=वुडन|WOOD=वुड|BAMBOO=बैम्बू|SILICONE=सिलिकॉन|STRAINER=छलनी|ROLLING=रोलिंग|LADLE=कलछी|UTENSILS=बर्तन|UTENSIL=बर्तन|STORAGE=स्टोरेज|ORGANISER=ऑर्गनाइजर|ORGANIZER=ऑर्गनाइजर|HANGER=हैंगर|HANGERS=हैंगर|HOOK=हुक|HOOKS=हुक|STAND=स्टैंड|DRAWER=ड्रॉअर|DRAWERS=ड्रॉअर|HOLDER=होल्डर|DISPENSER=डिस्पेंसर
MIXER=मिक्सर|GRINDER=ग्राइंडर|JUICER=जूसर|BLENDER=ब्लेंडर|TOASTER=टोस्टर|SANDWICH=सैंडविच|OVEN=ओवन|MICROWAVE=माइक्रोवेव|KETTLE=केतली|KETTLES=केतली|ELECTRIC=इलेक्ट्रिक|ELECTRICAL=इलेक्ट्रिकल|INFRARED=इंफ्रारेड|COOKTOP=कुकटॉप|STOVE=स्टोव|BURNER=बर्नर|BURNERS=बर्नर|HEATER=हीटर|HEATERS=हीटर|GEYSER=गीजर|ROD=रॉड|IMMERSION=इमर्शन|FAN=पंखा|FANS=पंखे|COOLER=कूलर|AIR=एयर|FRYER=फ्रायर|BOILER=बॉयलर|EGG=एग|EGGS=अंडे|MULTI=मल्टी|COOK=कुक|VACUUM=वैक्यूम|CLEANER=क्लीनर|WASHING=वॉशिंग|MACHINE=मशीन|REFRIGERATOR=रेफ्रिजरेटर|FRIDGE=फ्रिज|TELEVISION=टेलीविजन|LED=LED|TV=TV|USB=USB|AC=AC|BULB=बल्ब|BULBS=बल्ब|LAMP=लैंप|LAMPS=लैंप|LIGHT=लाइट|LIGHTS=लाइट|TORCH=टॉर्च|EXTENSION=एक्सटेंशन|BOARD=बोर्ड|SPEAKER=स्पीकर|SPEAKERS=स्पीकर|EARPHONE=ईयरफोन|EARPHONES=ईयरफोन|HEADPHONE=हेडफोन|HEADPHONES=हेडफोन|EARBUDS=ईयरबड्स|BLUETOOTH=ब्लूटूथ|WIRELESS=वायरलेस|CHARGER=चार्जर|CABLE=केबल|MOBILE=मोबाइल|PHONE=फोन|POWER=पावर|BANK=बैंक|SMART=स्मार्ट|WATT=वॉट|SPEED=स्पीड|AUTOMATIC=ऑटोमैटिक|MANUAL=मैनुअल|DIGITAL=डिजिटल|STEAM=स्टीम|DRY=ड्राई|WET=वेट|MOTOR=मोटर|APPLIANCES=अप्लायंसेज
MOP=मॉप|MOPS=मॉप|SPIN=स्पिन|BROOM=झाड़ू|BROOMS=झाड़ू|WIPER=वाइपर|WIPES=वाइप्स|BRUSH=ब्रश|BRUSHES=ब्रश|SCRUBBER=स्क्रबर|SCRUB=स्क्रब|SPONGE=स्पंज|DUSTER=डस्टर|LAUNDRY=लॉन्ड्री|LADDER=सीढ़ी|IRONING=आयरनिंग|ROPE=रस्सी|LOCK=ताला|TAPE=टेप|TOOL=टूल|TOOLS=टूल्स|CANDLE=कैंडल|CANDLES=कैंडल्स|DIYA=दीया|DIYAS=दीये|FRAGRANCE=फ्रेगरेंस|AROMA=अरोमा|DIFFUSER=डिफ्यूज़र|FLOWER=फूल|FLOWERS=फूल|ARTIFICIAL=आर्टिफिशियल|VASE=फूलदान|PLANT=प्लांट|PLANTS=प्लांट|PLANTER=प्लांटर|PHOTO=फोटो|FRAME=फ्रेम|FRAMES=फ्रेम|SHOWPIECE=शोपीस|IDOL=मूर्ति|IDOLS=मूर्तियां|POOJA=पूजा|PUJA=पूजा
TOY=खिलौना|TOYS=खिलौने|TEDDY=टेडी|BEAR=बियर|DOLL=डॉल|DOLLS=डॉल्स|ANIMAL=एनिमल|ANIMALS=एनिमल|SOFT=सॉफ्ट|CAR=कार|CARS=कार|BATTERY=बैटरी|OPERATED=ऑपरेटेड|REMOTE=रिमोट|CONTROL=कंट्रोल|RIDE=राइड|RIDEON=राइड ऑन|TRICYCLE=ट्राइसाइकिल|SCOOTER=स्कूटर|BICYCLE=साइकिल|CYCLE=साइकिल|BIKE=बाइक|TRAIN=ट्रेन|PUZZLE=पज़ल|PUZZLES=पज़ल|GAME=गेम|GAMES=गेम्स|BLOCK=ब्लॉक|BLOCKS=ब्लॉक्स|BALL=बॉल|BALLS=बॉल|BAT=बैट|CRICKET=क्रिकेट|FOOTBALL=फुटबॉल|VOLLEYBALL=वॉलीबॉल|BASKETBALL=बास्केटबॉल|BADMINTON=बैडमिंटन|RACKET=रैकेट|RACQUET=रैकेट|RACKETS=रैकेट|TENNIS=टेनिस|SHUTTLECOCK=शटलकॉक|CARROM=कैरम|CHESS=शतरंज|LUDO=लूडो|SKATE=स्केट|SKATES=स्केट्स|SKIPPING=स्किपिंग|YOGA=योगा|GYM=जिम|FITNESS=फिटनेस|DUMBBELL=डम्बल|DUMBBELLS=डम्बल|EXERCISE=एक्सरसाइज|EDUCATIONAL=एजुकेशनल|MUSICAL=म्यूजिकल|GUN=गन|BUBBLE=बबल|BALLOON=गुब्बारा|BALLOONS=गुब्बारे
NOTEBOOK=नोटबुक|NOTEBOOKS=नोटबुक|BOOK=बुक|BOOKS=बुक्स|DIARY=डायरी|PEN=पेन|PENS=पेन|PENCIL=पेंसिल|PENCILS=पेंसिल|ERASER=इरेज़र|SHARPENER=शार्पनर|SCALE=स्केल|COLOUR=कलर|COLOURS=कलर|COLOR=कलर|COLORS=कलर|CRAYON=क्रेयॉन|CRAYONS=क्रेयॉन|SKETCH=स्केच|MARKER=मार्कर|HIGHLIGHTER=हाइलाइटर|PAPER=पेपर|FILE=फाइल|FOLDER=फोल्डर|GLUE=ग्लू|STICKER=स्टिकर|STICKERS=स्टिकर|STATIONERY=स्टेशनरी|GEOMETRY=ज्योमेट्री|CALCULATOR=कैलकुलेटर|DRAWING=ड्रॉइंग|PAINT=पेंट|ART=आर्ट|CRAFT=क्राफ्ट|GIFT=गिफ्ट|GIFTS=गिफ्ट|WRAP=रैप|CARD=कार्ड|CARDS=कार्ड्स|CALENDAR=कैलेंडर|PLAYING=प्लेइंग
CHRISTMAS=क्रिसमस|XMAS=क्रिसमस|SANTA=सांता|TREE=ट्री|STAR=स्टार|STARS=स्टार|BELL=बेल|BELLS=बेल्स|DECORATION=डेकोरेशन|DECORATIONS=डेकोरेशन|DECORATIVE=डेकोरेटिव|FESTIVE=फेस्टिव|HOLI=होली|DIWALI=दिवाली|EID=ईद|RAKHI=राखी|VALENTINE=वैलेंटाइन
RICE=चावल|ATTA=आटा|FLOUR=आटा|MAIDA=मैदा|SUJI=सूजी|BESAN=बेसन|DAL=दाल|DALIYA=दलिया|POHA=पोहा|CHANA=चना|RAJMA=राजमा|MOONG=मूंग|MASOOR=मसूर|ARHAR=अरहर|TOOR=तूर|URAD=उड़द|MATAR=मटर|SUGAR=चीनी|SALT=नमक|JAGGERY=गुड़|OIL=तेल|MUSTARD=सरसों|REFINED=रिफाइंड|SUNFLOWER=सनफ्लावर|SOYABEAN=सोयाबीन|SOYBEAN=सोयाबीन|COCONUT=नारियल|GROUNDNUT=मूंगफली|PEANUT=मूंगफली|PEANUTS=मूंगफली|GHEE=घी|BUTTER=बटर|CHEESE=चीज़|PANEER=पनीर|MILK=दूध|CURD=दही|CREAM=क्रीम|BREAD=ब्रेड|TEA=चाय|COFFEE=कॉफी|SPICES=मसाले|SPICE=मसाला|MASALA=मसाला|TURMERIC=हल्दी|HALDI=हल्दी|CHILLI=मिर्च|CHILI=मिर्च|MIRCH=मिर्च|CORIANDER=धनिया|DHANIA=धनिया|CUMIN=जीरा|JEERA=जीरा|GARAM=गरम|PEPPER=पेपर|POWDER=पाउडर|PICKLE=अचार|PAPAD=पापड़|NAMKEEN=नमकीन|NAMKEENS=नमकीन|BHUJIA=भुजिया|MIXTURE=मिक्सचर|SNACK=स्नैक|SNACKS=स्नैक्स|CHIPS=चिप्स|KURKURE=कुरकुरे|BISCUIT=बिस्किट|BISCUITS=बिस्किट|COOKIE=कुकी|COOKIES=कुकीज़|RUSK=रस्क|CAKE=केक|CAKES=केक|CHOCOLATE=चॉकलेट|CHOCOLATES=चॉकलेट|CANDY=कैंडी|TOFFEE=टॉफी|SWEET=मिठाई|SWEETS=मिठाइयां|SOAN=सोन|PAPDI=पापड़ी|RASGULLA=रसगुल्ला|GULAB=गुलाब|JAMUN=जामुन|NOODLES=नूडल्स|NOODLE=नूडल|PASTA=पास्ता|MACARONI=मैकरोनी|VERMICELLI=सेवई|SOUP=सूप|KETCHUP=केचप|TOMATO=टमाटर|MAYONNAISE=मेयोनीज़|JAM=जैम|HONEY=शहद|OATS=ओट्स|CORNFLAKES=कॉर्नफ्लेक्स|CORN=कॉर्न|FLAKES=फ्लेक्स|MUESLI=मूसली|CEREAL=सीरियल|HEALTH=हेल्थ|DRINK=ड्रिंक|DRINKS=ड्रिंक्स|JUICE=जूस|JUICES=जूस|COLD=कोल्ड|HOT=हॉट|WATER=पानी|SODA=सोडा|SQUASH=स्क्वैश|SYRUP=सिरप|SHARBAT=शरबत|CASHEW=काजू|CASHEWS=काजू|KAJU=काजू|ALMOND=बादाम|ALMONDS=बादाम|BADAM=बादाम|RAISIN=किशमिश|RAISINS=किशमिश|KISHMISH=किशमिश|PISTA=पिस्ता|WALNUT=अखरोट|WALNUTS=अखरोट|DATES=खजूर|MAKHANA=मखाना|FRUIT=फ्रूट|FRUITS=फ्रूट्स|FRESH=फ्रेश|FROZEN=फ्रोज़न|VEGETABLE=सब्जी|VEGETABLES=सब्जियां|POTATO=आलू|ONION=प्याज|GINGER=अदरक|GARLIC=लहसुन|MANGO=आम|APPLE=एप्पल|ORANGE=ऑरेंज|LEMON=लेमन|ORGANIC=ऑर्गेनिक|BASMATI=बासमती|KABULI=काबुली|LONG=लॉन्ग|GRAIN=ग्रेन|WHEAT=गेहूं|MULTIGRAIN=मल्टीग्रेन|READY=रेडी|EAT=ईट|INSTANT=इंस्टेंट|FOOD=फूड|FOODS=फूड्स|GROCERY=ग्रॉसरी
SOAP=साबुन|SOAPS=साबुन|SHAMPOO=शैम्पू|CONDITIONER=कंडीशनर|DETERGENT=डिटर्जेंट|DISHWASH=डिशवॉश|HANDWASH=हैंडवॉश|FACEWASH=फेसवॉश|TOOTHPASTE=टूथपेस्ट|TOOTHBRUSH=टूथब्रश|WASH=वॉश|LOTION=लोशन|MOISTURISER=मॉइस्चराइजर|MOISTURIZER=मॉइस्चराइजर|SUNSCREEN=सनस्क्रीन|BODY=बॉडी|SKIN=स्किन|CARE=केयर|LIP=लिप|BALM=बाम|TALC=टैल्क|TALCUM=टैल्कम|SHAVING=शेविंग|RAZOR=रेज़र|GEL=जेल|FOAMING=फोमिंग|LIQUID=लिक्विड|BAR=बार|DIAPER=डायपर|DIAPERS=डायपर|SANITARY=सैनिटरी|PAD=पैड|PADS=पैड|TISSUE=टिश्यू|TOILET=टॉयलेट|PHENYL=फिनाइल|FRESHENER=फ्रेशनर|FRESHNER=फ्रेशनर|MOSQUITO=मच्छर|REPELLENT=रिपेलेंट|AGARBATTI=अगरबत्ती|INCENSE=अगरबत्ती|STICK=स्टिक|STICKS=स्टिक|MATCHBOX=माचिस|DOVE=डव|SANITIZER=सैनिटाइज़र|HYGIENE=हाइजीन|HERBAL=हर्बल|NEEM=नीम|ALOE=एलो|VERA=वेरा|ROSE=रोज|SANDALWOOD=चंदन|LAVENDER=लैवेंडर
SET=सेट|SETS=सेट|PACK=पैक|PACKS=पैक|COMBO=कॉम्बो|PIECE=पीस|PIECES=पीस|PC=पीस|PCS=पीस|PCE=पीस|PAIR=जोड़ी|PAIRS=जोड़ी|SIZE=साइज|SIZES=साइज|SMALL=स्मॉल|MEDIUM=मीडियम|LARGE=लार्ज|BIG=बिग|MINI=मिनी|JUMBO=जंबो|EXTRA=एक्स्ट्रा|SUPER=सुपर|PREMIUM=प्रीमियम|DELUXE=डीलक्स|LUXURY=लग्जरी|CLASSIC=क्लासिक|ROYAL=रॉयल|GOLD=गोल्ड|GOLDEN=गोल्डन|SILVER=सिल्वर|DIAMOND=डायमंड|PLATINUM=प्लैटिनम|NEW=न्यू|SPECIAL=स्पेशल|FANCY=फैंसी|FASHION=फैशन|DESIGNER=डिज़ाइनर|DESIGN=डिज़ाइन|DESIGNS=डिज़ाइन|ASSORTED=असॉर्टेड|SELECT=चुनिंदा|SELECTED=चुनिंदा|ALL=सभी|ANY=कोई भी|MIX=मिक्स|BRAND=ब्रांड|BRANDS=ब्रांड|BRANDED=ब्रांडेड|COLLECTION=कलेक्शन|RANGE=रेंज|TYPE=टाइप|TYPES=टाइप|STYLE=स्टाइल|QUALITY=क्वालिटी|ORIGINAL=ओरिजिनल|PURE=प्योर|NATURAL=नेचुरल|FREE=मुफ्त|OFFER=ऑफर|OFFERS=ऑफर|SALE=सेल|DEAL=डील|DEALS=डील्स|OFF=छूट|DISCOUNT=छूट|BUY=खरीदें|GET=पाएं|PRICE=कीमत|NET=नेट|WEIGHT=वजन|LITRE=लीटर|LITRES=लीटर|LITER=लीटर|LITERS=लीटर|LTR=लीटर|LTRS=लीटर|KILO=किलो|GRAM=ग्राम|GRAMS=ग्राम|GMS=ग्राम|METER=मीटर|METRE=मीटर|FEET=फीट|INCH=इंच|INCHES=इंच|LAYER=लेयर|TIER=टियर|STEP=स्टेप|DOZEN=दर्जन
RED=लाल|BLUE=ब्लू|GREEN=ग्रीन|YELLOW=येलो|BLACK=ब्लैक|WHITE=व्हाइट|PINK=पिंक|PURPLE=पर्पल|BROWN=ब्राउन|GREY=ग्रे|GRAY=ग्रे|BEIGE=बेज|NAVY=नेवी|MAROON=मैरून|MULTICOLOR=मल्टीकलर|MULTICOLOUR=मल्टीकलर|TRANSPARENT=ट्रांसपेरेंट
AND=और|OR=या|THE=|OF=का|FROM=से|IN=इन|BY=बाय|TO=से|NON=नॉन|ONLY=केवल|ABOVE=अधिक|MORE=अधिक|YEAR=साल|YEARS=साल|MONTH=महीने|MONTHS=महीने|DAY=दिन|DAYS=दिन|WARRANTY=वारंटी|GUARANTEE=गारंटी|LIFETIME=लाइफटाइम|REPLACEMENT=रिप्लेसमेंट|FIRST=फर्स्ट|SECOND=दूसरा|THIRD=तीसरा|ONE=एक|TWO=दो|THREE=तीन|FOUR=चार|FIVE=पांच|SIX=छह
SS=एस एस|CROP=क्रॉप|MEMORY=मेमोरी|BAGGAGE=बैगेज|HEAVY=हेवी|DUTY=ड्यूटी|WEDDING=वेडिंग|SOYA=सोया|CHUNKS=चंक्स|BRAN=ब्रान|CRUNCHY=क्रंची|ROASTED=भुना हुआ|SALTED=नमकीन|MINT=मिंट|VANILLA=वनीला|STRAWBERRY=स्ट्रॉबेरी|BACK=बैक|FRONT=फ्रंट|OPEN=ओपन|CLOSE=क्लोज|ZIP=जिप|ZIPPER=जिपर|BUTTON=बटन|POCKET=पॉकेट|DRESSING=ड्रेसिंग|INSULATED=इंसुलेटेड|FOLDING=फोल्डिंग|FOLDABLE=फोल्डेबल|PORTABLE=पोर्टेबल|SQUARE=स्क्वायर|OVAL=ओवल|DEEP=डीप|TOUGHENED=टफेंड
TANDEM=टैंडम|TADAM=टैडम|TADEM=टैडम|PRESTIGE=प्रेस्टीज|BAJAJ=बजाज|USHA=उषा|HAWKINS=हॉकिन्स|PIGEON=पिजन|MILTON=मिल्टन|CELLO=सेलो|BOROSIL=बोरोसिल|LAOPALA=ला ओपाला|SIGNORAWARE=सिग्नोरावेयर|TUPPERWARE=टपरवेयर|PHILIPS=फिलिप्स|HAVELLS=हैवेल्स|ORIENT=ओरिएंट|CROMPTON=क्रॉम्पटन|SYSKA=सिस्का|WIPRO=विप्रो|SAMSUNG=सैमसंग|WHIRLPOOL=व्हर्लपूल|GODREJ=गोदरेज|VOLTAS=वोल्टास|SAFARI=सफारी|SKYBAGS=स्काईबैग्स|ARISTOCRAT=अरिस्टोक्रेट|VIP=VIP|BATA=बाटा|CAMPUS=कैंपस|SPARX=स्पार्क्स|PARAGON=पैरागॉन|RELAXO=रिलैक्सो|BARBIE=बार्बी|FUNSKOOL=फनस्कूल|CLASSMATE=क्लासमेट|CAMLIN=कैमलिन|DOMS=डोम्स|LUX=लक्स|LUXOR=लक्सर|RUPA=रूपा|DOLLAR=डॉलर|JOCKEY=जॉकी|AMUL=अमूल
TATA=टाटा|FORTUNE=फॉर्च्यून|AASHIRVAAD=आशीर्वाद|ASHIRVAAD=आशीर्वाद|PATANJALI=पतंजलि|DABUR=डाबर|MARICO=मैरिको|PARACHUTE=पैराशूट|SAFFOLA=सफोला|DHARA=धारा|EMAMI=इमामी|HIMALAYA=हिमालया|COLGATE=कोलगेट|PEPSODENT=पेप्सोडेंट|CLOSEUP=क्लोज़अप|SENSODYNE=सेंसोडाइन|LIFEBUOY=लाइफबॉय|DETTOL=डेटॉल|SAVLON=सेवलॉन|PEARS=पियर्स|SANTOOR=संतूर|CINTHOL=सिंथॉल|NIVEA=निविया|PONDS=पॉन्ड्स|LAKME=लैक्मे|VASELINE=वैसलीन|GARNIER=गार्नियर|SUNSILK=सनसिल्क|CLINIC=क्लिनिक|PLUS=प्लस|PANTENE=पैंटीन|TRESEMME=ट्रेसेमे|SURF=सर्फ|EXCEL=एक्सेल|ARIEL=एरियल|TIDE=टाइड|RIN=रिन|WHEEL=व्हील|GHADI=घड़ी|NIRMA=निरमा|VIM=विम|HARPIC=हार्पिक|LIZOL=लाइज़ोल|DOMEX=डोमेक्स|COLIN=कॉलिन|COMFORT=कम्फर्ट|GOODKNIGHT=गुडनाइट|MAXO=मैक्सो|ODONIL=ओडोनिल|WHISPER=व्हिस्पर|STAYFREE=स्टेफ्री|PAMPERS=पैंपर्स|HUGGIES=हगीज़|MAMYPOKO=मैमी पोको|GILLETTE=जिलेट|FOGG=फॉग|ENGAGE=एंगेज|DENVER=डेनवर
MAGGI=मैगी|YIPPEE=यिप्पी|NESCAFE=नेस्कैफे|BRU=ब्रू|TAAZA=ताज़ा|LABEL=लेबल|TAJ=ताज|MAHAL=महल|WAGH=वाघ|BAKRI=बकरी|HORLICKS=हॉर्लिक्स|BOURNVITA=बॉर्नविटा|BOOST=बूस्ट|COMPLAN=कॉम्प्लान|KELLOGGS=केलॉग्स|QUAKER=क्वेकर|PARLE=पारले|BRITANNIA=ब्रिटानिया|SUNFEAST=सनफीस्ट|OREO=ओरियो|CADBURY=कैडबरी|DAIRY=डेयरी|KITKAT=किटकैट|NESTLE=नेस्ले|MUNCH=मंच|LAYS=लेज़|LAY'S=लेज़|BINGO=बिंगो|HALDIRAM=हल्दीराम|HALDIRAMS=हल्दीराम|HALDIRAM'S=हल्दीराम|BIKANO=बिकानो|BIKAJI=बीकाजी|KISSAN=किसान|EVEREST=एवरेस्ट|MDH=MDH|CATCH=कैच|MTR=MTR|KNORR=नॉर|CHINGS=चिंग्स|RAJDHANI=राजधानी|KOHINOOR=कोहिनूर|DAAWAT=दावत|COCA=कोका|COLA=कोला|PEPSI=पेप्सी|SPRITE=स्प्राइट|FANTA=फैंटा|THUMS=थम्स|UP=अप|LIMCA=लिम्का|MAAZA=माज़ा|FROOTI=फ्रूटी|REAL=रियल|TROPICANA=ट्रॉपिकाना|MARIE=मैरी|GOOD=गुड|TIGER=टाइगर|HAPPY=हैप्पी|BOURBON=बॉर्बन|MONACO=मोनैको|HIDE=हाइड|SEEK=सीक|MAGIC=मैजिक|DARK=डार्क|WHITENER=व्हाइटनर`);

  const UNIT = { G: 'g', GM: 'g', GMS: 'g', GRAM: 'g', GRAMS: 'g', KG: 'kg', KGS: 'kg', ML: 'ml', L: 'L', LTR: 'L', LTRS: 'L', LT: 'L', LITRE: 'L', LITER: 'L', W: 'W', WATT: 'W', WATTS: 'W', V: 'V', CM: 'cm', MM: 'mm', MTR: 'm', GSM: 'GSM', TC: 'TC', MAH: 'mAh', GB: 'GB' };
  const DEV = /[\u0900-\u097F]/;
  let extra = null, font = null;   // extra = hi-words.txt: { WORD: हिंदी }
  /* Hindi letters: Kokila when it is installed on the computer (it is a Windows / Office font, so it may not be put on the website),
     otherwise the built-in font. Both are brought to the same letter height as the artwork, 0.533 of the point size. */
  const FD = { unicodeRange: 'U+0900-097F,U+200C-200D,U+25CC' }, LETTER = 0.533, fonts = {};
  let kokila = null;   // null = not looked yet
  async function findKokila() {
    if (kokila) return true;
    try {
      const src = "local('Kokila'), local('Kokila Regular')", probe = await new FontFace('Kokila Probe', src).load(); document.fonts.add(probe);
      const c = document.createElement('canvas').getContext('2d'); c.font = "200px 'Kokila Probe'";
      const h = c.measureText('\u0915').actualBoundingBoxAscent / 200; document.fonts.delete(probe);
      if (!(h > 0.1)) throw 0;
      fonts.kokila = await new FontFace('VMM Hindi', src, Object.assign({ sizeAdjust: (LETTER / h * 100).toFixed(1) + '%' }, FD)).load();
      kokila = true;
    } catch (e) { kokila = false; }
    return kokila;
  }
  async function loadFont(want) {   // want: 'kokila' or 'std'; returns the one in use
    const use = want !== 'std' && await findKokila() ? 'kokila' : 'std';
    if (use === 'std' && !fonts.std) fonts.std = await new FontFace('VMM Hindi', "url('fonts/hindi.woff2?v=2')", FD).load();
    if (font !== fonts[use]) { if (font) document.fonts.delete(font); font = fonts[use]; document.fonts.add(font); }
    return use;
  }
  function load(url) {
    if (extra) return Promise.resolve();
    return fetch(url).then(r => { if (!r.ok) throw 0; return r.text(); }).then(t => { const o = {}; t.split('\n').forEach(l => { const i = l.indexOf('='); if (i > 0) o[l.slice(0, i)] = l.slice(i + 1); }); extra = o; });
  }

  /* last resort: letter by letter (brand names etc.) */
  const C = [['CHH', 'छ'], ['KSH', 'क्ष'], ['SH', 'श'], ['CH', 'च'], ['TH', 'थ'], ['DH', 'ध'], ['PH', 'फ'], ['BH', 'भ'], ['GH', 'घ'], ['KH', 'ख'], ['JH', 'झ'], ['CK', 'क'], ['QU', 'क्व'], ['X', 'क्स'], ['B', 'ब'], ['C', 'क'], ['D', 'ड'], ['F', 'फ'], ['G', 'ग'], ['H', 'ह'], ['J', 'ज'], ['K', 'क'], ['L', 'ल'], ['M', 'म'], ['N', 'न'], ['P', 'प'], ['Q', 'क'], ['R', 'र'], ['S', 'स'], ['T', 'ट'], ['V', 'व'], ['W', 'व'], ['Y', 'य'], ['Z', 'ज़']];
  const V = [['AA', 'आ', 'ा'], ['EE', 'ई', 'ी'], ['OO', 'ऊ', 'ू'], ['AI', 'ऐ', 'ै'], ['AY', 'ए', 'े'], ['AU', 'औ', 'ौ'], ['OU', 'औ', 'ौ'], ['EA', 'ई', 'ी'], ['A', 'अ', ''], ['E', 'ए', 'े'], ['I', 'इ', 'ि'], ['O', 'ओ', 'ो'], ['U', 'उ', 'ु']];
  function letters(w) {
    w = w.replace(/[^A-Z]/g, ''); let out = '', cons = false, i = 0;
    while (i < w.length) {
      const rest = w.slice(i), v = V.find(x => rest.startsWith(x[0]));
      if (v) { const last = i + v[0].length >= w.length;
        if (last && v[0] === 'E' && cons) { cons = false; break; }                                  // silent final E
        let k = v; if (last && v[0] === 'A') k = V[0]; if (last && v[0] === 'I') k = V[1];
        out += cons ? k[2] : k[1]; cons = false; i += v[0].length; continue; }
      if (rest === 'Y' && cons) { out += 'ी'; cons = false; break; }
      const c = C.find(x => rest.startsWith(x[0])); let n = c[0].length; if (c[0].length === 1 && rest[1] === c[0]) n = 2;   // double letters
      out += (cons ? '्' : '') + c[1]; cons = true; i += n;
    }
    return out;
  }

  /* one word → { t, ok } */
  function word(w) {
    if (w in W) return { t: W[w], ok: true };
    if (/^[A-Z]$/.test(w) || /^(XXL|XL|XS|XXXL)$/.test(w)) return { t: w, ok: true };
    const s = w.replace(/'S$/, 'S');
    if (s in W) return { t: W[s], ok: true };
    if (/S$/.test(s) && s.slice(0, -1) in W) return { t: W[s.slice(0, -1)], ok: true };
    if (extra && extra[s]) return { t: extra[s], ok: false };
    if (extra && /S$/.test(s) && extra[s.slice(0, -1)]) return { t: extra[s.slice(0, -1)], ok: false };
    if (!/[AEIOUY]/.test(w)) return { t: w, ok: false };   // short forms stay in English
    return { t: letters(w), ok: false };
  }

  const TOK = /[\u0900-\u097F]+|\d+(?:\.\d+)?|[A-Z]+(?:'[A-Z]+)?|\s+|[^\s]/g;
  function plain(txt, check) {
    const toks = txt.match(TOK) || []; let out = '';
    for (let i = 0; i < toks.length; i++) {
      const t = toks[i];
      if (/^\d/.test(t)) {   // 900 G, 1.5L, 500W: number + unit stay in English
        out += t; const sp = /^\s+$/.test(toks[i + 1] || ''), u = toks[i + (sp ? 2 : 1)];
        if (u && Object.prototype.hasOwnProperty.call(UNIT, u)) { out += UNIT[u]; i += sp ? 2 : 1; } continue;
      }
      if (!/^[A-Z]/.test(t)) { out += t === '&' ? 'और' : t; continue; }
      let hit = 0;   // longest phrase starting here
      for (let n = Math.min(toks.length - i, 11); n > 1; n--) { const k = toks.slice(i, i + n).join('').replace(/\s+/g, ' '); if (Object.prototype.hasOwnProperty.call(P, k)) { out += P[k]; hit = n; break; } }
      if (hit) { i += hit - 1; continue; }
      const r = word(t); out += r.t; if (!r.ok) check.push([t, r.t]);
    }
    return out;
  }
  /* Hindi puts these after the noun: WITH LID → लिड के साथ, FOR KIDS → किड्स के लिए, EXCEPT X → X को छोड़कर, SET OF 3 → 3 का सेट */
  function line(txt, check) {
    const any = txt.match(/^\s*ON ANY\s+(.+)$/); if (any) return 'किसी भी ' + line(any[1], check).trim() + ' पर';
    let m = txt.match(/^(.*?)\(([^()]*)\)(.*)$/);
    if (m) return line(m[1], check) + (/\s$/.test(m[1]) ? ' ' : '') + '(' + line(m[2], check).trim() + ')' + (/^\s/.test(m[3]) ? ' ' : '') + line(m[3], check);
    const slash = txt.split('/'); if (slash.length > 1) return slash.map(s => (/^\s/.test(s) ? ' ' : '') + line(s, check).trim()).join('/');
    m = txt.match(/^(.*?)\b(WITHOUT|WITH|FOR|EXCEPT|EXCLUDING)\s+(.+)$/);
    if (m) { const post = { WITHOUT: 'के बिना', WITH: 'के साथ', FOR: 'के लिए', EXCEPT: 'को छोड़कर', EXCLUDING: 'को छोड़कर' }[m[2]];
      const a = line(m[1], check).trim(), b = line(m[3], check).trim(); return (a ? a + ' ' : '') + b + ' ' + post; }
    m = txt.match(/^(.*?)\b(SET|PACK)\s+OF\s+(\d+)\b\s*(.*)$/);
    if (m) { const s = m[3] + ' का ' + W[m[2]], a = line(m[1], check).trim(), b = line(m[4], check).trim(); return [a, s, b].filter(Boolean).join(' '); }
    m = txt.match(/^(.*?)(\d+)\s*(YEARS?|MONTHS?)\s+(.*?)\s*(WARRANTY|GUARANTEE)(.*)$/) || txt.match(/^(.*?)(\d+)\s*(YEARS?|MONTHS?)()\s*(WARRANTY|GUARANTEE)(.*)$/);
    if (m) return [line(m[1], check).trim(), m[2] + ' ' + W[m[3]] + ' की', line(m[4], check).trim(), W[m[5]], line(m[6], check).trim()].filter(Boolean).join(' ');
    return plain(txt, check);
  }
  function translate(txt) {
    const check = [];
    const t = String(txt || '').toUpperCase().replace(/[’‘`]/g, "'").split('\n').map(l => line(l, check).replace(/[ \t]+/g, ' ').trim()).join('\n');
    return { text: t, check };
  }

  /* English template → same template with Hindi offer wording.
     Sizes for A5/A4 are the ones Ajay gave on 23 Dec 2026 for A4 landscape: offer 125 pt with 116 pt line spacing, name and MRP 32 pt,
     terms 9 pt, line 2.25 pt thick and 211 mm wide. They are kept here at A5 size (÷ √2); A4 is the A5 sign enlarged √2 on a landscape page. */
  const R2 = Math.SQRT2, OFFER = 125 / R2, NAME = 32 / R2, TERMS = 9 / R2;
  const f = k => ({ k: 'f', f: k }), l = v => ({ k: 'lit', v });
  const litsOf = el => el.t === 'line' ? (el.parts || []).filter(p => p.k === 'lit').map(p => p.v).join('|') : '';
  function offerParts(el, item) {
    const t = litsOf(el);
    if (el.sec === 'a') return [l('दूसरे पर')];   // "30% OFF / ON SECOND" → दूसरे पर / 30% की छूट, as in the artwork
    if (el.sec === 'b') return item.off2 === 'voff' ? [{ k: 'rs' }, f('voff'), l(' की छूट')] : [f('pct'), l('% की छूट')];
    if (/^BUY /.test(t)) return [l(cleanQty(item) === '1' ? 'खरीदें कोई ' : 'खरीदें कोई भी '), f('bx')];   // as in the artwork: कोई 1, कोई भी 2, कोई भी 3
    if (t === 'FREE') return [l('पाएं '), f('gy'), l(' मुफ्त')];
    if (t === ' OFF') return [l('पाएं '), { k: 'rs' }, f('voff'), l(' की छूट')];   // Buy X Get ₹ value off
    if (/% OFF/.test(t)) return [l('पाएं '), f('pct'), l('% की छूट')];
    return null;
  }
  const cleanQty = item => String((item && item.bx) || '').trim();
  function sel(el, item) {
    const parts = offerParts(el, item);
    if (parts) return Object.assign({}, el, { parts, bold: false, x: el.x - 4, w: el.w - 2 });   // clear of the divider
    if (el.t === 'name' && el.w === 115) return Object.assign({}, el, { x: el.x + 3, w: 98 });   // 12 per sheet: keep the name clear of the next price
    return el;
  }
  function a5(els, item) {
    const offer = els.some(el => offerParts(el, item)), terms = els.some(el => /MRP/.test(litsOf(el)) || el.tc);   // terms line on every sign with an offer
    const out = els.filter(el => !el.tc).map(el => {
      const parts = offerParts(el, item);
      if (parts) return Object.assign({}, el, { parts, bold: false, x: 28, w: 539, size: OFFER, baseline: /^BUY /.test(litsOf(el)) || el.sec === 'a' ? 118 : 200 });
      if (el.t === 'rule' && offer) return Object.assign({}, el, { x1: 86, x2: 509, y1: 233, y2: 233, th: 2.25 / R2 });
      if (el.t === 'name' && el.size === 25) return Object.assign({}, el, { size: NAME }, offer ? { baseline: 261 } : {});
      if (/MRP/.test(litsOf(el))) return Object.assign({}, el, { size: NAME, parts: el.parts.map(p => p.k === 'lit' ? l('MRP ') : p) }, offer ? { baseline: 286 } : { baseline: 299 });
      return el;
    });
    if (terms) out.push({ t: 'line', x: 382, w: 200, align: 'right', baseline: 353, size: TERMS, parts: [l('*नियम एवं शर्तें लागू')] });
    return out;
  }
  function template(tpl, item) {
    if (tpl.slots) return Object.assign({}, tpl, { slots: tpl.slots.map(a => a.map(el => sel(el, item))) });
    const els = a5(VMM.given(tpl.elements, item), item);
    return tpl.type === 'A4' ? Object.assign({}, tpl, { elements: els.map(VMM.grow), page: { w: 842, h: 595 } }) : Object.assign({}, tpl, { elements: els, page: { w: 595, h: 420 } });
  }

  g.VMMHindi = { load, loadFont, findKokila, translate, template, hasHindi: s => DEV.test(s) };
})(window);
