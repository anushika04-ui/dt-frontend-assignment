fetch("data.json")
  .then(response => response.json())
  .then(data => {
    const output = document.getElementById("output");

    data.forEach(item => {
      const p = document.createElement("p");
      p.textContent = item.title + " - " + item.description;
      output.appendChild(p);
    });
  });
