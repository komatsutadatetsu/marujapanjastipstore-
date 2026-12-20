/* ================= EDIT HERE ================= */
const SHOP_NAME = "Maru's Jastip Store";
const WHATSAPP = ""; // contoh: "628123456789" (tanpa + atau spasi). Kosongkan untuk sembunyikan tombol.

// ---- KURS (yen rate) ----
// The prices in the list below were made with OLD_RATE. The site shows them recalculated to RATE.
// When the yen moves, change ONLY the RATE number. Prices are rounded to the nearest Rp 1.000.
const OLD_RATE = 108;
const RATE = 118;

// Ikon untuk kategori (opsional). Kategori tanpa ikon pakai 🛍️
const ICONS = { makeup:"💄", food:"🍜", noodle:"🍜", accessories:"🎀", home:"🏠", toys:"🧸", chocolate:"🍫", skincare:"🧴", snack:"🍬", beauty:"💄" };

// Satu produk = satu baris:
// Nama | Harga | #kategori #subkategori #rekomendasi | foto1.jpg, foto2.jpg | Deskripsi
// - Hashtag pertama = kategori utama (otomatis masuk bagian itu)
// - Hashtag berikutnya = sub-kategori (contoh: #food #chinese)
// - #rekomendasi = tampil di bagian atas "Rekomendasi"
// - Foto: nama file (yang kamu upload) atau link. Pisahkan dengan koma. Boleh dikosongkan.
const DATA = `
Mint Chocolate Ice Cream KitKat | 45000 | #chocolate #kitkat | kk-mint | Nestle KitKat Japan, chocolate mint ice cream flavor (Baskin-Robbins collab, limited edition).
Strawberry KitKat | 40000 | #chocolate #kitkat | kk-strawberry | Nestle KitKat Japan, strawberry flavor, 10 pcs.
Banana KitKat | 45000 | #chocolate #kitkat | kk-banana | Nestle KitKat Japan, banana flavor, 9 pcs.
Matcha KitKat | 40000 | #chocolate #kitkat | kk-matcha | Nestle KitKat Japan, rich matcha flavor, 9 pcs.
Strawberry Chocolat KitKat | 45000 | #chocolate #kitkat | kk-strawberry-choc | Nestle KitKat Japan, strawberry chocolate flavor, 9 pcs.
Malatang Noodle Spicy | 30000 | #noodle #malatang | noodle-malatang | Malatang vermicelli noodle soup cup from Japan, spicy. Made with non-fried sweet potato noodles.
Sylvanian Dreamy Moon Set | 550000 | #toys #sylvanian | sylv-moon | Sylvanian Families by Epoch, moonlight parade set from Japan. Ages 3+.
Mini Baby Pup Sylvanian | 120000 | #toys #sylvanian | sylv-pup | Sylvanian Families baby pup in a cradle house, from Japan. Ages 3+.
Sylvanian Sea Set | 480000 | #toys #sylvanian | sylv-sea | Sylvanian Families amusement ride set with a boat and a dolphin, from Japan. Ages 3+.
KitKat Cheesecake Spiderman | 55000 | #chocolate #kitkat | kk-spiderman | Nestle KitKat Japan, NY cheesecake flavor, Spider-Man edition, 9 pcs.
Cinnamoroll Hair Clip | 55000 | #accessories #hairclip | clip-cinnamoroll | Sanrio Cinnamoroll snap hair clips, set of 2.
Hello Kitty Hair Clip | 55000 | #accessories #hairclip | clip-hellokitty | Sanrio Hello Kitty snap hair clips, set of 2.
KitKat Sakura Sake 14 pcs | 220000 | #chocolate #kitkat | kk-sakura-sake | Nestle KitKat Japan, sakura Japanese sake flavor, 14 pcs. Contains a small amount of alcohol (box says 0.09%); not for children or anyone sensitive to alcohol.
La Squish Chocolate Pudding | 270000 | #toys #squishy | lasquish-choc | ZURU La Squish scented squishy toy, chocolate pudding. Ages 6+.
Sylvanian Whipple Kit Choco Mint | 250000 | #toys #sylvanian | sylv-whipple | Sylvanian Families by Epoch, Whipple keychain kit (choco mint) with a baby bunny. Not edible. Ages 8+.
&honey Deep Moist Hair Oil 3.0 | 170000 | #beauty #haircare | honey-hairoil | &honey hair oil, Deep Moist Step 3.0, with argan oil and honey. From Japan.
Chiikawa Gummy Candy | 25000 | #snack #candy | chiikawa-gummy | Bandai Namco Chiikawa Tsuri Gummy, grape and soda flavors. One of 10 tray designs, picked at random.
Tohato Fruit Sand Butter & Raisin | 40000 | #snack #cookie | tohato-fruitsand | Tohato Harvest cream sandwich cookies with butter and raisin, 8 pcs individually wrapped.
Melano CC Vitamin C Face Mask 28 pcs | 110000 | #beauty #skincare | melano-cc-mask | Rohto Melano CC vitamin C face mask sheets, 28 pcs. From Japan.
Sylvanian Boat Set | 550000 | #toys #sylvanian | sylv-boat | Sylvanian Families by Epoch, Seal Captain boat set from Japan. Ages 3+.
Chiikawa Usagi Acrylic Keychain | 30000 | #accessories #keychain | chiikawa-usagi-key | Chiikawa Usagi acrylic keychain with ball chain, from Japan.
Metallic Slime 12 pcs | !60000 | #toys #slime | slime-metallic | GunyuGunyu Gel metallic soft slime, set of 12 (55 g each). Sparkling, soft type. Ages 6+, not food.
Hello Kitty Chocolate | 28000 | #chocolate #sanrio | hk-charapaki | Bandai Namco Sanrio Characters chocolate with a snap-out character design. One of 8 designs, picked at random.
Sylvanian Raspberry Forest House | 600000 | #toys #sylvanian | sylv-house-1, sylv-house-2 | Sylvanian Families by Epoch, house set with a baby chocolate rabbit and a bed with slide. Ages 3+.
Sylvanian Whipple Kit Strawberry | 250000 | #toys #sylvanian | sylv-whipple-straw | Sylvanian Families by Epoch, Whipple keychain kit (strawberry) with a baby chocolate rabbit. Not edible. Ages 8+.
White Cream Body CC Cream 240 g | 145000 | #beauty #skincare | cosparade-whitecream | Cosparade white cream (body CC cream), grapefruit scent, with 3 types of hyaluronic acid. 240 g, from Japan.
Kinchan Nabeyaki Kitsune Udon | 20000 | #noodle #udon | kinchan-udon | Kinchan pot-style kitsune udon, fresh-type noodles, simmer 3 minutes. Works on gas and IH (200V) stoves.
Chiikawa Socks (Plain) | 45000 | #accessories #socks | chiikawa-socks-plain | Chiikawa ankle socks, size 21-23 cm. 3 designs (blue, yellow, pink). Price is per pair.
Chiikawa Socks (Striped) | 45000 | #accessories #socks | chiikawa-socks-striped | Chiikawa striped ankle socks, size 21-23 cm. 4 designs (blue, yellow, pink, purple). Price is per pair.
Cinnamoroll Mini Mirror & Comb | 125000 | #accessories #mirror | mirror-cinnamoroll | Sanrio Cinnamoroll mini mirror with a built-in comb.
My Melody Mini Mirror & Comb | 125000 | #accessories #mirror | mirror-mymelody | Sanrio My Melody mini mirror with a built-in comb.
Kuromi Mini Mirror & Comb | 125000 | #accessories #mirror | mirror-kuromi | Sanrio Kuromi mini mirror with a built-in comb.
Fino Premium Touch Hair Mask | !65000 | #beauty #haircare | fino-hairmask | Shiseido Fino Premium Touch hair mask. From Japan.
Monchhichi Mini Figure | !20000 | #toys #monchhichi | monchhichi-mini | Sekiguchi Monchhichi mini figure in a sealed bag. From Japan.
Quality 1st Super Retinol 100 Mask | !99000 | #beauty #skincare | q1st-retinol-mask | Quality 1st Derma Laser Super Retinol 100 face mask sheets for night use, 7 sheets. From Japan.
LuLuLun Precious Clear Mask 7 sheets | ¥550 | #beauty #skincare | lululun-clear | LuLuLun Precious face mask sheets, Clear type, 7 sheets. From Japan.
LuLuLun Precious Balance Mask 7 sheets | ¥550 | #beauty #skincare | lululun-balance | LuLuLun Precious face mask sheets, Balance type, 7 sheets. From Japan.
Hello Kitty Mini Mirror & Comb | 125000 | #accessories #mirror | mirror-hellokitty | Sanrio Hello Kitty mini mirror with a built-in comb.
Coou Highlighter 01 Light Gold | !20000 | #beauty #makeup | coou-highlighter | Coou highlighter in 01 Light Gold, 4 g. From Japan.
UR GLAM Film Mascara 02 Brown | !20000 | #beauty #makeup | urglam-mascara | Daiso UR GLAM film-type mascara in brown, 3.5 g. Removes with warm water.
Sylvanian Hamburger Wagon Set | !900000 | #toys #sylvanian | sylv-burger | Sylvanian Families by Epoch, freshly made hamburger wagon with a delivery scooter and lots of food pieces. From Japan.
Squishy Crunchy Ball (Rainbow) | !65000 | #toys #squishy | crispy-ball-rainbow | Crispy Balls (Large): crunchy outside, squishy inside. Comes in a capsule, pastel rainbow colors.
Dolly Angel Shadow Palette 36 Colors | !88000 | #beauty #makeup | dollyangel-palette | Dolly Angel Pro Collection eyeshadow palette with 36 colors.
Quality 1st Tea Tree 100 Mask | !99000 | #beauty #skincare | q1st-teatree-mask | Quality 1st Derma Laser Tea Tree 100 face mask sheets, 7 sheets. From Japan.
Quality 1st Glutathione 100 Mask | !99000 | #beauty #skincare | q1st-glutathione-mask | Quality 1st Derma Laser Super Glutathione 100 face mask sheets, 7 sheets. From Japan.
Nobel VC-3000 Throat Candy | !36000 | #snack #candy | nobel-vc3000 | Nobel VC-3000 lemon throat candy, sugar-free, 3000 mg vitamin C per bag, with 12 herbs. From Japan.
Nescafe KitKat Latte 4 pcs | !55000 | #snack #drink | nescafe-kitkat-latte | Nescafe KitKat Latte, the sweet "Otona no amasa" type, 4 pcs. From Japan.
Quality 1st Super Ceramide 100 Mask | !99000 | #beauty #skincare | q1st-ceramide-mask | Quality 1st Derma Laser Super Ceramide 100 face mask sheets for moisture care, 7 sheets. From Japan.
Quality 1st Super VC 100 Mask (Limited) | !110000 | #beauty #skincare | q1st-vc100-mask | Quality 1st Derma Laser Super VC 100 limited edition: 4 types of vitamin C plus tea tree, cooling pore care, 7 sheets. From Japan.
Quality 1st Super PDRN + CICA Mask | !110000 | #beauty #skincare | q1st-pdrn-cica-mask | Quality 1st Derma Laser Super PDRN + CICA limited edition face mask sheets, 7 sheets. From Japan.
SANA Nameraka Honpo Eye Cream | !130000 | #beauty #skincare | sana-eyecream | SANA Nameraka Honpo soy milk isoflavone eye cream, 4-in-1: covers dark circles and dullness (makeup effect), dryness care, rough-skin prevention, massage care. From Japan.
Hatomugi Vitamin C Mask 33 sheets | !88000 | #beauty #skincare | hatomugi-mask | Cosparade Hatomugi (job's tears) face mask with a vitamin C derivative, hyaluronic acid, ceramide and niacinamide. 33 sheets. From Japan.
Teatree Moisture Essence Mask 31 sheets | !88000 | #beauty #skincare | teatree-moisture-mask | Teatree moisture essence mask, all-in-one sheet for about one month of daily use, 31 sheets. Made in Japan.
Hello Kitty Sakura Face Mask 7 x 5 | !130000 | #beauty #skincare | hk-sakura-mask | Hello Kitty sakura essence face pack, 5 bags of 7 sheets (35 sheets). From Japan.
Chiikawa Tirol Choco Box | !120000 | #chocolate #chiikawa | chiikawa-tirol | Chiikawa Tirol Choco gift box with the Usagi design. From Japan.
Quality 1st Super VC100 White Mask | !110000 | #beauty #skincare | q1st-vc100white-mask | Quality 1st Derma Laser Super VC100 White face mask sheets, 7 sheets. From Japan.
Quality 1st Azelaic Acid 100 Mask (Limited) | !110000 | #beauty #skincare | q1st-azelaic-mask | Quality 1st Derma Laser Super Azelaic Acid 100 face mask sheets, Don Quijote limited edition (BeMe by Derma Laser), 5 sheets. From Japan.
Lotte Pie no Mi Chocolate Pie | !33000 | #snack #cookie | lotte-pienomi | Lotte Pie no Mi crispy chocolate pie bites, individually wrapped. From Japan.
Chiikawa Charapaki Chocolate | !25000 | #chocolate #chiikawa | chiikawa-charapaki | Bandai Namco Chiikawa chocolate with a snap-out character design. One of 8 designs, picked at random.
Chiikawa Yogurt Gummy (Fujiya) | !25000 | #snack #candy | chiikawa-yogurt-gummy | Fujiya Chiikawa gummy, yogurt flavor, with 1 moving sticker. Gummy shape and sticker are random.
Sylvanian Penguin Family | !460000 | #toys #sylvanian | sylv-penguin | Sylvanian Families by Epoch, penguin family set with an ice cream cart and parasol. Ages 3+.
Sylvanian Momonga Siblings Sky Walk Set | !360000 | #toys #sylvanian | sylv-momonga | Sylvanian Families by Epoch, flying squirrel (momonga) siblings with balloons and a glider. Ages 3+.
Golden Baked Treat Cookies Tin (GPR) | !20000 | #snack #cookie | gpr-cookie-tin | GPR Golden Baked Treat Cookies in a round tin with a squirrel and crystal design.
Monchhichi Figure Keychain | !110000 | #accessories #keychain | monchhichi-keychain | Monchhichi figure mascot keychain. From Japan.
Sylvanian Rabbit Twins & Stroller Set | !215000 | #toys #sylvanian | sylv-twins-stroller | Sylvanian Families by Epoch, chocolate rabbit twin babies with a stroller. Ages 3+.
Morinaga Koeda Mont Blanc Tart | !36000 | #chocolate #koeda | koeda-montblanc | Morinaga Koeda chocolate sticks, Mont Blanc tart flavor (limited edition), 4 sticks x 11 bags. From Japan.
Sylvanian Strawberry Cake Dress Set | !425000 | #toys #sylvanian | sylv-cake-dress | Sylvanian Families by Epoch, Happy Birthday Flare strawberry cake dress with a chocolate rabbit (40th anniversary box). Ages 3+.
Mini Baby Car Sylvanian | !131000 | #toys #sylvanian | sylv-baby-car | Sylvanian Families by Epoch, baby squirrel in a little blue car, in a clear baby house case. Ages 3+.
Stanley Quencher ProTour Tumbler 40 oz | !1300000 | #home #tumbler | stanley-quencher | Stanley Quencher ProTour Flip Straw tumbler, 40 oz (1.18 L), light gray.
Sylvanian Fairy Forest Baby Set | !365000 | #toys #sylvanian | sylv-fairy-babies | Sylvanian Families by Epoch, fairy forest mysterious baby set (purple) with 3 babies and crystal accessories. Ages 3+.
Hello Kitty Bangs Clip (Red) | !65000 | #accessories #hairclip | bangsclip-hk-red | Sanrio Hello Kitty mini bangs clips, set of 2, can be worn on the left or right. Handy for makeup, washing your face and desk work.
My Melody Bangs Clip | !65000 | #accessories #hairclip | bangsclip-mymelody | Sanrio My Melody mini bangs clips, set of 2, can be worn on the left or right. Handy for makeup, washing your face and desk work.
Hello Kitty Bangs Clip (Pink) | !65000 | #accessories #hairclip | bangsclip-hk-pink | Sanrio Hello Kitty mini bangs clips in pink, set of 2, can be worn on the left or right. Handy for makeup, washing your face and desk work.
Cinnamoroll Bangs Clip | !65000 | #accessories #hairclip | bangsclip-cinnamoroll | Sanrio Cinnamoroll mini bangs clips, set of 2, can be worn on the left or right. Handy for makeup, washing your face and desk work.
Strawberry Cream Squishy | !130000 | #toys #squishy | strawberry-cream-squishy | Soft strawberry and cream squishy toy in a zip bag. Not food. Ages 12+.
Ultra Monster Soft Vinyl Figure | !15000 | #toys #monster | monster-1, monster-2 | Bandai Ultra Monster series soft vinyl figure. Slide 2 shows the basket: more designs to choose from, tell me which one you want.
&honey Melty Moist Rich Oil 3.0 | !186000 | #beauty #haircare | honey-rich | &honey Melty Moist Rich Oil, Step 3.0, hair oil with argan oil and honey. From Japan.
&honey Melty Moist Repair Oil 3.0 | !186000 | #beauty #haircare | honey-repair | &honey Melty Moist Repair Oil, Step 3.0, hair oil with argan oil and honey. From Japan.
&honey Melty Lock Hair Oil 3.0 | !186000 | #beauty #haircare | honey-lock | &honey Melty Lock Hair Oil, Step 3.0, long-lasting moisture lock hair oil with argan oil and honey. From Japan.
Stanley Quencher Tumbler (Green) | !830000 | #home #tumbler | stanley-green | Stanley Quencher tumbler with handle, straw and flip lid, Green color.
Stanley Quencher Tumbler (Peach) | !830000 | #home #tumbler | stanley-peach | Stanley Quencher tumbler with handle, straw and flip lid, Peach color.
Stanley Quencher Tumbler (Orange) | !830000 | #home #tumbler | stanley-orange | Stanley Quencher tumbler with handle, straw and flip lid, Orange color.
Stanley Quencher Tumbler (Caramel) | !830000 | #home #tumbler | stanley-caramel | Stanley Quencher tumbler with handle, straw and flip lid, Caramel color.
Fluffy Fruit Tart Squishy | !130000 | #toys #squishy | squishy-tart | Soft and slow-rising fruit tart squishy toy in a zip bag. Not food.
Orange Cream Squishy | !130000 | #toys #squishy | squishy-orange | Soft orange and cream squishy toy in a zip bag. Not food.
Chiikawa Garlic Butter Bagel Chips | !49000 | #snack #chiikawa | chiikawa-bagel | Chiikawa x Delight Project garlic butter bagel chips, 60 g. Each pack comes with a random sticker. Imported snack.
Sylvanian Families Monster Trio (C-78) | !355000 | #toys #sylvanian | syl-monster-trio | Sylvanian Families Nigiyaka Monster Trio: three babies in fluffy monster costumes (pink fluffy, purple one-eyed, blue octopus). Ages 3+.
Sylvanian Families Baby Train Set (S-65) | !310000 | #toys #sylvanian | syl-baby-train | Sylvanian Families baby train set with station, track and crossing, plus a bear baby. Ages 3+.
Sylvanian Families Baby Friends Set - Water Play (S-75) | !350000 | #toys #sylvanian | syl-water-play | Sylvanian Families Nakayoshi baby set, water play: three babies, dolphin float, goggles and water guns. Ages 3+.
Sylvanian Families Chocolate Rabbit Baby & Bed Set (DF-13) | !160000 | #toys #sylvanian | syl-bed | Sylvanian Families chocolate rabbit baby with baby bed furniture set. Ages 3+.
Sylvanian Families Baby Toy Set - White Rabbit & Panda (DF-20) | !415000 | #toys #sylvanian | syl-toys | Sylvanian Families Omocha Ippai set with a white rabbit baby and panda baby, rocking horse, toy box, blocks, play kitchen and more. Ages 3+.
Sylvanian Families Flower Care Set - Floral Rabbit Siblings (DF-25) | !395000 | #toys #sylvanian | syl-flower | Sylvanian Families Ohana Osewa set with floral rabbit siblings in gingham outfits, watering can, tulips and garden tools. Ages 3+.
Carote CatchHandle Tumbler (Yellow) | !340000 | #home #tumbler | carote-yellow | Carote insulated tumbler with catch handle and flip straw lid, yellow. Keeps drinks cold. Not Stanley.
GunyuGunyu Gel Slime Clear 12 pcs | !60000 | #toys #slime | gunyu-clear | GunyuGunyu Gel clear slime, set of 12 (55 g each). Transparent, normal type, 12 colors. Ages 6+, not food.
GunyuGunyu Gel Slime Matte Hard 12 pcs | !60000 | #toys #slime | gunyu-matte | GunyuGunyu Gel matte slime, set of 12 (55 g each). Smoky pastel colors, firm type. Ages 6+, not food.
Play House Hamburger Set | !70000 | #toys #pretendplay | toy-burger-set | Pretend-play fast food set on a tray: burger, fries, pop chicken, heart waffles, drinks and cutlery. Ages 3+.
Play House Dessert Set | !70000 | #toys #pretendplay | toy-dessert-set | Pretend-play dessert set on a tray: roll cake, cake slice, 4 cupcakes and 2 teacups with saucers and spoons. Ages 3+.
Doll House Kitchen | !70000 | #toys #miniature | toy-dollhouse-kitchen | Mini house kitchen set: counter with stove and sink, round table, 2 chairs, pizzas, pots and glasses. Small but realistic. Ages 3+.
Miniature Set Bedroom | !70000 | #toys #miniature | toy-mini-bedroom | Miniature bedroom set: bed, dressing table with mirror, stool, nightstand, lamp and bag. Ages 6+.
Miniature Set Kitchen | !70000 | #toys #miniature | toy-mini-kitchen | Miniature kitchen set: cupboard, sink, stove with oven, pots, pan, kettle and cutting board. Ages 6+.
Miniature Flower Store | !70000 | #toys #miniature | toy-mini-flowerstore | Miniature flower shop set: counter with register and scale, flower stand with vases, bouquets, watering can and sign. Ages 6+.
Cooking Set Pink | !70000 | #toys #pretendplay | toy-cooking-pink | Pink pretend-play kitchen with stove, oven, pots, utensils and play food. Ages 3+.
`;

// Foto yang sudah ditanam di halaman (nama -> gambar). Boleh juga pakai nama file biasa.
const PHOTOS = {...(window.EXTRA_PHOTOS||{}), "kk-mint": "images/kk-mint.webp", "kk-strawberry": "images/kk-strawberry.webp", "kk-banana": "images/kk-banana.webp", "kk-matcha": "images/kk-matcha.webp", "kk-strawberry-choc": "images/kk-strawberry-choc.webp", "noodle-malatang": "images/noodle-malatang.webp", "sylv-moon": "images/sylv-moon.webp", "sylv-pup": "images/sylv-pup.webp", "sylv-sea": "images/sylv-sea.webp", "kk-spiderman": "images/kk-spiderman.webp", "clip-cinnamoroll": "images/clip-cinnamoroll.webp", "clip-hellokitty": "images/clip-hellokitty.webp", "kk-sakura-sake": "images/kk-sakura-sake.webp", "lasquish-choc": "images/lasquish-choc.webp", "sylv-whipple": "images/sylv-whipple.webp", "chiikawa-gummy": "images/chiikawa-gummy.webp", "tohato-fruitsand": "images/tohato-fruitsand.webp", "honey-hairoil": "images/honey-hairoil.webp", "melano-cc-mask": "images/melano-cc-mask.webp", "sylv-boat": "images/sylv-boat.webp", "chiikawa-usagi-key": "images/chiikawa-usagi-key.webp", "slime-metallic": "images/slime-metallic.webp", "hk-charapaki": "images/hk-charapaki.webp", "sylv-house-1": "images/sylv-house-1.webp", "sylv-house-2": "images/sylv-house-2.webp", "sylv-whipple-straw": "images/sylv-whipple-straw.webp", "cosparade-whitecream": "images/cosparade-whitecream.webp", "kinchan-udon": "images/kinchan-udon.webp", "chiikawa-socks-plain": "images/chiikawa-socks-plain.webp", "chiikawa-socks-striped": "images/chiikawa-socks-striped.webp", "mirror-cinnamoroll": "images/mirror-cinnamoroll.webp", "mirror-mymelody": "images/mirror-mymelody.webp", "mirror-kuromi": "images/mirror-kuromi.webp", "fino-hairmask": "images/fino-hairmask.webp", "monchhichi-mini": "images/monchhichi-mini.webp", "q1st-retinol-mask": "images/q1st-retinol-mask.webp", "lululun-clear": "images/lululun-clear.webp", "lululun-balance": "images/lululun-balance.webp", "mirror-hellokitty": "images/mirror-hellokitty.webp", "coou-highlighter": "images/coou-highlighter.webp", "urglam-mascara": "images/urglam-mascara.webp", "sylv-burger": "images/sylv-burger.webp", "crispy-ball-rainbow": "images/crispy-ball-rainbow.webp", "dollyangel-palette": "images/dollyangel-palette.webp", "q1st-teatree-mask": "images/q1st-teatree-mask.webp", "q1st-glutathione-mask": "images/q1st-glutathione-mask.webp", "nobel-vc3000": "images/nobel-vc3000.webp", "nescafe-kitkat-latte": "images/nescafe-kitkat-latte.webp", "q1st-ceramide-mask": "images/q1st-ceramide-mask.webp", "q1st-vc100-mask": "images/q1st-vc100-mask.webp", "q1st-pdrn-cica-mask": "images/q1st-pdrn-cica-mask.webp", "sana-eyecream": "images/sana-eyecream.webp", "hatomugi-mask": "images/hatomugi-mask.webp", "teatree-moisture-mask": "images/teatree-moisture-mask.webp", "hk-sakura-mask": "images/hk-sakura-mask.webp", "chiikawa-tirol": "images/chiikawa-tirol.webp", "q1st-vc100white-mask": "images/q1st-vc100white-mask.webp", "q1st-azelaic-mask": "images/q1st-azelaic-mask.webp", "lotte-pienomi": "images/lotte-pienomi.webp", "chiikawa-charapaki": "images/chiikawa-charapaki.webp", "chiikawa-yogurt-gummy": "images/chiikawa-yogurt-gummy.webp", "sylv-penguin": "images/sylv-penguin.webp", "sylv-momonga": "images/sylv-momonga.webp", "gpr-cookie-tin": "images/gpr-cookie-tin.webp", "monchhichi-keychain": "images/monchhichi-keychain.webp", "sylv-twins-stroller": "images/sylv-twins-stroller.webp", "koeda-montblanc": "images/koeda-montblanc.webp", "sylv-cake-dress": "images/sylv-cake-dress.webp", "sylv-baby-car": "images/sylv-baby-car.webp", "stanley-quencher": "images/stanley-quencher.webp", "sylv-fairy-babies": "images/sylv-fairy-babies.webp", "bangsclip-hk-red": "images/bangsclip-hk-red.webp", "bangsclip-mymelody": "images/bangsclip-mymelody.webp", "bangsclip-hk-pink": "images/bangsclip-hk-pink.webp", "bangsclip-cinnamoroll": "images/bangsclip-cinnamoroll.webp", "strawberry-cream-squishy": "images/strawberry-cream-squishy.webp", "monster-1": "images/monster-1.webp", "monster-2": "images/monster-2.webp", "honey-rich": "images/honey-rich.webp", "honey-repair": "images/honey-repair.webp", "honey-lock": "images/honey-lock.webp", "stanley-green": "images/stanley-green.webp", "stanley-peach": "images/stanley-peach.webp", "stanley-orange": "images/stanley-orange.webp", "stanley-caramel": "images/stanley-caramel.webp", "squishy-tart": "images/squishy-tart.webp", "squishy-orange": "images/squishy-orange.webp", "chiikawa-bagel": "images/chiikawa-bagel.webp", "syl-monster-trio": "images/syl-monster-trio.webp", "syl-baby-train": "images/syl-baby-train.webp", "syl-water-play": "images/syl-water-play.webp", "syl-bed": "images/syl-bed.webp", "syl-toys": "images/syl-toys.webp", "syl-flower": "images/syl-flower.webp", "carote-yellow": "images/carote-yellow.webp"};
/* ============================================= */

const rp = n => "Rp " + Number(n).toLocaleString("id-ID");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const label = t => t.replace(/[-_]/g, " ").replace(/^./, c => c.toUpperCase());
const BG = ["#fdecea","#e8f4fd","#fff6e0","#eaf7ec","#f3eafd"];

// Price in the list: 40000 = old price (recalculated by RATE / OLD_RATE), !65000 = final price, ¥550 = yen price x RATE
function calc(raw) {
  raw = String(raw).trim();
  const n = parseInt(raw.replace(/\D/g, "")) || 0;
  if (raw.startsWith("!")) return n;
  if (raw.startsWith("¥")) return Math.round(n * RATE / 1000) * 1000;
  return Math.round(n * RATE / OLD_RATE / 1000) * 1000;
}
const P = DATA.split("\n").map(l => l.trim()).filter(l => l && !l.startsWith("//")).map((l, i) => {
  const [name, price, tags, photos, desc] = l.split("|").map(s => (s || "").trim());
  const tg = ((tags || "").toLowerCase().match(/#[^\s#]+/g) || []).map(t => t.slice(1));
  const rest = tg.filter(t => t !== "rekomendasi");
  return { i, name, price: calc(price), rec: tg.includes("rekomendasi"),
    cat: rest[0] || "lainnya", subs: rest.slice(1), photos: (photos || "").split(",").map(s => s.trim()).filter(Boolean), desc };
});
const cats = [...new Set(P.map(p => p.cat))];
function spread(list) {
  const left = [...list], out = [];
  while (left.length) {
    const recent = out.slice(-2).map(p => p.cat);
    const ok = left.filter(p => !recent.includes(p.cat));
    const pool = ok.length ? ok : left;
    const count = {}; left.forEach(p => { count[p.cat] = (count[p.cat] || 0) + 1; });
    let r = Math.random() * pool.reduce((a, p) => a + count[p.cat], 0), pick = pool[pool.length - 1];
    for (const p of pool) { r -= count[p.cat]; if (r <= 0) { pick = p; break; } }
    out.push(pick); left.splice(left.indexOf(pick), 1);
  }
  return out;
}
const ORDER = spread(P); // new random order every time the page opens
let cat = "", sub = "", term = "";

const slide = ph => ph.startsWith("emoji:") ? ph.slice(6) : `<img src="${esc(PHOTOS[ph] || ph)}" alt="" width="800" height="800" decoding="sync">`;
const thumb = p => `<div class="pic">${p.photos.length ? slide(p.photos[0]).replace('decoding="sync"', 'decoding="async" loading="lazy"') : "🛍️"}</div>`;
const card = p => `<button class="card" data-i="${p.i}">${thumb(p)}<div class="name">${esc(p.name)}</div><div class="price">${rp(p.price)}</div></button>`;
const chip = (k, v, text, on) => `<button class="chip${on ? " on" : ""}" data-k="${k}" data-v="${esc(v)}">${esc(text)}</button>`;

function render() {
  document.getElementById("top").innerHTML = chip("cat", "", "Semua", !cat) + cats.map(c => chip("cat", c, label(c), cat === c)).join("");
  let h = "";
  if (term) {
    const words = term.toLowerCase().replace(/#/g, " ").split(/\s+/).filter(Boolean);
    const hits = P.filter(p => { const hay = (p.name + " " + p.cat + " " + p.subs.join(" ") + " " + (p.desc || "")).toLowerCase(); return words.every(w => hay.includes(w)); });
    h = hits.length ? `<section><h2>Hasil pencarian</h2><div class="grid">${hits.map(card).join("")}</div></section>` : `<div class="empty">Tidak ada produk untuk "${esc(term)}".</div>`;
  } else {
    if (cat) {
      const inCat = P.filter(p => p.cat === cat);
      const subs = [...new Set(inCat.flatMap(p => p.subs))];
      const shown = inCat.filter(p => !sub || p.subs.includes(sub));
      h += `<button class="back" data-k="cat" data-v="">&larr; Semua produk</button>`;
      h += `<section><h2>${ICONS[cat] || "🛍️"} ${esc(label(cat))}</h2>`;
      if (subs.length) h += `<div class="subs">${chip("sub", "", "Semua " + label(cat), !sub)}${subs.map(x => chip("sub", x, label(x), sub === x)).join("")}</div>`;
      h += `<div class="grid">${shown.map(card).join("")}</div></section>`;
      const groups = {};
      P.filter(p => !shown.includes(p)).forEach(p => (groups[p.cat] = groups[p.cat] || []).push(p));
      const lists = Object.values(groups), mixed = [];
      for (let i = 0; lists.some(l => i < l.length); i++) lists.forEach(l => { if (l[i]) mixed.push(l[i]); });
      if (mixed.length) h += `<section><h2>Produk lainnya</h2><div class="grid">${mixed.map(card).join("")}</div></section>`;
    } else {
      const recs = P.filter(p => p.rec);
      if (recs.length) h += `<section><h2>Rekomendasi</h2><div class="row">${recs.map(card).join("")}</div></section>`;
      h += `<section><h2>Semua produk</h2><div class="grid">${ORDER.map(card).join("")}</div></section>`;
    }
    h += `<section><h2>Cari berdasarkan kategori</h2><div class="tiles">${cats.map(c => `<button class="tile" data-k="cat" data-v="${esc(c)}"><span>${ICONS[c] || "🛍️"}</span><b>${esc(label(c))}</b></button>`).join("")}</div></section>`;
  }
  document.getElementById("main").innerHTML = h;
}

function go(c, sb, push) {
  if (sheet.classList.contains("on")) hideSheet();
  cat = c; sub = sb; term = ""; document.getElementById("q").value = "";
  render(); window.scrollTo({ top: 0 });
  if (push) { try { history.pushState({ c, sb }, ""); } catch (e) {} }
}
window.addEventListener("popstate", e => { const st = e.state || {}; if (sheet.classList.contains("on")) { hideSheet(); if ((st.c || "") === cat && (st.sb || "") === sub) return; } go(st.c || "", st.sb || "", false); });
document.addEventListener("click", e => {
  const k = e.target.closest("[data-k]");
  if (k) {
    if (k.dataset.k === "cat") go(k.dataset.v, "", true); else go(cat, k.dataset.v, true);
    return;
  }
  const c = e.target.closest(".card");
  if (c) openSheet(P[c.dataset.i]);
});
document.getElementById("q").addEventListener("input", e => { term = e.target.value.trim(); render(); });

const sheet = document.getElementById("sheet"), panel = document.getElementById("panel");
function openSheet(p) {
  const n = p.photos.length || 1;
  const slides = p.photos.length ? p.photos.map((ph, j) => `<div class="slide" style="background:${ph.startsWith('emoji:') ? BG[j % BG.length] : '#fff'}">${slide(ph)}</div>`).join("") : `<div class="slide" style="background:${BG[0]}">🛍️</div>`;
  const msg = encodeURIComponent("Halo, saya mau tanya jastip: " + p.name + " (" + rp(p.price) + ")");
  panel.innerHTML = `<div class="pl"><div class="carwrap"><div class="car" id="car">${slides}</div>${n > 1 ? `<div class="count" id="cnt">1/${n}</div><button class="arr l" id="pv" aria-label="Foto sebelumnya">&lsaquo;</button><button class="arr r" id="nx" aria-label="Foto berikutnya">&rsaquo;</button>` : ""}</div>` +
    (n > 1 ? `<div class="dots" id="dots">${"<i></i>".repeat(n)}</div>` : "") + `</div><div class="pr">` +
    `<h3>${esc(p.name)}</h3><div class="price">${rp(p.price)}</div><div class="tags">${[p.cat, ...p.subs].map(t => "#" + esc(t)).join(" ")}</div><p>${esc(p.desc || "")}</p>` +
    (WHATSAPP ? `<a class="btn wa" href="https://wa.me/${WHATSAPP}?text=${msg}" target="_blank" rel="noopener">Tanya / Pesan via WhatsApp</a>` : "") +
    `<button class="btn close" id="x">Tutup</button></div>`;
  const car = document.getElementById("car"), dots = document.querySelectorAll("#dots i"), cnt = document.getElementById("cnt");
  const mark = () => { const j = car.clientWidth ? Math.round(car.scrollLeft / car.clientWidth) : 0; dots.forEach((d, x) => d.classList.toggle("on", x === j)); if (cnt) cnt.textContent = (j + 1) + "/" + n; };
  car.addEventListener("scroll", mark); mark();
  const pv = document.getElementById("pv"), nx = document.getElementById("nx");
  if (pv) { pv.onclick = () => car.scrollBy({ left: -car.clientWidth, behavior: "smooth" }); nx.onclick = () => car.scrollBy({ left: car.clientWidth, behavior: "smooth" }); }
  const wasOpen = sheet.classList.contains("on");
  sheet.classList.add("on"); document.body.classList.add("lock"); document.getElementById("x").focus();
  if (!wasOpen) { try { history.pushState({ c: cat, sb: sub, sheet: 1 }, ""); } catch (e) {} }
}
function hideSheet() { sheet.classList.remove("on"); document.body.classList.remove("lock"); }
function closeSheet() { if (!sheet.classList.contains("on")) return; if (history.state && history.state.sheet) history.back(); else hideSheet(); }
sheet.addEventListener("click", e => { if (e.target === sheet || e.target.id === "x") closeSheet(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });

document.getElementById("shop").textContent = SHOP_NAME;
document.getElementById("shop").addEventListener("click", () => go("", "", true));
document.title = SHOP_NAME;
render();
