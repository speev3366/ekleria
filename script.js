/* ============================================================
   Smart map preview placement. Prefer opening above the trigger,
   but use the side that fits (or has more free viewport space).
   Kept first so this small navigation enhancement is isolated from
   every optional section that follows in the page script.
   ============================================================ */
(function initSmartMapPreview() {
  var wraps = document.querySelectorAll(".visit-map-hover");
  if (!wraps.length) return;

  function place(wrap) {
    var popup = wrap.querySelector(".visit-map-popup");
    var trigger = wrap.querySelector(".visit-map-icon") || wrap;
    if (!popup || !trigger) return;

    var triggerRect = trigger.getBoundingClientRect();
    var mobilePreview = window.matchMedia("(max-width: 980px)").matches;
    var locationPanel = wrap.closest(".visit-location-panel");
    if (mobilePreview && locationPanel) {
      var wrapRect = wrap.getBoundingClientRect();
      var panelRect = locationPanel.getBoundingClientRect();
      var popupShift = (panelRect.left + panelRect.width / 2) - (wrapRect.left + wrapRect.width / 2);
      popup.style.setProperty("--map-popup-shift-x", popupShift.toFixed(2) + "px");
    } else {
      popup.style.removeProperty("--map-popup-shift-x");
    }

    var popupHeight = Math.max(popup.offsetHeight, popup.scrollHeight, 1);
    var viewportMargin = 16;
    var popupGap = 14;
    var needed = popupHeight + popupGap;
    var spaceAbove = triggerRect.top - viewportMargin;
    var spaceBelow = window.innerHeight - triggerRect.bottom - viewportMargin;
    var openBelow = spaceAbove < needed && (spaceBelow >= needed || spaceBelow > spaceAbove);

    wrap.classList.toggle("is-popup-below", openBelow);
  }

  wraps.forEach(function (wrap) {
    var trigger = wrap.querySelector(".visit-map-icon");
    var popup = wrap.querySelector(".visit-map-popup");
    var schedule = function () {
      window.requestAnimationFrame(function () { place(wrap); });
    };
    wrap.addEventListener("pointerenter", schedule);
    wrap.addEventListener("focusin", schedule);
    if (trigger && popup) {
      trigger.setAttribute("aria-expanded", "false");
      trigger.addEventListener("click", function (event) {
        if (!window.matchMedia("(max-width: 980px)").matches) return;

        /* On touch screens the first tap is a preview; a second tap on the
           same button follows the link to the full Google Maps page. */
        if (!wrap.classList.contains("is-touch-open")) {
          event.preventDefault();
          wraps.forEach(function (other) {
            other.classList.remove("is-touch-open");
            var otherTrigger = other.querySelector(".visit-map-icon");
            var otherPopup = other.querySelector(".visit-map-popup");
            if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
            if (otherPopup) otherPopup.setAttribute("aria-hidden", "true");
          });
          wrap.classList.add("is-touch-open");
          trigger.setAttribute("aria-expanded", "true");
          popup.setAttribute("aria-hidden", "false");
          schedule();
        }
      });
    }
    var image = wrap.querySelector(".visit-map-popup img");
    if (image) {
      if (image.complete) schedule();
      else image.addEventListener("load", schedule, { once: true });
    }
  });

  document.addEventListener("pointerdown", function (event) {
    wraps.forEach(function (wrap) {
      if (!wrap.classList.contains("is-touch-open") || wrap.contains(event.target)) return;
      wrap.classList.remove("is-touch-open");
      var trigger = wrap.querySelector(".visit-map-icon");
      var popup = wrap.querySelector(".visit-map-popup");
      if (trigger) {
        trigger.setAttribute("aria-expanded", "false");
        trigger.blur();
      }
      if (popup) popup.setAttribute("aria-hidden", "true");
    });
  });

  var refreshOpenPreview = function () {
    wraps.forEach(function (wrap) {
      if (wrap.matches(":hover") || wrap.contains(document.activeElement)) place(wrap);
    });
  };
  window.addEventListener("resize", refreshOpenPreview, { passive: true });
  window.addEventListener("scroll", refreshOpenPreview, { passive: true });
})();

const translations = {
  bg: {
    "nav.story": "За нас",
    "nav.selection": "Селекция",
    "nav.products": "Продукти",
    "nav.services": "Услуги",
    "nav.visit": "Посетете ни",
    "nav.order": "Поръчай",
    "nav.contacts": "Контакти",
    "order.eyebrow": "Онлайн поръчка",
    "order.title": "Поръчайте еклери онлайн.",
    "order.intro": "Изберете от каталога, посочете брой и вкус и вземете поръчката от Пекарна Еклерия или я получете с доставка.",
    "hero.eyebrow": "Специализирана пекарна за Еклери",
    "hero.title": "Пресни еклери във Варна",
    "hero.copy": "Място, в което фокусът е един: различни видове еклери по оригинална рецепта, приготвени на място с истински съставки, неустоим крем и фина глазура.",
    "hero.primary": "Посетете ни",
    "hero.secondary": "Запознайте се с нас",
    "hero.panelLabel": "Отворено",
    "hero.panelHours": "Пон.-Пет. 6:00-16:30",
    "hero.panelSub": "Събота 6:00-14:00",
    "strip.one": "Оригинална рецепта",
    "strip.two": "Еклери всеки ден",
    "strip.three": "Еклери с активен въглен",
    "strip.four": "Еклери по поръчка",
    "story.eyebrow": "Кои сме ние",
    "story.title": "Всичко започна с една мечта.",
    "story.copy": "Всичко започна с една мечта – да живеем край морето. Дълго време се чудехме къде да пуснем котва. Царево ни намигаше със спокойствието си, Бургас ни изкушаваше с атмосферата си, но накрая сърцето ни избра Варна – достатъчно близо до родния ни Русе и достатъчно голяма, за да сбъднем една стара мечта.",
    "story.copy2": "А каква е тя? Да правим това, което умеем най-добре – истински еклери!",
    "story.copy3": "След 15 години опит в създаването на еклери, безброй часове в кухнята, много усмивки и още повече щастливи хора, решихме, че е време да донесем тази сладка страст и на морето.",
    "story.copy4": "Вярваме, че един хубав еклер не е просто десерт. Той е малък повод да се усмихнеш, да отпразнуваш деня или просто да си подариш няколко сладки минути щастие.",
    "story.copy5": "Така започна нашето ново приключение във Варна – с много смелост, щипка вълнение, аромат на прясно изпечени кори, пухкав крем и огромно желание да ви покажем какъв е вкусът на истинския еклер.",
    "story.copy6": "Добре дошли в нашия сладък свят! Заповядайте да опитате история, създавана с любов – хапка по хапка.",
    "reviews.title": "Какво казват клиентите",
    "reviews.count": "· 47 отзива в Google",
    "reviews.q1": "„Уникални еклери! Изключително крехки, нежни и свежи, с чудесен вкус и перфектен крем. Личи си, че са приготвени с внимание към детайла и качествени продукти. Всяка хапка е истинско удоволствие! Определено еклерия, която си заслужава да посетиш отново. Препоръчвам с две ръце!“",
    "reviews.n1": "Г.П.",
    "reviews.q2": "„Уникални еклери – съчетание от пухкаво тесто, невероятно фин крем и лъскава глазура, които се топят в устата! Силно препоръчвам това място във Варна!“",
    "reviews.n2": "Д.Г.",
    "reviews.q3": "„Това са най-вкусните еклери, които някога съм опитвала! Имат богато разнообразие от видове и са приготвени с висококачествени продукти. Определено са без аналог!“",
    "reviews.n3": "К.Г.",
    "reviews.q4": "„Останах изключително доволен от пекарната! Всичко беше прясно, ароматно и с отлично качество. Закуските винаги са топли и много вкусни…“",
    "reviews.n4": "И.Ж.",
    "reviews.q5": "„Еклерите са ми от любимите сладкиши и съм купувала от къде ли не, но по-вкусни еклери от тези, не съм яла! Поздравления за старанието!“",
    "reviews.n5": "М.С.",
    "reviews.q6": "„Чудесни еклери! Поръчах по телефона, получихме ги в уговорения час добре опаковани. Препоръчвам.“",
    "reviews.n6": "Д.Д.",
    "reviews.q7": "„Страхотна пекарна! Еклерите са просто невероятни – свежи, леки и много вкусни. Предлагат и много видове закуски, които са уникални!“",
    "reviews.n7": "К.А.",
    "reviews.q8": "„Когато пекарна Еклерия се захване с празника ти… диетите просто нямат шанс! Благодаря за сладката магия и вкусния хаос от щастие!“",
    "reviews.n8": "Е.Г.",
    "reviews.q9": "„Вкусът на еклерите ме върна в детството!“",
    "reviews.n9": "Л.С.",
    "selection.eyebrow": "Селекция",
    "selection.title": "Витрина с ритъм, блясък и аромат.",
    "products.signature.kicker": "Само по поръчка",
    "products.signature.title": "Еклерово Руло",
    "products.signature.copy": "Специално произведение, което приготвяме само по поръчка - нежен крем, фина глазура и характерният почерк на Еклерия.",
    "products.case.kicker": "Всеки ден",
    "products.case.title": "Нашите еклерови произведения",
    "products.case.copy": "Карамел, шам фъстък, бял шоколад, млечен шоколад и тъмен шоколад - вкусове с ясна рецепта и ежедневна свежест.",
    "products.charcoal.kicker": "Единствен по рода си",
    "products.charcoal.title": "Еклер с активен въглен",
    "products.charcoal.copy": "Разпознаваем специалитет на Еклерия - смел вкус, драматичен цвят и витрина, която се помни.",
    "productsSection.eyebrow": "Продукти",
    "productsSection.title": "Еклери, които остават в паметта.",
    "productsSection.copy": "В началото на Варна, на ул. \"Под Игото\" 58, Еклерия превръща десерта в малък ритуал: истински съставки, неустоим крем, фина глазура и свежест, която се усеща още от първата хапка.",
    "caramel.number": "Продукт 01",
    "product.pistachio.number": "Продукт 02",
    "product.white.number": "Продукт 03",
    "product.milk.number": "Продукт 04",
    "product.dark.number": "Продукт 05",
    "product.charcoal.number": "Продукт 06",
    "caramel.title": "Карамел",
    "caramel.copy": "Еклер с копринен крем и лъскава карамелена глазура, която се стича бавно и оставя дълбок, топъл послевкус. Свеж, лек и изкушаващо балансиран.",
    "caramel.note1": "Приготвен на място",
    "caramel.note2": "Истински съставки",
    "caramel.note3": "Фин карамелен завършек",
    "productCats.eclairs": "Еклери",
    "productCats.order": "Поръчкови",
    "productCats.other": "Друго",
    "product.roll.number": "Продукт 08",
    "product.mini.number": "Продукт 07",
    "product.new": "Ново",
    "mini.title": "Мини еклери",
    "mini.copy": "По-малки по размер, но първенци по вкус. Нежен крем, любима глазура и перфектният размер за всеки сладък повод.",
    "roll.title": "Еклерово руло",
    "roll.copy": "Руло с пухкаво тесто и нежен крем, завършено със заливка по ваш избор, което се предлага по предварително направена поръчка.",
    "roll.glaze1": "Карамел",
    "roll.glaze2": "Черен ганаш",
    "roll.glaze3": "Бял ганаш",
    "roll.glaze4": "Пистачио",
    "roll.glaze5": "Млечен шоколад",
    "flavor.pistachio.title": "Шам фъстък",
    "flavor.pistachio.copy": "Еклер с изразителна глазура от шам фъстък, фин ядков характер и свеж крем, който балансира сладостта с елегантна плътност.",
    "flavor.white.title": "Бял шоколад",
    "flavor.white.copy": "Нежен еклер с копринена глазура от бял шоколад, мек крем и светъл, чист финал.",
    "flavor.milk.title": "Млечен шоколад",
    "flavor.milk.copy": "Еклер с кадифена глазура от млечен шоколад, нежен крем и мек, сладък финал, който буквално се топи в устата.",
    "flavor.dark.title": "Тъмен шоколад",
    "flavor.dark.copy": "По-дълбок шоколадов профил с лъскава глазура, наситен вкус и елегантен какаов финал.",
    "flavor.liquid.title": "Течен шоколад",
    "flavor.liquid.copy": "Богат, мек и изразително шоколадов.",
    "flavor.charcoal.title": "Активен въглен",
    "flavor.charcoal.copy": "Специалитетът на Еклерия: еклер с активен въглен, контрастен крем и драматична визия, създадена да се помни.",
    "otherProducts.kicker": "Друго",
    "otherProducts.copy": "Закуски и сезонни предложения присъстват като допълнение към основния фокус на Еклерия: еклерите.",
    "atelier.eyebrow": "В ателието",
    "atelier.title": "Кадрите са част от вкуса.",
    "atelier.copy": "Четири кратки кадъра от ателието: кремът, глазурата, еклерът с активен въглен и финалният детайл. Всичко се приготвя на място — внимателно, чисто и с характер. За вашия специален повод създаваме и еклери по поръчка.",
    "gallery.eyebrow": "Галерия",
    "gallery.title": "Гланц, крем и характер.",
    "services.eyebrow": "Услуги",
    "services.title": "От нашата пекарна до вашия бизнес.",
    "services.intro": "Приготвяме еклери всеки ден — от една кутия за вкъщи до големи поръчки за магазини, заведения и фирмени събития.",
    "services.one.title": "Кетъринг и събития",
    "services.one.copy": "Мини еклери и асорти от вкусове за сватби, рождени дни и фирмени партита.",
    "services.two.title": "Доставка до адрес",
    "services.two.copy": "Пресни еклери до дома или офиса във Варна — грижливо опаковани и уточнени директно с екипа.",
    "services.three.title": "Зареждане на магазини и HoReCa",
    "services.three.copy": "Редовни доставки на еклери за магазини, кафенета, сладкарници и хотели — с постоянно качество и разпознаваем вкус.",
    "services.corp.title": "Фирмени поръчки",
    "services.corp.copy": "Почерпете екипа, клиентите и партньорите си — за фирмени събития, празници и коледни подаръци.",
    "services.three.f1": "Редовни заявки",
    "services.three.f2": "Доставка до обекта",
    "services.corp.f1": "Фирмени събития",
    "services.corp.f2": "Коледни подаръци",
    "services.corp.f3": "Доставка до офиса",
    "services.one.f1": "Мини еклери",
    "services.one.f2": "Асорти от вкусове",
    "services.two.f1": "Варна",
    "services.quote": "Поискайте оферта",
    "services.orderOnline": "Поръчайте онлайн",
    "services.contact": "Предпочитате да ни пишете?",
    "nav.firms": "Фирми",
    "services.order": "Поръчай",
    "services.three.f3": "Партньорски отношения",
    "services.two.f2": "Грижливо опаковани",
    "visit.eyebrow": "Посетете ни",
    "visit.title": "гр. Варна, ул. Под Игото 58",
    "visit.titleLine1": "гр. Варна, ул.",
    "visit.titleLine2": "Под Игото 58",
    "visit.map": "Виж на картата",
    "visit.mapOpen": "Отвори в Google Maps",
    "review.title": "Оценете ни в Google",
    "review.copy": "Вашата обратна връзка е ценна за нас. Ще се радваме да ни оцените.",
    "visit.copy": "Заповядайте за пресни еклери по оригинална рецепта, закуски и поръчки за специални поводи.",
    "hours.title": "Работно време",
    "hours.weekdays": "Понеделник - Петък",
    "hours.saturday": "Събота",
    "hours.sunday": "Неделя",
    "hours.market": "Фермерски пазар Варна",
    "holiday.title": "Празнично работно време",
    "holiday.dec": "Декември",
    "holiday.jan": "Януари",
    "holiday.mon": "пн",
    "holiday.tue": "вт",
    "holiday.wed": "ср",
    "holiday.thu": "чт",
    "holiday.fri": "пт",
    "holiday.sat": "сб",
    "holiday.sun": "нд",
    "holiday.openLabel": "Работим",
    "holiday.openDays": "29 и 30.12",
    "holiday.offLabel": "Почиваме",
    "holiday.offDays": "24–28.12 и 31.12–03.01",
    "holiday.back": "От 4 януари отново работим по обичайния график.",
    "market.visit": "Посетете ни",
    "market.order": "или поръчайте на тел.",
    "market.announcement": "Неделя ви очакваме на Фермерски пазар Варна.",
    "market.catalog": "Поръчайте",
    "market.catalogRest": " онлайн.",
    "market.new": "Ново!",
    "market.treat": "Зареждаме",
    "market.treatRest": " кафенета, магазини и хотели.",
    "market.corporate": "Фирмени поръчки, събития и кетъринг.",
    "contact.title": "Форми за контакт",
    "footer.note": "Специализирана пекарна за еклери във Варна.",
    "footer.eik": "ЕИК 208432512",
    "footer.terms": "Общи условия",
    "footer.privacy": "Политика за поверителност",
    "footer.copyright": "© 2026 Пекарна Еклерия. Специализирана пекарна за еклери във Варна. Всички права запазени."
  },
  en: {
    "nav.story": "About us",
    "nav.selection": "Selection",
    "nav.products": "Products",
    "nav.services": "Services",
    "nav.visit": "Visit",
    "nav.order": "Order",
    "nav.contacts": "Contacts",
    "order.eyebrow": "Online order",
    "order.title": "Order eclairs online.",
    "order.intro": "Choose from the catalogue, pick the quantity and flavours, then collect your order from Ekleria Bakery or have it delivered.",
    "hero.eyebrow": "Specialized eclair bakery",
    "hero.title": "Original-recipe eclairs.",
    "hero.copy": "A place with one clear focus: different kinds of original-recipe eclairs, prepared on site with real ingredients, irresistible cream and fine glaze.",
    "hero.primary": "Visit us",
    "hero.secondary": "Meet the bakery",
    "hero.panelLabel": "Open",
    "hero.panelHours": "Mon-Fri 6:00-16:30",
    "hero.panelSub": "Saturday 6:00-14:00",
    "strip.one": "Original recipe",
    "strip.two": "Fresh eclairs daily",
    "strip.three": "Activated charcoal eclairs",
    "strip.four": "Eclairs to order",
    "story.eyebrow": "Who we are",
    "story.title": "It all started with a dream.",
    "story.copy": "It all started with a dream – to live by the sea. For a long time we wondered where to drop anchor. Tsarevo winked at us with its calm, Burgas tempted us with its atmosphere, but in the end our hearts chose Varna – close enough to our home town of Ruse and big enough to make an old dream come true.",
    "story.copy2": "And what is that dream? To do what we do best – real eclairs!",
    "story.copy3": "After 15 years of experience making eclairs, countless hours in the kitchen, many smiles and even more happy people, we decided it was time to bring this sweet passion to the seaside as well.",
    "story.copy4": "We believe a good eclair is not just a dessert. It is a small reason to smile, to celebrate the day, or simply to treat yourself to a few sweet minutes of happiness.",
    "story.copy5": "That's how our new adventure in Varna began – with plenty of courage, a pinch of excitement, the aroma of freshly baked shells, airy cream and a huge desire to show you the taste of a real eclair.",
    "story.copy6": "Welcome to our sweet world! Come and taste a story crafted with love – bite by bite.",
    "reviews.title": "What our customers say",
    "reviews.count": "· 47 Google reviews",
    "reviews.q1": "“Unique eclairs! Exceptionally crisp, delicate and fresh, with a wonderful taste and perfect cream. You can tell they are made with attention to detail and quality ingredients. Every bite is a real pleasure! Definitely an eclair shop worth visiting again. I recommend it wholeheartedly!”",
    "reviews.n1": "G.P.",
    "reviews.q2": "“Unique eclairs – a combination of fluffy pastry, incredibly fine cream and glossy glaze that melt in your mouth! I highly recommend this place in Varna!”",
    "reviews.n2": "D.G.",
    "reviews.q3": "“These are the most delicious eclairs I have ever tried! They come in a rich variety and are made with high-quality ingredients. Truly second to none!”",
    "reviews.n3": "K.G.",
    "reviews.q4": "“I was extremely pleased with the bakery! Everything was fresh, aromatic and of excellent quality. The breakfast pastries are always warm and very tasty…”",
    "reviews.n4": "I.Z.",
    "reviews.q5": "“Eclairs are one of my favourite desserts and I have bought them from all over the place, but I have never eaten tastier eclairs than these! Congratulations on the effort!”",
    "reviews.n5": "M.S.",
    "reviews.q6": "“Wonderful eclairs! I ordered by phone and we received them at the agreed time, well packed. I recommend them.”",
    "reviews.n6": "D.D.",
    "reviews.q7": "“Great bakery! The eclairs are simply amazing – fresh, light and very tasty. They also offer many kinds of breakfast pastries that are unique!”",
    "reviews.n7": "K.A.",
    "reviews.q8": "“When Ekleria bakery takes on your celebration… diets simply don't stand a chance! Thank you for the sweet magic and the delicious chaos of happiness!”",
    "reviews.n8": "E.G.",
    "reviews.q9": "“The taste of the eclairs took me back to my childhood!”",
    "reviews.n9": "L.S.",
    "selection.eyebrow": "Selection",
    "selection.title": "A display with rhythm, gloss and aroma.",
    "products.signature.kicker": "By order only",
    "products.signature.title": "Eclair Roll",
    "products.signature.copy": "A special creation we make strictly to order - delicate cream, fine glaze and Ekleria's signature touch.",
    "products.case.kicker": "Daily",
    "products.case.title": "Our eclair creations",
    "products.case.copy": "Caramel, pistachio, white chocolate, milk chocolate and dark chocolate - flavors with a clear recipe and daily freshness.",
    "products.charcoal.kicker": "One of a kind",
    "products.charcoal.title": "Activated charcoal eclair",
    "products.charcoal.copy": "A recognizable Ekleria specialty - bold taste, dramatic color and a display that stays in memory.",
    "productsSection.eyebrow": "Products",
    "productsSection.title": "Eclairs made to be remembered.",
    "productsSection.copy": "At 58 Pod Igoto Street in Varna, Ekleria turns dessert into a small ritual: real ingredients, irresistible cream, fine glaze and freshness you can feel from the first bite.",
    "caramel.number": "Product 01",
    "product.pistachio.number": "Product 02",
    "product.white.number": "Product 03",
    "product.milk.number": "Product 04",
    "product.dark.number": "Product 05",
    "product.charcoal.number": "Product 06",
    "caramel.title": "Caramel",
    "caramel.copy": "An eclair with silky cream and glossy caramel glaze that drips slowly and leaves a warm, deep finish. Fresh, light and temptingly balanced.",
    "caramel.note1": "Prepared on site",
    "caramel.note2": "Real ingredients",
    "caramel.note3": "Fine caramel finish",
    "productCats.eclairs": "Eclairs",
    "productCats.order": "Made to order",
    "productCats.other": "Other",
    "product.roll.number": "Product 08",
    "product.mini.number": "Product 07",
    "product.new": "New",
    "mini.title": "Mini Eclairs",
    "mini.copy": "Smaller in size, first in flavour. Delicate cream, your favourite glaze and the perfect size for every sweet occasion.",
    "roll.title": "Eclair Roll",
    "roll.copy": "A roll with airy pastry and delicate cream, finished with a glaze of your choice, available by advance order.",
    "roll.glaze1": "Caramel",
    "roll.glaze2": "Dark ganache",
    "roll.glaze3": "White ganache",
    "roll.glaze4": "Pistachio",
    "roll.glaze5": "Milk chocolate",
    "flavor.pistachio.title": "Pistachio",
    "flavor.pistachio.copy": "An eclair with expressive pistachio glaze, a fine nutty character and fresh cream that balances sweetness with elegant depth.",
    "flavor.white.title": "White chocolate",
    "flavor.white.copy": "A delicate eclair with silky white chocolate glaze, soft cream and a clean, light finish.",
    "flavor.milk.title": "Milk chocolate",
    "flavor.milk.copy": "An eclair with velvety milk chocolate glaze, delicate cream and a soft, sweet finish that truly melts in your mouth.",
    "flavor.dark.title": "Dark chocolate",
    "flavor.dark.copy": "A deeper chocolate profile with glossy glaze, rich flavor and an elegant cocoa finish.",
    "flavor.liquid.title": "Liquid chocolate",
    "flavor.liquid.copy": "Rich, soft and distinctly chocolate-forward.",
    "flavor.charcoal.title": "Activated charcoal",
    "flavor.charcoal.copy": "Ekleria's specialty: an activated charcoal eclair with contrasting cream and a dramatic look made to be remembered.",
    "otherProducts.kicker": "Other",
    "otherProducts.copy": "Breakfast pastries and seasonal items appear as an addition to Ekleria's main focus: eclairs.",
    "atelier.eyebrow": "In the atelier",
    "atelier.title": "The footage is part of the flavor.",
    "atelier.copy": "Four short glimpses from the atelier: the cream, the glaze, our signature activated-charcoal eclair, and the final detail. Everything is prepared on site — with care, precision, and character. We also create made-to-order eclairs for your special occasion.",
    "gallery.eyebrow": "Gallery",
    "gallery.title": "Gloss, cream and character.",
    "services.eyebrow": "Services",
    "services.title": "From our bakery to your business.",
    "services.intro": "We make eclairs every day — from a single box for home to large orders for shops, venues and corporate events.",
    "services.one.title": "Catering and events",
    "services.one.copy": "Mini eclairs and mixed flavours for weddings, birthdays and company parties.",
    "services.two.title": "Delivery to your address",
    "services.two.copy": "Fresh eclairs to your home or office in Varna — carefully packed and arranged directly with the team.",
    "services.three.title": "Retail and HoReCa supply",
    "services.three.copy": "Regular eclair deliveries for shops, cafés, patisseries and hotels — with consistent quality and a recognisable taste.",
    "services.corp.title": "Corporate orders",
    "services.corp.copy": "Treat your team, clients and partners — for company events, celebrations and Christmas gifts.",
    "services.three.f1": "Regular orders",
    "services.three.f2": "Delivery to your venue",
    "services.corp.f1": "Corporate events",
    "services.corp.f2": "Christmas gifts",
    "services.corp.f3": "Delivery to the office",
    "services.one.f1": "Mini eclairs",
    "services.one.f2": "Mixed flavours",
    "services.two.f1": "Varna",
    "services.quote": "Request a quote",
    "services.orderOnline": "Order online",
    "services.contact": "Prefer to write to us?",
    "nav.firms": "Business",
    "services.order": "Order",
    "services.three.f3": "Long-term partnership",
    "services.two.f2": "Carefully packed",
    "visit.eyebrow": "Visit us",
    "visit.title": "Varna, 58 Pod Igoto St.",
    "visit.titleLine1": "Varna,",
    "visit.titleLine2": "58 Pod Igoto St.",
    "visit.map": "View on the map",
    "visit.mapOpen": "Open in Google Maps",
    "review.title": "Rate us on Google",
    "review.copy": "Your feedback matters to us. We'd love your rating.",
    "visit.copy": "Visit us for fresh original-recipe eclairs, pastries and orders for special occasions.",
    "hours.title": "Opening hours",
    "hours.weekdays": "Monday - Friday",
    "hours.saturday": "Saturday",
    "hours.sunday": "Sunday",
    "hours.market": "Varna Farmers’ Market",
    "holiday.title": "Holiday opening hours",
    "holiday.dec": "December",
    "holiday.jan": "January",
    "holiday.mon": "Mon",
    "holiday.tue": "Tue",
    "holiday.wed": "Wed",
    "holiday.thu": "Thu",
    "holiday.fri": "Fri",
    "holiday.sat": "Sat",
    "holiday.sun": "Sun",
    "holiday.openLabel": "Open",
    "holiday.openDays": "29 & 30 Dec",
    "holiday.offLabel": "Closed",
    "holiday.offDays": "24–28 Dec & 31 Dec – 3 Jan",
    "holiday.back": "Regular hours resume on 4 January.",
    "market.visit": "Visit us",
    "market.order": "or order by phone",
    "market.announcement": "On Sundays, find us at Varna Farmers’ Market.",
    "market.catalog": "Order",
    "market.catalogRest": " online.",
    "market.new": "New!",
    "market.treat": "We supply",
    "market.treatRest": " cafés, shops and hotels.",
    "market.corporate": "Corporate orders, events and catering.",
    "contact.title": "Contact options",
    "footer.note": "Specialized eclair bakery in Varna.",
    "footer.eik": "UIC 208432512",
    "footer.terms": "Terms and conditions",
    "footer.privacy": "Privacy policy",
    "footer.copyright": "© 2026 Bakery Ekleria. Specialized eclair bakery in Varna. All rights reserved."
  }
};

// Default to Bulgarian unless the visitor has explicitly chosen a language before.
let currentLanguage = localStorage.getItem("ekleria-language") || "bg";

// --- hero intro line: a fast, fluid glyph reveal with stable word wrapping ---
const heroCopyEl = document.querySelector(".hero-copy");
const reduceMotionMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
let heroCopyTimers = [];
let heroCopyRun = 0;

// The Google face is stylesheet-defined but its binary may still be in flight
// during the first paint. Resolve only when Montserrat is usable; after the
// timeout, pin this line to the fallback so it cannot swap underneath the user.
const heroCopyFontReady = document.fonts && document.fonts.load
  ? Promise.race([
      document.fonts.load('600 18px "Montserrat"')
        .then((faces) => faces.length > 0)
        .catch(() => false),
      new Promise((resolve) => setTimeout(() => resolve(false), 2500))
    ])
  : Promise.resolve(false);

function writeOnHeroCopy(text) {
  const el = heroCopyEl;
  if (!el || !text) return;

  heroCopyTimers.forEach(clearTimeout);
  heroCopyTimers = [];
  const run = ++heroCopyRun;

  el.classList.add("is-font-pending");
  heroCopyFontReady.then((fontLoaded) => {
    if (run !== heroCopyRun) return;
    el.classList.toggle("font-fallback", !fontLoaded);
    el.classList.remove("is-font-pending");
    renderHeroCopy(text, run);
  });
}

function renderHeroCopy(text, run) {
  const el = heroCopyEl;
  if (!el || run !== heroCopyRun) return;

  // reduced motion (or no support): just show the full line
  if (reduceMotionMQ.matches) {
    el.classList.remove("is-queued", "is-writing");
    el.textContent = text;
    return;
  }

  el.classList.remove("is-writing");
  el.textContent = "";
  el.setAttribute("aria-label", text); // screen readers get the whole line at once

  // Each word stays as one wrapping unit, while its glyphs flow in rapidly.
  // This keeps Safari line wrapping stable without the old word-by-word jumps.
  const words = text.split(" ");
  let glyphIndex = 0;
  words.forEach((word, i) => {
    const wordSpan = document.createElement("span");
    wordSpan.className = "tw-word";
    Array.from(word).forEach((glyph) => {
      const glyphSpan = document.createElement("span");
      glyphSpan.className = "tw-char";
      glyphSpan.textContent = glyph;
      glyphSpan.style.setProperty("--tw-index", glyphIndex++);
      wordSpan.appendChild(glyphSpan);
    });
    el.appendChild(wordSpan);
    if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
  });

  // Keep the glyphs queued until the interface has painted. Starting the
  // sequence during initial parsing made it finish behind the loading frame.
  el.classList.add("is-queued");
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (run !== heroCopyRun) return;
    const startTimer = setTimeout(() => {
      if (run !== heroCopyRun) return;
      el.classList.remove("is-queued");
      el.classList.add("is-writing");
      const finishTimer = setTimeout(() => {
        if (run === heroCopyRun) el.classList.remove("is-writing");
      }, glyphIndex * 40 + 560);
      heroCopyTimers.push(finishTimer);
    }, 220);
    heroCopyTimers.push(startTimer);
  }));
}

// Pre-filled e-mails for the "Request a quote" buttons (opens the visitor's own mail app).
const QUOTE_MAIL = "pekarnaekleria@gmail.com";
const quoteMailTemplates = {
  "bg": {
    "horeca": {
      "s": "Запитване за оферта – зареждане на обект",
      "b": "Здравейте,\r\n\r\nИнтересуваме се от редовни доставки на еклери.\r\n\r\nФирма / обект:\r\nТип обект (магазин, кафене, хотел…):\r\nАдрес:\r\nПриблизително количество и честота:\r\nТелефон за връзка:\r\n\r\nПоздрави,"
    },
    "corporate": {
      "s": "Запитване за оферта – фирмена поръчка",
      "b": "Здравейте,\r\n\r\nБихме искали оферта за фирмена поръчка на еклери.\r\n\r\nФирма:\r\nПовод (фирмено събитие, празник, подаръци…):\r\nДата и час:\r\nПриблизителен брой:\r\nАдрес за доставка:\r\nТелефон за връзка:\r\n\r\nПоздрави,"
    },
    "catering": {
      "s": "Запитване за оферта – кетъринг / събитие",
      "b": "Здравейте,\r\n\r\nБихме искали оферта за еклери за събитие.\r\n\r\nПовод:\r\nДата и място:\r\nБрой гости или брой еклери:\r\nПредпочитани вкусове:\r\nТелефон за връзка:\r\n\r\nПоздрави,"
    },
    "general": {
      "s": "Запитване от сайта",
      "b": "Здравейте,\r\n\r\n\r\n\r\nПоздрави,"
    }
  },
  "en": {
    "horeca": {
      "s": "Quote request – regular supply",
      "b": "Hello,\r\n\r\nWe are interested in regular eclair deliveries.\r\n\r\nCompany / venue:\r\nType of venue (shop, café, hotel…):\r\nAddress:\r\nApproximate quantity and frequency:\r\nContact phone:\r\n\r\nKind regards,"
    },
    "corporate": {
      "s": "Quote request – corporate order",
      "b": "Hello,\r\n\r\nWe would like a quote for a corporate eclair order.\r\n\r\nCompany:\r\nOccasion (company event, celebration, gifts…):\r\nDate and time:\r\nApproximate quantity:\r\nDelivery address:\r\nContact phone:\r\n\r\nKind regards,"
    },
    "catering": {
      "s": "Quote request – catering / event",
      "b": "Hello,\r\n\r\nWe would like a quote for eclairs for an event.\r\n\r\nOccasion:\r\nDate and venue:\r\nNumber of guests or eclairs:\r\nPreferred flavours:\r\nContact phone:\r\n\r\nKind regards,"
    },
    "general": {
      "s": "Enquiry from the website",
      "b": "Hello,\r\n\r\n\r\n\r\nKind regards,"
    }
  }
};
function updateMailLinks(language) {
  const set = quoteMailTemplates[language] || quoteMailTemplates.bg;
  document.querySelectorAll("[data-mail]").forEach((link) => {
    const t = set[link.dataset.mail];
    if (t) link.href = "mailto:" + QUOTE_MAIL + "?subject=" + encodeURIComponent(t.s) + "&body=" + encodeURIComponent(t.b);
  });
}

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  localStorage.setItem("ekleria-language", language);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = translations[language][element.dataset.i18n];
    if (value) element.textContent = value;
  });

  // replay the writing effect for the (possibly just-swapped) hero line
  updateMailLinks(language);

  writeOnHeroCopy(translations[language]["hero.copy"]);

  document.querySelectorAll(".lang").forEach((button) => {
    const isActive = button.dataset.lang === language;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  if (typeof buildServiceSizers === "function") buildServiceSizers();
  if (typeof renderService === "function") renderService(false);
}

const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");

function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  if (menuToggle) menuToggle.setAttribute("aria-expanded", String(open));
}

if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    setMenu(!document.body.classList.contains("menu-open"));
  });
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 1180) setMenu(false);
  });
}

/* In-page navigation.
   Images further down the page load lazily, so the document keeps growing while
   a scroll is still in flight. The browser aims at the offset the target had
   when the link was clicked, so every jump landed short — "Контакти" stopped at
   the end of the services section. Re-aim until the target stops moving. */
function anchorOffset() {
  const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 82;
  return headerH + 14;
}

function resolveAnchor(hash) {
  if (hash === "#visit" && window.innerWidth <= 980) {
    /* The visit card is taller than a phone screen, so landing on its top edge
       showed the address and the contact forms with nothing between them.
       Frame it on the opening hours instead: address above, contacts below. */
    const hours = document.querySelector(".visit-panel.hours");
    if (hours) return { el: hours, centre: true };
  }
  const el = document.querySelector(hash);
  return el ? { el, centre: false } : null;
}

function anchorTop(entry) {
  const rect = entry.el.getBoundingClientRect();
  const inset = entry.centre
    ? Math.max(anchorOffset(), (window.innerHeight - rect.height) / 2)
    : anchorOffset();
  const limit = document.documentElement.scrollHeight - window.innerHeight;
  return Math.max(0, Math.min(rect.top + window.scrollY - inset + (entry.scrollShift || 0), limit));
}

/* Everything we scroll past would load on the way anyway, so starting those
   images now makes the target settle in one glide instead of creeping down. */
function preloadAbove(target) {
  const reach = target + window.innerHeight;
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    if (img.getBoundingClientRect().top + window.scrollY <= reach) img.loading = "eager";
  });
}

let cancelAnchorScroll = null;

function scrollToAnchor(hash, scrollShift = 0) {
  const entry = resolveAnchor(hash);
  if (!entry) return false;
  entry.scrollShift = scrollShift;

  // a second link must take over, not wrestle the first one for the scrollbar
  if (cancelAnchorScroll) cancelAnchorScroll();

  preloadAbove(anchorTop(entry));

  // touchmove, not touchstart: the tap that asks for the scroll must not cancel it
  const gestures = ["wheel", "touchmove", "keydown", "pointerdown"];
  const root = document.documentElement;
  const from = window.scrollY;
  const started = performance.now();
  const span = Math.min(900, Math.max(420, Math.abs(anchorTop(entry) - from) * 0.35));
  const hardStop = started + 10000;
  let settleUntil = 0;
  let frame = 0;
  let done = false;
  let lastSet = -1;

  /* Every position we set is remembered. If the page is somewhere else on the next
     frame, the visitor scrolled it — often over the order form, whose wheel and touch
     events stay inside the form's frame and never reach this page — so let go at once
     instead of pulling the page back (that was the "stuck" scroll after "Поръчай"). */
  function go(y) {
    window.scrollTo(0, y);
    lastSet = window.scrollY;
  }

  function finish() {
    done = true;
    window.cancelAnimationFrame(frame);
    root.style.scrollBehavior = "";
    root.style.overflowAnchor = "";
    window.removeEventListener("blur", finish);
    gestures.forEach((type) => window.removeEventListener(type, finish));
    if (cancelAnchorScroll === finish) cancelAnchorScroll = null;
  }

  /* Driven frame by frame rather than handed to the browser as one smooth
     scrollTo. The destination is recomputed every frame, so images loading
     higher up can no longer leave the page parked short of the section, and a
     frame lost to the closing menu overlay simply corrects itself. */
  function step(now) {
    if (done) return;
    if (lastSet >= 0 && Math.abs(window.scrollY - lastSet) > 3) return finish();
    const want = anchorTop(entry);
    const progress = Math.min(1, (now - started) / span);

    if (progress < 1) {
      const eased = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;
      go(from + (want - from) * eased);
    } else {
      /* Arrived: keep the element pinned. Anything that loads above shifts the
         target, and following it exactly is what keeps the section framed. */
      const drift = want - window.scrollY;
      go(want);
      if (!settleUntil) settleUntil = now + 1200;
      if (Math.abs(drift) > 2) settleUntil = Math.max(settleUntil, now + 600);
      if (now > settleUntil || now > hardStop) return finish();
    }

    frame = window.requestAnimationFrame(step);
  }

  gestures.forEach((type) => window.addEventListener(type, finish, { passive: true, once: true }));
  // tapping or clicking into the order form moves the focus into its frame
  window.addEventListener("blur", finish, { once: true });
  cancelAnchorScroll = finish;
  root.style.scrollBehavior = "auto";
  // only this script moves the page while it glides (the browser's own scroll anchoring would look like a visitor scroll)
  root.style.overflowAnchor = "none";
  frame = window.requestAnimationFrame(step);

  return true;
}

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  // the product links run their own slide-aware scrolling
  if (!link || link.dataset.productTarget !== undefined) return;
  const hash = link.getAttribute("href");
  if (hash.length < 2 || !scrollToAnchor(hash)) return;
  event.preventDefault();
  // keep the back button working the way a plain anchor would
  if (location.hash !== hash) history.pushState(null, "", hash);
});

document.querySelectorAll(".lang").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

const header = document.querySelector(".site-header");
// Keep anchor offsets and the mobile menu aligned with the wrapped announcement.
if (header && "ResizeObserver" in window) {
  new ResizeObserver(() => {
    document.documentElement.style.setProperty("--header-h", `${Math.ceil(header.getBoundingClientRect().height) + 10}px`);
  }).observe(header);
}

function updateHeaderState() {
  header.classList.toggle("scrolled", window.scrollY > 24);
}

window.addEventListener("scroll", updateHeaderState, { passive: true });
updateHeaderState();

const heroVideos = {
  main: document.querySelector("[data-hero-video='main']")
};

// Responsive hero clip + resilient autoplay.
//  - phones load the vertical cut, desktops the wide one (only the matching clip is fetched)
//  - keeps trying to play through the first-load race, tab switches and
//    Low Power Mode / battery-saver (which pauses autoplay). It never gives up:
//    it retries on every readiness event, on visibility, and on the first user gesture.
const heroSources = {
  desktopSafe: "assets/videos/V2ekleria_home_desktop_1920x1080.mp4",
  mobile: "assets/videos/v2ekleria_home_mobile_1080x1920.mp4"
};
// the films open with their own ~0.6s fade from black, so the hero simply starts dark
// and the film fades itself in — nothing is layered over moving footage (no shimmer).
// Only if playback has not started shortly after load (iPhone Low Power Mode etc.)
// does the still poster fade in, so visitors never face an empty screen.
const HERO_POSTER_FALLBACK_MS = 1500;
const heroMobileMQ = window.matchMedia("(max-width: 760px)");
const wantedHeroSrc = () => heroMobileMQ.matches ? heroSources.mobile : heroSources.desktopSafe;

/* Only ever restart a clip the visitor can actually see. Reviving the hero
   while it is scrolled away burns battery for nothing and holds on to one of
   the few video decoders iOS Safari hands out, which is what left the atelier
   player sitting on a black frame. */
function videoOnScreen(video) {
  const rect = video.getBoundingClientRect();
  return rect.bottom > 0 && rect.top < window.innerHeight;
}

function kickHeroVideo(video) {
  if (!video || document.hidden) return;
  // re-assert the flags every time — Low Power Mode can clear the effective muted state
  video.muted = true;
  video.defaultMuted = true;
  video.setAttribute("muted", "");
  video.playsInline = true;
  video.setAttribute("playsinline", "");
  video.loop = true;
  if (!videoOnScreen(video)) return;
  const p = video.play();
  if (p && typeof p.catch === "function") p.catch(() => {});
}

function applyHeroSource() {
  const src = wantedHeroSrc();
  Object.values(heroVideos).forEach((video) => {
    if (!video) return;
    const cur = video.currentSrc || video.getAttribute("src") || "";
    if (!cur.endsWith(src)) {
      video.setAttribute("src", src);
      video.load();
    }
    kickHeroVideo(video);
  });
}

if (heroVideos.main) {
  const mainVideo = heroVideos.main;
  const heroSection = mainVideo.closest(".hero");

  applyHeroSource();

  // poster only as a fallback when the film is blocked / not started yet
  if (heroSection) {
    setTimeout(() => {
      if (mainVideo.paused || mainVideo.currentTime === 0) heroSection.classList.add("is-film-blocked");
    }, HERO_POSTER_FALLBACK_MS);
    mainVideo.addEventListener("playing", () => heroSection.classList.remove("is-film-blocked"));
  }

  // retry playback on every readiness milestone — this is what fixes the
  // "black frame until you refresh" first-load race.
  ["loadedmetadata", "loadeddata", "canplay", "canplaythrough", "stalled", "suspend"].forEach((ev) =>
    mainVideo.addEventListener(ev, () => kickHeroVideo(mainVideo))
  );

  // if the system pauses it (Low Power Mode / under-20% battery saver), nudge it back
  mainVideo.addEventListener("pause", () => {
    if (!document.hidden && !mainVideo.ended) {
      setTimeout(() => { if (!document.hidden && mainVideo.paused) kickHeroVideo(mainVideo); }, 250);
    }
  });

  // resume when the tab becomes visible again
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) Object.values(heroVideos).forEach(kickHeroVideo);
  });

  /* iOS Low Power Mode refuses autoplay outright and only lets a video start
     from a real user gesture, so play() has to be called straight out of the
     handler. Scrolling is not a gesture the platform accepts, and it fires
     constantly, so the listeners below are the discrete ones that do count. */
  const resumeOnGesture = () => Object.values(heroVideos).forEach(kickHeroVideo);
  ["pointerdown", "touchstart", "touchend", "click", "keydown"].forEach((ev) =>
    window.addEventListener(ev, resumeOnGesture, { passive: true })
  );

  // keep the two device cuts in sync when crossing the phone/desktop breakpoint
  if (heroMobileMQ.addEventListener) heroMobileMQ.addEventListener("change", applyHeroSource);
  else if (heroMobileMQ.addListener) heroMobileMQ.addListener(applyHeroSource);

  // one more attempt after full load
  window.addEventListener("load", () => kickHeroVideo(mainVideo));

  // short watchdog: if it still hasn't started shortly after load, keep trying for a few seconds
  let kicks = 0;
  const heroWatchdog = setInterval(() => {
    kicks += 1;
    if (mainVideo.paused && !document.hidden) kickHeroVideo(mainVideo);
    if ((!mainVideo.paused && mainVideo.currentTime > 0) || kicks > 14) clearInterval(heroWatchdog);
  }, 700);
}

// Use the original device-specific selection film without cropping or zoom.
const selectionVideo = document.querySelector("[data-selection-video]");
if (selectionVideo) {
  // The opening landscape shot fills 75% of the export; the later portrait
  // shots fill 42%. Normalize their visible width, easing through the transition.
  const frameSelection = () => {
    // Hold each composition during its shot and blend only across scene changes.
    const frames = [
      [0, 1.2, 50], [3.5, 1.2, 50],
      [4.5, 2.05, 50], [7, 2.05, 50], // charcoal: include more eclairs
      [7.5, 2.2, 50], [10, 2.2, 50],
      [10.5, 2.2, 49], [13, 2.2, 49], // milk chocolate: slightly left of centre
      [13.5, 2.2, 50], [16, 2.2, 50],
      [16.5, 2.2, 49], [19, 2.2, 49], // white glaze: favour the central glazed pieces
      [19.5, 2.2, 50]
    ];
    const time = selectionVideo.currentTime;
    let left = frames[0], right = frames[frames.length - 1];
    for (const frame of frames) {
      if (frame[0] <= time) left = frame;
      if (frame[0] >= time) { right = frame; break; }
    }
    const blend = right[0] > left[0] ? Math.min(1, (time - left[0]) / (right[0] - left[0])) : 0;
    selectionVideo.style.setProperty("--selection-zoom", String(left[1] + (right[1] - left[1]) * blend));
    selectionVideo.style.setProperty("--selection-focus-x", `${left[2] + (right[2] - left[2]) * blend}%`);
  };
  selectionVideo.addEventListener("timeupdate", frameSelection);
  selectionVideo.addEventListener("seeked", frameSelection);
  selectionVideo.addEventListener("loadedmetadata", frameSelection);
  const selectionMobile = window.matchMedia("(max-width: 640px)");
  const setSelectionSource = () => {
    selectionVideo.src = selectionMobile.matches
      ? "assets/videos/Ekleria-Mobile-v2-FullHD.mp4"
      : "assets/videos/Ekleria-Website-v2-FullHD.mp4";
    selectionVideo.load();
    const rect = selectionVideo.getBoundingClientRect();
    if (rect.top < innerHeight && rect.bottom > 0) selectionVideo.play().catch(() => {});
  };
  if ("IntersectionObserver" in window) {
    const sourceObserver = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      setSelectionSource();
      sourceObserver.disconnect();
    }, { rootMargin: "400px" });
    sourceObserver.observe(selectionVideo);
  } else setSelectionSource();
  selectionMobile.addEventListener("change", () => { if (selectionVideo.hasAttribute("src")) setSelectionSource(); });
}

// Play each video only while it is on screen. This keeps the number of
// simultaneously decoding videos low, which is what iOS Safari needs - otherwise
// a heavier clip (e.g. the full-HD atelier video) can stay on a black frame.
if ("IntersectionObserver" in window) {
  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      if (entry.isIntersecting && !document.hidden && video.hasAttribute("src")) {
        video.muted = true;
        const playback = video.play();
        if (playback && playback.catch) playback.catch(() => {});
      } else {
        video.pause();
      }
    });
  /* The third atelier clip is visually scaled inside an overflow-hidden frame.
     Its visible intersection is about 16%, so 10% still means "on screen"
     while allowing that clip to start normally. */
  }, { threshold: 0.1 });

  document.querySelectorAll("video").forEach((video) => videoObserver.observe(video));
}

const productStage = document.querySelector("[data-product-stage]");
const productTrack = document.querySelector("[data-product-track]");
const productProgress = document.querySelector("[data-product-progress]");
const productCount = document.querySelector("[data-product-count]");
let productSlides = productTrack ? Array.from(productTrack.children) : [];
let productMaxTranslate = 0;
let productTicking = false;

function refreshProductStageMetrics() {
  if (!productTrack) return;
  productSlides = Array.from(productTrack.children);
  productMaxTranslate = Math.max(productTrack.scrollWidth - productTrack.clientWidth, 0);
}

function updateProductStage() {
  if (!productStage || !productTrack) return;

  const viewportWidth = window.innerWidth;

  if (viewportWidth <= 980) {
    productTrack.style.transform = "translate3d(0, 0, 0)";
    if (productProgress) productProgress.style.width = "100%";
    if (productCount) productCount.textContent = `01 / ${String(productSlides.length).padStart(2, "0")}`;
    return;
  }

  const stageRect = productStage.getBoundingClientRect();
  const scrollable = productStage.offsetHeight - window.innerHeight;
  const rawProgress = Math.min(Math.max(-stageRect.top / Math.max(scrollable, 1), 0), 1);
  productTrack.style.transform = `translate3d(${-productMaxTranslate * rawProgress}px, 0, 0)`;

  // only touch the DOM text/width when the active slide actually changes
  const activeIndex = Math.min(productSlides.length - 1, Math.floor(rawProgress * productSlides.length));
  if (activeIndex !== updateProductStage._last) {
    updateProductStage._last = activeIndex;
    if (productProgress) productProgress.style.width = `${(activeIndex / Math.max(productSlides.length - 1, 1)) * 100}%`;
    if (productCount) productCount.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(productSlides.length).padStart(2, "0")}`;
    // let only the on-screen slide run its (heavy) levitate/beam animations
    for (var i = 0; i < productSlides.length; i++) {
      productSlides[i].classList.toggle("is-active", i === activeIndex);
    }
  }
}

function requestProductStageUpdate() {
  if (productTicking) return;
  productTicking = true;
  requestAnimationFrame(() => {
    updateProductStage();
    productTicking = false;
  });
}

window.addEventListener("scroll", requestProductStageUpdate, { passive: true });
window.addEventListener("resize", () => {
  refreshProductStageMetrics();
  updateProductStage();
});
refreshProductStageMetrics();
updateProductStage();

document.querySelectorAll("[data-product-target]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (!productStage || !productTrack) return;

    event.preventDefault();

    const targetIndex = Math.min(Math.max(Number(link.dataset.productTarget) || 0, 0), productSlides.length - 1);

    if (window.innerWidth <= 980) {
      // The first visit loads images above the product and shifts its position.
      // Use the settling anchor scroll for the mobile header's New shortcut.
      if (link.classList.contains("mobile-new-seal")) {
        setMenu(false);
        scrollToAnchor("#mini-eclairs", 35);
        return;
      }
      productSlides[targetIndex]?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const scrollable = productStage.offsetHeight - window.innerHeight;
    const progress = productSlides.length <= 1 ? 0 : targetIndex / (productSlides.length - 1);
    const targetTop = productStage.getBoundingClientRect().top + window.scrollY + (scrollable * progress);
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  });
});

const heroServices = {
  bg: [
    "Поръчайте еклери за дома",
    "Зареждаме магазини, сладкарници и кафетерии",
    "Производство на еклери по поръчка",
    "Не се колебайте да се свържете с нас"
  ],
  en: [
    "Order eclairs for home",
    "We supply shops, patisseries and cafés",
    "Custom eclair production to order",
    "Don't hesitate to contact us"
  ]
};

const servicesTrack = document.querySelector("[data-services-rotator]");
let servicesIndex = 0;

// Hidden copies of every phrase keep the pill at the width of the longest one,
// so it never changes size while the texts rotate.
function buildServiceSizers() {
  if (!servicesTrack) return;
  servicesTrack.querySelectorAll(".hero-services-sizer").forEach((el) => el.remove());
  const list = heroServices[currentLanguage] || heroServices.bg;
  list.forEach((phrase) => {
    const sizer = document.createElement("span");
    sizer.className = "hero-services-text hero-services-sizer";
    sizer.setAttribute("aria-hidden", "true");
    sizer.textContent = phrase;
    servicesTrack.appendChild(sizer);
  });
}

function renderService(animate) {
  if (!servicesTrack) return;
  const list = heroServices[currentLanguage] || heroServices.bg;
  const text = servicesTrack.querySelector(".hero-services-text:not(.hero-services-sizer)");
  if (!text) return;
  const next = list[servicesIndex % list.length];
  if (!animate) {
    text.textContent = next;
    return;
  }
  text.classList.add("is-out");
  setTimeout(() => {
    text.textContent = next;
    text.classList.remove("is-out");
    text.classList.add("is-in");
    requestAnimationFrame(() => requestAnimationFrame(() => text.classList.remove("is-in")));
  }, 450);
}

if (servicesTrack) {
  setInterval(() => {
    if (document.hidden || !videoOnScreen(servicesTrack)) return;
    servicesIndex = (servicesIndex + 1) % heroServices.bg.length;
    renderService(true);
  }, 2800);
}

setLanguage(currentLanguage);
buildServiceSizers();
renderService(false);

// "Посетете ни" scrolls to the contacts and briefly highlights the phone.
document.querySelectorAll("[data-contact-cta]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const phone = document.querySelector('.contact-grid a[href^="tel"]');
    if (!phone) return;
    setTimeout(() => {
      phone.classList.add("is-highlighted");
      setTimeout(() => phone.classList.remove("is-highlighted"), 2600);
    }, 700);
  });
});

// Atelier: single player that plays the clips one after another (0 → 1 → 2 → 3 → loop).
document.querySelectorAll(".visit-review-qr").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.stopPropagation();
  });
});

const atelierPlayer = document.querySelector("[data-atelier-player]");
const atelierPlaylist = [
  "assets/videos/atelier-1.mp4",
  "assets/videos/atelier-0.mp4?v=20260824",
  "assets/videos/atelier-3.mp4",
  "assets/videos/atelier-2.mp4",
];
/* Which band of the portrait frame the wide crop keeps. 50% is the middle;
   a lower number slides the picture down, a higher one lifts it up. */
const atelierFraming = {};
/* Fit the portrait clips first, then enlarge them around their center. This
   keeps the player intact while reducing the empty space on both sides. */
const atelierFit = {
  "atelier-1.mp4": "contain",
  "atelier-0.mp4": "contain",
  "atelier-3.mp4": "contain",
  "atelier-2.mp4": "contain",
};
const atelierScale = {
  "atelier-1.mp4": "2.5",
  "atelier-0.mp4": "2.5",
  "atelier-3.mp4": "2.8",
  "atelier-2.mp4": "2.5",
};
const atelierDesktopOnlyZoom = new Set([
  "atelier-1.mp4",
  "atelier-0.mp4",
]);
const atelierMobileLayoutMQ = window.matchMedia("(max-width: 640px)");
let atelierIndex = 0;

if (atelierPlayer) {
  const atCount = document.querySelector("[data-atelier-count]");
  const atPP = document.querySelector("[data-atelier-playpause]");
  function atFrame(src) {
    const name = src.split("/").pop();
    const keepMobileFraming = atelierMobileLayoutMQ.matches && atelierDesktopOnlyZoom.has(name);
    atelierPlayer.style.setProperty("--atelier-y", atelierFraming[name] || "50%");
    atelierPlayer.style.setProperty("--atelier-fit", keepMobileFraming ? "cover" : (atelierFit[name] || "cover"));
    atelierPlayer.style.setProperty("--atelier-scale", keepMobileFraming ? "1" : (atelierScale[name] || "1"));
  }

  const refreshAtelierFrame = () => atFrame(atelierPlaylist[atelierIndex]);
  if (atelierMobileLayoutMQ.addEventListener) atelierMobileLayoutMQ.addEventListener("change", refreshAtelierFrame);
  else if (atelierMobileLayoutMQ.addListener) atelierMobileLayoutMQ.addListener(refreshAtelierFrame);

  atelierPlayer.src = atelierPlaylist[0];
  atFrame(atelierPlaylist[0]);

  function atLoad(index) {
    atelierIndex = (index + atelierPlaylist.length) % atelierPlaylist.length;
    const nextSrc = atelierPlaylist[atelierIndex];
    atelierPlayer.src = nextSrc;
    atFrame(nextSrc);

    // A source change can interrupt the immediate play() request in some
    // browsers. Retry once the selected clip is actually ready to decode.
    const playLoadedClip = () => {
      if (atelierPlayer.getAttribute("src") !== nextSrc || document.hidden || !videoOnScreen(atelierPlayer)) return;
      atelierPlayer.muted = true;
      const playback = atelierPlayer.play();
      if (playback && playback.catch) playback.catch(() => {});
    };
    atelierPlayer.addEventListener("canplay", playLoadedClip, { once: true });
    atelierPlayer.load();
    playLoadedClip();
    if (atCount) atCount.textContent = `${atelierIndex + 1} / ${atelierPlaylist.length}`;
  }

  atelierPlayer.addEventListener("ended", () => atLoad(atelierIndex + 1));
  const atNext = document.querySelector("[data-atelier-next]");
  const atPrev = document.querySelector("[data-atelier-prev]");
  if (atNext) atNext.addEventListener("click", () => atLoad(atelierIndex + 1));
  if (atPrev) atPrev.addEventListener("click", () => atLoad(atelierIndex - 1));
  if (atPP) {
    atPP.addEventListener("click", () => {
      if (atelierPlayer.paused) atelierPlayer.play().catch(() => {});
      else atelierPlayer.pause();
    });
  }
  // tap/click the video itself toggles play/pause (main control on touch devices)
  atelierPlayer.addEventListener("click", () => {
    if (atelierPlayer.paused) atelierPlayer.play().catch(() => {});
    else atelierPlayer.pause();
  });
  atelierPlayer.addEventListener("play", () => atPP && atPP.classList.remove("paused"));
  atelierPlayer.addEventListener("pause", () => atPP && atPP.classList.add("paused"));

  if (atCount) atCount.textContent = `1 / ${atelierPlaylist.length}`;
}

/* ============================================================
   Scroll reveal — sections & cards float up into view like a
   buoy settling on a wave. Progressive enhancement: if this
   never runs, CSS keeps everything visible.
   ============================================================ */
(function initScrollReveal() {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  function run() {
    var groups = [
      ".hero-content > *",
      ".section-heading > *",
      ".section-copy > *",
      ".products-intro > *",
      ".product-categories a",
      ".product",
      ".product-detail",
      ".product-flavors article",
      ".service-list article",
      ".visit-card",
      ".visit-aside > *",
      ".video-player",
      ".products-overview"
    ];
    var nodes = [];
    groups.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        if (!el.hasAttribute("data-reveal")) nodes.push(el);
      });
    });
    if (!nodes.length) return;

    document.documentElement.classList.add("js-reveal");

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        // small stagger among siblings for a "spilling" cascade
        var sibs = Array.prototype.slice.call(el.parentNode ? el.parentNode.children : []);
        var idx = Math.max(0, sibs.indexOf(el));
        el.style.setProperty("--reveal-delay", Math.min(idx * 80, 320) + "ms");
        el.classList.add("is-visible");
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    nodes.forEach(function (el) {
      el.setAttribute("data-reveal", "");
      // anything already on screen at load reveals immediately (no flash)
      var r = el.getBoundingClientRect();
      // the hero is always on screen at load — its bottom band must never wait for a scroll
      if (el.closest(".hero") || (r.top < window.innerHeight * 0.92 && r.bottom > 0)) {
        el.classList.add("is-visible");
      } else {
        io.observe(el);
      }
    });

    // safety net: if the observer never fires (broken/unsupported edge cases),
    // reveal anything still hidden after a while so content can't get stuck
    setTimeout(function () {
      document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach(function (el) {
        el.classList.add("is-visible");
      });
    }, 15000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();

/* ============================================================
   Extra flair — scroll-progress bar + magnetic buttons.
   Pure enhancement; guarded so nothing breaks if unsupported.
   ============================================================ */
(function initFlair() {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function run() {
    // --- scroll progress bar ---
    if (!reduce) {
      var bar = document.createElement("div");
      bar.className = "scroll-progress";
      document.body.appendChild(bar);
      var ticking = false;
      function update() {
        var h = document.documentElement;
        var max = h.scrollHeight - h.clientHeight;
        var p = max > 0 ? h.scrollTop / max : 0;
        bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
        ticking = false;
      }
      window.addEventListener("scroll", function () {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
      }, { passive: true });
      window.addEventListener("resize", update, { passive: true });
      update();
    }

    // --- magnetic buttons + language pills (fine-pointer only) ---
    var fine = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (fine && !reduce) {
      var magnets = document.querySelectorAll(".button, .lang, .menu-toggle");
      magnets.forEach(function (el) {
        el.style.transition = (el.style.transition ? el.style.transition + "," : "") + " transform .25s cubic-bezier(.22,1,.36,1)";
        el.addEventListener("pointermove", function (e) {
          var r = el.getBoundingClientRect();
          var mx = e.clientX - (r.left + r.width / 2);
          var my = e.clientY - (r.top + r.height / 2);
          el.style.transform = "translate(" + (mx * 0.18).toFixed(1) + "px," + (my * 0.28).toFixed(1) + "px)";
        });
        el.addEventListener("pointerleave", function () {
          el.style.transform = "";
        });
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();

/* ============================================================
   Sequential ingredient highlight — each listed item lights up
   one at a time, first → last, on a loop (no two active at once).
   Applies to every eclair slide that has a list (Карамел, Руло, …).
   ============================================================ */
(function initIngredientSweep() {
  function run() {
    var lists = document.querySelectorAll(".product-slide-copy ul");
    if (!lists.length) return;

    lists.forEach(function (ul) {
      var items = Array.prototype.slice.call(ul.querySelectorAll("li"));
      if (!items.length) return;

      var i = 0;
      function step() {
        if (document.hidden || !videoOnScreen(ul)) return;
        items.forEach(function (li) { li.classList.remove("is-marked"); });
        items[i % items.length].classList.add("is-marked");
        i++;
      }
      step(); // start on the first item
      setInterval(step, 2000);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();

/* ============================================================
   EXPERIMENT — trio eclairs: show each eclair x3 on the podium
   (roll is excluded via .roll-render). Remove this block + the
   matching CSS "EXPERIMENT" layer to revert.
   ============================================================ */
(function initTrioEclairs() {
  function run() {
    var pedestals = document.querySelectorAll(".eclair-pedestal.boutique-render:not(.roll-render):not(.mini-render)");
    pedestals.forEach(function (fig) {
      if (fig.classList.contains("trio")) return;
      var img = fig.querySelector("img");
      if (!img) return;
      for (var k = 0; k < 2; k++) {
        var clone = img.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        fig.appendChild(clone);
      }
      fig.classList.add("trio");
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();

/* ============================================================
   Auto-hide the header on scroll down, reveal on scroll up.
   ============================================================ */
(function initHeaderAutohide() {
  var header = document.querySelector(".site-header");
  if (!header) return;
  var lastY = window.scrollY;
  var ticking = false;
  var introDismissed = window.scrollY > 1;
  var wheelGestureLocked = false;
  var wheelGestureTimer = 0;
  var wheelIntent = "";
  var wheelIntentUntil = 0;
  var touchY = null;
  var touchIntent = "";
  var touchIntentUntil = 0;
  // After a menu/anchor link is tapped the page auto-scrolls; keep the header
  // visible through that ride and only resume hiding once the user moves again.
  var suppress = false;
  document.addEventListener("click", function (event) {
    var link = event.target && event.target.closest && event.target.closest('a[href^="#"]');
    if (link) {
      suppress = true;
      header.classList.remove("header-hidden");
    }
  }, true);
  ["touchmove", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, function () { suppress = false; }, { passive: true });
  });

  /* Mobile Safari/Chrome can batch small scroll deltas, so the generic
     five-pixel threshold sometimes misses the first reverse swipe. Read the
     finger direction directly and reveal the header on that first upward
     intent, before momentum scrolling has finished. */
  window.addEventListener("touchstart", function (event) {
    if (window.innerWidth > 980 || !event.touches.length) return;
    touchY = event.touches[0].clientY;
    suppress = false;
  }, { passive: true });

  window.addEventListener("touchmove", function (event) {
    if (window.innerWidth > 980 || touchY === null || !event.touches.length) return;
    var nextTouchY = event.touches[0].clientY;
    var delta = nextTouchY - touchY;
    if (Math.abs(delta) < 3) return;

    touchIntent = delta > 0 ? "up" : "down";
    touchIntentUntil = performance.now() + 260;
    if (!document.body.classList.contains("menu-open")) {
      header.classList.toggle("header-hidden", touchIntent === "down");
    }
    touchY = nextTouchY;
  }, { passive: true });

  window.addEventListener("touchend", function () { touchY = null; }, { passive: true });

  function finishIntroWheelGestureSoon() {
    window.clearTimeout(wheelGestureTimer);
    wheelGestureTimer = window.setTimeout(function () {
      wheelGestureLocked = false;
    }, 180);
  }

  /* At the very top, the first downward mouse-wheel gesture dismisses only
     the floating navigation. A fresh second gesture starts page movement. */
  window.addEventListener("wheel", function (event) {
    suppress = false;
    var headerWasHidden = header.classList.contains("header-hidden");
    if (Math.abs(event.deltaY) >= 1) {
      wheelIntent = event.deltaY > 0 ? "down" : "up";
      wheelIntentUntil = performance.now() + 260;

      if (!document.body.classList.contains("menu-open")) {
        header.classList.toggle("header-hidden", wheelIntent === "down");
      }
    }

    /* A single reverse gesture must reveal the navigation immediately. It
       must not wait for the page to accumulate several pixels of movement. */
    if (event.deltaY < 0) {
      wheelGestureLocked = false;
      header.classList.remove("header-hidden");
      return;
    }

    if (window.innerWidth <= 980 || event.deltaY <= 0) return;

    if (wheelGestureLocked) {
      event.preventDefault();
      finishIntroWheelGestureSoon();
      return;
    }

    if (window.scrollY <= 1 && !headerWasHidden) {
      event.preventDefault();
      introDismissed = true;
      wheelGestureLocked = true;
      header.classList.add("header-hidden");
      finishIntroWheelGestureSoon();
    }
  }, { passive: false });

  function update() {
    var y = Math.max(0, window.scrollY);
    if (y <= 1 && y < lastY) introDismissed = false;

    if (performance.now() < wheelIntentUntil && wheelIntent) {
      header.classList.toggle("header-hidden", wheelIntent === "down");
      lastY = y;
      ticking = false;
      return;
    }

    if (window.innerWidth <= 980 && performance.now() < touchIntentUntil && touchIntent) {
      header.classList.toggle("header-hidden", touchIntent === "down");
      lastY = y;
      ticking = false;
      return;
    }

    if (suppress || document.body.classList.contains("menu-open") || (y <= 1 && !introDismissed)) {
      header.classList.remove("header-hidden");
    } else if (y > lastY + .5) {
      header.classList.add("header-hidden");   // scrolling down
    } else if (y < lastY - .5) {
      header.classList.remove("header-hidden"); // scrolling up
    }
    lastY = y;
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
})();

// Pause decorative work outside the viewport; resume the same animation on return.
if ("IntersectionObserver" in window) {
  const motionObserver = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.classList.toggle("motion-idle", !entry.isIntersecting);
  }, { rootMargin: "160px" });
  document.querySelectorAll("section, .product-slide, .marquee").forEach(el => motionObserver.observe(el));
}
document.addEventListener("visibilitychange", () => {
  document.documentElement.classList.toggle("page-inactive", document.hidden);
  document.querySelectorAll("video").forEach(video => {
    if (document.hidden) {
      video.dataset.resumeAfterHidden = String(!video.paused);
      video.pause();
    } else if (video.dataset.resumeAfterHidden === "true" && videoOnScreen(video)) {
      video.play().catch(() => {});
    }
  });
});
// Restore the actual mobile reading position on reload, not a stale menu hash.
(function initMobileReloadPosition() {
  const mobile = window.matchMedia("(max-width: 980px)");
  const blocks = Array.from(document.querySelectorAll("main section:not([hidden]), .product-slide"));
  const storageKey = "ekleria:mobile-position:" + location.pathname;
  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem(storageKey)); } catch (_) {}
  const reloading = performance.getEntriesByType("navigation")[0]?.type === "reload";
  let restoring = false;
  function remember() {
    if (!mobile.matches || restoring) return;
    const y = window.scrollY;
    let index = -1;
    let top = 0;
    blocks.forEach((block, i) => {
      const candidate = block.getBoundingClientRect().top + y;
      if (block.getClientRects().length && candidate <= y + 1 && candidate >= top) {
        index = i;
        top = candidate;
      }
    });
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({ y, index, offset: y - top }));
    } catch (_) { /* Do not interrupt navigation when browser storage is blocked. */ }
  }
  window.addEventListener("pagehide", remember);
  document.addEventListener("visibilitychange", () => { if (document.hidden) remember(); });
  if (!mobile.matches || !reloading || !saved || !Number.isFinite(saved.y)) return;
  restoring = true;
  history.scrollRestoration = "manual";
  const root = document.documentElement;
  const previousBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  // Reserve and load the content above the saved reading point before settling.
  preloadAbove(saved.y + window.innerHeight * 2);
  let frame = 0;
  let stableSince = 0;
  let lastTarget = -1;
  let stopped = false;
  const deadline = performance.now() + 8000;
  const gestures = ["touchstart", "wheel", "keydown", "pointerdown"];
  function finish() {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(frame);
    root.style.scrollBehavior = previousBehavior;
    history.scrollRestoration = "auto";
    restoring = false;
    gestures.forEach(type => window.removeEventListener(type, finish));
  }
  function restore(now) {
    if (stopped) return;
    const block = blocks[saved.index];
    const target = saved.y < 2 ? 0 : block
      ? block.getBoundingClientRect().top + window.scrollY + saved.offset
      : saved.y;
    window.scrollTo(0, target);
    if (Math.abs(target - lastTarget) > 1) stableSince = now;
    lastTarget = target;
    if ((document.readyState === "complete" && document.fonts.status === "loaded" && now - stableSince > 1200) || now > deadline) {
      finish();
      return;
    }
    frame = requestAnimationFrame(restore);
  }
  gestures.forEach(type => window.addEventListener(type, finish, { passive: true, once: true }));
  frame = requestAnimationFrame(restore);
})();

// Thin playback timelines; only advance frames while a clip is actually playing.
document.querySelectorAll("[data-atelier-player], [data-selection-video]").forEach(video => {
  const fill = video.parentElement.querySelector(".video-timeline span");
  if (!fill) return;
  let frame = 0;
  function paint() {
    const progress = Number.isFinite(video.duration) && video.duration > 0
      ? Math.min(1, Math.max(0, video.currentTime / video.duration)) : 0;
    fill.style.transform = `scaleX(${progress})`;
  }
  function tick() {
    paint();
    frame = !video.paused && !video.ended && !document.hidden ? requestAnimationFrame(tick) : 0;
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    paint();
  }
  video.addEventListener("playing", () => { stop(); tick(); });
  ["pause", "ended", "waiting", "emptied"].forEach(event => video.addEventListener(event, stop));
  ["loadedmetadata", "durationchange", "timeupdate", "seeked"].forEach(event => video.addEventListener(event, paint));
  paint();
});

/* ---------- Google reviews strip: very slow seamless drift + subtle scroller ---------- */
(function () {
  var track = document.querySelector("[data-reviews-track]");
  if (!track) return;
  var viewport = track.parentElement;
  var scroller = document.querySelector("[data-reviews-scroller]");
  var thumb = scroller ? scroller.querySelector(".reviews-scroller-thumb") : null;

  Array.prototype.slice.call(track.children).forEach(function (card) {
    var clone = card.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
  });

  var SPEED = 18;            // px per second — "съвсем бавно"
  var RESUME_AFTER = 2500;   // ms after the visitor lets go
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var shift = 1, step = 300, maxPos = 1, pos = 0, last = 0;
  var hovering = false, held = false, visible = true, dragging = false, resumeTimer;

  function wrap(v) { return ((v % shift) + shift) % shift; }

  function measure() {
    var cards = track.children, half = cards.length / 2;
    shift = (cards[half].offsetLeft - cards[0].offsetLeft) || 1;
    step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 300;
    // scroller range: from the first review to the point where the LAST review
    // (the 6th, not its clone) sits fully inside the strip with the same side padding
    var lastCard = cards[half - 1];
    var pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    var setWidth = lastCard.offsetLeft + lastCard.offsetWidth - cards[0].offsetLeft;
    maxPos = Math.max(1, Math.min(shift, setWidth + 2 * pad - viewport.clientWidth));
    pos = wrap(pos);
    paint();
  }

  function paint() {
    track.style.transform = "translate3d(" + (-pos).toFixed(2) + "px, 0, 0)";
    if (!scroller) return;
    var w = scroller.clientWidth;
    var f = Math.min(1, pos / maxPos); // while the loop wraps back, the thumb rests at the end
    var tw = Math.max(26, Math.min(w, w * viewport.clientWidth / (maxPos + viewport.clientWidth)));
    thumb.style.width = tw + "px";
    thumb.style.transform = "translateX(" + ((w - tw) * f).toFixed(2) + "px)";
    scroller.setAttribute("aria-valuenow", String(Math.round(f * 100)));
  }

  function hold() { held = true; clearTimeout(resumeTimer); }
  function release() {
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(function () { held = false; }, RESUME_AFTER);
  }

  var momentum = 0; // px/s left over from a finger flick, decays to zero

  function frame(t) {
    var dt = last ? Math.min(0.1, (t - last) / 1000) : 0;
    if (momentum && dt) {
      pos = wrap(pos + momentum * dt);
      momentum *= Math.pow(0.04, dt);
      if (Math.abs(momentum) < 8) momentum = 0;
      paint();
    } else if (dt && visible && !hovering && !held && !reduceMotion && !document.hidden) {
      pos = wrap(pos + SPEED * dt);
      paint();
    }
    last = t;
    requestAnimationFrame(frame);
  }

  measure();
  requestAnimationFrame(frame);
  window.addEventListener("resize", measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
    }).observe(viewport);
  }

  viewport.addEventListener("mouseenter", function () { hovering = true; });
  viewport.addEventListener("mouseleave", function () { hovering = false; });
  viewport.addEventListener("touchstart", hold, { passive: true });
  viewport.addEventListener("touchend", release, { passive: true });

  // drag the reviews directly with a finger (or the mouse); a quick flick glides on.
  // Vertical swipes are left to the page, so scrolling past the strip still works.
  var drag = null;
  viewport.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, pos: pos, lastX: e.clientX, lastT: performance.now(), v: 0, active: false };
    momentum = 0;
    hold();
  });
  viewport.addEventListener("pointermove", function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.active) {
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) return;
      drag.active = true;
      viewport.classList.add("is-dragging");
      try { viewport.setPointerCapture(e.pointerId); } catch (err) {}
    }
    var now = performance.now();
    drag.v = (e.clientX - drag.lastX) / Math.max(1, now - drag.lastT) * 1000;
    drag.lastX = e.clientX;
    drag.lastT = now;
    pos = wrap(drag.pos - dx);
    paint();
    e.preventDefault();
  });
  function endStripDrag(e) {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    if (drag.active) {
      var fresh = performance.now() - drag.lastT < 120;
      momentum = e && e.type === "pointercancel" || !fresh ? 0 : -Math.max(-2400, Math.min(2400, drag.v));
      viewport.classList.remove("is-dragging");
    }
    drag = null;
    release();
  }
  viewport.addEventListener("pointerup", endStripDrag);
  viewport.addEventListener("pointercancel", endStripDrag);

  if (!scroller) return;

  var grabOffset = 0;
  function setFromPointer(clientX) {
    var r = scroller.getBoundingClientRect(), tw = thumb.offsetWidth;
    var f = (clientX - r.left - grabOffset) / Math.max(1, r.width - tw);
    pos = Math.max(0, Math.min(1, f)) * maxPos;
    paint();
  }
  scroller.addEventListener("pointerdown", function (e) {
    var tr = thumb.getBoundingClientRect();
    // grab the thumb where it was touched; a click on the line centres the thumb there
    grabOffset = (e.clientX >= tr.left && e.clientX <= tr.right) ? e.clientX - tr.left : tr.width / 2;
    dragging = true;
    hold();
    scroller.classList.add("is-dragging");
    if (scroller.setPointerCapture) scroller.setPointerCapture(e.pointerId);
    setFromPointer(e.clientX);
    e.preventDefault();
  });
  scroller.addEventListener("pointermove", function (e) {
    if (dragging) setFromPointer(e.clientX);
  });
  function endDrag() {
    if (!dragging) return;
    dragging = false;
    scroller.classList.remove("is-dragging");
    release();
  }
  scroller.addEventListener("pointerup", endDrag);
  scroller.addEventListener("pointercancel", endDrag);
  scroller.addEventListener("keydown", function (e) {
    var dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    hold();
    pos = wrap(pos + dir * step);
    paint();
    release();
  });
})();

// Holiday hours note: hides itself automatically once the holidays are over.
(function () {
  var note = document.querySelector("[data-holiday-end]");
  if (!note) return;
  var end = new Date(note.getAttribute("data-holiday-end") + "T00:00:00");
  if (!isNaN(end) && Date.now() >= end.getTime()) note.hidden = true;
})();

/* ============================================================
   Services: rotating facts in each card, gold highlight of a card,
   and the "Фирми" menu link that points at the HoReCa card.
   ============================================================ */
(function initServiceCards() {
  var cards = Array.prototype.slice.call(document.querySelectorAll(".service-list--photo article"));
  if (!cards.length) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --- rotating facts: one pill per card, the cards change one after another --- */
  var tickers = Array.prototype.slice.call(document.querySelectorAll("[data-ticker]"));
  var onScreen = false;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) { onScreen = entries[0].isIntersecting; }, { rootMargin: "100px" })
      .observe(document.querySelector(".service-list--photo"));
  } else onScreen = true;
  function step(ticker) {
    var items = ticker.querySelectorAll(".service-ticker-track > span");
    if (items.length < 2) return;
    var cur = ticker.querySelector(".service-ticker-track > span.is-on") || items[0];
    var i = Array.prototype.indexOf.call(items, cur);
    var next = items[(i + 1) % items.length];
    cur.classList.remove("is-on");
    cur.classList.add("is-out");
    next.classList.remove("is-out");
    next.classList.add("is-on");
    setTimeout(function () { cur.classList.remove("is-out"); }, 500);
  }
  if (!reduce && tickers.length) {
    setInterval(function () {
      if (!onScreen || document.hidden) return;
      tickers.forEach(function (t, n) { setTimeout(function () { step(t); }, n * 320); });
    }, 2800);
  }

  /* --- gold frame: hover (CSS), a click on a card keeps it marked --- */
  function pick(card, flash) {
    cards.forEach(function (c) { if (c !== card) c.classList.remove("is-picked", "is-flash"); });
    if (!card) return;
    card.classList.add("is-picked");
    if (flash && !reduce) {
      card.classList.remove("is-flash");
      void card.offsetWidth;
      card.classList.add("is-flash");
      setTimeout(function () { card.classList.remove("is-flash"); }, 2300);
    }
  }
  cards.forEach(function (card) {
    card.addEventListener("click", function (e) {
      if (e.target.closest("a")) return;           // buttons keep doing their own job
      if (card.classList.contains("is-picked")) card.classList.remove("is-picked");
      else pick(card, false);
    });
  });
  /* used by the menu link and by the holiday wish */
  window.ekleriaHighlightService = function (id) {
    var card = document.getElementById(id);
    if (!card) return;
    setTimeout(function () { pick(card, true); }, 450);
  };

  /* --- links that point at one particular card (e.g. "Фирмени поръчки…" in the gold ribbon) --- */
  document.querySelectorAll("[data-highlight]").forEach(function (link) {
    var card = document.getElementById(link.getAttribute("data-highlight"));
    if (!card) return;
    link.addEventListener("mouseenter", function () { card.classList.add("is-lit"); });
    link.addEventListener("mouseleave", function () { card.classList.remove("is-lit"); });
    link.addEventListener("click", function () { window.ekleriaHighlightService(card.id); });
  });

  /* --- "Фирми": hover lights up the HoReCa card, a click takes you there and marks it --- */
  var firmsCard = document.getElementById("service-horeca");
  document.querySelectorAll("[data-firms-link]").forEach(function (link) {
    link.addEventListener("mouseenter", function () { if (firmsCard) firmsCard.classList.add("is-lit"); });
    link.addEventListener("mouseleave", function () { if (firmsCard) firmsCard.classList.remove("is-lit"); });
    link.addEventListener("focus", function () { if (firmsCard) firmsCard.classList.add("is-lit"); });
    link.addEventListener("blur", function () { if (firmsCard) firmsCard.classList.remove("is-lit"); });
    link.addEventListener("click", function () { window.ekleriaHighlightService("service-horeca"); });
  });
})();

/* While the page is being scrolled, the gold text sheen (the only animation that has to
   repaint) waits; it continues from the same spot as soon as the scrolling stops. */
(function pauseSheenWhileScrolling() {
  var root = document.documentElement, timer = 0, on = false;
  window.addEventListener("scroll", function () {
    if (!on) { on = true; root.classList.add("is-scrolling"); }
    clearTimeout(timer);
    timer = setTimeout(function () { on = false; root.classList.remove("is-scrolling"); }, 160);
  }, { passive: true });
})();

/* a mouse click on a ribbon link should not leave a focus frame around it */
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest(".market-announcement a");
  if (a && e.detail) a.blur();
});
