    const ORDERS = [
      { id: "#A1024", date: "Dec 10, 2026", status: "delivered", items: [["Headphones", 1, 79], ["USB-C Cable", 2, 9]], icon: "📦" },
      { id: "#A1019", date: "Dec 04, 2026", status: "shipping", items: [["Smartwatch", 1, 129]], icon: "🚚" },
      { id: "#A0987", date: "Nov 22, 2026", status: "delivered", items: [["Sneakers", 1, 64], ["Socks", 3, 6]], icon: "📦" },
      { id: "#A0954", date: "Nov 08, 2026", status: "cancelled", items: [["Camera", 1, 349]], icon: "✖️" },
      { id: "#A0911", date: "Oct 19, 2026", status: "delivered", items: [["Backpack", 1, 45], ["Water bottle", 1, 18]], icon: "📦" },
    ];
    const STEPS = ["Ordered", "Packed", "Shipped", "Delivered"];
    const STEP_OF = { shipping: 2, delivered: 3, cancelled: 0 };
    const $ = id => document.getElementById(id);
    let filter = "all";
    const money = n => "$" + n.toFixed(2);
    const label = s => s[0].toUpperCase() + s.slice(1);

    $("filters").innerHTML = ["all","delivered","shipping","cancelled"].map(f =>
      `<button data-f="${f}" class="${f === "all" ? "on" : ""}">${label(f)}</button>`).join("");

    function render() {
      const q = $("search").value.trim().toLowerCase();
      const list = ORDERS.filter(o =>
        (filter === "all" || o.status === filter) &&
        (!q || o.id.toLowerCase().includes(q) || o.items.some(i => i[0].toLowerCase().includes(q))));
      $("empty").classList.toggle("show", !list.length);
      $("list").innerHTML = list.map((o, i) => {
        const total = o.items.reduce((s, [, qty, price]) => s + qty * price, 0);
        const step = STEP_OF[o.status];
        return `
        <article class="order" style="--d:${i * .07}s">
          <button class="summary">
            <span class="icon">${o.icon}</span>
            <span class="info"><span class="id">${o.id}</span><div class="date">${o.date}</div></span>
            <span class="amount">${money(total)}</span>
            <span class="status ${o.status}">${label(o.status)}</span>
            <span class="chev">▾</span>
          </button>
          <div class="details">
            <ul class="lines">
              ${o.items.map(([n, qty, price]) => `<li><span>${n} × ${qty}</span><b>${money(qty * price)}</b></li>`).join("")}
              <li><span>Total</span><b>${money(total)}</b></li>
            </ul>
            ${o.status === "cancelled" ? `<p class="sub" style="margin-top:14px">This order was cancelled. A refund was issued.</p>` : `
            <div class="track">${STEPS.map((_, k) => `<i class="${k < step ? "on" : ""}"></i>`).join("")}</div>
            <div class="track-labels">${STEPS.map(s => `<span>${s}</span>`).join("")}</div>`}
            <button class="btn">Download invoice</button>
          </div>
        </article>`;
      }).join("");
    }

    $("filters").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      filter = b.dataset.f;
      $("filters").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
      render();
    });
    $("list").addEventListener("click", e => {
      if (e.target.closest(".btn")) { e.target.textContent = "Invoice downloaded ✓"; return; }
      const s = e.target.closest(".summary"); if (!s) return;
      const card = s.parentElement;
      const wasOpen = card.classList.contains("open");
      $("list").querySelectorAll(".order.open").forEach(x => x.classList.remove("open"));
      if (!wasOpen) card.classList.add("open");
    });
    $("search").addEventListener("input", render);
    render();
  
