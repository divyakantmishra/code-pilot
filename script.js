// ELEMENTS

const htmlCode = document.getElementById("htmlCode");

const cssCode = document.getElementById("cssCode");

const jsCode = document.getElementById("jsCode");

const output = document.getElementById("output");

const themeBtn = document.getElementById("themeBtn");

const downloadBtn = document.getElementById("downloadBtn");

const tabs = document.querySelectorAll(".tab");

const htmlBox = document.getElementById("htmlBox");

const cssBox = document.getElementById("cssBox");

const jsBox = document.getElementById("jsBox");

const divider = document.querySelector(".divider");

// DEFAULT CODE

htmlCode.value =
  localStorage.getItem("html") ||
  `<div class="card">

  <h1>Hello Developer 🚀</h1>

  <button onclick="showMessage()">
    Click Me
  </button>

</div>`;

cssCode.value =
  localStorage.getItem("css") ||
  `body{

  display:flex;
  justify-content:center;
  align-items:center;

  height:100vh;

  background:#0f172a;

  color:white;

  font-family:Arial;
}

.card{

  text-align:center;

}

button{

  padding:10px 20px;

  border:none;

  border-radius:10px;

  cursor:pointer;

}`;

jsCode.value =
  localStorage.getItem("js") ||
  `function showMessage(){

  alert("JavaScript Working 🚀");

}`;

// RUN CODE

function runCode() {
  const finalCode = `

<!DOCTYPE html>

<html>

<head>

<style>
${cssCode.value}
</style>

</head>

<body>

${htmlCode.value}

<script>
${jsCode.value}
<\/script>

</body>

</html>
`;

  output.srcdoc = finalCode;

  saveCode();
}

// LIVE UPDATE

htmlCode.addEventListener("input", runCode);

cssCode.addEventListener("input", runCode);

jsCode.addEventListener("input", runCode);

// SAVE CODE

function saveCode() {
  localStorage.setItem("html", htmlCode.value);

  localStorage.setItem("css", cssCode.value);

  localStorage.setItem("js", jsCode.value);
}

// THEME LOAD

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  document.body.classList.add("light");

  themeBtn.innerText = "☀️";
} else {
  themeBtn.innerText = "🌙";
}

// THEME TOGGLE

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeBtn.innerText = "☀️";
  } else {
    themeBtn.innerText = "🌙";
  }

  localStorage.setItem(
    "theme",

    document.body.classList.contains("light") ? "light" : "dark",
  );
});

// DOWNLOAD

downloadBtn.addEventListener("click", () => {
  const finalFile = `

<!DOCTYPE html>

<html>

<head>

<style>
${cssCode.value}
</style>

</head>

<body>

${htmlCode.value}

<script>
${jsCode.value}
<\/script>

</body>

</html>
`;

  const blob = new Blob([finalFile], {
    type: "text/html",
  });

  const a = document.createElement("a");

  a.href = URL.createObjectURL(blob);

  a.download = "project.html";

  a.click();
});

// TABS

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((btn) => {
      btn.classList.remove("active");
    });

    tab.classList.add("active");

    const current = tab.dataset.tab;

    htmlBox.style.display = "none";

    cssBox.style.display = "none";

    jsBox.style.display = "none";

    if (current === "html") {
      htmlBox.style.display = "flex";
    }

    if (current === "css") {
      cssBox.style.display = "flex";
    }

    if (current === "js") {
      jsBox.style.display = "flex";
    }
  });
});

// DRAGGABLE DIVIDER

let isDragging = false;

divider.addEventListener("mousedown", () => {
  isDragging = true;
});

document.addEventListener("mousemove", (e) => {
  if (!isDragging) return;

  const percent = (e.clientX / window.innerWidth) * 100;

  document.querySelector(".editor-section").style.width = percent + "%";

  document.querySelector(".output-section").style.width = 100 - percent + "%";
});

document.addEventListener("mouseup", () => {
  isDragging = false;
});

// KEYBOARD SHORTCUTS

document.addEventListener("keydown", (e) => {
  // CTRL + S

  if (e.ctrlKey && e.key === "s") {
    e.preventDefault();

    saveCode();

    alert("Project Saved ✅");
  }

  // CTRL + D

  if (e.ctrlKey && e.key === "d") {
    e.preventDefault();

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
      themeBtn.innerText = "☀️";
    } else {
      themeBtn.innerText = "🌙";
    }
  }
});

// INITIAL RUN

runCode();
