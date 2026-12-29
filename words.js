const languages={en:'English',fr:'Français',ar:'العربية',so:'Soomaali',ur:'اردو'}
const words={}
for(const row of `
shipping|Complimentary shipping in Canada on orders of $X or more|Livraison offerte au Canada dès X $|شحن مجاني داخل كندا للطلبات من X دولار|Kanada gudaheeda rarid bilaash ah markaad dalbato $X ama ka badan|کینیڈا میں X ڈالر یا زیادہ کی خریداری پر مفت ترسیل
shop|Shop|Boutique|تسوّق|Dukaan|خریداری
all|Shop all|Tout voir|كل المنتجات|Dhammaan|تمام مصنوعات
rings|Smart Rings|Bagues connectées|الخواتم الذكية|Faraantiyada casriga ah|اسمارٹ انگوٹھیاں
bands|Wristbands|Bracelets connectés|أساور ذكية|Suumanka gacanta|اسمارٹ بینڈ
ayah|Ayah Collection|Collection Ayah|مجموعة آية|Ururinta Aayad|آیت کلیکشن
gifts|Gift Sets|Coffrets cadeaux|أطقم الهدايا|Hadiyado|تحائف
extras|Accessories|Accessoires|الإكسسوارات|Agab|لوازمات
story|Our Story|Notre histoire|قصتنا|Sheekadeenna|ہماری کہانی
eyebrow|Smart tasbeeh rings|Bagues de tasbih connectées|خواتم التسبيح الذكية|Faraantiyada tasbiixda|اسمارٹ تسبیح کی انگوٹھیاں
headline|Dhikr, always|Le dhikr,|ذِكرك، دائمًا|Dikrigaaga,|ذکر، ہمیشہ
italic|within reach.|à portée de main.|في متناول يدك.|mar walba kula jira.|آپ کے قریب۔
lead|Count your dhikr and receive gentle prayer reminders with a ring made for everyday wear.|Comptez vos invocations et recevez des rappels discrets de prière avec une bague à porter au quotidien.|أحصِ تسبيحاتك وتلقَّ تنبيهات هادئة لمواعيد الصلاة بخاتم ترتديه كل يوم.|Tiri dikrigaaga oo hel xusuusin salaadeed oo deggan adigoo xiran faraantigaaga maalin kasta.|روزمرہ پہننے کی انگوٹھی سے ذکر گنیں اور نماز کے اوقات کی نرم یاد دہانیاں حاصل کریں۔
explore|Shop the collection|Voir la collection|تسوّق المجموعة|Eeg ururinta|کلیکشن دیکھیں
featured|Signature Pieces|Pièces emblématiques|مختارات سبّح|Xulashada Sabbah|خاص انتخاب
collection|The Collection|La collection|المجموعة|Ururinta|کلیکشن
viewall|View all|Tout voir|عرض الكل|Arag dhammaan|سب دیکھیں
about|Sabbah takes its name from the Arabic word سبّح, an invitation to glorify Allah. We bring together rings for quiet counting, bracelets that open a verse of the Quran, and gifts to share with the people who first taught us to remember.|Sabbah tire son nom du mot arabe سبّح, une invitation à glorifier Allah. Nos bagues, bracelets et coffrets accompagnent le dhikr et se partagent avec ceux qui nous l’ont appris.|اسم سبّح دعوة إلى تسبيح الله. جمعنا خواتم للذكر بهدوء وأساور تفتح آية من القرآن وهدايا لمن علّمونا الذكر.|Magaca Sabbah waa eray Carabi ah oo nagu boorrinaya tasbiixda Alle. Waxaan soo xulnay faraantiyo lagu tiriyo dikriga, jijimooyin laga furo aayad iyo hadiyado loo hibayn karo dadkii ina baray dikriga.|سبّح عربی زبان کا لفظ ہے جو اللہ کی پاکی بیان کرنے کی دعوت ہے۔ ہم نے ذکر گننے کی انگوٹھیاں، آیات کے کنگن اور ان لوگوں کے لیے تحائف چنے ہیں جنہوں نے ہمیں ذکر سکھایا۔
giving|A gift that gives back|Un cadeau solidaire|هدية يمتد أثرها|Hadiyad wax tarta|خیر کا تحفہ
givingText|Choose a charity at checkout. Sabbah sets aside X% of the merchandise total after discounts, at no extra cost to you.|Choisissez un organisme à la caisse. Sabbah réserve X % du montant des articles après remise, sans frais pour vous.|اختر جمعية عند إتمام الطلب. تخصّص سبّح X٪ من قيمة المنتجات بعد الخصم دون تكلفة إضافية عليك.|Dooro hay’ad markaad dalbanayso. Sabbah ayaa u qoondeynaysa X% qiimaha alaabta qiimo-dhimista ka dib, adiga oo aan wax dheeraad ah bixin.|خریداری مکمل کرتے وقت ادارہ منتخب کریں۔ سبّح رعایت کے بعد مصنوعات کی قیمت کا X فیصد اپنی جانب سے مختص کرے گا۔
search|Search|Rechercher|بحث|Raadi|تلاش
wishlist|Wishlist|Favoris|المفضلة|Waxaan jeclahay|پسندیدہ
bag|Shopping bag|Panier|حقيبة التسوق|Dambiisha|خریداری کا بیگ
empty|Nothing here yet.|Aucun article pour le moment.|لا توجد عناصر بعد.|Weli waxba ma jiraan.|ابھی کچھ نہیں ہے۔
sort|Featured|En vedette|مختارات|Xulasho|خاص
low|Price, low to high|Prix croissant|السعر من الأقل|Qiime hoose|کم قیمت پہلے
high|Price, high to low|Prix décroissant|السعر من الأعلى|Qiime sare|زیادہ قیمت پہلے
close|Close|Fermer|إغلاق|Xir|بند
more|You may also like|À découvrir aussi|قد يعجبك أيضًا|Waxaad kaloo jeclaan kartaa|آپ کو یہ بھی پسند آئیں گے
add|Add to bag|Ajouter au panier|أضف للحقيبة|Ku dar dambiisha|بیگ میں شامل کریں
out|Out of stock|Épuisé|نفدت الكمية|Waa dhammaaday|دستیاب نہیں
option|Style|Modèle|الخيار|Qaab|انداز
size|Size|Taille|المقاس|Cabbir|سائز
qty|Quantity|Quantité|الكمية|Tirada|تعداد
remove|Remove|Enlever|حذف|Ka saar|ہٹائیں
qr|Order by QR code|Commander par code QR|الطلب برمز QR|Ku dalbo QR|کیو آر سے آرڈر کریں
qrInfo|Scan to open this product and select your options.|Scannez pour choisir vos options.|امسح الرمز لاختيار المواصفات.|Iskaan saar si aad wax u doorato.|انتخاب کے لیے اسکین کریں۔
download|Download|Télécharger|تنزيل|Soo dejiso|ڈاؤن لوڈ
reviews|Reviews|Avis|التقييمات|Faallooyinka|جائزے
reviewInfo|After payment, sign in to rate your purchase.|Après paiement, connectez-vous pour évaluer votre achat.|سجّل الدخول بعد الدفع لتقييم مشترياتك.|Markaad bixiso, gal si aad u qiimeyso.|ادائیگی کے بعد جائزہ دینے کے لیے سائن ان کریں۔
review|Write a review|Laisser un avis|اكتب تقييمًا|Qor faallo|جائزہ لکھیں
submit|Submit|Envoyer|إرسال|Dir|جمع کریں
continue|Continue shopping|Continuer mes achats|متابعة التسوق|Sii wad|خریداری جاری رکھیں
code|Discount or referral code|Code promo ou parrainage|رمز الخصم أو الإحالة|Koodhka qiimo-dhimista|رعایتی یا دعوتی کوڈ
apply|Apply|Appliquer|تطبيق|Adeegso|لاگو کریں
subtotal|Subtotal|Sous-total|المجموع الفرعي|Wadarta hore|ذیلی کل
discount|Discount|Réduction|الخصم|Qiimo-dhimis|رعایت
volume|Volume pricing|Prix de gros|خصم الكمية|Qiimaha jumlada|تھوک قیمت
minimum|Minimum units per order|Quantité minimale|الحد الأدنى للطلب|Tirada ugu yar|کم از کم تعداد
total|Total before tax|Total avant taxes|المجموع قبل الضريبة|Wadarta canshuurta ka hor|ٹیکس سے پہلے کل
delivery|Shipping|Livraison|الشحن|Rarid|ترسیل
checkout|Checkout|Commander|إتمام الشراء|Dhammaystir dalabka|آرڈر مکمل کریں
order|Place test order|Passer une commande test|طلب تجريبي|Dalbo tijaabo|آزمائشی آرڈر
test|Private preview. Sample terms and charities. No payment, shipment or donation will be made.|Aperçu privé. Conditions et organismes à titre indicatif. Aucun paiement, envoi ou don.|معاينة خاصة. الشروط والجمعيات أمثلة فقط. لا دفع ولا شحن ولا تبرع.|Tijaabo gaar ah. Shuruudaha iyo hay’aduhu waa tusaale. Lacag, diris ama tabaruc ma dhacayo.|نجی پیش نظارہ۔ شرائط اور ادارے نمونے ہیں۔ ادائیگی، ترسیل یا عطیہ نہیں ہوگا۔
address|Full Canadian delivery address and postal code|Adresse complète et code postal au Canada|العنوان الكامل في كندا والرمز البريدي|Cinwaanka Kanada iyo lambarka boostada|کینیڈا کا مکمل پتہ اور پوسٹل کوڈ
charity|Charity|Organisme|الجمعية|Hay’adda|ادارہ
none|No preference|Sans préférence|بلا تفضيل|Doorasho la’aan|کوئی ترجیح نہیں
account|My account|Mon compte|حسابي|Akoonkayga|میرا اکاؤنٹ
login|Sign in|Connexion|تسجيل الدخول|Gal|سائن ان
register|Create account|Créer un compte|إنشاء حساب|Furo akoon|اکاؤنٹ بنائیں
personal|Personal|Particulier|شخصي|Shakhsi|ذاتی
commercial|Commercial|Entreprise|تجاري|Ganacsi|تجارتی
business|Commercial accounts|Comptes professionnels|الحسابات التجارية|Akoonnada ganacsiga|تجارتی اکاؤنٹ
company|Business name|Raison sociale|اسم الشركة|Magaca ganacsiga|کاروباری نام
hst|Business HST number|Numéro de TVH|رقم ضريبة HST|Lambarka HST|کاروبار کا HST نمبر
name|Full name|Nom complet|الاسم الكامل|Magaca oo dhan|مکمل نام
email|Email|Courriel|البريد الإلكتروني|Iimayl|ای میل
password|Password|Mot de passe|كلمة المرور|Furaha sirta|پاس ورڈ
pending|Pending approval|En attente d’approbation|بانتظار الموافقة|Sugaya oggolaansho|منظوری کا انتظار
approved|Approved|Approuvé|تمت الموافقة|La ansixiyey|منظور شدہ
logout|Sign out|Déconnexion|تسجيل الخروج|Ka bax|سائن آؤٹ
save|Save|Enregistrer|حفظ|Kaydi|محفوظ کریں
saved|Saved|Enregistré|تم الحفظ|Waa la kaydiyey|محفوظ ہو گیا
remind|Remind me about items left in my bag|Me rappeler les articles dans mon panier|ذكّرني بما تركته في حقيبتي|I xasuusi alaabta dambiisha|بیگ میں چھوڑی گئی اشیا کی یاد دہانی
phone|Mobile number|Mobile|رقم الهاتف|Telefoon|موبائل نمبر
orders|Orders & tracking|Commandes et suivi|طلباتي والتتبع|Dalabyo iyo raadraac|آرڈر اور ٹریکنگ
reorder|Reorder|Commander à nouveau|إعادة الطلب|Dib u dalbo|دوبارہ آرڈر
editorder|Edit and reorder|Modifier et commander|تعديل وإعادة الطلب|Beddel oo dalbo|تبدیلی اور دوبارہ آرڈر
invoice|Invoice|Facture|فاتورة|Qaansheeg|انوائس
receipt|Receipt|Reçu|إيصال|Rasiid|رسید
paid|Paid|Payé|مدفوع|La bixiyey|ادا شدہ
unpaid|Awaiting payment|En attente de paiement|بانتظار الدفع|Lacag sugaya|ادائیگی باقی
track|Track shipment|Suivre le colis|تتبع الشحنة|Raac xirmada|ترسیل دیکھیں
library|Marketing library|Ressources marketing|المكتبة التسويقية|Agabka xayeysiiska|تشہیری مواد
refer|Refer a friend|Parrainer un ami|دعوة صديق|Casuum saaxiib|دوست کو دعوت دیں
referText|Give a friend X% off their first order. You receive X% off after they pay.|Offrez X % sur une première commande. Recevez X % après son paiement.|امنح صديقك خصم X٪ لأول طلب واحصل على X٪ بعد دفعه.|Sii saaxiib X% dalabkiisa koowaad, adiguna hel X% marka uu bixiyo.|دوست کو پہلے آرڈر پر X فیصد رعایت دیں اور اس کی ادائیگی کے بعد خود بھی X فیصد پائیں۔
copy|Copy link|Copier le lien|نسخ الرابط|Koobi xiriirka|لنک کاپی کریں
support|Customer care|Service client|خدمة العملاء|Adeegga macaamiisha|کسٹمر سروس
partners|Partnerships|Partenariats|الشراكات|Iskaashiga|شراکت
affiliate|Affiliate application|Devenir affilié|طلب التسويق بالعمولة|Codso suuqgeyn|افیلیئٹ درخواست
channel|Website or social account|Site ou réseau social|الموقع أو حساب التواصل|Bogga ama baraha bulshada|ویب سائٹ یا سوشل اکاؤنٹ
warranty|Warranty registration|Enregistrement de garantie|تسجيل الضمان|Diiwaangeli dammaanadda|وارنٹی رجسٹریشن
warrantyText|We check eligibility and submit eligible registrations to the manufacturer. Coverage is confirmed separately.|Nous vérifions l’admissibilité et transmettons les demandes au fabricant. Confirmation séparée.|نتحقق من الأهلية ونسجّل المنتج المؤهل لدى المصنّع. نؤكد التغطية لاحقًا.|Waxaan hubinaynaa u qalmidda kadibna u gudbinaynaa soo-saaraha. Dammaanadda gooni ayaa loo xaqiijiyaa.|ہم اہلیت دیکھ کر درخواست کمپنی کو بھیجیں گے۔ وارنٹی کی تصدیق الگ ہو گی۔
serial|Serial number|Numéro de série|الرقم التسلسلي|Lambarka taxanaha|سیریل نمبر
returns|Returns & exchanges|Retours et échanges|الإرجاع والاستبدال|Celinta iyo beddelka|واپسی اور تبدیلی
rules|Request a return or exchange within X days of delivery. Keep the item unused with its original packaging. For defects, describe the issue. Wait for instructions before shipping.|Demandez un retour ou un échange dans les X jours suivant la livraison. Gardez l’article inutilisé dans son emballage d’origine. Décrivez tout défaut et attendez nos instructions avant l’envoi.|اطلب الإرجاع أو الاستبدال خلال X يومًا من الاستلام. احتفظ بالمنتج غير مستخدم مع عبوته الأصلية. صف أي عيب وانتظر تعليمات الشحن.|Soo codso celin ama beddel X maalmood gudahood. Alaabta aan la isticmaalin ku hay baakadka asalka ah. Sharax cilladaha oo sug tilmaamaha.|وصولی کے X دن میں واپسی یا تبدیلی کی درخواست دیں۔ غیر استعمال شدہ چیز اصل پیکنگ میں رکھیں۔ خرابی کی تفصیل دیں اور ہدایات کا انتظار کریں۔
Return|Return|Retour|إرجاع|Celin|واپسی
Exchange|Exchange|Échange|استبدال|Beddel|تبدیلی
details|Details|Précisions|التفاصيل|Faahfaahin|تفصیل
requests|My requests|Mes demandes|طلباتي للدعم|Codsiyadayda|میری درخواستیں
Received|Received|Reçu|مستلم|La helay|موصول
Processing|Processing|En traitement|قيد التجهيز|Diyaarin|تیاری جاری ہے
Shipped|Shipped|Expédié|تم الشحن|La diray|روانہ
Delivered|Delivered|Livré|تم التوصيل|La geeyey|پہنچ گیا
Cancelled|Cancelled|Annulé|ملغى|La joojiyey|منسوخ
Black|Black|Noir|أسود|Madow|سیاہ
White|White|Blanc|أبيض|Caddaan|سفید
Gold|Gold|Or|ذهبي|Dahab|سنہری
Silver|Silver|Argent|فضي|Qalin|چاندی
Rose|Rose|Rose|وردي|Casaan|گلابی
Purple|Purple|Violet|بنفسجي|Buluug-guduud|جامنی
Green|Green|Vert|أخضر|Cagaar|سبز
Blue|Blue|Bleu|أزرق|Buluug|نیلا
Display|With display|Avec écran|بشاشة|Shaashad leh|اسکرین کے ساتھ
Screen-free|Screen-free|Sans écran|بلا شاشة|Shaashad la’aan|بغیر اسکرین
Patience|Patience|Patience|الصبر|Samir|صبر
Gratitude|Gratitude|Gratitude|الشكر|Mahadnaq|شکر
`.trim().split('\n')){let [key,...text]=row.split('|');words[key]=text}
let lang=localStorage.sbLang||'en'
const t=(k,x)=>String(words[k]?.[Object.keys(languages).indexOf(lang)]||words[k]?.[0]||k).replaceAll('X',()=>x??'X')


for(const row of `
selectSize|Please choose a size.|Veuillez choisir une taille.|اختر المقاس.|Dooro cabbir.|سائز منتخب کریں۔
localQr|Preview code for this computer only.|Code de test pour cet ordinateur uniquement.|رمز تجريبي لهذا الجهاز فقط.|Koodh tijaabo ah oo kombiyuutarkan kaliya ah.|یہ کوڈ صرف اس کمپیوٹر پر کام کرتا ہے۔
Not enough stock|Not enough stock for this quantity.|Stock insuffisant pour cette quantité.|الكمية غير متوفرة.|Tirada la dalbaday lama hayo.|مطلوبہ مقدار دستیاب نہیں۔
Invalid discount code|This code does not apply to your bag.|Ce code ne s’applique pas au panier.|لا ينطبق هذا الرمز على الطلب.|Koodhkani ma khuseeyo alaabtan.|یہ کوڈ اس آرڈر پر لاگو نہیں ہوتا۔
Invalid details|Please check the form.|Vérifiez le formulaire.|راجع البيانات المدخلة.|Hubi foomka.|فارم چیک کریں۔
Incorrect email or password|Incorrect email or password.|Courriel ou mot de passe incorrect.|البريد أو كلمة المرور غير صحيحة.|Iimaylka ama furaha ayaa khaldan.|ای میل یا پاس ورڈ غلط ہے۔
Email in use|Email already registered.|Courriel déjà enregistré.|البريد مستخدم بالفعل.|Iimaylkan waa la diiwaangeliyey.|ای میل پہلے سے رجسٹر ہے۔
Check the HST number|Enter 9 digits, optionally followed by RT and 4 digits.|Entrez 9 chiffres, puis RT et 4 chiffres si nécessaire.|أدخل 9 أرقام ويمكن إضافة RT و4 أرقام.|Geli 9 lambar, kadib RT iyo 4 lambar haddii loo baahdo.|نو ہندسے درج کریں، پھر ضرورت ہو تو RT اور چار ہندسے۔
Enter a phone number with country code|Include the country code, e.g. +16135550123.|Ajoutez l’indicatif, par ex. +16135550123.|أضف مفتاح الدولة مثل ‎+16135550123.|Ku dar summadda dalka sida +16135550123.|ملکی کوڈ شامل کریں مثلاً ‎+16135550123۔
personalAccount|Personal|Particulier|شخصي|Shakhsi|ذاتی
In review|In review|À l’étude|قيد المراجعة|Dib u eegis|زیر جائزہ
Registered|Registered|Enregistré|تم التسجيل|La diiwaangeliyey|رجسٹر ہو گیا
Declined|Declined|Refusé|مرفوض|La diiday|نامنظور
Completed|Completed|Terminé|مكتمل|Dhammaaday|مکمل
Staff portal|Staff portal|Espace personnel de vente|بوابة الموظفين|Qaybta shaqaalaha|عملے کا پورٹل
`.trim().split('\n')){let [k,...a]=row.split('|');words[k]=a}
words.Approved=words.approved
words.Warranty=words.warranty
words.Affiliate=words.affiliate

words.films=['The collection in motion','La collection en mouvement','المجموعة بالفيديو','Muuqaallada alaabta','مجموعے کی ویڈیوز']
words.devNotice=['Boutique preview · Sample details only','Aperçu de la boutique · Données fictives uniquement','متجر تجريبي · استخدم بيانات وهمية فقط','Dukaan tijaabo ah · Xog tijaabo ah keliya','آزمائشی اسٹور · صرف فرضی معلومات درج کریں']
words.demoNote=['Please use sample details only. Accounts and orders reset on reload.','Utilisez des données fictives. Les comptes et commandes sont effacés au rechargement.','استخدم بيانات وهمية فقط. تُحذف الحسابات والطلبات عند إعادة تحميل الصفحة.','Adeegso xog tijaabo ah oo keliya. Akoonnada iyo dalabyadu way tirmayaan marka bogga dib loo soo geliyo.','صرف فرضی معلومات استعمال کریں۔ صفحہ دوبارہ لوڈ کرنے پر اکاؤنٹس اور آرڈر حذف ہو جائیں گے۔']
words.zoom=['Enlarge photo','Agrandir la photo','تكبير الصورة','Weynee sawirka','تصویر بڑی کریں']

words.playFilm=['Play video','Lire la vidéo','تشغيل الفيديو','Daawo muuqaalka','ویڈیو چلائیں']
