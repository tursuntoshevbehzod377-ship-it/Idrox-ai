<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Bepul Rasm Yaratish</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f5f7fa;
      margin: 0;
      padding: 20px;
    }
    .box {
      max-width: 480px;
      margin: 0 auto;
      background: #ffffff;
      padding: 16px;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
    }
    input, button {
      width: 100%;
      padding: 12px;
      margin-top: 10px;
      border-radius: 8px;
      font-size: 15px;
      box-sizing: border-box;
    }
    input {
      border: 1px solid #d0d7de;
    }
    button {
      background: #10b981;
      color: #fff;
      border: none;
      font-weight: bold;
      cursor: pointer;
    }
    #status {
      margin-top: 12px;
      font-size: 14px;
      color: #374151;
    }
    #result {
      margin-top: 14px;
      width: 100%;
      border-radius: 10px;
      display: none;
    }
  </style>
</head>
<body>
  <div class="box">
    <h3>Rasm yaratish</h3>
    <input id="promptInput" type="text" placeholder="Masalan: quyosh botayotgan tog' manzarasi" />
    <button id="generateBtn" type="button">Rasm yaratish</button>
    <div id="status"></div>
    <img id="result" alt="Yaratilgan rasm" />
  </div>

  <script>
    const inputEl = document.getElementById("promptInput");
    const btnEl = document.getElementById("generateBtn");
    const statusEl = document.getElementById("status");
    const imgEl = document.getElementById("result");

    btnEl.addEventListener("click", async () => {
      const prompt = inputEl.value.trim();
      if (!prompt) {
        statusEl.textContent = "Iltimos, rasm uchun tavsif yozing.";
        return;
      }

      btnEl.disabled = true;
      statusEl.textContent = "Rasm yaratilmoqda, kuting...";
      imgEl.style.display = "none";

      const seed = Math.floor(Math.random() * 1000000);
      const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=1024&seed=${seed}&nologo=true`;

      imgEl.onload = () => {
        statusEl.textContent = "Rasm tayyor!";
        imgEl.style.display = "block";
        btnEl.disabled = false;
      };

      imgEl.onerror = () => {
        statusEl.textContent = "Rasmni yuklab bo‘lmadi. Qayta urinib ko‘ring.";
        btnEl.disabled = false;
      };

      imgEl.src = url;
    });
  </script>
</body>
</html>
      
