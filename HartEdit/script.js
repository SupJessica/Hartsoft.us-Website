(() => {
  const html = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");

  const editor = document.getElementById("previewEditor");
  const fontSelect = document.getElementById("previewFont");
  const sizeSelect = document.getElementById("previewSize");
  const findInput = document.getElementById("previewFind");
  const matchCount = document.getElementById("previewMatchCount");
  const cursorEl = document.getElementById("previewCursor");
  const statsEl = document.getElementById("previewStats");

  function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    if (theme === "light") {
      themeIcon.textContent = "🌙";
      themeLabel.textContent = "Dark";
    } else {
      themeIcon.textContent = "☀";
      themeLabel.textContent = "Light";
    }
  }

  themeToggle.addEventListener("click", () => {
    const current = html.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  });

  function updateEditorTypography() {
    editor.style.fontFamily = fontSelect.value;
    editor.style.fontSize = sizeSelect.value;
  }

  function updateStatus() {
    const text = editor.value;
    const pos = editor.selectionStart || 0;
    const before = text.slice(0, pos);
    const lines = before.split("\n");
    const ln = lines.length;
    const col = lines[lines.length - 1].length + 1;
    cursorEl.textContent = `Ln ${ln}, Col ${col}`;

    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    statsEl.textContent = `${words} words • ${text.length} chars • UTF-8`;

    const query = findInput.value;
    if (!query) {
      matchCount.textContent = "Type to find";
      return;
    }
    const lowerText = text.toLowerCase();
    const lowerQuery = query.toLowerCase();
    let count = 0;
    let idx = 0;
    while ((idx = lowerText.indexOf(lowerQuery, idx)) !== -1) {
      count++;
      idx += lowerQuery.length;
    }
    matchCount.textContent = count === 1 ? "1 match" : `${count} matches`;
  }

  fontSelect.addEventListener("change", updateEditorTypography);
  sizeSelect.addEventListener("change", updateEditorTypography);
  editor.addEventListener("input", updateStatus);
  editor.addEventListener("click", updateStatus);
  editor.addEventListener("keyup", updateStatus);
  findInput.addEventListener("input", updateStatus);

  applyTheme("dark");
  updateEditorTypography();
  updateStatus();
})();
