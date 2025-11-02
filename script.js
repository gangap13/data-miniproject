document.getElementById("runButton").addEventListener("click", () => {
  const inputText = document.getElementById("matrixInput").value.trim();
  const rows = inputText.split(" ").map(row =>
    row.split(" ").map(val =>
      val.toLowerCase() === "infinity" ? Infinity : parseFloat(val)
    )
  );

  const optimized = floydWarshall(rows);
  displayMatrix(optimized);
});

function floydWarshall(graph) {
  const dist = graph.map(row => [...row]);
  const V = dist.length;

  for (let k = 0; k < V; k++) {
    for (let i = 0; i < V; i++) {
      for (let j = 0; j < V; j++) {
        if (dist[i][k] + dist[k][j] < dist[i][j]) {
          dist[i][j] = dist[i][k] + dist[k][j];
        }
      }
    }
  }
  return dist;
}

function displayMatrix(matrix) {
  const out = matrix
    .map(row =>
      row.map(val => (val === Infinity ? "∞" : val.toFixed(2))).join("\t")
    )
    .join(" ");
  document.getElementById("output").textContent = out;
}