const STORAGE_KEY = "uc-hub-admin-demo-v1";
const SESSION_TOKEN_KEY = "uc-hub-admin-session-token";
const SESSION_USERNAME_KEY = "uc-hub-admin-session-username";
const SERVER_URL = String(window.UC_MINIAPP_CONFIG?.serverUrl || "").trim().replace(/\/+$/, "");
const ADMIN_USERNAME = String(window.UC_MINIAPP_CONFIG?.username || "admin");

const initialState = {
  pricing: { exchangeRate: null, packages: {} },
  products: [
    { key: "qr2100", category: "QR Bonus UC", name: "2100+ UC", price: 134000, bonus: 880 },
    { key: "qr4100", category: "QR Bonus UC", name: "4100+ UC", price: 250000, bonus: 1620 },
    { key: "qr9100", category: "QR Bonus UC", name: "9100+ UC", price: 483000, bonus: 3160 },
    { key: "qr17500", category: "QR Bonus UC", name: "17500+ UC", price: 0, bonus: 0 },
    { key: "qr25500", category: "QR Bonus UC", name: "25500+ UC", price: 0, bonus: 0 },
    { key: "qr35500", category: "QR Bonus UC", name: "35500+ UC", price: 0, bonus: 0 },
    { key: "uc8100", category: "UC (ID ပေးရုံ)", name: "8100 UC", price: 468000, bonus: 3040 },
    { key: "uc3850", category: "UC (ID ပေးရုံ)", name: "3850 UC", price: 240000, bonus: 1600 },
    { key: "uc2460", category: "UC (ID ပေးရုံ)", name: "2460 UC", price: 178000, bonus: 1150 },
    { key: "uc1800", category: "UC (ID ပေးရုံ)", name: "1800 UC", price: 124000, bonus: 820 },
    { key: "uc1320", category: "UC (ID ပေးရုံ)", name: "1320 UC", price: 106000, bonus: 655 },
    { key: "uc985", category: "UC (ID ပေးရုံ)", name: "985 UC", price: 80000, bonus: 510 },
    { key: "uc720", category: "UC (ID ပေးရုံ)", name: "720 UC", price: 59000, bonus: 400 },
    { key: "uc660", category: "UC (ID ပေးရုံ)", name: "660 UC", price: 53000, bonus: 340 },
    { key: "uc325", category: "UC (ID ပေးရုံ)", name: "325 UC", price: 27000, bonus: 175 },
    { key: "uc60", category: "UC (ID ပေးရုံ)", name: "60 UC", price: 6000, bonus: 50 },
    { key: "pubg_monthly_pass", category: "PUBG Battle Pass", name: "Monthly Pass", price: 26000, bonus: 0 },
    { key: "pubg_elite_pass", category: "PUBG Battle Pass", name: "Elite Battle Pass", price: 50000, bonus: 0 },
    { key: "pubg_premium_pass", category: "PUBG Battle Pass", name: "Premium Battle Pass", price: 95000, bonus: 0 },
    { key: "wwm_beads60", category: "Where Winds Meet", name: "Echo Beads 60", price: 6000, bonus: 0 },
    { key: "wwm_beads180", category: "Where Winds Meet", name: "Echo Beads 180", price: 20000, bonus: 0 },
    { key: "wwm_beads600", category: "Where Winds Meet", name: "Echo Beads 600", price: 55000, bonus: 0 },
    { key: "wwm_beads1800", category: "Where Winds Meet", name: "Echo Beads 1800", price: 138000, bonus: 0 },
    { key: "wwm_beads3000", category: "Where Winds Meet", name: "Echo Beads 3000", price: 225000, bonus: 0 },
    { key: "wwm_beads6000", category: "Where Winds Meet", name: "Echo Beads 6000", price: 450000, bonus: 0 },
    { key: "wwm_monthly_pass", category: "Where Winds Meet", name: "Monthly Pass", price: 26000, bonus: 0 },
    { key: "wwm_elite_pass", category: "Where Winds Meet", name: "Elite Battle Pass", price: 50000, bonus: 0 },
    { key: "wwm_premium_pass", category: "Where Winds Meet", name: "Premium Battle Pass", price: 95000, bonus: 0 },
    { key: "mlbb_weekly", category: "MLBB Diamonds", name: "Weekly Pass", price: 9000, bonus: 65 },
    { key: "mlbb_dia86", category: "MLBB Diamonds", name: "Dia 86", price: 7500, bonus: 50 },
    { key: "mlbb_dia172", category: "MLBB Diamonds", name: "Dia 172", price: 14000, bonus: 100 },
    { key: "mlbb_dia257", category: "MLBB Diamonds", name: "Dia 257", price: 21000, bonus: 140 },
    { key: "mlbb_dia344", category: "MLBB Diamonds", name: "Dia 344", price: 27500, bonus: 190 },
    { key: "mlbb_dia429", category: "MLBB Diamonds", name: "Dia 429", price: 33500, bonus: 230 },
    { key: "mlbb_dia514", category: "MLBB Diamonds", name: "Dia 514", price: 40000, bonus: 280 },
    { key: "mlbb_dia600", category: "MLBB Diamonds", name: "Dia 600", price: 47000, bonus: 310 },
    { key: "mlbb_dia706", category: "MLBB Diamonds", name: "Dia 706", price: 54000, bonus: 370 },
    { key: "mlbb_dia1050", category: "MLBB Diamonds", name: "Dia 1050", price: 81000, bonus: 550 },
    { key: "mlbb_dia1412", category: "MLBB Diamonds", name: "Dia 1412", price: 108000, bonus: 730 },
    { key: "mlbb_dia2195", category: "MLBB Diamonds", name: "Dia 2195", price: 165000, bonus: 1080 },
    { key: "mlbb_dia3688", category: "MLBB Diamonds", name: "Dia 3688", price: 270000, bonus: 1810 },
    { key: "mlbb_dia5532", category: "MLBB Diamonds", name: "Dia 5532", price: 405000, bonus: 2680 },
    { key: "mlbb_dia9288", category: "MLBB Diamonds", name: "Dia 9288", price: 670000, bonus: 4450 },
    { key: "mlbb_double50", category: "MLBB Diamonds", name: "Double Dia 50 (+Bonus)", price: 5000, bonus: 45 },
    { key: "mlbb_double150", category: "MLBB Diamonds", name: "Double Dia 150 (+Bonus)", price: 14000, bonus: 95 },
    { key: "mlbb_double250", category: "MLBB Diamonds", name: "Double Dia 250 (+Bonus)", price: 21500, bonus: 150 },
    { key: "mlbb_double500", category: "MLBB Diamonds", name: "Double Dia 500 (+Bonus)", price: 44000, bonus: 300 },
    { key: "prime", category: "Prime / Pack", name: "Prime", price: 7000, bonus: 50 },
    { key: "primeplus", category: "Prime / Pack", name: "Prime Plus", price: 56000, bonus: 375 },
    { key: "firearm", category: "Prime / Pack", name: "Upgradable firearm", price: 20000, bonus: 135 },
    { key: "mythic", category: "Prime / Pack", name: "Mythic Emblem", price: 31000, bonus: 200 },
    { key: "firstpack", category: "Prime / Pack", name: "First purchase pack", price: 7000, bonus: 50 },
    { key: "weekly1", category: "Prime / Pack", name: "Weekly Deal Pack 1", price: 7000, bonus: 50 },
    { key: "weekly2", category: "Prime / Pack", name: "Weekly Deal Pack 2", price: 20000, bonus: 135 },
    { key: "cw_p1", category: "Cyber Week", name: "Cyber Week Prime · 1 month", price: 7000, bonus: 50 },
    { key: "cw_p6", category: "Cyber Week", name: "Cyber Week Prime · 6 months", price: 35500, bonus: 235 },
    { key: "cw_pp1", category: "Cyber Week", name: "Cyber Week Prime Plus · 1 month", price: 56000, bonus: 375 },
    { key: "cw_pp6", category: "Cyber Week", name: "Cyber Week Prime Plus · 6 months", price: 278000, bonus: 1855 }
  ],
  orders: [
    { id: 1084, userId: "9051099217", user: "Min Thant", package: "4100+ UC", gameId: "5123456789", server: "Asia", price: 250000, status: "pending", time: "2026-12-11 18:52" },
    { id: 1083, userId: "7824519032", user: "Ei Mon", package: "660 UC", gameId: "5129876543", server: "Asia", price: 53000, status: "awaiting_payment", time: "2026-12-11 18:34" },
    { id: 1082, userId: "6231098457", user: "Ko Aung", package: "Prime Plus", gameId: "5112349876", server: "Asia", price: 56000, status: "approved", time: "2026-12-11 17:45" },
    { id: 1081, userId: "9051099217", user: "Min Thant", package: "2100+ UC", gameId: "5123456789", server: "Asia", price: 134000, status: "approved", time: "2026-12-11 16:20" },
    { id: 1080, userId: "4109283756", user: "Thiri Win", package: "985 UC", gameId: "5176543210", server: "Asia", price: 80000, status: "rejected", time: "2026-12-11 15:06" },
    { id: 1079, userId: "3501829467", user: "Zaw Lin", package: "QR Bonus 9100+", gameId: "5198765432", server: "Asia", price: 483000, status: "qr_waiting_scan", time: "2026-12-11 14:31" },
    { id: 1078, userId: "7824519032", user: "Ei Mon", package: "325 UC", gameId: "5129876543", server: "Asia", price: 27000, status: "approved", time: "2026-12-10 20:10" },
    { id: 1077, userId: "1648293057", user: "Nilar Phyo", package: "Weekly Deal Pack 2", gameId: "5110987654", server: "Asia", price: 20000, status: "awaiting_payment", time: "2026-12-10 19:25" },
    { id: 1076, userId: "9837102456", user: "Aye Chan", package: "1320 UC", gameId: "5170011223", server: "Asia", price: 106000, status: "approved", time: "2026-12-10 17:02" },
    { id: 1075, userId: "3501829467", user: "Zaw Lin", package: "QR Bonus 2100+", gameId: "5198765432", server: "Asia", price: 134000, status: "approved", time: "2026-12-10 15:44" }
  ],
  users: [
    { id: "9051099217", name: "Min Thant", username: "@minthant", joined: "2026-11-18", orders: 2, spent: 384000, lastSeen: "ယခု" },
    { id: "7824519032", name: "Ei Mon", username: "@eimon_09", joined: "2026-10-29", orders: 2, spent: 80000, lastSeen: "၁၈ မိနစ်" },
    { id: "6231098457", name: "Ko Aung", username: "@koaung_pubg", joined: "2026-12-02", orders: 1, spent: 56000, lastSeen: "၁ နာရီ" },
    { id: "4109283756", name: "Thiri Win", username: "@thiriwin", joined: "2026-09-11", orders: 1, spent: 80000, lastSeen: "၃ နာရီ" },
    { id: "3501829467", name: "Zaw Lin", username: "@zawlin_gamer", joined: "2026-08-20", orders: 2, spent: 617000, lastSeen: "၅ နာရီ" },
    { id: "1648293057", name: "Nilar Phyo", username: "@nilarp", joined: "2026-11-06", orders: 1, spent: 20000, lastSeen: "၁ ရက်" },
    { id: "9837102456", name: "Aye Chan", username: "@ayechan_7", joined: "2026-12-07", orders: 1, spent: 106000, lastSeen: "၂ ရက်" }
  ],
  messages: [
    { key: "welcome", title: "စတင်မိတ်ဆက်", text: "မဂ်လာပါ\n\nPUBG UC / Prime Pack / QR Bonus UC / MLBB / Where Winds Meet စိတ်ကြိုက်ဝယ်ယူနိုင်ပါပီခင်ဗျာ" },
    { key: "package", title: "Package ရွေးချယ်ရန်", text: "ဝယ်ယူလိုသော UC အမျိုးအစားကို ရွေးချယ်ပေးပါ။" },
    { key: "pubg_pass_package", title: "PUBG Battle Pass ရွေးချယ်ရန်", text: "ဝယ်ယူလိုသော PUBG Battle Pass ကို ရွေးချယ်ပေးပါ။" },
    { key: "wwm_package", title: "Where Winds Meet Package ရွေးချယ်ရန်", text: "ဝယ်ယူလိုသော Echo Beads သို့မဟုတ် Pass ကို ရွေးချယ်ပေးပါ။" },
    { key: "id", title: "Game ID တောင်းရန်", text: "သင့် PUBG Character ID ကို ပို့ပေးပါ\nဥပမာ - 5123456789" },
    { key: "wwm_id", title: "Where Winds Meet Game ID တောင်းရန်", text: "သင့် Where Winds Meet Game ID ကို ပို့ပေးပါ။" },
    { key: "payment", title: "ငွေလွှဲရန်", text: "{order_header}\n\n{amount}\n\nငွေလွှဲရန်\n{pay_info}\n\nငွေလွှဲပြီးရင် screenshot ကို ဒီမှာ ပို့ပေးပါ 📸" },
    { key: "approved", title: "UC ထည့်သွင်းနေကြောင်း", text: "✅ Order #{order_id} ထည့်သွင်းနေပါပြီ!\n{package} ကို ID {game_id} သို့ UCဖြည့်နေပါပြီ 15 မိနစ်အတွင်းမရောက်ပါက အက်မင်ကိုဆက်သွယ်ပေးပါ ကျေးဇူးတင်ပါတယ် 🙏" },
    { key: "mlbb_package", title: "MLBB Package ရွေးချယ်ရန်", text: "ဝယ်ယူလိုသော MLBB package ကို ရွေးချယ်ပေးပါ။" },
    { key: "mlbb_id", title: "MLBB User ID နှင့် Zone ID တောင်းရန်", text: "Mobile Legends User ID နဲ့ Zone ID ကို ပို့ပေးပါ\nဥပမာ - 123456789 (1234)" },
    { key: "mlbb_approved", title: "MLBB Diamonds ထည့်သွင်းနေကြောင်း", text: "✅ Order #{order_id} ထည့်သွင်းနေပါပြီ!\n{package} ကို MLBB User ID {game_id} (Zone ID: {zone_id}) သို့ ထည့်သွင်းနေပါပြီ။ မရောက်ပါက အက်မင်ကိုဆက်သွယ်ပေးပါ ကျေးဇူးတင်ပါတယ် 🙏" },
    { key: "pubg_pass_approved", title: "PUBG Battle Pass လုပ်ဆောင်နေကြောင်း", text: "✅ Order #{order_id} ကို လက်ခံပြီးပါပြီ!\n{package} ကို PUBG ID {game_id} အတွက် ဆောင်ရွက်နေပါပြီ။ မရောက်ပါက အက်မင်ကိုဆက်သွယ်ပေးပါ ကျေးဇူးတင်ပါတယ် 🙏" },
    { key: "wwm_approved", title: "Where Winds Meet order လုပ်ဆောင်နေကြောင်း", text: "✅ Order #{order_id} ကို လက်ခံပြီးပါပြီ!\n{package} ကို Where Winds Meet ID {game_id} အတွက် ဆောင်ရွက်နေပါပြီ။ မရောက်ပါက အက်မင်ကိုဆက်သွယ်ပေးပါ ကျေးဇူးတင်ပါတယ် 🙏" },
    { key: "uc_completed", title: "UC ထည့်သွင်းပြီးစီးကြောင်း (Auto)", text: "🎉 Order #{order_id} ပြီးစီးပါပြီ!\n{package} ကို ID {game_id} သို့ ထည့်သွင်းပြီးပါပြီ။ ဝယ်ယူအားပေးမှုအတွက် ကျေးဇူးတင်ပါတယ် 🙏" },
    { key: "start_instructions", title: "စတင်ရန် လမ်းညွှန်", text: "စတင်မှာယူရန် အောက်က “Order အသစ်တင်ရန်” ခလုတ်ကို နှိပ်ပါ။\nမီနူးခလုတ်တွေ မမြင်ရပါက စာရိုက်တဲ့နေရာရဲ့ ညာဘက်က လေးကွက်ပုံကို နှိပ်ပြီး မီနူးကို ပြန်ဖွင့်နိုင်ပါတယ်။" },
    { key: "start_menu_prompt", title: "စတင်မီနူးစာသား", text: "ဘာဝယ်ယူချင်ပါသလဲ? အောက်က ခလုတ်ကိုနှိပ်ပြီး စတင်နိုင်ပါတယ် 👇" },
    { key: "home_prompt", title: "ပင်မမီနူးစာသား", text: "ဘာလေးဝယ်ယူချင်ပါသလဲခင်ဗျာ" },
    { key: "category_prompt", title: "အမျိုးအစားရွေးချယ်ရန်", text: "ဝယ်ယူလိုတဲ့ အမျိုးအစားကို ရွေးပါ 👇" },
    { key: "keyboard_hint", title: "Reply keyboard အသုံးပြုရန်", text: "ပင်မ menu ခလုတ်များကို အောက်က keyboard မှလည်း အသုံးပြုနိုင်ပါတယ် 👇" },
    { key: "order_guide", title: "မှာယူနည်း လမ်းညွှန်", text: "📖 Order တင်နည်း\n\n1️⃣ “Order အသစ်တင်ရန်” ကိုနှိပ်ပါ။\n2️⃣ Game အမျိုးအစားနဲ့ Package ကိုရွေးပါ။\n3️⃣ Bot ကတောင်းတဲ့ Game ID ကို ပို့ပါ။ MLBB အတွက် User ID နဲ့ Zone ID နှစ်ခုလုံး၊ QR Bonus အတွက် ID နဲ့ Game Name ကိုပို့ပါ။\n4️⃣ ငွေပေးချေမှုနည်းလမ်းကိုရွေးပြီး ငွေလွှဲပါ။ ပြီးရင် screenshot ကို Bot chat ထဲပို့ပါ။\n5️⃣ Order အခြေအနေကို ဒီ Bot chat ထဲမှာ ပြန်အသိပေးပါမယ်။\n\nမီနူးခလုတ်တွေ မမြင်ရရင် စာရိုက်တဲ့နေရာရဲ့ ညာဘက်က လေးကွက်ပုံကိုနှိပ်ပါ။" },
    { key: "shop_closed", title: "ဆိုင်ပိတ်ချိန် အသိပေးစာ", text: "ဆိုင်ဖွင့်ချိန်မှာ နေ့စဉ် မနက် 8:30 မှ ည 11:00 ထိ။ ဖွင့်ချိန်အတွင်း ပြန်လာပြီး order တင်ပေးပါနော်။" },
    { key: "category_note_qr", title: "QR Bonus UC အကြောင်း", text: "Available Qr Bonus UC 🔗💳\n(Login ဝင်ဖြည့်မှရ)\n\n(purchase gift လဲရပါတယ်)" },
    { key: "category_note_uc", title: "UC အကြောင်း", text: "Available UC 🔤 ပေးရုံသာ\n\nကြာချိန် - 1800 အထက် UC ဆို 15 min\n1800 အောက် UC အသေးဆို မြန်မှမြန် 3 min" },
    { key: "category_note_pubg_pass", title: "PUBG Battle Pass အကြောင်း", text: "🎟 PUBG Battle Pass ကို ဝယ်ယူရန် package ရွေးပါ။" },
    { key: "category_note_item", title: "Prime / Pack အကြောင်း", text: "Prime / Pack များ" },
    { key: "category_note_mlbb", title: "MLBB အကြောင်း", text: "🌈💎 MLBB Diamonds for All Servers 💎🌈\n\nဝယ်ယူလိုသော package ကို ရွေးပါ။" },
    { key: "category_note_wwm", title: "Where Winds Meet စျေးနှုန်းနှင့်အကြောင်း", text: "Where Winds Meet ပုလဲစျေးနှုန်း\n\n💎 Echo Beads (Echo Beads ဈေးနှုန်းများ)\n60 Beads — 6,000 Ks\n180 Beads — 20,000 Ks\n600 Beads — 55,000 Ks\n1800 Beads — 138,000 Ks\n3000 Beads — 225,000 Ks\n6000 Beads — 450,000 Ks\n\n🎟️ Pass (Pass ဈေးနှုန်းများ)\nMonthly Pass — 26,000 Ks\nElite Battle Pass — 50,000 Ks\nPremium Battle Pass — 95,000 Ks\n\nဝယ်ယူလိုသော package ကို ရွေးပါ။" },
    { key: "category_note_cyber", title: "Cyber Week အကြောင်း", text: "Cyber Week (Preorder ကြိုမှာပေးပါ)" },
    { key: "old_button_callback", title: "ခလုတ်ဟောင်း အသိပေးစာ", text: "ဒီ button က အဟောင်းဖြစ်နေပါပြီ။ /start ကို နှိပ်ပြီး Menu အသစ်ကို သုံးပါ။" },
    { key: "id_request", title: "Package နှင့် Game ID တောင်းရန်", text: "📦 {package} - {price}\n\n{id_prompt}" },
    { key: "qr_payment_prompt", title: "QR order ငွေပေးချေမှု စတင်ရန်", text: "🧾 Order #{order_id}\n📦 {package}\n💰 {price}\n\nအရင်ဆုံး ငွေပေးချေမယ့် နည်းလမ်းကို ရွေးပါ 👇" },
    { key: "orders_empty", title: "Order မှတ်တမ်း မရှိသေးကြောင်း", text: "Order မရှိသေးပါဘူး။" },
    { key: "orders_header", title: "Order မှတ်တမ်းခေါင်းစဉ်", text: "📋 နောက်ဆုံး Order များ\n\n{orders}" },
    { key: "order_line", title: "Order မှတ်တမ်းတစ်ကြောင်း", text: "#{order_id} | {package} | {price} Ks\n   {status}" },
    { key: "order_status_awaiting_payment", title: "Status: ငွေလွှဲရန်", text: "💳 ငွေလွှဲရန် စောင့်နေသည်" },
    { key: "order_status_pending", title: "Status: စစ်ဆေးရန်", text: "⏳ Admin စစ်ဆေးနေသည်" },
    { key: "order_status_approved", title: "Status: ပြီးစီး", text: "✅ ပြီးစီးပြီ" },
    { key: "order_status_rejected", title: "Status: ပယ်ချ", text: "❌ ပယ်ချခံရသည်" },
    { key: "order_status_cancelled", title: "Status: ပယ်ဖျက်", text: "🚫 ပယ်ဖျက်ထားသည်" },
    { key: "order_status_qr_awaiting_id", title: "Status: Game ID ပို့ရန်", text: "🎮 Game ID ပို့ရန်" },
    { key: "order_status_qr_waiting_qr_photo", title: "Status: QR ပုံစောင့်", text: "📷 QR ပုံစောင့်နေသည်" },
    { key: "order_status_qr_waiting_qr_photo_input", title: "Status: Admin QR ပုံပို့ရန်", text: "📷 Admin QR ပုံပို့ရန်" },
    { key: "order_status_qr_waiting_qr_retry_photo_input", title: "Status: QR အသစ်ပို့ရန်", text: "📷 Admin QR အသစ်ပို့ရန်" },
    { key: "order_status_qr_waiting_scan", title: "Status: QR scan စောင့်", text: "🔎 QR scan စောင့်နေသည်" },
    { key: "order_status_qr_waiting_bonus", title: "Status: Bonus စောင့်", text: "💎 QR Bonus ထည့်ရန်" },
    { key: "order_status_qr_uc_filling", title: "Status: UC ဖြည့်နေ", text: "⏳ UC ဖြည့်နေသည်" },
    { key: "order_status_qr_waiting_completion_photo_input", title: "Status: UC ပြီးဆုံးပုံပို့ရန်", text: "📷 UC ပြီးဆုံးပုံ ပို့ရန်" },
    { key: "contact", title: "ဆက်သွယ်ရန်", text: "☎️ ဆက်သွယ်ရန်\nAdmin: {admin_contact}" },
    { key: "payment_info", title: "KBZ Pay / Wave Pay ငွေလွှဲအချက်အလက်", text: "KBZPay: 09-xxxxxxxxx (အမည်)\nWavePay: 09-xxxxxxxxx (အမည်)" },
    { key: "wwm_payment_info", title: "Where Winds Meet ငွေလွှဲအချက်အလက်", text: "Methods: KBZ Pay or Wave Pay\nAccount: 09766 880 987 (Moe Thu Zar)" },
    { key: "thai_payment_info", title: "Thai Bank ငွေလွှဲအချက်အလက်", text: "Thai Bank QR လေးပါ\n\nMs.Nilar Phyo\n\n044 876 6470\nKplus bank ကိုလွှဲပေးပါခင်ဗျ\n\nငွေလွှဲပီး screenshot နဲ့တကွ Game Id(ingame name) ပါတခါထဲပို့ပေးပါခင်ဗျ" },
    { key: "thai_payment_caption", title: "Thai Bank ငွေလွှဲစာသား", text: "🧾 Order #{order_id}\n💰 {amount}\n\n{pay_info}" },
    { key: "wwm_payment_method_error", title: "Where Winds Meet ငွေပေးချေနည်း အမှားစာ", text: "Where Winds Meet အတွက် KBZ Pay သို့မဟုတ် Wave Pay ကိုသာ အသုံးပြုနိုင်ပါတယ်။" },
    { key: "payment_order_missing", title: "ငွေလွှဲရန် Order မရှိကြောင်း", text: "ငွေလွှဲရန် စောင့်နေတဲ့ Order မရှိပါ။" },
    { key: "payment_method_unavailable", title: "ငွေပေးချေလို့မရကြောင်း", text: "ဒီ order ကို ငွေလွှဲလို့ မရတော့ပါ" },
    { key: "cancel_unavailable", title: "Order ပယ်ဖျက်လို့မရကြောင်း", text: "ပယ်ဖျက်လို့ မရတော့ပါ" },
    { key: "order_cancelled", title: "Order ပယ်ဖျက်ပြီးကြောင်း", text: "🚫 Order #{order_id} ကို ပယ်ဖျက်လိုက်ပါပြီ။" },
    { key: "qr_id_invalid", title: "QR Game ID ပုံစံမမှန်ကြောင်း", text: "❗ ပုံစံ မမှန်ပါ။ Game ID နဲ့ Game Name ကို တခါတည်း ပို့ပေးပါ\nဥပမာ - 5123456789 MoeMoe" },
    { key: "qr_id_request", title: "QR Order အတည်ပြုပြီး Game ID တောင်းရန်", text: "✅ Order #{order_id} ငွေလွှဲအတည်ပြုပြီးပါပြီ။\n\n📦 {package} - {price}\n\nသင့် PUBG Game ID နဲ့ Game Name ကို ပို့ပေးပါ\n\nဥပမာ - 5123456789 MoeMoe" },
    { key: "qr_id_received", title: "QR Game ID ရရှိပြီးကြောင်း", text: "Game Id နဲ့ name ရရှိပါပီ\n\nAdmin က QR scan လေးပို့ပေးပါမယ် ခဏစောင့်ပေးပါဗျ QR ဝယ်ယူသူများ Online မှာရှိနေပေးပါခင်ဗျ" },
    { key: "menu_hint", title: "Menu အသုံးပြုရန် အသိပေးစာ", text: "အောက်က Menu ကို နှိပ်ပါ 👇 (သို့မဟုတ် /start)" },
    { key: "mlbb_id_invalid", title: "MLBB ID ပုံစံမမှန်ကြောင်း", text: "❗ MLBB ID ပုံစံ မမှန်ပါ။ User ID နဲ့ Zone ID ကို ပို့ပေးပါ\nဥပမာ - 123456789 (1234)" },
    { key: "id_invalid", title: "Game ID ပုံစံမမှန်ကြောင်း", text: "❗ ID ပုံစံ မမှန်ပါ။ ဂဏန်းသီးသန့် ပို့ပေးပါ\nဥပမာ - 5123456789" },
    { key: "order_summary", title: "Order အချက်အလက်နှင့် ငွေပေးချေရန်", text: "🧾 Order #{order_id}\n📦 {package}\n💰 {price}\n{game_details}{extra}\nငွေပေးချေမယ့် နည်းလမ်းကို ရွေးပါ 👇" },
    { key: "order_game_id_details", title: "Order summary: Game ID", text: "🎮 ID: {game_id}\n" },
    { key: "order_mlbb_game_details", title: "Order summary: MLBB User နှင့် Zone ID", text: "🎮 MLBB User ID: {game_id}\n🗺️ Zone ID: {zone_id}\n" },
    { key: "order_named_game_details", title: "Order summary: Game ID နှင့် Name", text: "🎮 ID: {game_id}\n👤 Name: {game_name}\n" },
    { key: "qr_order_extra", title: "QR order အပိုအသိပေးစာ", text: "\n🔗 QR Bonus UC ဖြစ်လို့ ငွေလွှဲပြီး screenshot ပို့ပေးပါ။\n" },
    { key: "cyber_order_extra", title: "Cyber Week preorder အသိပေးစာ", text: "\n🛒 Preorder ဖြစ်ပါတယ်။\n" },
    { key: "screenshot_order_missing", title: "ငွေလွှဲ screenshot ပို့ရန် Order မရှိကြောင်း", text: "ငွေလွှဲရန် စောင့်နေတဲ့ Order မရှိပါ။ /start နှိပ်ပြီး Order အသစ်လုပ်ပါ။" },
    { key: "screenshot_duplicate", title: "Screenshot ထပ်နေကြောင်း", text: "⚠️ ဒီ screenshot ကို အရင်က သုံးပြီးသားပါ။ အသစ်ပို့ပေးပါ။" },
    { key: "screenshot_pending", title: "Screenshot စစ်ဆေးနေကြောင်း", text: "ငွေလွှဲ ss ကိုရောက်မရောက်စစ်ဆေးနေပါပီ ခဏလေးစောင့်ပေးပါခင်ဗျ" },
    { key: "qr_scan_caption", title: "QR Scan ပုံပို့စာ", text: "QR Scan လေးပါဗျ Scan လေးဖတ်ပီးရင်ပြန်ပြောပေးပါဗျ" },
    { key: "qr_retry_caption", title: "QR အသစ်ပို့စာ", text: "QR ဖတ်လို့မရသဖြင့် QR အသစ်ပို့ပေးလိုက်ပါတယ်ဗျ။\nScan အသစ်ထပ်ဖတ်ပေးပါဗျ။" },
    { key: "order_rejected", title: "Order ပယ်ချကြောင်း", text: "❌ Order #{order_id} ကို လက်မခံနိုင်ပါ။\nငွေလွှဲမှု မမှန်ကန်ခြင်း ဖြစ်နိုင်ပါတယ်။ Admin ကို ဆက်သွယ်ပါ။" },
    { key: "qr_order_completed", title: "QR Order ပြီးစီးကြောင်း", text: "QR Bonus UC လေးထည့်ပီးပါပီဗျ\nဝယ်ယူအားပေးတာကျေးဇူးပါခင်ဗျာ" },
    { key: "qr_uc_processing", title: "QR scan ပြီး UC ဖြည့်နေကြောင်း", text: "QR scan ဖတ်ပြီးပါပြီ။ {package} ဖြည့်နေပါပြီ၊ ၁၅ မိနစ်ခန့် စောင့်ပေးပါဗျ။" },
    { key: "qr_uc_completed_caption", title: "QR UC ပြီးစီးကြောင်းနှင့် Customer ထံပို့မည့်ပုံစာ", text: "✅ UC {package} Done\nဝယ်ယူအားပေးတာ ကျေးဇူးတင်ပါတယ်ဗျာ။" },
    { key: "uc_manual_completed", title: "UC ထည့်ပြီးစီးကြောင်း (Admin)", text: "Customer ဘက် UC ဖြည့်လို့ပြီးပါပြီ ကျေးဇူးပါဗျာ" },
    { key: "auto_fulfillment_failure", title: "Auto ထည့်သွင်းမှု မအောင်မြင်ကြောင်း", text: "⚠️ Order #{order_id} ({package} · ID: {game_id}) ကို အလိုအလျောက် ထည့်သွင်းရာတွင် အခက်အခဲရှိနေပါသည်။\nAdmin မှ စစ်ဆေးပြီး အမြန်ဆုံး ဆောင်ရွက်ပေးပါမည်။" }
  ]
};

const labels = {
  overview: "ခြုံငုံသုံးသပ်ချက်",
  orders: "အော်ဒါများ",
  products: "စျေးနှုန်းများ",
  users: "အသုံးပြုသူများ",
  broadcast: "ကြေညာချက်",
  messages: "Step စာသားများ"
};
const statusNames = {
  awaiting_payment: "ငွေလွှဲရန်",
  pending: "စစ်ဆေးရန်",
  approved: "ပြီးစီး",
  rejected: "ပယ်ချ",
  cancelled: "ပယ်ဖျက်",
  qr_awaiting_id: "Game ID ပို့ရန်",
  qr_waiting_qr_photo_input: "QR ပုံပို့ရန်",
  qr_waiting_qr_retry_photo_input: "QR အသစ်ပို့ရန်",
  qr_waiting_scan: "QR Scan စောင့်",
  qr_waiting_qr_photo: "QR ပုံစောင့်",
  qr_waiting_bonus: "Bonus စောင့်",
  qr_uc_filling: "UC ဖြည့်နေ",
  qr_waiting_completion_photo_input: "UC ပြီးဆုံးပုံပို့ရန်"
};
const avatarColors = ["", "green", "pink", "gold"];
let state = loadState();
let activePage = "overview";
let orderSearch = "";
let orderFilter = "all";
let userSearch = "";
let productSearch = "";
let productCategory = "all";
let sessionToken = sessionStorage.getItem(SESSION_TOKEN_KEY);
let activeUsername = sessionStorage.getItem(SESSION_USERNAME_KEY) || ADMIN_USERNAME;
let liveMode = false;
let liveOverview = null;
let pricingDraft = {};
let pricingDraftExchangeRate = null;
let broadcastImageFile = null;
let broadcastPreviewUrl = "";
let shopState = null;
let gamerspayState = {
  configured: false,
  autoFulfill: true,
  balance: null,
  currency: "USD",
  balanceError: null,
  pendingCount: 0,
  rules: {}
};

const defaultDemoGamerspayRules = {
  uc60: { enabled: true, items: [{ game: "pubg", sku: "60_uc", quantity: 1 }], costUsd: 0.89 },
  uc325: { enabled: true, items: [{ game: "pubg", sku: "325_uc", quantity: 1 }], costUsd: 4.45 },
  uc660: { enabled: true, items: [{ game: "pubg", sku: "660_uc", quantity: 1 }], costUsd: 8.9 },
  uc720: { enabled: true, items: [{ game: "pubg", sku: "660_uc", quantity: 1 }, { game: "pubg", sku: "60_uc", quantity: 1 }], costUsd: 9.79 },
  uc985: { enabled: true, items: [{ game: "pubg", sku: "660_uc", quantity: 1 }, { game: "pubg", sku: "325_uc", quantity: 1 }], costUsd: 13.35 },
  uc1320: { enabled: true, items: [{ game: "pubg", sku: "660_uc", quantity: 2 }], costUsd: 17.8 },
  uc1800: { enabled: true, items: [{ game: "pubg", sku: "1800_uc", quantity: 1 }], costUsd: 22.25 },
  uc2460: { enabled: true, items: [{ game: "pubg", sku: "1800_uc", quantity: 1 }, { game: "pubg", sku: "660_uc", quantity: 1 }], costUsd: 31.15 },
  uc3850: { enabled: true, items: [{ game: "pubg", sku: "3850_uc", quantity: 1 }], costUsd: 44.5 },
  uc8100: { enabled: true, items: [{ game: "pubg", sku: "8100_uc", quantity: 1 }], costUsd: 89.0 },
  prime: { enabled: true, items: [{ game: "pubg_mobile", sku: "prime_1_month", quantity: 1 }] },
  primeplus: { enabled: true, items: [{ game: "pubg_mobile", sku: "prime_plus_1_month", quantity: 1 }] }
};

for (const [key, sku] of Object.entries({
  firearm: "upgradable_firearm_materials", mythic: "mythic_emblem_pack",
  firstpack: "first_purchase_pack", weekly1: "weekly_deal_pack_1", weekly2: "weekly_deal_pack_2",
  cw_p1: "prime_1_month", cw_p6: "prime_6_months",
  cw_pp1: "prime_plus_1_month", cw_pp6: "prime_plus_6_months"
})) {
  defaultDemoGamerspayRules[key] = { enabled: true, items: [{ game: "pubg_mobile", sku, quantity: 1 }] };
}
for (const product of initialState.products) {
  defaultDemoGamerspayRules[product.key] ||= { enabled: false, items: [] };
}

function loadState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return structuredClone(initialState);
    const saved = JSON.parse(stored);
    const savedProducts = Array.isArray(saved.products) ? saved.products : [];
    const savedMessages = Array.isArray(saved.messages) ? saved.messages : [];
    const savedProductsByKey = new Map(savedProducts.map((product) => [product.key, product]));
    const savedMessagesByKey = new Map(savedMessages.map((message) => [message.key, message]));
    const defaultProductKeys = new Set(initialState.products.map((product) => product.key));
    const defaultMessageKeys = new Set(initialState.messages.map((message) => message.key));
    return {
      products: [
        ...initialState.products.map((product) => savedProductsByKey.get(product.key) || product),
        ...savedProducts.filter((product) => !defaultProductKeys.has(product.key))
      ],
      orders: structuredClone(initialState.orders),
      users: structuredClone(initialState.users),
      messages: [
        ...initialState.messages.map((message) => savedMessagesByKey.get(message.key) || message),
        ...savedMessages.filter((message) => !defaultMessageKeys.has(message.key))
      ],
      pricing: saved.pricing && typeof saved.pricing === "object"
        ? saved.pricing
        : structuredClone(initialState.pricing)
    };
  } catch (error) {
    console.warn("Could not load saved demo data:", error);
    return structuredClone(initialState);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      products: state.products,
      messages: state.messages,
      pricing: state.pricing
    }));
  } catch (error) {
    console.error("Could not save demo data:", error);
    toast("Browser ထဲတွင် သိမ်းဆည်း၍မရပါ။ Browser storage ကို စစ်ဆေးပါ။");
  }
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function money(value) {
  return `${Number(value || 0).toLocaleString("en-US")} Ks`;
}

function telegramChatUrl(userId, username) {
  const cleanUsername = String(username || "").replace(/^@/, "");
  if (/^[A-Za-z0-9_]{5,32}$/.test(cleanUsername)) {
    return `https://t.me/${cleanUsername}`;
  }
  const cleanId = String(userId || "");
  return /^\d+$/.test(cleanId) ? `tg://user?id=${encodeURIComponent(cleanId)}` : "";
}

function calculatedPackagePrice(costUsd, exchangeRate, profitKs) {
  const toCents = (value) => {
    const text = String(value);
    if (!/^\d+(?:\.\d{1,2})?$/.test(text)) return null;
    const [whole, fraction = ""] = text.split(".");
    return BigInt(whole) * 100n + BigInt((fraction + "00").slice(0, 2));
  };
  const costCents = toCents(costUsd);
  const rateCents = toCents(exchangeRate);
  const profitText = String(profitKs);
  if (costCents === null || rateCents === null || !/^\d+$/.test(profitText)) return null;
  const price = (costCents * rateCents + 5000n) / 10000n + BigInt(profitText);
  return price <= 2_000_000_000n ? Number(price) : null;
}

function compact(value) {
  return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

function toast(message) {
  const region = document.getElementById("toast-region");
  const item = document.createElement("div");
  item.className = "toast";
  item.textContent = message;
  region.append(item);
  window.setTimeout(() => item.remove(), 3600);
}

async function bridgeRequest(path, options = {}) {
  const headers = { Accept: "application/json", ...options.headers };
  if (sessionToken) {
    headers.Authorization = `Bearer ${sessionToken}`;
  }
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  const response = await fetch(`${SERVER_URL}${path}`, { ...options, headers });
  let payload = {};
  try {
    payload = await response.json();
  } catch {
    payload = {};
  }
  if (!response.ok) {
    if (response.status === 401) {
      sessionToken = null;
      sessionStorage.removeItem(SESSION_TOKEN_KEY);
      sessionStorage.removeItem(SESSION_USERNAME_KEY);
      if (path !== "/bridge/auth/login") {
        liveMode = false;
        liveOverview = null;
        updateModeBanner();
        showBridgeLogin();
      }
    }
    const error = new Error(payload.detail || `Server request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return payload;
}

async function refreshGamersPayStatus() {
  try {
    gamerspayState = await bridgeRequest("/bridge/gamerspay/status");
  } catch (error) {
    if (error.status === 401) throw error;
    const message = error.status === 404
      ? "GamersPay service မရရှိသေးပါ။ စီမံသူထံ ဆက်သွယ်ပါ။"
      : `GamersPay ချိတ်ဆက်မရပါ: ${error.message}`;
    gamerspayState = {
      configured: false,
      autoFulfill: false,
      balance: null,
      currency: "USD",
      balanceError: message,
      productsError: message,
      pendingCount: 0,
      rules: {}
    };
  }
  return gamerspayState;
}

async function loadLiveData() {
  const [overview, products, orders, users, messages, pricing, gpStatus, shopStatus] = await Promise.all([
    bridgeRequest("/bridge/overview"),
    bridgeRequest("/bridge/packages"),
    bridgeRequest("/bridge/orders"),
    bridgeRequest("/bridge/users"),
    bridgeRequest("/bridge/steps"),
    bridgeRequest("/bridge/pricing"),
    refreshGamersPayStatus(),
    bridgeRequest("/bridge/shop")
  ]);
  liveOverview = overview;
  state.products = products;
  state.orders = orders;
  state.users = users;
  state.messages = messages;
  state.pricing = pricing;
  if (gpStatus) gamerspayState = gpStatus;
  shopState = shopStatus;
  pricingDraft = {};
  pricingDraftExchangeRate = null;
}

function updateModeBanner() {
  const live = liveMode;
  document.getElementById("server-logout").hidden = !live;
  document.getElementById("change-password").hidden = !live;
  document.getElementById("mode-pill").innerHTML = `<span></span>${live ? "LIVE SERVER" : SERVER_URL ? "LOGIN REQUIRED" : "DEMO MODE"}`;
  document.getElementById("mode-notice").innerHTML = live
    ? `<span>ⓘ</span><p><strong>Bot Mini App server သို့ ချိတ်ဆက်ထားသည်</strong> — ပြောင်းလဲမှုများသည် bot database သို့ သက်ရောက်ပြီး ကြေညာချက်များကို Telegram သို့ ပို့မည်။</p>`
    : `<span>ⓘ</span><p><strong>${SERVER_URL ? "Admin login လိုအပ်သည်" : "Demo dashboard"}</strong> — ${SERVER_URL ? "Live data ကိုကြည့်ရန် admin login ဝင်ပါ။" : "ဤစာမျက်နှာရှိ ပြောင်းလဲမှုများသည် ဤ browser ထဲတွင်သာ သိမ်းဆည်းပါသည်။ Bot နှင့် အမှန်တကယ်ချိတ်ဆက်ထားခြင်း မရှိပါ။"}</p>`;
  document.getElementById("server-status-text").textContent = live
    ? "Bot server ချိတ်ဆက်ထားသည်"
    : SERVER_URL ? "Login လုပ်ရန်လိုအပ်သည်" : "Demo · ချိတ်ဆက်မထားပါ";
  document.getElementById("server-status-label").textContent = live
    ? "ONLINE" : SERVER_URL ? "LOCKED" : "OFFLINE";
  document.getElementById("server-status-dot").style.background = live
    ? "var(--green)" : "var(--orange)";
}

function showBridgeLogin() {
  if (!SERVER_URL || sessionToken || document.getElementById("bridge-login")) return;
  const body = `<div class="field"><label class="form-label" for="admin-username">Admin username</label><input class="input" id="admin-username" value="${escapeHtml(activeUsername)}" autocomplete="username" required></div><div class="field"><label class="form-label" for="admin-password">Admin password</label><input class="input" id="admin-password" type="password" autocomplete="current-password" required><p class="form-hint">Password ကို မသိမ်းပါ။ Login token ကို ဒီ browser tab ထဲမှာ 8 နာရီအထိ သိမ်းထားပြီး refresh လုပ်လျှင် ပြန်ဝင်စရာမလိုပါ။ HTTPS server URL ကိုသာ အသုံးပြုပါ။</p></div>`;
  showModal("Admin login", `Server: ${escapeHtml(SERVER_URL)}`, body, `<button class="button primary" id="bridge-login">Login ဝင်ရန်</button>`);
  document.getElementById("bridge-login").addEventListener("click", async () => {
    const usernameInput = document.getElementById("admin-username");
    const passwordInput = document.getElementById("admin-password");
    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    if (!username || !password) {
      usernameInput.reportValidity();
      passwordInput.reportValidity();
      return;
    }
    const button = document.getElementById("bridge-login");
    button.disabled = true;
    try {
      const session = await bridgeRequest("/bridge/auth/login", {
        method: "POST",
        body: JSON.stringify({ username, password })
      });
      sessionToken = session.token;
      activeUsername = username;
      sessionStorage.setItem(SESSION_TOKEN_KEY, sessionToken);
      sessionStorage.setItem(SESSION_USERNAME_KEY, activeUsername);
      await loadLiveData();
      liveMode = true;
      document.getElementById("modal-root").innerHTML = "";
      updateModeBanner();
      renderPage();
      toast("Bot Mini App server သို့ ချိတ်ဆက်ပြီးပါပြီ။");
    } catch (error) {
      sessionToken = null;
      sessionStorage.removeItem(SESSION_TOKEN_KEY);
      sessionStorage.removeItem(SESSION_USERNAME_KEY);
      toast(`Login/server error: ${error.message}`);
      button.disabled = false;
      passwordInput.focus();
    }
  });
}

async function restoreBridgeSession() {
  if (!SERVER_URL) return;
  if (!sessionToken) {
    showBridgeLogin();
    return;
  }
  try {
    await loadLiveData();
    liveMode = true;
    updateModeBanner();
    renderPage();
  } catch (error) {
    if (error.status !== 401) {
      toast(`Server ချိတ်ဆက်မရပါ: ${error.message}`);
    }
  }
}

function showChangePassword() {
  const body = `<div class="field"><label class="form-label" for="change-username">Admin username</label><input class="input" id="change-username" autocomplete="username" required><p class="form-hint">Password ပြောင်းရန် username ကို အရင်အတည်ပြုပါ။</p></div>`;
  showModal("Admin password ပြောင်းရန်", "", body, `<button class="button" data-close-modal>မလုပ်တော့ပါ</button><button class="button primary" id="verify-change-username">ဆက်လုပ်ရန်</button>`);
  document.getElementById("verify-change-username").addEventListener("click", () => {
    const usernameInput = document.getElementById("change-username");
    const username = usernameInput.value.trim();
    if (!username) {
      usernameInput.reportValidity();
      return;
    }
    if (username !== activeUsername) {
      toast("Login ဝင်ထားသော admin username ကို မှန်ကန်စွာ ထည့်ပါ။");
      usernameInput.focus();
      return;
    }
    showPasswordChangeForm(username);
  });
}

function showPasswordChangeForm(username) {
  const body = `<div class="field"><label class="form-label" for="current-password">လက်ရှိ password</label><input class="input" id="current-password" type="password" autocomplete="current-password" required></div>
    <div class="field"><label class="form-label" for="new-password">Password အသစ်</label><input class="input" id="new-password" type="password" autocomplete="new-password" minlength="6" required><p class="form-hint">အနည်းဆုံး 6 လုံး။ Admin username အားလုံးအတွက် password ပြောင်းလဲပါမည်။</p></div>
    <div class="field"><label class="form-label" for="confirm-password">Password အသစ် အတည်ပြုရန်</label><input class="input" id="confirm-password" type="password" autocomplete="new-password" minlength="6" required></div>`;
  showModal("Admin password ပြောင်းရန်", `${escapeHtml(username)} · လက်ရှိ password ကို အတည်ပြုပါ။`, body, `<button class="button" data-close-modal>မလုပ်တော့ပါ</button><button class="button primary" id="save-password">Password ပြောင်းရန်</button>`);
  document.getElementById("save-password").addEventListener("click", async () => {
    const currentInput = document.getElementById("current-password");
    const newInput = document.getElementById("new-password");
    const confirmInput = document.getElementById("confirm-password");
    const currentPassword = currentInput.value;
    const newPassword = newInput.value;
    const confirmation = confirmInput.value;

    confirmInput.setCustomValidity(
      newPassword === confirmation ? "" : "Password အသစ်နှစ်ခု မကိုက်ညီပါ။"
    );
    if (!username || !currentPassword || !newPassword || !confirmation) {
      currentInput.reportValidity();
      newInput.reportValidity();
      confirmInput.reportValidity();
      return;
    }
    if (newPassword.length < 6 || newPassword !== confirmation) {
      newInput.reportValidity();
      confirmInput.reportValidity();
      return;
    }

    const button = document.getElementById("save-password");
    button.disabled = true;
    try {
      await bridgeRequest("/bridge/auth/change-password", {
        method: "POST",
        body: JSON.stringify({ username, currentPassword, newPassword })
      });
      document.getElementById("modal-root").innerHTML = "";
      sessionToken = null;
      sessionStorage.removeItem(SESSION_TOKEN_KEY);
      sessionStorage.removeItem(SESSION_USERNAME_KEY);
      liveMode = false;
      liveOverview = null;
      updateModeBanner();
      renderPage();
      showBridgeLogin();
      toast("Password ပြောင်းပြီးပါပြီ။ Password အသစ်ဖြင့် ပြန်ဝင်ပါ။");
    } catch (error) {
      toast(`Password ပြောင်းမရပါ: ${error.message}`);
      button.disabled = false;
      currentInput.focus();
    }
  });
  document.getElementById("confirm-password").addEventListener("input", (event) => {
    event.target.setCustomValidity("");
  });
}

function statusBadge(status) {
  return `<span class="status-badge status-${escapeHtml(status)}">${escapeHtml(statusNames[status] || status)}</span>`;
}

const fulfillmentLabels = {
  completed: "GP: ပြီးစီး",
  pending_review: "GP: စစ်ဆေးနေ",
  processing: "GP: ထည့်သွင်းနေ",
  submitted: "GP: ပို့ပြီး",
  submitting: "GP: ပို့နေသည်",
  failed: "GP: မအောင်မြင်",
  manual: "Manual"
};

function isGamersPayInFlight(status) {
  return ["pending_review", "processing", "submitted", "submitting"].includes(String(status || "").toLowerCase());
}

function fulfillmentBadge(order) {
  const st = String(order.fulfillmentStatus || "").toLowerCase();
  if (!st && !order.fulfillmentProvider) return "";
  let cls = "gp-idle";
  if (st === "completed") cls = "gp-completed";
  else if (isGamersPayInFlight(st)) cls = "gp-processing";
  else if (st === "failed") cls = "gp-failed";
  const label = fulfillmentLabels[st] || `GP: ${st}`;
  return `<span class="gp-badge ${cls}">${escapeHtml(label)}</span>`;
}

function formatSkuList(items) {
  if (!Array.isArray(items) || !items.length) return "";
  return items.map((item) => (item.quantity > 1 ? `${item.sku} × ${item.quantity}` : item.sku)).join(" + ");
}

function renderGamersPayBar() {
  const gp = liveMode
    ? gamerspayState
    : { configured: true, autoFulfill: gamerspayState.autoFulfill, balance: 61.48, currency: "USD", pendingCount: 0 };
  const connectionError = gp.balanceError || gp.productsError;
  const balanceText = connectionError
    ? connectionError
    : !gp.configured
      ? "API Key မထည့်ရသေး"
      : gp.balance !== null && gp.balance !== undefined
        ? `$${Number(gp.balance).toFixed(2)} ${gp.currency || "USD"}`
        : "—";
  const autoOn = Boolean(gp.autoFulfill);
  return `<div class="gp-bar">
    <div class="gp-bar-info">
      <div class="gp-bar-stat"><span>GAMERSPAY API</span><strong>${connectionError ? "ချိတ်ဆက်မရပါ" : gp.configured ? (liveMode ? "ချိတ်ဆက်ထားသည်" : "Demo Preview") : "ပိတ်ထားသည်"}</strong></div>
      <div class="gp-bar-stat"><span>WALLET BALANCE</span><strong>${escapeHtml(balanceText)}</strong></div>
      <div class="gp-bar-stat"><span>လုပ်ဆောင်ဆဲ ORDERS</span><strong>${gp.pendingCount || 0} ခု</strong></div>
    </div>
    <div class="gp-bar-actions">
      <button class="gp-toggle-pill ${autoOn ? "on" : ""}" id="toggle-gamerspay-auto" ${liveMode && !gp.configured ? "disabled" : ""}>● Auto-Fulfill: ${autoOn ? "ON" : "OFF"}</button>
      ${liveMode && gp.configured ? `<button class="button small" id="sync-gamerspay-all">↻ Status စစ်ရန်</button>` : ""}
    </div>
  </div>`;
}

function pageHeading(title, description, actions = "") {
  return `<div class="page-heading"><div><div class="eyebrow">GAME TOP-UP SHOP</div><h1>${title}</h1><p>${description}</p></div>${actions ? `<div class="heading-actions">${actions}</div>` : ""}</div>`;
}

function statCard(title, value, foot, icon) {
  return `<article class="stat-card"><div class="stat-top"><span>${title}</span><span class="stat-icon">${icon}</span></div><div class="stat-value">${value}</div><div class="stat-foot">${foot}</div></article>`;
}

function recentOrdersTable(items) {
  if (!items.length) return `<div class="table-empty">အော်ဒါ မတွေ့ပါ။</div>`;
  return `<div class="table-wrap"><table><thead><tr><th>ORDER</th><th>အသုံးပြုသူ / Telegram</th><th>PACKAGE</th><th>စျေးနှုန်း</th><th>အခြေအနေ</th><th></th></tr></thead><tbody>${items.map((order) => {
    const user = state.users.find((item) => item.id === String(order.userId));
    const username = order.username || user?.username;
    const chatUrl = telegramChatUrl(order.userId, username);
    return `<tr>
      <td><span class="cell-strong">#${order.id}</span><div class="cell-muted">${escapeHtml(order.time)}</div></td>
      <td><span class="cell-strong">${escapeHtml(order.user)}</span><div class="cell-muted">${escapeHtml(username || "Telegram username မရှိပါ")} · ID ${escapeHtml(order.userId)}</div>${chatUrl ? `<a class="table-action" href="${escapeHtml(chatUrl)}" target="_blank" rel="noopener noreferrer">Telegram မှာဆက်သွယ်ရန် ↗</a>` : ""}</td>
      <td>${escapeHtml(order.package)}</td><td class="money">${money(order.price)}</td><td>${statusBadge(order.status)}${order.fulfillmentStatus ? `<div>${fulfillmentBadge(order)}</div>` : ""}</td>
      <td><button class="table-action" data-order-detail="${order.id}">ကြည့်ရန်</button></td>
    </tr>`;
  }).join("")}</tbody></table></div>`;
}

function renderOverview() {
  const pending = liveOverview?.pendingOrders ?? state.orders.filter((order) => order.status === "pending").length;
  const awaiting = state.orders.filter((order) => order.status === "awaiting_payment").length;
  const approvedOrders = state.orders.filter((order) => order.status === "approved");
  const revenue = liveOverview?.revenue ?? approvedOrders.reduce((sum, order) => sum + order.price, 0);
  const usersCount = liveOverview?.userCount ?? new Set(state.orders.map((order) => order.userId)).size;
  const totalOrders = liveOverview?.totalOrders ?? state.orders.length;
  const counts = [
    ["ပြီးစီး", approvedOrders.length, "approved"],
    ["စစ်ဆေးရန်", pending, "pending"],
    ["ငွေလွှဲရန်", awaiting, "awaiting_payment"],
    ["QR လုပ်ငန်းစဉ်", state.orders.filter((order) => order.status.startsWith("qr_")).length, "qr_waiting_scan"]
  ];
  const chartValues = [26, 40, 35, 57, 48, 69, 61, 88, 75, 96, 83, 112];
  const points = chartValues.map((value, index) => `${26 + index * 75},${145 - value}`).join(" ");
  const areaPoints = `26,155 ${points} 851,155`;
  const shop = shopState || {
    mode: "auto",
    isOpen: true,
    openTime: "08:30",
    closeTime: "23:00",
    closedMessage: "ဆိုင်ကို ယာယီပိတ်ထားပါတယ်။ ပြန်ဖွင့်ချိန်မှာ order တင်ပေးပါနော်။",
    timezone: "Asia/Yangon"
  };
  const shopModeText = shop.mode === "auto"
    ? "အချိန်လိုက် အလိုအလျောက်"
    : shop.mode === "open"
      ? "Manual ဖွင့်ထားသည်"
      : "Manual ပိတ်ထားသည်";
  return `${pageHeading("ခြုံငုံသုံးသပ်ချက်", "ဆိုင်၏ အော်ဒါနှင့် ရောင်းအားကို တစ်နေရာတည်းမှာ ကြည့်ရှုပါ။", `<button class="button" data-page="orders">အော်ဒါအားလုံး →</button>`)}
    <div class="stats-grid">
      ${statCard("စုစုပေါင်းရောင်းရငွေ", money(revenue), `<span class="good">●</span> ${approvedOrders.length} ခု ပြီးစီးပြီး`, "↗")}
      ${statCard("စစ်ဆေးရန် အော်ဒါ", pending, pending ? `<span class="waiting">●</span> Admin စစ်ဆေးရန် လိုအပ်သည်` : "စစ်ဆေးရန် မရှိပါ", "◷")}
      ${statCard("စုစုပေါင်း အော်ဒါ", totalOrders, `<span class="good">●</span> ${awaiting} ခု ငွေလွှဲရန် စောင့်နေသည်`, "▤")}
      ${statCard("ဝယ်ယူသူများ", usersCount, `မှတ်တမ်းရှိ ${state.users.length} ဦး`, "♙")}
    </div>
    <section class="panel shop-control-panel">
      <div class="panel-heading">
        <div><h2>ဆိုင် အဖွင့်/အပိတ်</h2><p>${escapeHtml(shop.timezone)} · ${escapeHtml(shopModeText)}</p></div>
        <span class="gp-badge ${shop.isOpen ? "gp-completed" : "gp-failed"}">${shop.isOpen ? "● ဖွင့်ထားသည်" : "● ပိတ်ထားသည်"}</span>
      </div>
      <div class="shop-control-grid">
        <div class="shop-actions">
          <label class="form-label">Manual control</label>
          <div class="heading-actions">
            <button class="button ${shop.mode === "open" ? "primary" : ""}" id="shop-open" ${!liveMode ? "disabled" : ""}>🟢 Manual ဖွင့်ရန်</button>
            <button class="button danger" id="shop-close" ${!liveMode ? "disabled" : ""}>🔴 Manual ပိတ်ရန်</button>
            <button class="button" id="shop-auto" ${!liveMode ? "disabled" : ""}>⏱ အချိန်လိုက် ပြန်ထားရန်</button>
          </div>
        </div>
        <div class="field">
          <label class="form-label" for="shop-open-time">နေ့စဉ် ဖွင့်ချိန်</label>
          <input class="input shop-time-input" id="shop-open-time" type="time" value="${escapeHtml(shop.openTime)}" ${!liveMode ? "disabled" : ""}>
        </div>
        <div class="field">
          <label class="form-label" for="shop-close-time">နေ့စဉ် ပိတ်ချိန်</label>
          <input class="input shop-time-input" id="shop-close-time" type="time" value="${escapeHtml(shop.closeTime)}" ${!liveMode ? "disabled" : ""}>
        </div>
        <div class="field shop-message-field">
          <label class="form-label" for="shop-closed-message">ပိတ်ထားစဉ် စာသား</label>
          <input class="input" id="shop-closed-message" value="${escapeHtml(shop.closedMessage)}" maxlength="4000" ${!liveMode ? "disabled" : ""}>
        </div>
        <button class="button primary shop-save-button" id="save-shop-schedule" ${!liveMode ? "disabled" : ""}>အချိန်/စာသား သိမ်းရန်</button>
      </div>
    </section>
    <div class="dashboard-grid">
      <section class="panel">
        <div class="panel-heading"><div><h2>ရောင်းအား အခြေအနေ</h2><p>${liveMode ? "Bot database · စုစုပေါင်း" : "Demo data · နောက်ဆုံး ၇ ရက်"}</p></div>${liveMode ? "" : '<button class="button small">ဒီအပတ်⌄</button>'}</div>
        <div class="chart-area"><div class="chart-summary"><strong>${money(revenue)}</strong><span>${liveMode ? "LIVE" : "↗ Demo"}</span></div><div class="chart-caption">အတည်ပြုပြီးသော order များ</div>
          ${liveMode ? '<div class="table-empty">နေ့စဉ်ရောင်းအား chart အတွက် server data မရှိသေးပါ။</div>' : `<div class="chart" role="img" aria-label="ဒီအပတ်ရောင်းအား chart">
            <svg viewBox="0 0 877 160" preserveAspectRatio="none" aria-hidden="true">
              <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#c6f36b" stop-opacity=".2"/><stop offset="100%" stop-color="#c6f36b" stop-opacity="0"/></linearGradient></defs>
              <line class="chart-gridline" x1="0" y1="30" x2="877" y2="30"/><line class="chart-gridline" x1="0" y1="75" x2="877" y2="75"/><line class="chart-gridline" x1="0" y1="120" x2="877" y2="120"/>
              <polygon class="chart-area-fill" points="${areaPoints}"/><polyline class="chart-line" points="${points}"/><circle class="chart-dot" cx="851" cy="${145 - chartValues[chartValues.length - 1]}" r="5"/>
            </svg>
          </div><div class="chart-labels"><span>တနင်္လာ</span><span>အင်္ဂါ</span><span>ဗုဒ္ဓဟူး</span><span>ကြာသပတေး</span><span>သောကြာ</span><span>စနေ</span><span>တနင်္ဂနွေ</span></div>`}
        </div>
      </section>
      <section class="panel status-panel">
        <div class="panel-heading"><div><h2>အော်ဒါ အခြေအနေ</h2><p>လက်ရှိ အော်ဒါများ</p></div></div>
        <div class="status-list">${counts.map(([name, count, key]) => {
          const percent = totalOrders ? Math.max(count ? 8 : 0, Math.round(count / totalOrders * 100)) : 0;
          return `<div class="status-row"><div class="status-label"><i></i>${name}</div><span class="status-num">${count}</span><div class="status-track"><span style="width:${percent}%"></span></div></div>`;
        }).join("")}</div>
      </section>
    </div>
    <section class="panel section-spacer">
      <div class="panel-heading"><div><h2>နောက်ဆုံးအော်ဒါများ</h2><p>မကြာသေးမီက ဝင်လာသော order များ</p></div><button class="text-button" data-page="orders">အားလုံးကြည့်ရန် →</button></div>
      ${recentOrdersTable([...state.orders].sort((a, b) => b.id - a.id).slice(0, 5))}
    </section>`;
}

function renderOrders() {
  const search = orderSearch.trim().toLowerCase();
  const items = [...state.orders].sort((a, b) => b.id - a.id).filter((order) => {
    const matchesText = !search || [order.id, order.user, order.userId, order.package, order.gameId].some((value) => String(value).toLowerCase().includes(search));
    return matchesText && (orderFilter === "all" || order.status === orderFilter);
  });
  return `${pageHeading("အော်ဒါများ", "အော်ဒါစာရင်း၊ ဝယ်ယူသူနှင့် ငွေပေးချေမှု အခြေအနေကို ကြည့်ရှုပါ။", `${liveMode ? '<button class="button" id="refresh-orders">↻ ပြန်စစ်ရန်</button>' : ""}<button class="button" id="export-orders">↓ CSV ထုတ်ယူရန်</button>`)}
    ${renderGamersPayBar()}
    <section class="panel">
      <div class="toolbar"><div class="toolbar-left"><label class="search-box"><span>⌕</span><input id="order-search" placeholder="Order, ID သို့မဟုတ် နာမည်ရှာရန်" value="${escapeHtml(orderSearch)}"></label><select id="order-filter" aria-label="Order status filter"><option value="all">အခြေအနေအားလုံး</option>${Object.entries(statusNames).map(([key, name]) => `<option value="${key}" ${orderFilter === key ? "selected" : ""}>${name}</option>`).join("")}</select></div><span class="cell-muted">စုစုပေါင်း ${items.length} ခု</span></div>
      ${recentOrdersTable(items)}<div class="table-footer"><span>${liveMode ? "Bot database" : "နမူနာအော်ဒါ"} ${state.orders.length} ခု</span><span>${liveMode ? "Live server" : "Demo data"}</span></div>
    </section>`;
}

function renderProducts() {
  const search = productSearch.trim().toLowerCase();
  const items = state.products.filter((product) => {
    return (productCategory === "all" || product.category === productCategory) &&
      (!search || `${product.name} ${product.key} ${product.category}`.toLowerCase().includes(search));
  });
  const groups = [...new Set(items.map((product) => product.category))];
  const exchangeRate = Number(pricingDraftExchangeRate ?? state.pricing.exchangeRate) || 0;
  const rulesMap = liveMode ? (gamerspayState.rules || {}) : defaultDemoGamerspayRules;
  const hasGpRules = Object.values(rulesMap).some((rule) => rule.costUsd !== null && rule.costUsd !== undefined);
  return `${pageHeading("စျေးနှုန်းများ", liveMode ? "Package အမည်၊ Baht နှင့် စျေးနှုန်းပြောင်းလဲမှုများသည် bot နှင့်ချက်ချင်း sync ဖြစ်ပါမည်။" : "Package အမည်၊ Baht နှင့် စျေးနှုန်းကို ပြင်ဆင်နိုင်ပါသည်။ ပြင်ဆင်မှုများသည် browser ထဲတွင်သာ သိမ်းမည်။", `<button class="button" id="reset-prices">ပြန်လည်သတ်မှတ်ရန်</button>`)}
    <section class="panel pricing-panel">
      <div class="panel-heading"><div><h2>ဒေါ်လာနှုန်းနှင့် အမြတ်တွက်ချက်မှု</h2><p>USD အရင်း × ဒေါ်လာနှုန်း + Package အမြတ် (Ks) = ရောင်းစျေး</p></div>${hasGpRules ? `<button class="button small" id="fill-gamerspay-costs">⚡ GamersPay USD အရင်းဖြည့်ရန်</button>` : ""}</div>
      <div class="pricing-controls">
        <div class="field"><label class="form-label" for="exchange-rate">ဒေါ်လာနှုန်း (၁ USD = Ks)</label><input class="input" id="exchange-rate" type="number" min="0.01" max="10000000" step="0.01" value="${exchangeRate || ""}" placeholder="ဥပမာ - 4500" inputmode="decimal"></div>
        <div class="pricing-help">Package တစ်ခုချင်းစီ၏ USD အရင်းနှင့် အမြတ်ကို ဖြည့်ပြီးနောက် သိမ်းပါ။ ထည့်ထားသော Package များ၏ ရောင်းစျေးကို အလိုအလျောက်တွက်ချက်ပြီး bot ထဲတွင် update လုပ်ပါမည်။</div>
        <button class="button primary" id="apply-pricing">တွက်ချက်ပြီး စျေးနှုန်းသိမ်းရန်</button>
      </div>
    </section>
    <section class="panel">
      <div class="toolbar"><div class="toolbar-left"><label class="search-box"><span>⌕</span><input id="product-search" placeholder="Package ရှာရန်" value="${escapeHtml(productSearch)}"></label><select id="product-category" aria-label="အမျိုးအစားရွေးရန်"><option value="all">အမျိုးအစားအားလုံး</option>${[...new Set(state.products.map((product) => product.category))].map((category) => `<option value="${escapeHtml(category)}" ${productCategory === category ? "selected" : ""}>${escapeHtml(category)}</option>`).join("")}</select></div><span class="cell-muted">${items.length} packages</span></div>
      ${groups.map((category) => `<div class="product-category">${escapeHtml(category)}</div><div class="table-wrap"><table><thead><tr><th>PACKAGE</th><th>ဘတ် (B)</th><th>GAMERSPAY AUTO</th><th>အရင်း (USD)</th><th>အမြတ် (Ks)</th><th>တွက်ထားသောစျေး</th><th>လက်ရှိစျေး</th><th></th></tr></thead><tbody>${items.filter((product) => product.category === category).map((product) => {
        const pricing = pricingDraft[product.key] || state.pricing.packages?.[product.key] || {};
        const costUsd = pricing.costUsd ?? "";
        const profitKs = pricing.profitKs ?? "";
        const configured = costUsd !== "" && profitKs !== "";
        const calculated = configured && exchangeRate
          ? calculatedPackagePrice(costUsd, exchangeRate, profitKs)
          : null;
        const gpRule = rulesMap[product.key] || { enabled: false, items: [] };
        const gpCell = gpRule
          ? `<div><button class="gp-toggle-pill ${gpRule.enabled ? "on" : ""}" type="button" data-toggle-gp-pkg="${escapeHtml(product.key)}">Auto: ${gpRule.enabled ? "ON" : "OFF"}</button> <button class="icon-button" type="button" data-edit-gp-pkg="${escapeHtml(product.key)}" title="Provider products" aria-label="${escapeHtml(product.name)} provider products">&#9881;</button></div><div class="cell-muted">${gpRule.items.length ? escapeHtml(formatSkuList(gpRule.items)) : "Product ရွေးရန်"}${gpRule.rawCostUsd || gpRule.costUsd ? ` · $${Number(gpRule.rawCostUsd ?? gpRule.costUsd).toFixed(3).replace(/\.?0+$/, "")}` : ""}</div>`
          : `<span class="cell-muted">Manual</span>`;
        return `<tr><td><span class="cell-strong">${escapeHtml(product.name)}</span><button class="product-cell-edit" type="button" data-edit-price="${escapeHtml(product.key)}" aria-label="${escapeHtml(product.name)} package အမည်ပြင်ရန်" title="Package အမည်ပြင်ရန်">✎</button><div class="cell-muted">Code: ${escapeHtml(product.key)}</div></td>
          <td>${product.bonus ? `${Number(product.bonus).toLocaleString()} B` : '<span class="cell-muted">—</span>'}<button class="product-cell-edit" type="button" data-edit-price="${escapeHtml(product.key)}" aria-label="${escapeHtml(product.name)} ဘတ်ပြင်ရန်" title="ဘတ် (B) ပြင်ရန်">✎</button></td>
          <td>${gpCell}</td>
          <td><input class="input pricing-input" id="pricing-cost-${escapeHtml(product.key)}" type="number" min="0" max="1000000" step="0.01" value="${escapeHtml(costUsd)}" placeholder="USD" inputmode="decimal" aria-label="${escapeHtml(product.name)} အရင်း USD"></td>
          <td><input class="input pricing-input" id="pricing-profit-${escapeHtml(product.key)}" type="number" min="0" max="2000000000" step="1" value="${escapeHtml(profitKs)}" placeholder="Ks" inputmode="numeric" aria-label="${escapeHtml(product.name)} အမြတ် Ks"></td>
          <td class="price-cell" data-calculated-price="${escapeHtml(product.key)}">${calculated === null ? '<span class="cell-muted">—</span>' : money(calculated)}</td>
          <td class="price-cell">${product.price ? money(product.price) : '<span class="cell-muted">မသတ်မှတ်ရသေး</span>'}</td>
          <td><button class="button small" data-edit-price="${escapeHtml(product.key)}">Package / စျေးပြင်</button></td></tr>`;
      }).join("")}</tbody></table></div>`).join("") || `<div class="table-empty">Package မတွေ့ပါ။</div>`}
      <div class="table-footer"><span>${liveMode ? "Bot database ထဲတွင် သိမ်းဆည်းထားသည်" : "ဤ browser ထဲမှာသာ သိမ်းဆည်းထားသည်"}</span><span>${items.length} / ${state.products.length}</span></div>
    </section>`;
}

function renderUsers() {
  const search = userSearch.trim().toLowerCase();
  const users = state.users.filter((user) => !search || [user.id, user.name, user.username].some((value) => value.toLowerCase().includes(search)));
  return `${pageHeading("အသုံးပြုသူများ", "ဝယ်ယူသူ၏ Telegram အချက်အလက်နှင့် အော်ဒါမှတ်တမ်းကို ကြည့်ရှုပါ။")}
    <section class="panel">
      <div class="toolbar"><div class="toolbar-left"><label class="search-box"><span>⌕</span><input id="user-search" placeholder="နာမည်၊ username သို့မဟုတ် ID ရှာရန်" value="${escapeHtml(userSearch)}"></label></div><span class="cell-muted">${users.length} ဦး</span></div>
      <div class="table-wrap"><table><thead><tr><th>အသုံးပြုသူ</th><th>TELEGRAM ID</th><th>ဝင်ရောက်ခဲ့သည့်နေ့</th><th>အော်ဒါ</th><th>စုစုပေါင်းသုံးစွဲငွေ</th><th>နောက်ဆုံးတွေ့ရှိမှု</th><th></th></tr></thead><tbody>${users.map((user, index) => `<tr>
        <td><div class="user-cell"><span class="user-avatar ${avatarColors[index % avatarColors.length]}">${escapeHtml(user.name.slice(0, 1))}</span><div><span class="cell-strong">${escapeHtml(user.name)}</span><div class="cell-muted">${escapeHtml(user.username)}</div></div></div></td>
        <td>${escapeHtml(user.id)}</td><td>${escapeHtml(user.joined)}</td><td>${user.orders}</td><td class="money">${money(user.spent)}</td><td>${escapeHtml(user.lastSeen)}</td><td><button class="table-action" data-user-detail="${escapeHtml(user.id)}">ကြည့်ရန်</button></td>
      </tr>`).join("") || `<tr><td colspan="7" class="table-empty">အသုံးပြုသူ မတွေ့ပါ။</td></tr>`}</tbody></table></div>
      <div class="table-footer"><span>${liveMode ? "Bot database" : "Demo data"}</span><span>စုစုပေါင်း ${users.length} ဦး</span></div>
    </section>`;
}

function renderBroadcast() {
  return `${pageHeading("ကြေညာချက် ပို့ရန်", "အသုံးပြုသူအားလုံးထံ ပို့မည့်စာသားကို ရေးသားပြီး preview ကြည့်ပါ။")}
    <div class="message-layout">
      <section class="panel">
        <div class="panel-heading"><div><h2>ကြေညာချက်အသစ်</h2><p>မပို့မီ စာသားကို သေချာစစ်ဆေးပါ</p></div></div>
        <div class="form-panel">
          <div class="field"><label class="form-label" for="broadcast-title">ခေါင်းစဉ် <span class="cell-muted">(optional)</span></label><input class="input" id="broadcast-title" placeholder="ဥပမာ - အထူးပရိုမိုးရှင်း"></div>
          <div class="field"><label class="form-label" for="broadcast-body">စာသား</label><textarea id="broadcast-body" placeholder="အသုံးပြုသူအားလုံးထံ ပို့လိုသော ကြေညာချက်ကို ရေးပါ..." style="width:100%; min-height:160px; padding:11px; border:1px solid var(--border); border-radius:8px; background:#12151d; color:var(--text); font-size:11px; line-height:1.8; resize:vertical"></textarea><p class="form-hint">စာသားမပါဘဲ ပုံတစ်ပုံတည်းလည်း ပို့နိုင်ပါသည်။ ${liveMode ? "ပို့ရန် အတည်ပြုပြီးပါက bot မှ Telegram အသုံးပြုသူများထံ ပို့ပါမည်။" : "Demo mode ဖြစ်သောကြောင့် Telegram သို့ အမှန်တကယ်မပို့ပါ။"}</p></div>
          <div class="field"><label class="form-label">ပုံ (optional · JPG/PNG · 10 MB အထိ)</label><div class="image-upload-actions"><input id="broadcast-image" type="file" accept="image/jpeg,image/png" hidden><button class="button" id="choose-broadcast-image" type="button">ပုံရွေးရန်</button><span class="image-file-name" id="broadcast-image-name">ပုံမရွေးရသေးပါ</span><button class="text-button" id="remove-broadcast-image" type="button" hidden>ဖယ်ရှားရန်</button></div></div>
          <div class="recipient-card"><span class="recipient-icon">♙</span><div><strong>အသုံးပြုသူအားလုံး</strong><small>${state.users.length} ဦး · ${liveMode ? "Bot မှမှတ်တမ်းတင်ထားသူများ" : "နမူနာစာရင်း"}</small></div></div>
          <button class="button primary" id="preview-broadcast">Preview ကြည့်ရန် →</button>
        </div>
      </section>
      <aside class="panel">
        <div class="panel-heading"><div><h2>စာသား Preview</h2><p>Telegram message ပုံစံ</p></div></div>
        <div class="form-panel"><div class="preview-label">MESSAGE PREVIEW</div><div class="preview-message" id="broadcast-preview">ကြေညာချက်စာသားကို ဒီနေရာတွင် မြင်ရပါမည်။</div><div class="broadcast-image-preview" id="broadcast-image-preview" hidden><img id="broadcast-preview-img" alt="ကြေညာချက်တွင် ပို့မည့်ပုံ"></div><button class="button primary" id="send-broadcast" style="width:100%; margin-top:15px" disabled>အားလုံးထံ ပို့ရန်</button></div>
      </aside>
    </div>
    ${liveMode ? "" : '<div class="warning-note section-spacer">သတိပြုရန် — ဤ static website တွင် Telegram token မထည့်ပါနှင့်။ ယခု demo တွင် broadcast မပို့ပါ။</div>'}`;
}

function renderMessages() {
  return `${pageHeading("Step စာသားများ", "Bot conversation အဆင့် бүрийн хэрэглэгчထံပြသမည့်စာသားကို ပြင်ဆင်ပါ။")}
    <section class="panel">
      <div class="panel-heading"><div><h2>ဝယ်ယူမှုလုပ်ငန်းစဉ်</h2><p>${liveMode ? "ဤစာသားများကို bot က အသုံးပြုပါမည်။" : "Demo စာသားများကို browser ထဲတွင်သာ သိမ်းဆည်းသည်။"}</p></div><span class="demo-pill"><span></span> ${liveMode ? "LIVE" : "DEMO"}</span></div>
      ${state.messages.map((message, index) => `<div class="step-card"><div class="step-number">${String(index + 1).padStart(2, "0")}</div><div class="step-copy"><strong>${escapeHtml(message.title)}</strong><p>${escapeHtml(message.text)}</p></div><div class="inline-actions"><button class="button small" data-edit-message="${index}">✎ ပြင်ရန်</button></div></div>`).join("")}
      <div class="table-footer"><span>စာသား ${state.messages.length} ခု</span><span>${liveMode ? "Server database ထဲတွင်သိမ်းဆည်းထားသည်" : "Local browser storage"}</span></div>
    </section>
    ${liveMode ? "" : '<div class="warning-note section-spacer">Demo setting များသည် bot ရဲ့ လက်ရှိလုပ်ဆောင်ချက်ကို မပြောင်းလဲပါ။</div>'}`;
}

function updatePricingPreview() {
  const rate = Number(document.getElementById("exchange-rate")?.value);
  for (const product of state.products) {
    const cost = document.getElementById(`pricing-cost-${product.key}`)?.value.trim();
    const profit = document.getElementById(`pricing-profit-${product.key}`)?.value.trim();
    const cell = document.querySelector(`[data-calculated-price="${product.key}"]`);
    if (!cell) continue;
    if (!cost || !profit || !Number.isFinite(rate) || rate <= 0) {
      cell.innerHTML = '<span class="cell-muted">—</span>';
      continue;
    }
    const calculated = calculatedPackagePrice(cost, document.getElementById("exchange-rate").value, profit);
    cell.textContent = calculated === null ? "စျေးနှုန်းမမှန်ပါ" : money(calculated);
  }
}

async function savePricing() {
  const rateInput = document.getElementById("exchange-rate");
  const rateText = rateInput.value.trim();
  const rate = Number(rateText);
  if (!rateText || !/^\d+(?:\.\d{1,2})?$/.test(rateText) ||
      !Number.isFinite(rate) || rate <= 0 || rate > 10_000_000) {
    toast("ဒေါ်လာနှုန်းကို 0 ထက်ကြီးသော မှန်ကန်သည့်တန်ဖိုးဖြည့်ပါ။");
    rateInput.focus();
    return;
  }

  const packages = [];
  const configs = {};
  const prices = {};
  for (const product of state.products) {
    const costInput = document.getElementById(`pricing-cost-${product.key}`);
    const profitInput = document.getElementById(`pricing-profit-${product.key}`);
    const existing = pricingDraft[product.key] || state.pricing.packages?.[product.key];
    const costText = costInput
      ? costInput.value.trim()
      : existing?.costUsd === undefined ? "" : String(existing.costUsd);
    const profitText = profitInput
      ? profitInput.value.trim()
      : existing?.profitKs === undefined ? "" : String(existing.profitKs);
    if (!costText && !profitText) {
      packages.push({ key: product.key, costUsd: null, profitKs: null });
      continue;
    }
    const cost = Number(costText);
    const profit = Number(profitText);
    if (!costText || !/^\d+(?:\.\d{1,2})?$/.test(costText) ||
        !profitText || !Number.isFinite(cost) || cost < 0 || cost > 1_000_000 ||
        !Number.isSafeInteger(profit) || profit < 0 || profit > 2_000_000_000) {
      toast(`${product.name}: USD အရင်းနှင့် အမြတ်ကို မှန်ကန်စွာဖြည့်ပါ။`);
      (costInput || profitInput)?.focus();
      return;
    }
    const price = calculatedPackagePrice(costText, rateText, profit);
    if (price === null) {
      toast(`${product.name}: တွက်ချက်ရောင်းစျေးသည် ခွင့်ပြုထားသည့်အများဆုံးထက်ကျော်နေပါသည်။`);
      return;
    }
    packages.push({ key: product.key, costUsd: String(costText), profitKs: profit });
    configs[product.key] = { costUsd: cost, profitKs: profit };
    prices[product.key] = price;
  }

  const button = document.getElementById("apply-pricing");
  button.disabled = true;
  try {
    if (liveMode) {
      const result = await bridgeRequest("/bridge/pricing", {
        method: "PUT",
        body: JSON.stringify({ exchangeRate: rateText, packages })
      });
      state.pricing = { exchangeRate: result.exchangeRate, packages: result.packages };
      state.products = state.products.map((product) => ({
        ...product,
        price: result.prices[product.key] ?? product.price
      }));
    } else {
      state.pricing = { exchangeRate: rate, packages: configs };
      state.products = state.products.map((product) => ({
        ...product,
        price: prices[product.key] ?? product.price
      }));
      saveState();
    }
    pricingDraft = {};
    pricingDraftExchangeRate = null;
    renderPage();
    toast("ဒေါ်လာနှုန်းအလိုက် ရောင်းစျေးများကို သိမ်းဆည်းပြီးပါပြီ။");
  } catch (error) {
    toast(`စျေးနှုန်း သိမ်းမရပါ: ${error.message}`);
    button.disabled = false;
  }
}

function renderPage() {
  const page = document.getElementById("page-content");
  const renderers = { overview: renderOverview, orders: renderOrders, products: renderProducts, users: renderUsers, broadcast: renderBroadcast, messages: renderMessages };
  page.innerHTML = renderers[activePage]();
  document.getElementById("current-page-label").textContent = labels[activePage];
  document.querySelectorAll(".nav-link").forEach((button) => button.classList.toggle("active", button.dataset.page === activePage));
  document.getElementById("pending-count").textContent = state.orders.filter((order) => order.status === "pending").length;
  bindPageEvents();
}

async function editGamersPayRule(pkgKey, enable = false) {
  if (liveMode) await refreshGamersPayStatus();
  const rules = liveMode ? gamerspayState.rules || {} : defaultDemoGamerspayRules;
  const rule = rules[pkgKey] || { enabled: false, items: [] };
  const catalog = liveMode ? gamerspayState.catalog || [] : Object.entries(
    Object.values(defaultDemoGamerspayRules).flatMap(r => r.items).reduce((games, item) => {
      (games[item.game] ||= {})[item.sku] = { sku: item.sku, display: item.sku };
      return games;
    }, {})
  ).map(([game, items]) => ({ game, items: Object.values(items) }));
  const choices = catalog.flatMap(game => (game.items || []).map(item => ({
    game: game.game, sku: item.sku, label: `${game.display_name || game.game} / ${item.display || item.sku}`
  })));
  if (!choices.length) { toast("Provider catalog မရရှိပါ။ ပြန်စမ်းပါ။"); return; }
  const options = choices.map((item, index) => `<option value="${index}">${escapeHtml(item.label)}</option>`).join("");
  const product = state.products.find(p => p.key === pkgKey);
  showModal(product?.name || pkgKey, "Provider products", `<div id="gp-rule-items"></div><button class="icon-button" id="gp-add-item" title="Add product" aria-label="Add product">+</button>`, `<button class="button" data-close-modal>ပယ်ဖျက်ရန်</button><button class="button primary" id="gp-save-rule">သိမ်းရန်</button>`);
  const container = document.getElementById("gp-rule-items");
  const addItem = (item = null) => {
    const row = document.createElement("div");
    row.className = "field";
    row.innerHTML = `<select class="input" required aria-label="Provider product"><option value="">Product ရွေးရန်</option>${options}</select><input class="input" type="number" required min="1" max="100" step="1" value="${item?.quantity || 1}" aria-label="Quantity"><button class="icon-button" type="button" title="Remove product" aria-label="Remove product">&#215;</button>`;
    const index = item ? choices.findIndex(c => c.game === item.game && c.sku === item.sku) : -1;
    row.querySelector("select").value = index >= 0 ? String(index) : "";
    row.querySelector("button").addEventListener("click", () => row.remove());
    container.append(row);
  };
  if (rule.items.length) rule.items.forEach(addItem); else addItem();
  document.getElementById("gp-add-item").addEventListener("click", () => {
    if (container.children.length < 20) addItem();
  });
  document.getElementById("gp-save-rule").addEventListener("click", async event => {
    const items = [];
    for (const row of container.children) {
      const select = row.querySelector("select");
      const input = row.querySelector("input");
      if (!select.reportValidity() || !input.reportValidity()) return;
      const chosen = choices[Number(select.value)];
      if (!chosen) { toast("Provider product ရွေးပါ။"); return; }
      items.push({ game: chosen.game, sku: chosen.sku, quantity: Number(input.value) });
    }
    if (!items.length) { toast("Provider product ရွေးပါ။"); return; }
    const enabled = enable || rule.enabled;
    event.currentTarget.disabled = true;
    try {
      if (liveMode) {
        await bridgeRequest("/bridge/gamerspay/settings", { method: "PATCH", body: JSON.stringify({ pkgKey, enabled, items }) });
        await refreshGamersPayStatus();
      } else defaultDemoGamerspayRules[pkgKey] = { enabled, items };
      document.getElementById("modal-root").innerHTML = "";
      renderPage();
      toast("Provider products သိမ်းပြီးပါပြီ။");
    } catch (error) {
      toast(error.message);
      document.getElementById("gp-save-rule").disabled = false;
    }
  });
}

function showModal(title, subtitle, body, footer = "", wide = false) {
  const root = document.getElementById("modal-root");
  root.innerHTML = `<div class="modal-backdrop" data-close-modal><section class="modal ${wide ? "wide" : ""}" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}"><div class="modal-header"><div><h2>${escapeHtml(title)}</h2>${subtitle ? `<p>${escapeHtml(subtitle)}</p>` : ""}</div><button class="icon-button" data-close-modal aria-label="ပိတ်ရန်">×</button></div>${body ? `<div class="modal-body">${body}</div>` : ""}${footer ? `<div class="modal-footer">${footer}</div>` : ""}</section></div>`;
  root.querySelector(".modal").addEventListener("click", (event) => event.stopPropagation());
  root.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", () => { root.innerHTML = ""; }));
  root.querySelector("input, textarea, button")?.focus();
}

function editPrice(key) {
  const product = state.products.find((item) => item.key === key);
  if (!product) return;
  const body = `<div class="field"><label class="form-label" for="package-edit-name">Package အမည်</label><input class="input" id="package-edit-name" maxlength="150" value="${escapeHtml(product.name)}" required></div>
    <div class="field"><label class="form-label" for="package-edit-bonus">Baht (B)</label><input class="input" id="package-edit-bonus" type="number" min="0" max="2000000000" step="1" value="${Number(product.bonus)}" inputmode="numeric" required></div>
    <div class="field"><label class="form-label" for="package-edit-price">စျေးနှုန်း (Ks)</label><input class="input" id="package-edit-price" type="number" min="0" max="2000000000" step="1" value="${Number(product.price)}" inputmode="numeric" required><p class="form-hint">0 ထည့်ပါက စျေးမသတ်မှတ်ရသေးဟု ပြသပါမည်။</p></div>`;
  showModal("Package / စျေး ပြင်ဆင်ရန်", liveMode ? "ပြောင်းလဲမှုသည် bot database သို့ သိမ်းပါမည်။" : "ပြောင်းလဲမှုသည် ဤ browser ထဲတွင်သာ သိမ်းမည်။", body, `<button class="button" data-close-modal>မလုပ်တော့ပါ</button><button class="button primary" id="save-price">သိမ်းဆည်းရန်</button>`);
  document.getElementById("save-price").addEventListener("click", async () => {
    const nameInput = document.getElementById("package-edit-name");
    const bonusInput = document.getElementById("package-edit-bonus");
    const priceInput = document.getElementById("package-edit-price");
    const name = nameInput.value.trim();
    const bonus = Number(bonusInput.value);
    const price = Number(priceInput.value);
    if (!name || name.length > 150) {
      nameInput.setCustomValidity("Package အမည် 1 မှ 150 လုံးအတွင်း ထည့်ပါ။");
      nameInput.reportValidity();
      nameInput.addEventListener("input", () => nameInput.setCustomValidity(""), { once: true });
      return;
    }
    for (const [input, value, label] of [
      [bonusInput, bonus, "Baht"],
      [priceInput, price, "ကျပ်ငွေ"]
    ]) {
      if (!input.value.trim() || !Number.isSafeInteger(value) || value < 0 || value > 2000000000) {
        input.setCustomValidity(`${label} ကို 0 မှ 2,000,000,000 အတွင်း ဂဏန်းဖြင့် ထည့်ပါ။`);
        input.reportValidity();
        input.addEventListener("input", () => input.setCustomValidity(""), { once: true });
        return;
      }
    }
    try {
      if (liveMode) {
        Object.assign(product, await bridgeRequest(`/bridge/packages/${encodeURIComponent(key)}`, {
          method: "PATCH",
          body: JSON.stringify({ name, bonus, price })
        }));
      } else {
        Object.assign(product, { name, bonus, price });
        saveState();
      }
    } catch (error) {
      toast(`စျေးနှုန်း သိမ်းမရပါ: ${error.message}`);
      return;
    }
    document.getElementById("modal-root").innerHTML = "";
    renderPage();
    toast(`${product.name} · ${bonus} B · ${money(price)} သိမ်းဆည်းပြီးပါပြီ။`);
  });
}

function editMessage(index) {
  const message = state.messages[index];
  if (!message) return;
  const body = `<div class="field"><label class="form-label" for="message-title-edit">Step အမည်</label><input class="input" id="message-title-edit" value="${escapeHtml(message.title)}"></div>
    <div class="field"><label class="form-label" for="message-text-edit">အသုံးပြုသူမြင်ရမည့်စာသား</label><textarea id="message-text-edit">${escapeHtml(message.text)}</textarea></div>`;
  showModal("Step စာသားပြင်ရန်", `အဆင့် ${index + 1} · ${escapeHtml(message.title)}`, body, `<button class="button" data-close-modal>မလုပ်တော့ပါ</button><button class="button primary" id="save-message">သိမ်းဆည်းရန်</button>`, true);
  document.getElementById("save-message").addEventListener("click", async () => {
    const title = document.getElementById("message-title-edit").value.trim();
    const text = document.getElementById("message-text-edit").value.trim();
    if (!title || !text) {
      toast("Step အမည်နှင့် စာသားကို ဖြည့်ပေးပါ။");
      return;
    }
    try {
      if (liveMode) {
        state.messages[index] = await bridgeRequest(`/bridge/steps/${encodeURIComponent(message.key)}`, {
          method: "PATCH",
          body: JSON.stringify({ title, text })
        });
      } else {
        state.messages[index] = { ...message, title, text };
        saveState();
      }
    } catch (error) {
      toast(`Step စာသား သိမ်းမရပါ: ${error.message}`);
      return;
    }
    document.getElementById("modal-root").innerHTML = "";
    renderPage();
    toast("Step စာသားကို သိမ်းဆည်းပြီးပါပြီ။");
  });
}

function showOrderDetail(id) {
  const order = state.orders.find((item) => item.id === Number(id));
  if (!order) return;
  const customer = state.users.find((user) => user.id === String(order.userId));
  const username = order.username || customer?.username;
  const chatUrl = telegramChatUrl(order.userId, username);
  const gpItems = Array.isArray(order.fulfillmentItems) ? order.fulfillmentItems : [];
  const gpSection = (order.fulfillmentProvider === "gamerspay" || order.gamerspayMapped)
    ? `<div class="gp-detail-box">
        <div class="preview-label">GAMERSPAY AUTO-FULFILLMENT</div>
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px">
          <div>${order.fulfillmentStatus ? fulfillmentBadge(order) : `<span class="gp-badge gp-idle">${order.gamerspayEnabled && gamerspayState.autoFulfill ? "အတည်ပြုပြီးပါက Auto ပို့မည်" : "Auto ပိတ်ထား (Manual ဖြင့်ပို့နိုင်)"}</span>`}</div>
          ${order.fulfillmentOrderId ? `<span class="cell-muted">API ID: <strong style="color:var(--text)">${escapeHtml(order.fulfillmentOrderId)}</strong></span>` : ""}
        </div>
        ${order.fulfillmentMessage ? `<p class="form-hint" style="margin-top:8px">${escapeHtml(order.fulfillmentMessage)}</p>` : ""}
        ${gpItems.length ? `<div class="gp-item-list">${gpItems.map((item) => `<div class="gp-item-row"><span><strong>${escapeHtml(item.sku)}</strong> × ${item.quantity}</span><span>${escapeHtml(item.apiOrderId || "—")}</span><span>${escapeHtml(item.status)}${item.message ? ` · ${escapeHtml(item.message)}` : ""}</span></div>`).join("")}</div>` : ""}
      </div>`
    : "";
  const body = `<div class="detail-grid">
    <div class="detail-item"><span>ORDER ID</span><strong>#${order.id}</strong></div>
    <div class="detail-item"><span>အခြေအနေ</span>${statusBadge(order.status)}</div>
    <div class="detail-item"><span>ဝယ်ယူသူ</span><strong>${escapeHtml(order.user)}</strong></div>
    <div class="detail-item"><span>TELEGRAM ID</span><strong>${escapeHtml(order.userId)}</strong></div>
    <div class="detail-item"><span>TELEGRAM USERNAME</span><strong>${escapeHtml(username || "မရှိပါ")}</strong></div>
    ${chatUrl ? `<div class="detail-item"><span>ဆက်သွယ်ရန်</span><strong><a href="${escapeHtml(chatUrl)}" target="_blank" rel="noopener noreferrer">Telegram chat ဖွင့်ရန် ↗</a></strong></div>` : ""}
    <div class="detail-item"><span>PACKAGE</span><strong>${escapeHtml(order.package)}</strong></div>
    <div class="detail-item"><span>စျေးနှုန်း</span><strong>${money(order.price)}</strong></div>
    <div class="detail-item"><span>${order.gameType === "mlbb" ? "MLBB USER ID" : order.gameType === "wwm" ? "WHERE WINDS MEET ID" : "PUBG GAME ID"}</span><strong>${escapeHtml(order.gameId)}</strong></div>
    ${order.server && order.server !== "-" ? `<div class="detail-item"><span>${order.gameType === "mlbb" ? "ZONE ID" : "SERVER"}</span><strong>${escapeHtml(order.server)}</strong></div>` : ""}
    <div class="detail-item"><span>အော်ဒါတင်ချိန်</span><strong>${escapeHtml(order.time)}</strong></div>
  </div>${gpSection}`;
  const contactButton = chatUrl ? `<a class="button" href="${escapeHtml(chatUrl)}" target="_blank" rel="noopener noreferrer">Telegram မှာဆက်သွယ်ရန် ↗</a>` : "";
  let gpActionButton = "";
  if (liveMode && order.status === "approved" && order.gamerspayMapped && gamerspayState.configured) {
    if (!order.fulfillmentStatus || order.fulfillmentStatus === "failed" || order.fulfillmentStatus === "manual") {
      gpActionButton = `<button class="button primary" id="fulfill-gamerspay">${order.fulfillmentStatus === "failed" ? "↻ GamersPay ပြန်ပို့ရန်" : "⚡ GamersPay ဖြင့်ထည့်ရန်"}</button>`;
    } else if (isGamersPayInFlight(order.fulfillmentStatus)) {
      gpActionButton = `<button class="button" id="sync-gamerspay-order">↻ GamersPay Status စစ်ရန်</button>`;
    }
  }
  const footer = order.status === "pending"
    ? `${contactButton}<button class="button danger" id="reject-order">ပယ်ချရန်</button><button class="button primary" id="approve-order">✓ အတည်ပြုရန်</button>`
    : `${contactButton}${gpActionButton}<button class="button" data-close-modal>ပိတ်ရန်</button>`;
  showModal(`အော်ဒါ #${order.id}`, "အော်ဒါအသေးစိတ်", body, footer, true);
  document.getElementById("approve-order")?.addEventListener("click", () => updateOrderStatus(order, "approved"));
  document.getElementById("reject-order")?.addEventListener("click", () => updateOrderStatus(order, "rejected"));
  document.getElementById("fulfill-gamerspay")?.addEventListener("click", () => triggerGamersPayOrder(order));
  document.getElementById("sync-gamerspay-order")?.addEventListener("click", () => syncGamersPayOrder(order));
}

async function triggerGamersPayOrder(order) {
  const button = document.getElementById("fulfill-gamerspay");
  if (button) button.disabled = true;
  try {
    const res = await bridgeRequest(`/bridge/orders/${order.id}/fulfill`, { method: "POST" });
    if (res.order) Object.assign(order, res.order);
    await refreshGamersPayStatus();
    renderPage();
    showOrderDetail(order.id);
    if (res.result?.ok) {
      toast(`Order #${order.id} ကို GamersPay သို့ ပို့ပြီးပါပြီ (${res.result.orderId})။`);
    } else {
      toast(`GamersPay error: ${res.result?.error || res.result?.message || "မအောင်မြင်ပါ"}`);
    }
  } catch (error) {
    toast(`GamersPay ပို့မရပါ: ${error.message}`);
    if (button) button.disabled = false;
  }
}

async function syncGamersPayOrder(order) {
  const button = document.getElementById("sync-gamerspay-order");
  if (button) button.disabled = true;
  try {
    const res = await bridgeRequest(`/bridge/orders/${order.id}/sync`, { method: "POST" });
    if (res.order) Object.assign(order, res.order);
    await refreshGamersPayStatus();
    renderPage();
    showOrderDetail(order.id);
    toast(`Order #${order.id} GamersPay status: ${order.fulfillmentStatus || "updated"}`);
  } catch (error) {
    toast(`Status စစ်မရပါ: ${error.message}`);
    if (button) button.disabled = false;
  }
}

async function updateOrderStatus(order, status) {
  try {
    if (liveMode) {
      Object.assign(order, await bridgeRequest(`/bridge/orders/${order.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status })
      }));
      await refreshGamersPayStatus();
    } else {
      order.status = status;
    }
  } catch (error) {
    toast(`Order status မပြောင်းနိုင်ပါ: ${error.message}`);
    return;
  }
  document.getElementById("modal-root").innerHTML = "";
  renderPage();
  if (liveMode && order.fulfillmentStatus === "failed") {
    toast(`Order #${order.id} အတည်ပြုပြီးသော်လည်း GamersPay မအောင်မြင်ပါ: ${order.fulfillmentMessage || ""}`);
  } else if (liveMode && order.fulfillmentOrderId) {
    toast(`Order #${order.id} အတည်ပြုပြီး · GamersPay ${order.fulfillmentOrderId} (${order.fulfillmentStatus})`);
  } else {
    toast(liveMode
      ? `Order #${order.id} ကို ${statusNames[order.status] || order.status} အဖြစ်ပြောင်းပြီးပါပြီ။`
      : `Order #${order.id} ကို ${statusNames[status]} အဖြစ် demo သိမ်းဆည်းပြီးပါပြီ။`);
  }
}

function showUserDetail(id) {
  const user = state.users.find((item) => item.id === id);
  if (!user) return;
  const chatUrl = telegramChatUrl(user.id, user.username);
  const orders = state.orders.filter((order) => order.userId === user.id).sort((a, b) => b.id - a.id);
  const orderSummary = orders.length ? orders.map((order) => `<div class="step-card" style="grid-template-columns:1fr auto; padding:12px 0"><div class="step-copy"><strong>Order #${order.id} · ${escapeHtml(order.package)}</strong><p>${escapeHtml(order.time)} · ${money(order.price)}</p></div>${statusBadge(order.status)}</div>`).join("") : `<p class="cell-muted">Order မရှိပါ။</p>`;
  const body = `<div class="detail-grid">
    <div class="detail-item"><span>အမည်</span><strong>${escapeHtml(user.name)}</strong></div>
    <div class="detail-item"><span>USERNAME</span><strong>${escapeHtml(user.username)}</strong></div>
    <div class="detail-item"><span>TELEGRAM ID</span><strong>${escapeHtml(user.id)}</strong></div>
    <div class="detail-item"><span>စာရင်းသွင်းသည့်နေ့</span><strong>${escapeHtml(user.joined)}</strong></div>
    <div class="detail-item"><span>အော်ဒါအရေအတွက်</span><strong>${user.orders}</strong></div>
    <div class="detail-item"><span>စုစုပေါင်းသုံးစွဲငွေ</span><strong>${money(user.spent)}</strong></div>
  </div><div style="margin-top:17px"><div class="preview-label">အော်ဒါမှတ်တမ်း</div>${orderSummary}</div>`;
  const contactButton = chatUrl ? `<a class="button" href="${escapeHtml(chatUrl)}" target="_blank" rel="noopener noreferrer">Telegram မှာဆက်သွယ်ရန် ↗</a>` : "";
  showModal("အသုံးပြုသူ အချက်အလက်", `${escapeHtml(user.name)} · ${liveMode ? "Bot database" : "Demo data"}`, body, `${contactButton}<button class="button" data-close-modal>ပိတ်ရန်</button>`, true);
}

function exportOrders() {
  const headers = ["Order ID", "Telegram ID", "User", "Package", "Game ID", "Server", "Price (Ks)", "Status", "Created at"];
  const rows = state.orders.map((order) => [order.id, order.userId, order.user, order.package, order.gameId, order.server, order.price, statusNames[order.status] || order.status, order.time]);
  const csv = [headers, ...rows].map((row) => row.map((field) => `"${String(field).replaceAll('"', '""')}"`).join(",")).join("\r\n");
  const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = liveMode ? "uc-hub-orders.csv" : "uc-hub-demo-orders.csv";
  anchor.click();
  URL.revokeObjectURL(url);
  toast("Demo order စာရင်း CSV ထုတ်ယူပြီးပါပြီ။");
}

function previewBroadcast() {
  const title = document.getElementById("broadcast-title").value.trim();
  const text = document.getElementById("broadcast-body").value.trim();
  const preview = document.getElementById("broadcast-preview");
  const send = document.getElementById("send-broadcast");
  const imagePreview = document.getElementById("broadcast-image-preview");
  const image = document.getElementById("broadcast-preview-img");
  const message = `${title ? `📢 ${title}${text ? "\n\n" : ""}` : ""}${text}`;
  preview.textContent = message || (broadcastImageFile ? "" : "ကြေညာချက်စာသားကို ဒီနေရာတွင် မြင်ရပါမည်။");
  imagePreview.hidden = !broadcastImageFile;
  if (broadcastImageFile) image.src = broadcastPreviewUrl;
  send.disabled = !message && !broadcastImageFile;
}

function clearBroadcastImage() {
  if (broadcastPreviewUrl) URL.revokeObjectURL(broadcastPreviewUrl);
  broadcastPreviewUrl = "";
  broadcastImageFile = null;
  const input = document.getElementById("broadcast-image");
  if (input) input.value = "";
  const name = document.getElementById("broadcast-image-name");
  if (name) name.textContent = "ပုံမရွေးရသေးပါ";
  const remove = document.getElementById("remove-broadcast-image");
  if (remove) remove.hidden = true;
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      const separator = dataUrl.indexOf(",");
      if (separator < 0) {
        reject(new Error("ပုံဖိုင်ကို ဖတ်မရပါ"));
        return;
      }
      resolve(dataUrl.slice(separator + 1));
    };
    reader.onerror = () => reject(reader.error || new Error("ပုံဖိုင်ကို ဖတ်မရပါ"));
    reader.readAsDataURL(file);
  });
}

function bindPageEvents() {
  document.querySelectorAll("#page-content [data-page]").forEach((button) => button.addEventListener("click", () => navigate(button.dataset.page)));
  document.querySelectorAll("[data-order-detail]").forEach((button) => button.addEventListener("click", () => showOrderDetail(button.dataset.orderDetail)));
  document.querySelectorAll("[data-user-detail]").forEach((button) => button.addEventListener("click", () => showUserDetail(button.dataset.userDetail)));
  document.querySelectorAll("[data-edit-price]").forEach((button) => button.addEventListener("click", () => editPrice(button.dataset.editPrice)));
  document.querySelectorAll("[data-edit-message]").forEach((button) => button.addEventListener("click", () => editMessage(Number(button.dataset.editMessage))));

  document.getElementById("order-search")?.addEventListener("input", (event) => {
    orderSearch = event.target.value;
    const position = event.target.selectionStart;
    renderPage();
    const input = document.getElementById("order-search");
    input.focus();
    input.setSelectionRange(position, position);
  });
  document.getElementById("order-filter")?.addEventListener("change", (event) => { orderFilter = event.target.value; renderPage(); });
  document.getElementById("user-search")?.addEventListener("input", (event) => {
    userSearch = event.target.value;
    const position = event.target.selectionStart;
    renderPage();
    const input = document.getElementById("user-search");
    input.focus();
    input.setSelectionRange(position, position);
  });
  document.getElementById("product-search")?.addEventListener("input", (event) => {
    productSearch = event.target.value;
    const position = event.target.selectionStart;
    renderPage();
    const input = document.getElementById("product-search");
    input.focus();
    input.setSelectionRange(position, position);
  });
  document.getElementById("product-category")?.addEventListener("change", (event) => { productCategory = event.target.value; renderPage(); });
  document.getElementById("exchange-rate")?.addEventListener("input", (event) => {
    pricingDraftExchangeRate = event.currentTarget.value;
    updatePricingPreview();
  });
  document.querySelectorAll(".pricing-input").forEach((input) => input.addEventListener("input", (event) => {
    const field = event.currentTarget.id.startsWith("pricing-cost-") ? "costUsd" : "profitKs";
    const key = event.currentTarget.id.replace(/^pricing-(?:cost|profit)-/, "");
    pricingDraft[key] = {
      costUsd: document.getElementById(`pricing-cost-${key}`).value,
      profitKs: document.getElementById(`pricing-profit-${key}`).value,
      [field]: event.currentTarget.value
    };
    updatePricingPreview();
  }));
  document.getElementById("apply-pricing")?.addEventListener("click", savePricing);
  document.getElementById("export-orders")?.addEventListener("click", exportOrders);
  document.getElementById("refresh-orders")?.addEventListener("click", async () => {
    try {
      await loadLiveData();
      renderPage();
      toast("အော်ဒါစာရင်းကို ပြန်လည်စစ်ဆေးပြီးပါပြီ။");
    } catch (error) {
      toast(`ပြန်စစ်မရပါ: ${error.message}`);
    }
  });
  for (const [buttonId, mode] of [["shop-open", "open"], ["shop-close", "closed"], ["shop-auto", "auto"]]) {
    document.getElementById(buttonId)?.addEventListener("click", async () => {
      if (!liveMode) return;
      const button = document.getElementById(buttonId);
      button.disabled = true;
      try {
        shopState = await bridgeRequest("/bridge/shop/status", {
          method: "PATCH",
          body: JSON.stringify({ mode })
        });
        renderPage();
        toast(mode === "open"
          ? "ဆိုင်ကို Manual ဖွင့်ထားပါပြီ။"
          : mode === "closed"
            ? "ဆိုင်ကို Manual ပိတ်ထားပါပြီ။"
            : "အချိန်အလိုက် Auto mode ပြန်ထားပါပြီ။");
      } catch (error) {
        toast(`ဆိုင်အခြေအနေ ပြောင်းမရပါ: ${error.message}`);
        button.disabled = false;
      }
    });
  }
  document.getElementById("save-shop-schedule")?.addEventListener("click", async () => {
    if (!liveMode) return;
    const openTime = document.getElementById("shop-open-time").value;
    const closeTime = document.getElementById("shop-close-time").value;
    const closedMessage = document.getElementById("shop-closed-message").value.trim();
    if (!openTime || !closeTime || !closedMessage) {
      toast("ဖွင့်ချိန်၊ ပိတ်ချိန်နှင့် ပိတ်စာသားကို ထည့်ပါ။");
      return;
    }
    if (openTime >= closeTime) {
      toast("ဖွင့်ချိန်သည် ပိတ်ချိန်မတိုင်မီ ဖြစ်ရပါမည်။");
      return;
    }
    const button = document.getElementById("save-shop-schedule");
    button.disabled = true;
    try {
      shopState = await bridgeRequest("/bridge/shop/schedule", {
        method: "PUT",
        body: JSON.stringify({ openTime, closeTime, closedMessage })
      });
      renderPage();
      toast("ဖွင့်/ပိတ်အချိန်နှင့် ပိတ်စာသားကို သိမ်းပြီးပါပြီ။");
    } catch (error) {
      toast(`အချိန်သိမ်းမရပါ: ${error.message}`);
      button.disabled = false;
    }
  });
  document.getElementById("toggle-gamerspay-auto")?.addEventListener("click", async () => {
    const next = !gamerspayState.autoFulfill;
    if (!liveMode) {
      gamerspayState.autoFulfill = next;
      renderPage();
      toast(`Demo: GamersPay Auto-Fulfill ${next ? "ON" : "OFF"}`);
      return;
    }
    try {
      const res = await bridgeRequest("/bridge/gamerspay/settings", {
        method: "PATCH",
        body: JSON.stringify({ autoFulfill: next })
      });
      gamerspayState.autoFulfill = res.autoFulfill;
      renderPage();
      toast(`GamersPay Auto-Fulfill ကို ${res.autoFulfill ? "ON" : "OFF"} ပြောင်းပြီးပါပြီ။`);
    } catch (error) {
      toast(`Setting ပြောင်းမရပါ: ${error.message}`);
    }
  });
  document.getElementById("sync-gamerspay-all")?.addEventListener("click", async () => {
    const button = document.getElementById("sync-gamerspay-all");
    if (button) button.disabled = true;
    try {
      const res = await bridgeRequest("/bridge/gamerspay/sync-all", { method: "POST" });
      await loadLiveData();
      renderPage();
      toast(`GamersPay စစ်ဆေးပြီး · Checked: ${res.checked}, Completed: ${res.completed}, Failed: ${res.failed}`);
    } catch (error) {
      toast(`Status စစ်မရပါ: ${error.message}`);
      if (button) button.disabled = false;
    }
  });
  document.querySelectorAll("[data-edit-gp-pkg]").forEach(button => {
    button.addEventListener("click", () => editGamersPayRule(button.dataset.editGpPkg).catch(error => toast(error.message)));
  });
  document.querySelectorAll("[data-toggle-gp-pkg]").forEach((button) => {
    button.addEventListener("click", async () => {
      const pkgKey = button.dataset.toggleGpPkg;
      const rulesMap = liveMode ? (gamerspayState.rules || {}) : defaultDemoGamerspayRules;
      const current = Boolean(rulesMap[pkgKey]?.enabled);
      const next = !current;
      if (next && !rulesMap[pkgKey]?.items?.length) {
        try { await editGamersPayRule(pkgKey, true); } catch (error) { toast(error.message); }
        return;
      }
      button.disabled = true;
      if (!liveMode) {
        if (defaultDemoGamerspayRules[pkgKey]) defaultDemoGamerspayRules[pkgKey].enabled = next;
        renderPage();
        toast(`Demo: ${pkgKey} Auto-Fulfill ${next ? "ON" : "OFF"}`);
        return;
      }
      try {
        const res = await bridgeRequest("/bridge/gamerspay/settings", {
          method: "PATCH",
          body: JSON.stringify({ pkgKey, enabled: next })
        });
        for (const [key, val] of Object.entries(res.rules || {})) {
          if (gamerspayState.rules[key]) gamerspayState.rules[key].enabled = val.enabled;
        }
        renderPage();
        toast(`${pkgKey} Auto-Fulfill ကို ${next ? "ON" : "OFF"} ပြောင်းပြီးပါပြီ။`);
      } catch (error) {
        toast(`Package toggle မရပါ: ${error.message}`);
      } finally {
        button.disabled = false;
      }
    });
  });
  document.getElementById("fill-gamerspay-costs")?.addEventListener("click", () => {
    const rulesMap = liveMode ? (gamerspayState.rules || {}) : defaultDemoGamerspayRules;
    let filled = 0;
    for (const product of state.products) {
      const rule = rulesMap[product.key];
      if (!rule || rule.costUsd === null || rule.costUsd === undefined) continue;
      const costText = Number(rule.costUsd).toFixed(2);
      const existing = pricingDraft[product.key] || state.pricing.packages?.[product.key] || {};
      const profitVal = document.getElementById(`pricing-profit-${product.key}`)?.value ?? existing.profitKs ?? "";
      pricingDraft[product.key] = { costUsd: costText, profitKs: profitVal };
      const input = document.getElementById(`pricing-cost-${product.key}`);
      if (input) input.value = costText;
      filled += 1;
    }
    updatePricingPreview();
    toast(`GamersPay USD အရင်း ${filled} ခု ဖြည့်ပြီးပါပြီ။ သိမ်းရန် "တွက်ချက်ပြီး စျေးနှုန်းသိမ်းရန်" ကို နှိပ်ပါ။`);
  });
  document.getElementById("reset-prices")?.addEventListener("click", () => {
    showModal("စျေးနှုန်း ပြန်သတ်မှတ်ရန်", liveMode ? "Bot မူလ package စျေးနှုန်းများသို့ ပြန်ထားမည်။" : "နမူနာ package စျေးနှုန်းများအတိုင်း ပြန်လည်ထားရှိမည်။", `<p class="modal-text">${liveMode ? "ပြင်ထားသောစျေးနှုန်းများကို ဖယ်ရှားပြီး bot ရှိမူလစျေးနှုန်းများ အသုံးပြုမည်။" : "Browser ထဲတွင်ပြင်ထားသော စျေးနှုန်းများကို မူလ demo အတိုင်း ပြန်ထားမည်။"}</p>`, `<button class="button" data-close-modal>မလုပ်တော့ပါ</button><button class="button primary" id="confirm-reset">ပြန်သတ်မှတ်ရန်</button>`);
    document.getElementById("confirm-reset").addEventListener("click", async () => {
      try {
        if (liveMode) {
          await bridgeRequest("/bridge/packages/reset", { method: "POST" });
          state.products = await bridgeRequest("/bridge/packages");
          state.pricing = structuredClone(initialState.pricing);
        } else {
          state.products = structuredClone(initialState.products);
          state.pricing = structuredClone(initialState.pricing);
          saveState();
        }
        pricingDraft = {};
        pricingDraftExchangeRate = null;
      } catch (error) {
        toast(`စျေးနှုန်း reset မလုပ်နိုင်ပါ: ${error.message}`);
        return;
      }
      document.getElementById("modal-root").innerHTML = "";
      renderPage();
      toast(liveMode ? "Bot မူလစျေးနှုန်းများ ပြန်သုံးနေပါပြီ။" : "Demo စျေးနှုန်းများကို မူလအတိုင်း ပြန်ထားပါပြီ။");
    });
  });
  document.getElementById("preview-broadcast")?.addEventListener("click", previewBroadcast);
  document.getElementById("broadcast-title")?.addEventListener("input", previewBroadcast);
  document.getElementById("broadcast-body")?.addEventListener("input", previewBroadcast);
  document.getElementById("choose-broadcast-image")?.addEventListener("click", () => {
    document.getElementById("broadcast-image").click();
  });
  document.getElementById("broadcast-image")?.addEventListener("change", (event) => {
    const [file] = event.target.files;
    if (!file) return;
    if (!["image/jpeg", "image/png"].includes(file.type) || file.size > 10 * 1024 * 1024) {
      toast("10 MB အောက်ရှိသော JPG သို့မဟုတ် PNG ပုံကိုသာ ရွေးပါ။");
      event.target.value = "";
      return;
    }
    clearBroadcastImage();
    broadcastImageFile = file;
    broadcastPreviewUrl = URL.createObjectURL(file);
    document.getElementById("broadcast-image-name").textContent = file.name;
    document.getElementById("remove-broadcast-image").hidden = false;
    previewBroadcast();
  });
  document.getElementById("remove-broadcast-image")?.addEventListener("click", () => {
    clearBroadcastImage();
    previewBroadcast();
  });
  if (activePage === "broadcast") {
    if (broadcastImageFile) {
      document.getElementById("broadcast-image-name").textContent = broadcastImageFile.name;
      document.getElementById("remove-broadcast-image").hidden = false;
    }
    previewBroadcast();
  }
  document.getElementById("send-broadcast")?.addEventListener("click", () => {
    const text = document.getElementById("broadcast-body").value.trim();
    const title = document.getElementById("broadcast-title").value.trim();
    const announcement = `${title ? `📢 ${title}${text ? "\n\n" : ""}` : ""}${text}`;
    if (!announcement && !broadcastImageFile) return;
    showModal("ကြေညာချက် ပို့ရန်", `${state.users.length} ဦးထံ ${liveMode ? "တကယ်" : "demo အဖြစ်"}${broadcastImageFile ? " · ပုံပါ" : ""} ပို့မည်`, `<div class="confirm-icon">◉</div><p class="modal-text">${liveMode ? "အတည်ပြုပါက Telegram bot မှ မှတ်တမ်းရှိအသုံးပြုသူများထံ စာသားနှင့်ရွေးထားသောပုံကို ပို့ဆောင်ပါမည်။" : "Demo mode ဖြစ်သောကြောင့် Telegram အသုံးပြုသူထံ message မရောက်ပါ။"}</p>`, `<button class="button" data-close-modal>မလုပ်တော့ပါ</button><button class="button primary" id="confirm-broadcast">${liveMode ? "ကြေညာချက်ပို့ရန်" : "Demo အဖြစ်အတည်ပြုရန်"}</button>`);
    document.getElementById("confirm-broadcast").addEventListener("click", async () => {
      if (liveMode) {
        const confirmButton = document.getElementById("confirm-broadcast");
        confirmButton.disabled = true;
        try {
          const imageData = broadcastImageFile
            ? await readFileAsBase64(broadcastImageFile)
            : null;
          const result = await bridgeRequest("/bridge/broadcast", {
            method: "POST",
            body: JSON.stringify({ text: announcement, imageData })
          });
          document.getElementById("modal-root").innerHTML = "";
          toast(`ပို့ပြီး ${result.sent} ဦး · မအောင်မြင် ${result.failed} ဦး · စုစုပေါင်း ${result.recipients} ဦး`);
          clearBroadcastImage();
          previewBroadcast();
        } catch (error) {
          toast(`ကြေညာချက် ပို့မရပါ: ${error.message}`);
          confirmButton.disabled = false;
        }
        return;
      }
      document.getElementById("modal-root").innerHTML = "";
      toast("Demo သာအတည်ပြုခဲ့သည်။ Telegram အသုံးပြုသူများထံ မပို့ခဲ့ပါ။");
    });
  });
}

function navigate(page) {
  if (!labels[page]) return;
  activePage = page;
  document.getElementById("sidebar").classList.remove("open");
  renderPage();
  updateModeBanner();
  if (!sessionToken) showBridgeLogin();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-link").forEach((button) => button.addEventListener("click", () => navigate(button.dataset.page)));
document.getElementById("menu-toggle").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("today-label").textContent = new Intl.DateTimeFormat("my-MM", { dateStyle: "medium" }).format(new Date());
document.getElementById("change-password").addEventListener("click", showChangePassword);
document.getElementById("server-logout").addEventListener("click", async () => {
  try {
    if (sessionToken) await bridgeRequest("/bridge/auth/logout", { method: "POST" });
  } catch (error) {
    toast(`Logout: ${error.message}`);
  } finally {
    sessionToken = null;
    sessionStorage.removeItem(SESSION_TOKEN_KEY);
    sessionStorage.removeItem(SESSION_USERNAME_KEY);
    liveMode = false;
    liveOverview = null;
    updateModeBanner();
    renderPage();
    showBridgeLogin();
  }
});
renderPage();
updateModeBanner();
restoreBridgeSession();
