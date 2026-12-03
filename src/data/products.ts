import type { ArtKind } from "@/components/art/PackagingArt";

export type Locale = "hy" | "ru" | "en";
export type L10n = Record<Locale, string>;

export type CategoryId =
  | "containers"
  | "cups"
  | "bags"
  | "sushi"
  | "pizza"
  | "bowls"
  | "custom"
  | "other";

export const categories: { id: CategoryId; name: L10n }[] = [
  { id: "containers", name: { hy: "Սննդի տարաներ", ru: "Пищевые контейнеры", en: "Food Containers" } },
  { id: "cups", name: { hy: "Թղթե բաժակներ", ru: "Бумажные стаканы", en: "Paper Cups" } },
  { id: "bags", name: { hy: "Կրաֆտ տոպրակներ", ru: "Крафт-пакеты", en: "Kraft Bags" } },
  { id: "sushi", name: { hy: "Սուշի և ասիական խոհանոց", ru: "Суши и азиатская кухня", en: "Sushi & Asian Food" } },
  { id: "pizza", name: { hy: "Պիցցա և հացաբուլկեղեն", ru: "Пицца и выпечка", en: "Pizza & Bakery" } },
  { id: "bowls", name: { hy: "Բոուլներ և WOK տարաներ", ru: "Боулы и WOK", en: "Bowls & WOK" } },
  { id: "custom", name: { hy: "Անհատական տպագրություն", ru: "Печать с логотипом", en: "Custom Printed" } },
  { id: "other", name: { hy: "Այլ ապրանքներ", ru: "Другие товары", en: "Other Products" } },
];

export type Product = {
  id: string;
  category: CategoryId;
  art: ArtKind;
  /** Optional real photo in /public/products — when set, it replaces the illustration. */
  image?: string;
  name: L10n;
  description: L10n;
  /** Short qualitative features only — no unverified sizes, prices or stock data. */
  features: L10n[];
  brandable?: boolean;
};

const f = (hy: string, ru: string, en: string): L10n => ({ hy, ru, en });

export const products: Product[] = [
  {
    id: "kraft-lunch-box",
    category: "containers",
    art: "lunchbox",
    name: f("Կրաֆտ լանչբոքս", "Крафт ланч-бокс", "Kraft Lunch Box"),
    description: f(
      "Բացվող կափարիչով տուփ հիմնական ուտեստների և առաքման համար։",
      "Коробка с откидной крышкой для горячих блюд и доставки.",
      "Fold-top box for main dishes and delivery orders."
    ),
    features: [f("Ճարպակայուն ներքին շերտ", "Жиростойкий внутренний слой", "Grease-resistant lining"), f("Տարբեր չափեր", "Разные размеры", "Several sizes")],
    brandable: true,
  },
  {
    id: "window-container",
    category: "containers",
    art: "container",
    name: f("Պատուհանով տարա", "Контейнер с окном", "Window Food Container"),
    description: f(
      "Կրաֆտ տարա թափանցիկ պատուհանով՝ աղցանների և սառը ուտեստների համար։",
      "Крафт-контейнер с прозрачным окном для салатов и холодных блюд.",
      "Kraft container with a clear window for salads and cold dishes."
    ),
    features: [f("Ապրանքը տեսանելի է", "Продукт виден покупателю", "Product stays visible"), f("Հարմար է ցուցափեղկի համար", "Удобно для витрины", "Display-case friendly")],
  },
  {
    id: "burger-box",
    category: "containers",
    art: "burger",
    name: f("Բուրգերի տուփ", "Коробка для бургера", "Burger Box"),
    description: f("Ամուր կրաֆտ տուփ բուրգերների և սենդվիչների համար։", "Плотная крафт-коробка для бургеров и сэндвичей.", "Sturdy kraft clamshell for burgers and sandwiches."),
    features: [f("Պահպանում է ջերմությունը", "Сохраняет тепло", "Keeps food warm"), f("Լոգոյի տեղ", "Место под логотип", "Room for your logo")],
    brandable: true,
  },
  {
    id: "single-wall-cup",
    category: "cups",
    art: "cup",
    name: f("Միաշերտ թղթե բաժակ", "Однослойный бумажный стакан", "Single-Wall Paper Cup"),
    description: f("Դասական բաժակ սուրճի և տաք ըմպելիքների համար։", "Классический стакан для кофе и горячих напитков.", "Classic cup for coffee and hot drinks."),
    features: [f("Կափարիչներ առկա են", "Крышки в комплекте по запросу", "Lids available"), f("Մի քանի ծավալ", "Несколько объёмов", "Several volumes")],
    brandable: true,
  },
  {
    id: "double-wall-cup",
    category: "cups",
    art: "cupDark",
    name: f("Երկշերտ բաժակ", "Двухслойный стакан", "Double-Wall Cup"),
    description: f("Ջերմամեկուսիչ բաժակ՝ առանց լրացուցիչ թևքի։", "Термоизолирующий стакан без дополнительной манжеты.", "Insulated cup — no sleeve needed."),
    features: [f("Չի այրում ձեռքը", "Не обжигает руки", "Comfortable to hold"), f("Պրեմիում տեսք", "Премиальный вид", "Premium look")],
    brandable: true,
  },
  {
    id: "cold-cup",
    category: "cups",
    art: "coldCup",
    name: f("Սառը ըմպելիքի բաժակ", "Стакан для холодных напитков", "Cold Drink Cup"),
    description: f("Թափանցիկ բաժակ գմբեթավոր կափարիչով՝ լիմոնադների և սմուզիների համար։", "Прозрачный стакан с купольной крышкой для лимонадов и смузи.", "Clear cup with dome lid for lemonades and smoothies."),
    features: [f("Գմբեթավոր կափարիչ", "Купольная крышка", "Dome lid"), f("Ձողիկի անցք", "Отверстие для трубочки", "Straw opening")],
  },
  {
    id: "twisted-handle-bag",
    category: "bags",
    art: "bag",
    name: f("Կրաֆտ տոպրակ ոլորված բռնակով", "Крафт-пакет с кручёными ручками", "Twisted-Handle Kraft Bag"),
    description: f("Ամուր տոպրակ առաքման, խանութների և նվերների համար։", "Прочный пакет для доставки, магазинов и подарков.", "Strong bag for delivery, retail and gifts."),
    features: [f("Կրաֆտ կամ սպիտակ", "Крафт или белый", "Kraft or white"), f("Լոգոյով տպագրություն", "Печать логотипа", "Logo printing")],
    brandable: true,
  },
  {
    id: "flat-handle-bag",
    category: "bags",
    art: "bagFlat",
    name: f("Տոպրակ հարթ բռնակով", "Пакет с плоскими ручками", "Flat-Handle Bag"),
    description: f("Լայն հատակով տոպրակ մեծ պատվերների համար։", "Пакет с широким дном для крупных заказов.", "Wide-base bag for larger takeaway orders."),
    features: [f("Լայն հատակ", "Широкое дно", "Wide base"), f("Տուփերի համար", "Под коробки", "Fits food boxes")],
    brandable: true,
  },
  {
    id: "sushi-box",
    category: "sushi",
    art: "sushi",
    name: f("Սուշիի տուփ", "Коробка для суши", "Sushi Box"),
    description: f("Կրաֆտ տուփ թափանցիկ կափարիչով՝ ռոլերի և սեթերի համար։", "Крафт-коробка с прозрачной крышкой для роллов и сетов.", "Kraft tray with clear lid for rolls and sets."),
    features: [f("Թափանցիկ կափարիչ", "Прозрачная крышка", "Clear lid"), f("Սեթերի համար", "Для сетов", "Set-friendly")],
    brandable: true,
  },
  {
    id: "noodle-box",
    category: "sushi",
    art: "noodle",
    name: f("Նուդլ բոքս", "Нудл-бокс", "Noodle Box"),
    description: f("Դասական ասիական տուփ նուդլների և բրնձի համար։", "Классическая азиатская коробка для лапши и риса.", "Classic Asian takeaway box for noodles and rice."),
    features: [f("Ամուր ծալքեր", "Надёжные клапаны", "Secure folding"), f("Տաք ուտեստների համար", "Для горячих блюд", "For hot dishes")],
  },
  {
    id: "pizza-box",
    category: "pizza",
    art: "pizza",
    name: f("Պիցցայի տուփ", "Коробка для пиццы", "Pizza Box"),
    description: f("Ծալքավոր ստվարաթղթե տուփ, որը պահում է պիցցան տաք։", "Гофрированная коробка, сохраняющая пиццу горячей.", "Corrugated box that keeps pizza hot."),
    features: [f("Ծալքավոր ստվարաթուղթ", "Гофрокартон", "Corrugated board"), f("Լոգոյով տպագրություն", "Печать логотипа", "Logo printing")],
    brandable: true,
  },
  {
    id: "pastry-box",
    category: "pizza",
    art: "pastry",
    name: f("Հրուշակեղենի տուփ պատուհանով", "Кондитерская коробка с окном", "Pastry Box with Window"),
    description: f("Տուփ մակարոնների, թխվածքների և նվերային հավաքածուների համար։", "Коробка для макарон, пирожных и подарочных наборов.", "Box for macarons, pastries and gift sets."),
    features: [f("Պատուհան", "Окно", "Display window"), f("Նվերային տեսք", "Подарочный вид", "Gift-ready")],
    brandable: true,
  },
  {
    id: "cake-box",
    category: "pizza",
    art: "cake",
    name: f("Տորթի տուփ", "Коробка для торта", "Cake Box"),
    description: f("Բարձր տուփ տորթերի և մեծ թխվածքների համար։", "Высокая коробка для тортов и крупной выпечки.", "Tall box for cakes and larger bakes."),
    features: [f("Ամուր հիմք", "Прочное основание", "Firm base"), f("Հեշտ հավաքում", "Лёгкая сборка", "Easy assembly")],
  },
  {
    id: "round-bowl",
    category: "bowls",
    art: "bowl",
    name: f("Կլոր կրաֆտ բոուլ", "Круглый крафт-боул", "Round Kraft Bowl"),
    description: f("Բոուլ թափանցիկ կափարիչով՝ աղցանների, պոկեի և տաք ուտեստների համար։", "Боул с прозрачной крышкой для салатов, поке и горячего.", "Bowl with clear lid for salads, poke and hot meals."),
    features: [f("Տաք և սառը", "Горячее и холодное", "Hot and cold"), f("Թափանցիկ կափարիչ", "Прозрачная крышка", "Clear lid")],
    brandable: true,
  },
  {
    id: "wok-container",
    category: "bowls",
    art: "wok",
    name: f("WOK տարա", "Контейнер для WOK", "WOK Container"),
    description: f("Բարձր տարա կափարիչով՝ WOK ուտեստների և ապուրների համար։", "Высокий контейнер с крышкой для WOK и супов.", "Tall lidded container for WOK dishes and soups."),
    features: [f("Չի թափվում", "Не протекает", "Leak-resistant"), f("Տաք ուտեստներ", "Горячие блюда", "Hot dishes")],
  },
  {
    id: "soup-cup",
    category: "bowls",
    art: "soup",
    name: f("Ապուրի բաժակ", "Стакан для супа", "Soup Cup"),
    description: f("Թղթե տարա ապուրների և տաք ըմպելիքների համար։", "Бумажная ёмкость для супов и горячего.", "Paper tub for soups and hot meals."),
    features: [f("Ամուր կափարիչ", "Плотная крышка", "Tight-fitting lid"), f("Տաքը պահում է", "Держит тепло", "Holds heat")],
  },
  {
    id: "printed-cup",
    category: "custom",
    art: "brandCup",
    name: f("Բաժակ ձեր լոգոյով", "Стакан с вашим логотипом", "Cup with Your Logo"),
    description: f("Ձեր դիզայնով տպագրված բաժակներ՝ սրճարանների և սուրճի կետերի համար։", "Стаканы с вашим дизайном для кофеен и кофе-точек.", "Cups printed with your design for cafés and coffee kiosks."),
    features: [f("Անհատական դիզայն", "Индивидуальный дизайн", "Your own design"), f("Մակետ՝ մինչև տպագրությունը", "Макет до печати", "Mock-up before printing")],
    brandable: true,
  },
  {
    id: "printed-bag",
    category: "custom",
    art: "brandBag",
    name: f("Տոպրակ ձեր լոգոյով", "Пакет с вашим логотипом", "Bag with Your Logo"),
    description: f("Բրենդավորված կրաֆտ տոպրակներ, որոնք գովազդում են ձեզ յուրաքանչյուր առաքման հետ։", "Брендированные пакеты, которые рекламируют вас с каждой доставкой.", "Branded kraft bags that advertise you with every delivery."),
    features: [f("Մեկ կամ մի քանի գույն", "Один или несколько цветов", "One or more colours"), f("Կրաֆտ կամ սպիտակ", "Крафт или белый", "Kraft or white")],
    brandable: true,
  },
  {
    id: "printed-box",
    category: "custom",
    art: "brandBox",
    name: f("Տուփ ձեր լոգոյով", "Коробка с вашим логотипом", "Box with Your Logo"),
    description: f("Սննդի տուփեր ձեր բրենդի գույներով և լոգոյով։", "Пищевые коробки в цветах вашего бренда.", "Food boxes in your brand colours, with your logo."),
    features: [f("Անհատական պատվեր", "Индивидуальный заказ", "Individual order"), f("Բրենդի գույներ", "Цвета бренда", "Brand colours")],
    brandable: true,
  },
  {
    id: "wooden-cutlery",
    category: "other",
    art: "cutlery",
    name: f("Փայտե պարագաներ", "Деревянные приборы", "Wooden Cutlery"),
    description: f("Փայտե պատառաքաղներ, դանակներ և գդալներ՝ պլաստիկի փոխարեն։", "Деревянные вилки, ножи и ложки вместо пластика.", "Wooden forks, knives and spoons instead of plastic."),
    features: [f("Առանց պլաստիկի", "Без пластика", "Plastic-free"), f("Անհատական փաթեթավորում", "Индивидуальная упаковка", "Individually wrapped option")],
  },
  {
    id: "napkins-straws",
    category: "other",
    art: "straws",
    name: f("Թղթե ձողիկներ և անձեռոցիկներ", "Бумажные трубочки и салфетки", "Paper Straws & Napkins"),
    description: f("Ամենօրյա մանրուքներ սրճարանների և ռեստորանների համար։", "Ежедневные расходники для кафе и ресторанов.", "Everyday essentials for cafés and restaurants."),
    features: [f("Թղթե ձողիկներ", "Бумажные трубочки", "Paper straws"), f("Անձեռոցիկներ", "Салфетки", "Napkins")],
  },
  {
    id: "food-ice",
    category: "other",
    art: "ice",
    name: f("Սննդային սառույց", "Пищевой лёд", "Food-Grade Ice"),
    description: f("Սառույց բարերի, սրճարանների և միջոցառումների համար։", "Лёд для баров, кафе и мероприятий.", "Ice for bars, cafés and events."),
    features: [f("Սեփական արտադրություն", "Собственное производство", "Own production"), f("Պատվերով", "Под заказ", "To order")],
  },
];
