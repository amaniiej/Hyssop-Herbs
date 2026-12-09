-- ─────────────────────────────────────────────────────────────────────────
-- HYSSOP HERBS — CATALOG UPDATE
-- Run this ONCE in Supabase → SQL Editor → New query → paste → Run.
--
-- What it does:
--   1. Fills amharic_name, scientific_name and structured descriptions
--      for all 36 existing products (matching by name).
--   2. Inserts 12 new products (Garden Cress … Kebericho) + their
--      ETB/USD prices (ETB at 165 per USD, matching your current prices).
--
-- The 12 new products reference images like /images/Garden Cress.webp.
-- Drop those photos into the public/images folder (same name) and they
-- appear on the cards; until then the card falls back to the default image.
-- ─────────────────────────────────────────────────────────────────────────

-- ── 1. UPDATE EXISTING PRODUCTS ─────────────────────────────────────────

UPDATE hyssop_products SET amharic_name = 'የፓፓያ ቅጠል', scientific_name = 'Carica papaya',
  description = 'Sun-dried papaya leaves, a traditional wellness tea treasured across the tropics.
• Rich in antioxidants
• Traditionally used to support digestion
• Contains vitamins A and C
• Traditionally used to support platelet wellness
• Supports immune wellness' WHERE name = 'Papaya Leaf';

UPDATE hyssop_products SET amharic_name = 'ሞር', scientific_name = 'Commiphora myrrha',
  description = 'Myrrh is an aromatic resin used for thousands of years in Ethiopian and Middle Eastern traditions.
• Traditionally used for oral health
• Contains antioxidant compounds
• Used in traditional skin preparations
• Studied for antimicrobial activity
• Aromatic resin for traditional tonics' WHERE name = 'Mhyrr';

UPDATE hyssop_products SET amharic_name = 'ሽፈራው', scientific_name = 'Moringa oleifera',
  description = 'Moringa is one of the most nutrient-dense plants on Earth, cherished in Ethiopia as shiferaw.
• Rich in vitamins A and C
• High in antioxidants
• Supports nutritional wellness
• Provides plant-based protein
• Supports healthy digestion
• May help maintain healthy blood sugar' WHERE name = 'Moringa Leaf';

UPDATE hyssop_products SET
  description = 'An energising blend of traditional herbs crafted to restore drive and stamina.
• Traditionally used for vitality
• Adaptogenic-style daily support
• May support physical performance
• Traditionally used to lift low energy
• Supports overall wellness' WHERE name = 'Vitality Herbal Blend';

UPDATE hyssop_products SET
  description = 'A classic herbal combination traditionally used to nurture the body''s natural detox processes.
• Traditionally used for liver wellness
• Supports the body''s natural cleansing
• Rich in antioxidant compounds
• Traditionally used with digestion
• Supports daily renewal' WHERE name = 'Liver Cleanser Herbal Blend';

UPDATE hyssop_products SET
  description = 'A gentle fibre-and-herb blend traditionally used to keep the digestive tract moving.
• Supports digestive wellness
• Traditionally used for regularity
• Soothing traditional herbs
• Supports the body''s natural cleansing
• Comfortable, gentle formula' WHERE name = 'Colon Cleanser';

UPDATE hyssop_products SET
  description = 'A deeply restorative blend crafted specifically for women''s holistic wellness.
• Formulated to support natural cleansing
• Traditionally used for hormonal balance
• Supports inner vitality
• Gentle everyday herbs
• Traditionally used around the monthly cycle' WHERE name = 'Women''s Cleansing';

UPDATE hyssop_products SET amharic_name = 'እርድ', scientific_name = 'Curcuma longa',
  description = 'Golden turmeric root, one of the most celebrated spices in traditional medicine.
• Contains curcumin, a studied antioxidant
• Traditionally used for joint comfort
• Supports digestion
• Traditionally used for heart wellness
• Warms and supports the whole body' WHERE name = 'Turmeric';

UPDATE hyssop_products SET scientific_name = 'Ricinus communis',
  description = 'Cold-pressed castor oil, a household staple for hair, skin and traditional wellness.
• Traditionally used for hair and scalp
• Used in traditional skin preparations
• Soothing massage oil
• Traditionally used in castor-oil packs
• Cold-pressed and unrefined' WHERE name = 'Castor Oil Cold Pressed';

UPDATE hyssop_products SET scientific_name = 'Persea americana',
  description = 'Avocado leaves make a calming traditional tea, valued in Ethiopian households.
• Supports digestion
• Contains antioxidant compounds
• Traditionally used as a calming tea
• Traditionally used for kidney wellness
• Mild, gentle flavour' WHERE name = 'Avocado Leaf';

UPDATE hyssop_products SET
  description = 'A treasured Ethiopian herb traditionally prepared as a calming wellness tea.
• Traditional Ethiopian herbal preparation
• Traditionally used for relaxation
• Contains plant antioxidants
• Traditionally used for general wellness
• Prepared as a soothing tea' WHERE name = 'Shebe';

UPDATE hyssop_products SET amharic_name = 'የለሚን ቅጠል', scientific_name = 'Citrus limon',
  description = 'Lemon leaves make a bright, citrus-scented traditional tea.
• Supports digestion
• Contains antioxidant compounds
• Traditionally used for calm and sleep
• Rich, citrus aroma
• Gentle everyday tea' WHERE name = 'Lemon Leaf';

UPDATE hyssop_products SET
  description = 'A traditional blood-purifying blend rooted in Ethiopian herbal practice.
• Traditionally used to purify the blood
• Supports the body''s natural cleansing
• Rich in antioxidants
• Traditionally used for skin wellness
• Supports overall wellness' WHERE name = 'Blood Purifier Herbal Blend';

UPDATE hyssop_products SET amharic_name = 'ጉዋቫ', scientific_name = 'Psidium guajava',
  description = 'Guava leaves are a traditional tea used across Africa and Latin America.
• Traditionally used for digestive comfort
• Contains antioxidant compounds
• Traditionally used to support blood sugar
• Rich in plant compounds
• Gentle everyday tea' WHERE name = 'Guava Leaf';

UPDATE hyssop_products SET scientific_name = 'Phyllanthus niruri',
  description = 'Known as chanca piedra — stone breaker — in South American tradition.
• Traditionally used for kidney stone support
• Supports urinary tract wellness
• Traditionally used for liver wellness
• Contains antioxidant compounds
• Gentle traditional diuretic' WHERE name = 'Stone Breaker (Chanka Piedra)';

UPDATE hyssop_products SET scientific_name = 'Capsicum annuum',
  description = 'Fiery cayenne, prized for circulation and digestive warmth.
• Traditionally used to support circulation
• Contains capsaicin
• Supports digestion
• Traditionally used for metabolism
• Warms the whole body' WHERE name = 'Cayenne Pepper';

UPDATE hyssop_products SET
  description = 'A traditional herbal cleansing blend used across cultures for internal balance.
• Traditionally used for internal cleansing
• Contains bitter traditional herbs
• Supports digestive wellness
• Traditionally used in seasonal cleanses
• Best used with fibre and hydration' WHERE name = 'Parasite Cleansing';

UPDATE hyssop_products SET scientific_name = 'Vitex agnus-castus',
  description = 'Vitex berry, a classic European herb for women''s wellness.
• Traditionally used for hormonal balance
• Studied for PMS symptom support
• Traditionally used for cycle regularity
• Supports women''s wellness
• Gentle long-term traditional use' WHERE name = 'Chastberry (Vitex)';

UPDATE hyssop_products SET scientific_name = 'Althaea officinalis',
  description = 'Marshmallow root is rich in soothing mucilage, a gift for throat and gut.
• Soothes irritated throat
• Supports digestive comfort
• Traditionally used for cough
• Gentle and demulcent
• Soothes mucous membranes' WHERE name = 'Marshmallow';

UPDATE hyssop_products SET scientific_name = 'Artemisia afra',
  description = 'A fragrant Ethiopian wormwood, central to traditional medicine for generations.
• Traditionally used for colds and cough
• Traditionally used for fever
• Supports digestion
• Contains aromatic plant compounds
• Used in Ethiopian traditional preparations' WHERE name = 'Artemisia Abyssinica';

UPDATE hyssop_products SET
  description = 'A supportive herbal blend traditionally taken to nurture reproductive wellness.
• Traditionally used for reproductive wellness
• Supports hormonal balance
• Traditionally used while trying to conceive
• Nutritive traditional herbs
• Gentle everyday support' WHERE name = 'Fertility';

UPDATE hyssop_products SET
  description = 'A traditional Ethiopian herb long used in household wellness preparations.
• Traditional Ethiopian herbal preparation
• Traditionally used for digestive comfort
• Contains plant antioxidants
• Traditionally used for general wellness
• Prepared as a soothing tea' WHERE name = 'Lomishet';

UPDATE hyssop_products SET scientific_name = 'Prunus armeniaca',
  description = 'Apricot kernels are a traditional Ethiopian pantry staple, used in small amounts.
• Traditional Ethiopian preparation
• Source of plant-based fats
• Traditionally used for energy
• Used in small traditional amounts
• Bitter-sweet traditional flavour' WHERE name = 'Apricot Seed';

UPDATE hyssop_products SET
  description = 'A strengthening blend traditionally used to boost vitality and reproductive fire.
• Traditionally used for vitality and stamina
• Supports reproductive wellness
• Adaptogenic-style herbs
• Traditionally used for energy
• For both partners in tradition' WHERE name = 'Fertility Booster';

UPDATE hyssop_products SET scientific_name = 'Ulmus rubra',
  description = 'Slippery elm bark coats and soothes the throat and digestive tract.
• Soothes irritated throat
• Supports digestive comfort
• Rich in soothing mucilage
• Traditionally used for cough
• Gentle on the stomach' WHERE name = 'Slippery Elm';

UPDATE hyssop_products SET
  description = 'A urinary-tract tea blending traditional herbs for comfort and balance.
• Supports urinary tract wellness
• Traditionally used for mild diuretic action
• Contains soothing traditional herbs
• Traditionally used for bladder comfort
• Gentle everyday tea' WHERE name = 'UTI Herbal Tea';

UPDATE hyssop_products SET scientific_name = 'Achillea millefolium',
  description = 'Yarrow is a legendary healing herb used for centuries in folk medicine.
• Traditionally used for fevers
• Traditionally used for colds
• Supports digestion
• Contains antioxidant compounds
• Traditionally used for wound care' WHERE name = 'Yarrow Root';

UPDATE hyssop_products SET scientific_name = 'Annona muricata',
  description = 'Soursop leaves make a gentle tropical tea used for deep relaxation.
• Traditionally used for relaxation
• Rich in antioxidants
• Traditionally used for sleep support
• Supports immune wellness
• Gentle calming tea' WHERE name = 'Soursop Graviola Leaves';

UPDATE hyssop_products SET amharic_name = 'ሻሞሚል', scientific_name = 'Matricaria chamomilla',
  description = 'Chamomile is the world''s most beloved calming herb.
• Traditionally used for calm and sleep
• Supports digestion
• Traditionally used for stomach comfort
• Contains antioxidant compounds
• Gentle for everyday use' WHERE name = 'Chamomile Herbal Tea';

UPDATE hyssop_products SET scientific_name = 'Hemidesmus indicus',
  description = 'Indian sarsaparilla is a cooling, sweet-rooted herb from Ayurvedic tradition.
• Traditionally used as a blood purifier
• Cooling traditional herb
• Supports skin wellness
• Contains antioxidant compounds
• Traditionally used for urinary wellness' WHERE name = 'Indian Sarsaparilla';

UPDATE hyssop_products SET
  description = 'Pure sodium bicarbonate, a timeless household wellness essential.
• Soothing bath soaks
• Alkalising traditional use
• Everyday household essential
• Traditionally used for oral care
• Pure and food grade' WHERE name = 'Baking Soda';

UPDATE hyssop_products SET amharic_name = 'ዳንዴሊዮን', scientific_name = 'Taraxacum officinale',
  description = 'Dandelion root is a classic liver and digestive herb used across many traditions.
• Traditionally supports digestion
• Used for liver and digestive wellness
• Supports urinary health as a mild diuretic
• Contains antioxidants
• Leaves provide vitamins A, C and K' WHERE name = 'Dandelion Root';

UPDATE hyssop_products SET scientific_name = 'Crataegus species',
  description = 'Hawthorn leaf and flower is the great heart tonic of European herbalism.
• Traditionally used for heart wellness
• Studied for cardiovascular support
• Rich in antioxidants
• Traditionally used for circulation
• Gentle long-term tonic' WHERE name = 'Hawthorn Leaf and Flower';

UPDATE hyssop_products SET scientific_name = 'Lepidium meyenii',
  description = 'Maca is a high-altitude Peruvian root prized for energy and balance.
• Traditionally used for energy and stamina
• Traditionally used for vitality
• Supports hormonal balance
• Nutrient-dense traditional food
• Traditionally used for mood' WHERE name = 'Maca Powder';

UPDATE hyssop_products SET
  description = 'The classic Essiac combination — burdock, sheep sorrel, slippery elm and rhubarb.
• Traditional cleansing blend
• Supports the body''s natural detox
• Rich in antioxidants
• Traditionally used for immune wellness
• Time-honoured traditional formula' WHERE name = 'Essiac Blend';

-- ── 2. INSERT 12 NEW PRODUCTS ────────────────────────────────────────────
-- is_active = true so they show up in the shop immediately.

INSERT INTO hyssop_products (name, amharic_name, scientific_name, description, image_url, is_active) VALUES
('Garden Cress', 'ፌጦ', 'Lepidium sativum',
 'Garden cress is a fast-growing, peppery seed treasured in Ethiopian kitchens and traditional remedies.
• Rich in antioxidants
• Contains iron and other minerals
• Supports nutritional wellness
• Traditionally used for digestive support
• Provides plant-based nutrients', '/images/Garden Cress.webp', true),

('Rhubarb', 'መቅመቆ', 'Rheum species',
 'Rhubarb root has been used in both Chinese and Western herbal medicine for millennia.
• Traditionally used for digestive support
• Some rhubarb roots have laxative properties
• Contains antioxidant compounds
• Traditionally used for constipation
• Bitter traditional tonic', '/images/Rhubarb.webp', true),

('Fennel', 'እንስላል', 'Foeniculum vulgare',
 'Fennel seed is one of the world''s most trusted digestive spices, sweet and aromatic.
• Supports digestion
• Helps relieve bloating and gas
• Contains antioxidants
• Traditionally used for mild stomach discomfort
• Traditionally used to support breast milk production', '/images/Fennel.webp', true),

('Bitter Leaf', 'ግራዋ', 'Vernonia amygdalina',
 'Bitter leaf is a cornerstone of East and West African traditional medicine.
• Digestive wellness
• Antioxidant support
• Traditionally used for general wellness
• Contains plant compounds with anti-inflammatory activity
• Classic bitter tonic', '/images/Bitter Leaf.webp', true),

('Rue', 'ጤና አዳም', 'Ruta chalepensis',
 'Rue — tena adam — is a fragrant herb woven into Ethiopian culture, from the coffee ceremony to traditional remedies.
• Digestive support
• Traditionally used for stomach discomfort
• Used in Ethiopian traditional herbal preparations
• Aromatic medicinal herb
• Cherished in the coffee ceremony', '/images/Rue.webp', true),

('Damakese', 'ዳማከሴ', 'Ocimum lamiifolium',
 'Damakese is a native Ethiopian basil long relied on for everyday wellness.
• Traditionally used for fever
• Traditionally used for headache relief
• Contains antioxidant compounds
• Traditionally used for cold symptoms
• Used in Ethiopian traditional herbal preparations', '/images/Damakese.webp', true),

('Mullein', 'ቀጠጥና', 'Verbascum thapsus',
 'Mullein is the great respiratory herb of European and American folk medicine.
• Respiratory wellness
• Soothes irritated throat
• Traditionally used for cough support
• Traditionally used to loosen mucus
• Contains anti-inflammatory compounds', '/images/Mullein.webp', true),

('Mint', 'ናና', 'Mentha species',
 'Mint — nana — is a refreshing herb loved across Ethiopia and the world.
• Supports digestion
• Traditionally used for bloating and gas
• Provides antioxidant compounds
• Refreshing herbal tea
• Traditionally used to soothe the stomach', '/images/Mint.webp', true),

('Beso Bila', 'በሶ ብላ', 'Ocimum basilicum',
 'Besobela — Ethiopian sacred basil — perfumes the coffee ceremony and traditional remedies alike.
• Traditionally used for digestion
• Antioxidant support
• Traditionally used for relaxation
• Traditionally used for respiratory wellness
• Beloved aromatic herb', '/images/Beso Bila.webp', true),

('Thyme', 'ጦሲኝ', 'Thymus vulgaris',
 'Thyme is a powerful Mediterranean herb with a long medicinal history.
• Traditionally used for cough and respiratory wellness
• Supports digestion
• Contains antioxidants
• Antimicrobial activity in laboratory studies
• Traditionally used to soothe sore throats', '/images/Thyme.webp', true),

('Cleavers Herb', 'አሽክት', 'Galium aparine',
 'Cleavers is a gentle spring herb traditionally used to move lymph and water.
• Lymphatic system support
• Urinary tract support
• Mild diuretic action
• Traditional skin and wellness preparations
• Digestive wellness', '/images/Cleavers.webp', true),

('Kebericho', 'ቀበርቾ', 'Echinops kebericho',
 'Kebericho — Ethiopian globe thistle — is one of the most prized roots of Ethiopian traditional medicine.
• Used in Ethiopian traditional herbal preparations
• Traditionally used for general wellness
• Traditional fumigation and incense herb
• Prized aromatic root
• Sustainably harvested', '/images/Kebericho.webp', true);

-- ── 3. PRICES FOR THE NEW PRODUCTS (ETB at 165 per USD, matching your list) ──

INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'ETB', 1815 FROM hyssop_products p WHERE p.name = 'Garden Cress'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'ETB');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'ETB', 1980 FROM hyssop_products p WHERE p.name = 'Rhubarb'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'ETB');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'ETB', 1650 FROM hyssop_products p WHERE p.name = 'Fennel'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'ETB');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'ETB', 1815 FROM hyssop_products p WHERE p.name = 'Bitter Leaf'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'ETB');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'ETB', 1650 FROM hyssop_products p WHERE p.name = 'Rue'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'ETB');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'ETB', 1650 FROM hyssop_products p WHERE p.name = 'Damakese'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'ETB');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'ETB', 1815 FROM hyssop_products p WHERE p.name = 'Mullein'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'ETB');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'ETB', 1485 FROM hyssop_products p WHERE p.name = 'Mint'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'ETB');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'ETB', 1650 FROM hyssop_products p WHERE p.name = 'Beso Bila'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'ETB');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'ETB', 1650 FROM hyssop_products p WHERE p.name = 'Thyme'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'ETB');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'ETB', 1815 FROM hyssop_products p WHERE p.name = 'Cleavers Herb'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'ETB');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'ETB', 2310 FROM hyssop_products p WHERE p.name = 'Kebericho'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'ETB');

INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'USD', 11.00 FROM hyssop_products p WHERE p.name = 'Garden Cress'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'USD');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'USD', 12.00 FROM hyssop_products p WHERE p.name = 'Rhubarb'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'USD');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'USD', 10.00 FROM hyssop_products p WHERE p.name = 'Fennel'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'USD');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'USD', 11.00 FROM hyssop_products p WHERE p.name = 'Bitter Leaf'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'USD');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'USD', 10.00 FROM hyssop_products p WHERE p.name = 'Rue'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'USD');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'USD', 10.00 FROM hyssop_products p WHERE p.name = 'Damakese'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'USD');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'USD', 11.00 FROM hyssop_products p WHERE p.name = 'Mullein'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'USD');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'USD', 9.00 FROM hyssop_products p WHERE p.name = 'Mint'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'USD');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'USD', 10.00 FROM hyssop_products p WHERE p.name = 'Beso Bila'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'USD');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'USD', 10.00 FROM hyssop_products p WHERE p.name = 'Thyme'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'USD');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'USD', 11.00 FROM hyssop_products p WHERE p.name = 'Cleavers Herb'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'USD');
INSERT INTO product_prices (product_id, currency, unit_price)
SELECT p.id, 'USD', 14.00 FROM hyssop_products p WHERE p.name = 'Kebericho'
AND NOT EXISTS (SELECT 1 FROM product_prices pp WHERE pp.product_id = p.id AND pp.currency = 'USD');

-- Done. Refresh the shop page — all products now show Amharic names,
-- scientific-name pills and structured benefit lists.
