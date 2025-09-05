// Dashboard.js
// Main component that renders KPI widgets with drag-and-drop support

export function Dashboard() {
    // Load stored widget data from localStorage (simulating IndexedDB/offline support)
    const widgetData = JSON.parse(localStorage.getItem("widgetData")) || [
      { category: "Electronics", revenue: 50000, cogs: 30000 },
      { category: "Apparel", revenue: 30000, cogs: 18000 },
      { category: "Home", revenue: 20000, cogs: 12000 },
    ];
  
    const container = document.createElement("div");
    container.className = "dashboard";
  
    // Render each KPI widget with drag-and-drop functionality
    widgetData.forEach((data, index) => {
      const widget = document.createElement("div");
      widget.className = "widget";
      widget.setAttribute("draggable", "true");           // Enable dragging
      widget.setAttribute("data-index", index);           // Track widget order
  
      // Render content
      widget.innerHTML = `
        <h3>${data.category}</h3>
        <p>Revenue: $${data.revenue}</p>
        <p>COGS: $${data.cogs}</p>
        <p><strong>Margin:</strong> $${data.revenue - data.cogs}</p>
      `;
  
      // Attach drag-and-drop event listeners
      widget.addEventListener("dragstart", dragStart);
      widget.addEventListener("dragover", dragOver);
      widget.addEventListener("drop", drop);
  
      container.appendChild(widget);
    });
  
    // Render dashboard inside #app
    document.getElementById("app").appendChild(container);
  }
  
  // Variable to track dragged widget
  let dragged;
  
  // Handle drag start
  function dragStart(e) {
    dragged = e.currentTarget;
    e.dataTransfer.effectAllowed = "move";
  }
  
  // Allow drop (necessary to override default behavior)
  function dragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }
  
  // Handle drop event
  function drop(e) {
    e.preventDefault();
    if (dragged && dragged !== this) {
      const parent = this.parentNode;
      parent.insertBefore(dragged, this); // Visually move the widget
  
      // Save new order into localStorage to persist layout
      const widgets = Array.from(parent.children);
      const newOrder = widgets.map((w) => {
        const title = w.querySelector("h3").textContent;
        return title === "Electronics"
          ? { category: "Electronics", revenue: 50000, cogs: 30000 }
          : title === "Apparel"
          ? { category: "Apparel", revenue: 30000, cogs: 18000 }
          : { category: "Home", revenue: 20000, cogs: 12000 };
      });
  
      localStorage.setItem("widgetData", JSON.stringify(newOrder));
    }
  }