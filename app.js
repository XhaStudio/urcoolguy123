const STORAGE_KEY = "uc-hub-admin-demo-v1";

const initialState = {
  products: [
    { key: "qr17500", category: "QR Bonus UC", name: "17500+ UC", price: 0, bonus: 0 },
    { key: "qr25500", category: "QR Bonus UC", name: "25500+ UC", price: 0, bonus: 0 },
    { key: "qr2100", category: "QR Bonus UC", name: "2100+ UC", price: 134000, bonus: 880 },
    { key: "qr4100", category: "QR Bonus UC", name: "4100+ UC", price: 250000, bonus: 1620 },
    { key: "qr9100", category: "QR Bonus UC", name: "9100+ UC", price: 483000, bonus: 3160 },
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
    { title: "စတင်မိတ်ဆက်", text: "မင်္ဂလာပါ 🙏\nPUBG UC Shop မှ ကြိုဆိုပါတယ်။ UC ဝယ်ယူရန် အောက်ပါခလုတ်ကို နှိပ်ပါ။" },
    { title: "Package ရွေးချယ်ရန်", text: "ဝယ်ယူလိုသော UC အမျိုးအစားကို ရွေးချယ်ပေးပါ။" },
    { title: "Game ID တောင်းရန်", text: "သင့် PUBG Game ID ကို ပို့ပေးပါ။\nဥပမာ - 5123456789" },
    { title: "ငွေလွှဲရန်", text: "အောက်ပါအကောင့်သို့ ငွေလွှဲပြီး screenshot ပို့ပေးပါ။\nKPay / WavePay: 09-xxxxxxxxx\nအမည်: ဆိုင်အမည်" },
    { title: "Order အတည်ပြုရန်", text: "✅ Order အတည်ပြုပြီးပါပြီ။ ဝယ်ယူအားပေးမှုအတွက် ကျေးဇူးတင်ပါတယ် 🙏" }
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
  qr_waiting_scan: "QR Scan စောင့်",
  qr_waiting_qr_photo: "QR ပုံစောင့်",
  qr_waiting_bonus: "Bonus စောင့်"
};
const avatarColors = ["", "green", "pink", "gold"];
let state = loadState();
let activePage = "overview";
let orderSearch = "";
let orderFilter = "all";
let userSearch = "";
let productSearch = "";
let productCategory = "all";

function loadState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return structuredClone(initialState);
    const saved = JSON.parse(stored);
    return {
      products: Array.isArray(saved.products) ? saved.products : structuredClone(initialState.products),
      orders: structuredClone(initialState.orders),
      users: structuredClone(initialState.users),
      messages: Array.isArray(saved.messages) ? saved.messages : structuredClone(initialState.messages)
    };
  } catch (error) {
    console.warn("Could not load saved demo data:", error);
    return structuredClone(initialState);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ products: state.products, messages: state.messages }));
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

function statusBadge(status) {
  return `<span class="status-badge status-${escapeHtml(status)}">${escapeHtml(statusNames[status] || status)}</span>`;
}

function pageHeading(title, description, actions = "") {
  return `<div class="page-heading"><div><div class="eyebrow">PUBG UC SHOP</div><h1>${title}</h1><p>${description}</p></div>${actions ? `<div class="heading-actions">${actions}</div>` : ""}</div>`;
}

function statCard(title, value, foot, icon) {
  return `<article class="stat-card"><div class="stat-top"><span>${title}</span><span class="stat-icon">${icon}</span></div><div class="stat-value">${value}</div><div class="stat-foot">${foot}</div></article>`;
}

function recentOrdersTable(items) {
  if (!items.length) return `<div class="table-empty">အော်ဒါ မတွေ့ပါ။</div>`;
  return `<div class="table-wrap"><table><thead><tr><th>ORDER</th><th>အသုံးပြုသူ</th><th>PACKAGE</th><th>စျေးနှုန်း</th><th>အခြေအနေ</th><th></th></tr></thead><tbody>${items.map((order) => `
    <tr>
      <td><span class="cell-strong">#${order.id}</span><div class="cell-muted">${escapeHtml(order.time)}</div></td>
      <td><span class="cell-strong">${escapeHtml(order.user)}</span><div class="cell-muted">ID ${escapeHtml(order.userId)}</div></td>
      <td>${escapeHtml(order.package)}</td><td class="money">${money(order.price)}</td><td>${statusBadge(order.status)}</td>
      <td><button class="table-action" data-order-detail="${order.id}">ကြည့်ရန်</button></td>
    </tr>`).join("")}</tbody></table></div>`;
}

function renderOverview() {
  const pending = state.orders.filter((order) => order.status === "pending").length;
  const awaiting = state.orders.filter((order) => order.status === "awaiting_payment").length;
  const approvedOrders = state.orders.filter((order) => order.status === "approved");
  const revenue = approvedOrders.reduce((sum, order) => sum + order.price, 0);
  const usersCount = new Set(state.orders.map((order) => order.userId)).size;
  const totalOrders = state.orders.length;
  const counts = [
    ["ပြီးစီး", approvedOrders.length, "approved"],
    ["စစ်ဆေးရန်", pending, "pending"],
    ["ငွေလွှဲရန်", awaiting, "awaiting_payment"],
    ["QR လုပ်ငန်းစဉ်", state.orders.filter((order) => order.status.startsWith("qr_")).length, "qr_waiting_scan"]
  ];
  const chartValues = [26, 40, 35, 57, 48, 69, 61, 88, 75, 96, 83, 112];
  const points = chartValues.map((value, index) => `${26 + index * 75},${145 - value}`).join(" ");
  const areaPoints = `26,155 ${points} 851,155`;
  return `${pageHeading("ခြုံငုံသုံးသပ်ချက်", "ဆိုင်၏ အော်ဒါနှင့် ရောင်းအားကို တစ်နေရာတည်းမှာ ကြည့်ရှုပါ။", `<button class="button" data-page="orders">အော်ဒါအားလုံး →</button>`)}
    <div class="stats-grid">
      ${statCard("စုစုပေါင်းရောင်းရငွေ", money(revenue), `<span class="good">●</span> ${approvedOrders.length} ခု ပြီးစီးပြီး`, "↗")}
      ${statCard("စစ်ဆေးရန် အော်ဒါ", pending, pending ? `<span class="waiting">●</span> Admin စစ်ဆေးရန် လိုအပ်သည်` : "စစ်ဆေးရန် မရှိပါ", "◷")}
      ${statCard("စုစုပေါင်း အော်ဒါ", totalOrders, `<span class="good">●</span> ${awaiting} ခု ငွေလွှဲရန် စောင့်နေသည်`, "▤")}
      ${statCard("ဝယ်ယူသူများ", usersCount, `မှတ်တမ်းရှိ ${state.users.length} ဦး`, "♙")}
    </div>
    <div class="dashboard-grid">
      <section class="panel">
        <div class="panel-heading"><div><h2>ရောင်းအား အခြေအနေ</h2><p>Demo data · နောက်ဆုံး ၇ ရက်</p></div><button class="button small">ဒီအပတ်⌄</button></div>
        <div class="chart-area"><div class="chart-summary"><strong>${money(revenue)}</strong><span>↗ Demo</span></div><div class="chart-caption">အတည်ပြုပြီးသော order များ</div>
          <div class="chart" role="img" aria-label="ဒီအပတ်ရောင်းအား chart">
            <svg viewBox="0 0 877 160" preserveAspectRatio="none" aria-hidden="true">
              <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#c6f36b" stop-opacity=".2"/><stop offset="100%" stop-color="#c6f36b" stop-opacity="0"/></linearGradient></defs>
              <line class="chart-gridline" x1="0" y1="30" x2="877" y2="30"/><line class="chart-gridline" x1="0" y1="75" x2="877" y2="75"/><line class="chart-gridline" x1="0" y1="120" x2="877" y2="120"/>
              <polygon class="chart-area-fill" points="${areaPoints}"/><polyline class="chart-line" points="${points}"/><circle class="chart-dot" cx="851" cy="${145 - chartValues[chartValues.length - 1]}" r="5"/>
            </svg>
          </div><div class="chart-labels"><span>တနင်္လာ</span><span>အင်္ဂါ</span><span>ဗုဒ္ဓဟူး</span><span>ကြာသပတေး</span><span>သောကြာ</span><span>စနေ</span><span>တနင်္ဂနွေ</span></div>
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
  return `${pageHeading("အော်ဒါများ", "အော်ဒါစာရင်း၊ ဝယ်ယူသူနှင့် ငွေပေးချေမှု အခြေအနေကို ကြည့်ရှုပါ။", `<button class="button" id="export-orders">↓ CSV ထုတ်ယူရန်</button>`)}
    <section class="panel">
      <div class="toolbar"><div class="toolbar-left"><label class="search-box"><span>⌕</span><input id="order-search" placeholder="Order, ID သို့မဟုတ် နာမည်ရှာရန်" value="${escapeHtml(orderSearch)}"></label><select id="order-filter" aria-label="Order status filter"><option value="all">အခြေအနေအားလုံး</option>${Object.entries(statusNames).map(([key, name]) => `<option value="${key}" ${orderFilter === key ? "selected" : ""}>${name}</option>`).join("")}</select></div><span class="cell-muted">စုစုပေါင်း ${items.length} ခု</span></div>
      ${recentOrdersTable(items)}<div class="table-footer"><span>နမူနာအော်ဒါ ${state.orders.length} ခု</span><span>Demo data</span></div>
    </section>`;
}

function renderProducts() {
  const search = productSearch.trim().toLowerCase();
  const items = state.products.filter((product) => {
    return (productCategory === "all" || product.category === productCategory) &&
      (!search || `${product.name} ${product.key} ${product.category}`.toLowerCase().includes(search));
  });
  const groups = [...new Set(items.map((product) => product.category))];
  return `${pageHeading("စျေးနှုန်းများ", "Package စျေးနှုန်းကို လွယ်ကူစွာ ပြင်ဆင်နိုင်ပါသည်။ ပြင်ဆင်ပြီးနောက် bot ထဲသို့ အလိုအလျောက်မပြောင်းပါ။", `<button class="button" id="reset-prices">ပြန်လည်သတ်မှတ်ရန်</button>`)}
    <section class="panel">
      <div class="toolbar"><div class="toolbar-left"><label class="search-box"><span>⌕</span><input id="product-search" placeholder="Package ရှာရန်" value="${escapeHtml(productSearch)}"></label><select id="product-category" aria-label="အမျိုးအစားရွေးရန်"><option value="all">အမျိုးအစားအားလုံး</option>${[...new Set(state.products.map((product) => product.category))].map((category) => `<option value="${escapeHtml(category)}" ${productCategory === category ? "selected" : ""}>${escapeHtml(category)}</option>`).join("")}</select></div><span class="cell-muted">${items.length} packages</span></div>
      ${groups.map((category) => `<div class="product-category">${escapeHtml(category)}</div><div class="table-wrap"><table><thead><tr><th>PACKAGE</th><th>Bonus (B)</th><th>စျေးနှုန်း</th><th>လုပ်ဆောင်ချက်</th></tr></thead><tbody>${items.filter((product) => product.category === category).map((product) => `
        <tr><td><span class="cell-strong">${escapeHtml(product.name)}</span><div class="cell-muted">Code: ${escapeHtml(product.key)}</div></td><td>${Number(product.bonus).toLocaleString()} B</td><td class="price-cell">${product.price ? money(product.price) : '<span class="cell-muted">စျေးမသတ်မှတ်ရသေး</span>'}</td><td><button class="button small" data-edit-price="${escapeHtml(product.key)}">✎ စျေးပြင်ရန်</button></td></tr>`).join("")}</tbody></table></div>`).join("") || `<div class="table-empty">Package မတွေ့ပါ။</div>`}
      <div class="table-footer"><span>ဤ browser ထဲမှာသာ သိမ်းဆည်းထားသည်</span><span>${items.length} / ${state.products.length}</span></div>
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
      <div class="table-footer"><span>Demo data</span><span>စုစုပေါင်း ${users.length} ဦး</span></div>
    </section>`;
}

function renderBroadcast() {
  return `${pageHeading("ကြေညာချက် ပို့ရန်", "အသုံးပြုသူအားလုံးထံ ပို့မည့်စာသားကို ရေးသားပြီး preview ကြည့်ပါ။")}
    <div class="message-layout">
      <section class="panel">
        <div class="panel-heading"><div><h2>ကြေညာချက်အသစ်</h2><p>မပို့မီ စာသားကို သေချာစစ်ဆေးပါ</p></div></div>
        <div class="form-panel">
          <div class="field"><label class="form-label" for="broadcast-title">ခေါင်းစဉ် <span class="cell-muted">(optional)</span></label><input class="input" id="broadcast-title" placeholder="ဥပမာ - အထူးပရိုမိုးရှင်း"></div>
          <div class="field"><label class="form-label" for="broadcast-body">စာသား</label><textarea id="broadcast-body" placeholder="အသုံးပြုသူအားလုံးထံ ပို့လိုသော ကြေညာချက်ကို ရေးပါ..." style="width:100%; min-height:160px; padding:11px; border:1px solid var(--border); border-radius:8px; background:#12151d; color:var(--text); font-size:11px; line-height:1.8; resize:vertical"></textarea><p class="form-hint">Telegram Bot API ချိတ်ဆက်ထားခြင်း မရှိသေးပါ။ ယခု ပို့ရန်ခလုတ်သည် demo အဖြစ်သာ အတည်ပြုမည်ဖြစ်ပြီး အသုံးပြုသူထံ တကယ်မရောက်ပါ။</p></div>
          <div class="recipient-card"><span class="recipient-icon">♙</span><div><strong>အသုံးပြုသူအားလုံး</strong><small>${state.users.length} ဦး · နမူနာစာရင်း</small></div></div>
          <button class="button primary" id="preview-broadcast">Preview ကြည့်ရန် →</button>
        </div>
      </section>
      <aside class="panel">
        <div class="panel-heading"><div><h2>စာသား Preview</h2><p>Telegram message ပုံစံ</p></div></div>
        <div class="form-panel"><div class="preview-label">MESSAGE PREVIEW</div><div class="preview-message" id="broadcast-preview">ကြေညာချက်စာသားကို ဒီနေရာတွင် မြင်ရပါမည်။</div><button class="button primary" id="send-broadcast" style="width:100%; margin-top:15px" disabled>အားလုံးထံ ပို့ရန်</button></div>
      </aside>
    </div>
    <div class="warning-note section-spacer">သတိပြုရန် — ဤ static website တွင် Telegram token မထည့်ပါနှင့်။ တကယ့် broadcast လုပ်ဆောင်ရန် token ကို လုံခြုံစွာသိမ်းဆည်းသော backend/API လိုအပ်ပါသည်။</div>`;
}

function renderMessages() {
  return `${pageHeading("Step စာသားများ", "Bot conversation အဆင့် бүрийн хэрэглэгчထံပြသမည့်စာသားကို ပြင်ဆင်ပါ။")}
    <section class="panel">
      <div class="panel-heading"><div><h2>ဝယ်ယူမှုလုပ်ငန်းစဉ်</h2><p>Demo စာသားများကို browser ထဲတွင်သိမ်းဆည်းသည်။ Live bot သို့ အလိုအလျောက်မသက်ရောက်ပါ။</p></div><span class="demo-pill"><span></span> DEMO</span></div>
      ${state.messages.map((message, index) => `<div class="step-card"><div class="step-number">${String(index + 1).padStart(2, "0")}</div><div class="step-copy"><strong>${escapeHtml(message.title)}</strong><p>${escapeHtml(message.text)}</p></div><div class="inline-actions"><button class="button small" data-edit-message="${index}">✎ ပြင်ရန်</button></div></div>`).join("")}
      <div class="table-footer"><span>စာသား ${state.messages.length} ခု</span><span>နောက်ဆုံးသိမ်းဆည်းမှုသည် local browser storage ဖြစ်သည်</span></div>
    </section>
    <div class="warning-note section-spacer">Live bot message များကို ပြောင်းလဲရန် backend integration လိုအပ်ပါသည်။ ဒီနေရာက demo setting များသည် bot ရဲ့ လက်ရှိလုပ်ဆောင်ချက်ကို မပြောင်းလဲပါ။</div>`;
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
  const body = `<div class="field"><label class="form-label" for="price-edit-name">Package</label><input class="input" id="price-edit-name" value="${escapeHtml(product.name)}" readonly></div>
    <div class="field"><label class="form-label" for="price-edit-value">စျေးနှုန်း (Ks)</label><input class="input" id="price-edit-value" type="number" min="0" step="1" value="${Number(product.price)}" inputmode="numeric" required><p class="form-hint">0 ထည့်ပါက စျေးမသတ်မှတ်ရသေးဟု ပြသပါမည်။</p></div>`;
  showModal("စျေးနှုန်းပြင်ဆင်ရန်", "ပြောင်းလဲမှုသည် ဤ browser ထဲတွင်သာ သိမ်းမည်။", body, `<button class="button" data-close-modal>မလုပ်တော့ပါ</button><button class="button primary" id="save-price">သိမ်းဆည်းရန်</button>`);
  document.getElementById("save-price").addEventListener("click", () => {
    const input = document.getElementById("price-edit-value");
    const price = Number(input.value);
    if (!input.value.trim() || !Number.isSafeInteger(price) || price < 0) {
      input.setCustomValidity("သုည သို့မဟုတ် အပေါင်း ကျပ်ငွေ ဂဏန်းထည့်ပါ။");
      input.reportValidity();
      input.addEventListener("input", () => input.setCustomValidity(""), { once: true });
      return;
    }
    product.price = price;
    saveState();
    document.getElementById("modal-root").innerHTML = "";
    renderPage();
    toast(`${product.name} စျေးနှုန်းကို ${money(price)} အဖြစ် သိမ်းဆည်းပြီးပါပြီ။`);
  });
}

function editMessage(index) {
  const message = state.messages[index];
  if (!message) return;
  const body = `<div class="field"><label class="form-label" for="message-title-edit">Step အမည်</label><input class="input" id="message-title-edit" value="${escapeHtml(message.title)}"></div>
    <div class="field"><label class="form-label" for="message-text-edit">အသုံးပြုသူမြင်ရမည့်စာသား</label><textarea id="message-text-edit">${escapeHtml(message.text)}</textarea></div>`;
  showModal("Step စာသားပြင်ရန်", `အဆင့် ${index + 1} · ${escapeHtml(message.title)}`, body, `<button class="button" data-close-modal>မလုပ်တော့ပါ</button><button class="button primary" id="save-message">သိမ်းဆည်းရန်</button>`, true);
  document.getElementById("save-message").addEventListener("click", () => {
    const title = document.getElementById("message-title-edit").value.trim();
    const text = document.getElementById("message-text-edit").value.trim();
    if (!title || !text) {
      toast("Step အမည်နှင့် စာသားကို ဖြည့်ပေးပါ။");
      return;
    }
    state.messages[index] = { title, text };
    saveState();
    document.getElementById("modal-root").innerHTML = "";
    renderPage();
    toast("Step စာသားကို သိမ်းဆည်းပြီးပါပြီ။");
  });
}

function showOrderDetail(id) {
  const order = state.orders.find((item) => item.id === Number(id));
  if (!order) return;
  const body = `<div class="detail-grid">
    <div class="detail-item"><span>ORDER ID</span><strong>#${order.id}</strong></div>
    <div class="detail-item"><span>အခြေအနေ</span>${statusBadge(order.status)}</div>
    <div class="detail-item"><span>ဝယ်ယူသူ</span><strong>${escapeHtml(order.user)}</strong></div>
    <div class="detail-item"><span>TELEGRAM ID</span><strong>${escapeHtml(order.userId)}</strong></div>
    <div class="detail-item"><span>PACKAGE</span><strong>${escapeHtml(order.package)}</strong></div>
    <div class="detail-item"><span>စျေးနှုန်း</span><strong>${money(order.price)}</strong></div>
    <div class="detail-item"><span>PUBG GAME ID</span><strong>${escapeHtml(order.gameId)}</strong></div>
    <div class="detail-item"><span>SERVER</span><strong>${escapeHtml(order.server)}</strong></div>
    <div class="detail-item"><span>အော်ဒါတင်ချိန်</span><strong>${escapeHtml(order.time)}</strong></div>
  </div>`;
  const footer = order.status === "pending" ? `<button class="button danger" id="reject-order">ပယ်ချရန်</button><button class="button primary" id="approve-order">✓ အတည်ပြုရန်</button>` : `<button class="button" data-close-modal>ပိတ်ရန်</button>`;
  showModal(`အော်ဒါ #${order.id}`, "အော်ဒါအသေးစိတ်", body, footer, true);
  document.getElementById("approve-order")?.addEventListener("click", () => updateOrderStatus(order, "approved"));
  document.getElementById("reject-order")?.addEventListener("click", () => updateOrderStatus(order, "rejected"));
}

function updateOrderStatus(order, status) {
  order.status = status;
  document.getElementById("modal-root").innerHTML = "";
  renderPage();
  toast(`Order #${order.id} ကို ${statusNames[status]} အဖြစ်ပြောင်းပြီးပါပြီ။ Demo အဖြစ်သာ သိမ်းဆည်းထားသည်။`);
}

function showUserDetail(id) {
  const user = state.users.find((item) => item.id === id);
  if (!user) return;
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
  showModal("အသုံးပြုသူ အချက်အလက်", `${escapeHtml(user.name)} · Demo data`, body, `<button class="button" data-close-modal>ပိတ်ရန်</button>`, true);
}

function exportOrders() {
  const headers = ["Order ID", "Telegram ID", "User", "Package", "Game ID", "Server", "Price (Ks)", "Status", "Created at"];
  const rows = state.orders.map((order) => [order.id, order.userId, order.user, order.package, order.gameId, order.server, order.price, statusNames[order.status] || order.status, order.time]);
  const csv = [headers, ...rows].map((row) => row.map((field) => `"${String(field).replaceAll('"', '""')}"`).join(",")).join("\r\n");
  const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "uc-hub-demo-orders.csv";
  anchor.click();
  URL.revokeObjectURL(url);
  toast("Demo order စာရင်း CSV ထုတ်ယူပြီးပါပြီ။");
}

function previewBroadcast() {
  const title = document.getElementById("broadcast-title").value.trim();
  const text = document.getElementById("broadcast-body").value.trim();
  const preview = document.getElementById("broadcast-preview");
  const send = document.getElementById("send-broadcast");
  preview.textContent = text ? `${title ? `📢 ${title}\n\n` : ""}${text}` : "ကြေညာချက်စာသားကို ဒီနေရာတွင် မြင်ရပါမည်။";
  send.disabled = !text;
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
  document.getElementById("export-orders")?.addEventListener("click", exportOrders);
  document.getElementById("reset-prices")?.addEventListener("click", () => {
    showModal("စျေးနှုန်း ပြန်သတ်မှတ်ရန်", "နမူနာ package စျေးနှုန်းများအတိုင်း ပြန်လည်ထားရှိမည်။", `<p class="modal-text">ဤ browser ထဲတွင် ပြင်ဆင်ထားသော package စျေးနှုန်းများအားလုံးကို မူလ demo စျေးနှုန်းအတိုင်း ပြန်ထားမည်။</p>`, `<button class="button" data-close-modal>မလုပ်တော့ပါ</button><button class="button primary" id="confirm-reset">ပြန်သတ်မှတ်ရန်</button>`);
    document.getElementById("confirm-reset").addEventListener("click", () => {
      state.products = structuredClone(initialState.products);
      saveState();
      document.getElementById("modal-root").innerHTML = "";
      renderPage();
      toast("Demo စျေးနှုန်းများကို မူလအတိုင်း ပြန်ထားပါပြီ။");
    });
  });
  document.getElementById("preview-broadcast")?.addEventListener("click", previewBroadcast);
  document.getElementById("broadcast-title")?.addEventListener("input", previewBroadcast);
  document.getElementById("broadcast-body")?.addEventListener("input", previewBroadcast);
  document.getElementById("send-broadcast")?.addEventListener("click", () => {
    const text = document.getElementById("broadcast-body").value.trim();
    if (!text) return;
    showModal("ကြေညာချက် ပို့ရန်", `${state.users.length} ဦးထံ ပို့မည့် demo action`, `<div class="confirm-icon">◉</div><p class="modal-text">ဒီ website မှ Telegram အသုံးပြုသူထံ တကယ့် message ပို့နိုင်ခြင်း မရှိပါ။ Backend/API မချိတ်ဆက်ထားသဖြင့် ပို့ဆောင်မှု မလုပ်ဆောင်နိုင်ပါ။ Demo စမ်းသပ်မှုအဖြစ်သာ မှတ်သားမလား?</p>`, `<button class="button" data-close-modal>မလုပ်တော့ပါ</button><button class="button primary" id="confirm-broadcast">Demo အဖြစ်အတည်ပြုရန်</button>`);
    document.getElementById("confirm-broadcast").addEventListener("click", () => {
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
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-link").forEach((button) => button.addEventListener("click", () => navigate(button.dataset.page)));
document.getElementById("menu-toggle").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("today-label").textContent = new Intl.DateTimeFormat("my-MM", { dateStyle: "medium" }).format(new Date());
renderPage();
