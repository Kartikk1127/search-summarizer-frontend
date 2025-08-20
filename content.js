function createTooltip() {
  const tooltip = document.createElement("div");
  tooltip.id = "summary-tooltip";
  tooltip.style.position = "absolute";
  tooltip.style.background = "#fff";
  tooltip.style.border = "1px solid #ccc";
  tooltip.style.padding = "8px";
  tooltip.style.borderRadius = "6px";
  tooltip.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";
  tooltip.style.zIndex = "9999";
  tooltip.style.maxWidth = "300px";
  tooltip.style.display = "none";
  tooltip.style.fontSize = "14px";
  document.body.appendChild(tooltip);
  return tooltip;
}

const tooltip = createTooltip();

async function fetchSummary(url) {
  console.log(url)
  try {
    // test API – returns random text
    const res = await fetch("https://dummyjson.com/quotes/random");
    const data = await res.json();
    return data.quote || "No summary available.";
  } catch (e) {
    return "Failed to fetch summary.";
  }
}

function attachHoverListeners() {
  const links = document.querySelectorAll("a.zReHs"); // Google links
  console.log("Found links:", links.length);

  links.forEach(link => {
    link.addEventListener("mouseenter", async (e) => {
      const summary = await fetchSummary(link.href);
      tooltip.innerText = summary;
      tooltip.style.display = "block";
      tooltip.style.top = (e.pageY + 10) + "px";
      tooltip.style.left = (e.pageX + 10) + "px";
    });

    link.addEventListener("mousemove", (e) => {
      tooltip.style.top = (e.pageY + 10) + "px";
      tooltip.style.left = (e.pageX + 10) + "px";
    });

    link.addEventListener("mouseleave", () => {
      tooltip.style.display = "none";
    });
  });
}

// run once page loads
window.addEventListener("load", attachHoverListeners);
