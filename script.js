let books = [
  {
    id: 1,
    title: "Solo Leveling (Vol. 1)",
    category: "มังงะ",
    priceBuy: 155,
    priceRent: 35,
    color: "#dbeafe",
    emoji: "⚔️",
    content: "ตอนที่ 1: ฮันเตอร์ที่อ่อนแอที่สุดในโลก\n\nซองจินอูได้รับบาดเจ็บสาหัสในดันเจี้ยนคู่ และเมื่อเขาตื่นขึ้นมาอีกครั้ง หน้าต่างระบบลึกลับก็ได้ปรากฏขึ้นตรงหน้า..."
  },
  {
    id: 2,
    title: "เกิดใหม่ทั้งทีก็เป็นสไลม์ไปซะแล้ว (Vol. 5)",
    category: "ไลท์โนเวล",
    priceBuy: 220,
    priceRent: 45,
    color: "#d1fae5",
    emoji: "💧",
    content: "ตอนที่ 1: การประชุมของเหล่ามอนสเตอร์\n\nริมูรุได้สร้างเมืองแห่งอสูรที่เปิดรับทุกเผ่าพันธุ์ และเตรียมรับมือกับคลื่นความเปลี่ยนแปลงครั้งใหญ่..."
  },
  {
    id: 3,
    title: "ร้านหนังสือเที่ยงคืน",
    category: "นิยายแปล",
    priceBuy: 295,
    priceRent: 60,
    color: "#fef3c7",
    emoji: "🌙",
    content: "ตอนที่ 1: หนังสือที่เลือกเจ้าของ\n\nในตรอกเล็กๆ ที่เปิดไฟสลัวหลังเที่ยงคืน มีร้านหนังสือที่ลูกค้าจะค้นพบคำตอบของชีวิตผ่านเรื่องเล่าที่ไม่เคยมีมาก่อน..."
  }
];

let cart = [];
let orders = 0;
let currentFilter = "ทั้งหมด";
let readerFontSize = 16;

// แสดงรายการหนังสือ
function renderBooks() {
  const list = document.getElementById("book-list");
  const filtered = currentFilter === "ทั้งหมด"
    ? books
    : books.filter(b => b.category === currentFilter);

  list.innerHTML = filtered.map(b => `
    <div class="book-card">
      <div class="book-cover" style="background:${b.color}">${b.emoji}</div>
      <h4>${b.title}</h4>
      <div class="book-meta">${b.category}</div>
      <div class="book-price">ขาย ${b.priceBuy}.- / เช่า ${b.priceRent}.-</div>
      <div class="book-actions">
        <button class="btn-outline" onclick="openReader(${b.id})">อ่านเลย</button>
        <button class="btn-primary" onclick="addToCart(${b.id}, 'เช่า')">เช่า</button>
        <button class="btn-primary" onclick="addToCart(${b.id}, 'ซื้อ')">ซื้อ</button>
      </div>
    </div>
  `).join("");

  renderAdmin();
}

// สลับแท็บ
function showTab(tab) {
  document.querySelectorAll(".tab-section").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(el => el.classList.remove("active"));
  document.getElementById(`tab-${tab}`).classList.add("active");
  event.target.classList.add("active");
}

// กรองหมวดหมู่
function filterBooks(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  renderBooks();
}

// สุ่มเรื่องอ่าน
function spinWheel() {
  if (books.length === 0) return;
  const random = books[Math.floor(Math.random() * books.length)];
  alert(`🎲 AI Quest Master แนะนำเรื่อง: "${random.title}"`);
  openReader(random.id);
}

// เพิ่มเรื่องใหม่จาก Writer Studio
function addBook(e) {
  e.preventDefault();
  const newBook = {
    id: Date.now(),
    title: document.getElementById("new-title").value,
    category: document.getElementById("new-category").value,
    priceBuy: Number(document.getElementById("new-buy").value),
    priceRent: Number(document.getElementById("new-rent").value),
    color: "#e9d5ff",
    emoji: "📖",
    content: document.getElementById("new-content").value
  };
  books.unshift(newBook);
  e.target.reset();
  alert("เผยแพร่เรื่องเรียบร้อยแล้ว!");
  currentFilter = "ทั้งหมด";
  renderBooks();
}

// ระบบอ่านในแอป (E-Reader)
function openReader(id) {
  const book = books.find(b => b.id === id);
  document.getElementById("reader-title").innerText = book.title;
  document.getElementById("reader-body").innerText = book.content;
  document.getElementById("reader-modal").classList.add("open");
}

function changeFontSize(delta) {
  readerFontSize = Math.max(12, Math.min(28, readerFontSize + delta));
  document.getElementById("reader-body").style.fontSize = readerFontSize + "px";
}

function toggleDarkReader() {
  document.getElementById("reader-body").classList.toggle("dark");
}

// ตะกร้าสินค้า
function addToCart(id, type) {
  const book = books.find(b => b.id === id);
  const price = type === "ซื้อ" ? book.priceBuy : book.priceRent;
  cart.push({ title: book.title, type, price });
  document.getElementById("cart-count").innerText = cart.length;
}

function openCart() {
  const container = document.getElementById("cart-items");
  let total = 0;
  if (cart.length === 0) {
    container.innerHTML = "<p>ยังไม่มีสินค้าในตะกร้า</p>";
  } else {
    container.innerHTML = cart.map((item, idx) => {
      total += item.price;
      return `
        <div class="cart-item">
          <span>${item.title} (${item.type})</span>
          <span>${item.price}.-</span>
        </div>
      `;
    }).join("");
  }
  document.getElementById("cart-total").innerText = total;
  document.getElementById("cart-modal").classList.add("open");
}

function checkout() {
  if (cart.length === 0) return;
  alert("สั่งซื้อ/เช่าสำเร็จ! กรุณาสแกน QR Code เพื่อชำระเงิน");
  orders += cart.length;
  cart = [];
  document.getElementById("cart-count").innerText = "0";
  closeModal("cart-modal");
  renderAdmin();
}

// แอดมิน
function renderAdmin() {
  document.getElementById("stat-books").innerText = books.length;
  document.getElementById("stat-orders").innerText = orders;
  document.getElementById("admin-book-list").innerHTML = books.map(b => `
    <div class="admin-row">
      <span>${b.emoji} ${b.title} (${b.category})</span>
      <button class="btn-danger" onclick="deleteBook(${b.id})">ลบ</button>
    </div>
  `).join("");
}

function deleteBook(id) {
  books = books.filter(b => b.id !== id);
  renderBooks();
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}

// เริ่มทำงาน
renderBooks();