async function loadData() {
  const res = await fetch("http://127.0.0.1:4000/report");
  const data = await res.json();

  let html = "";

  data.forEach(item => {
    const type = classify(item._id);

    html += `
      <tr>
        <td>${item._id}</td>
        <td>${Math.round(item.totalTime / 1000)}</td>
        <td>${type}</td>
      </tr>
    `;
  });

  document.getElementById("data").innerHTML = html;
}

// classify websites
function classify(site) {
  const productive = ["github.com", "leetcode.com"];

  return productive.includes(site)
    ? "Productive"
    : "Unproductive";
}