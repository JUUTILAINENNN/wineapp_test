// Predefined aromas list
const PRESET_AROMAS = [
  "赤系果実 (ベリー、イチゴ)",
  "黒系果実 (カシス、プラム)",
  "柑橘類 (レモン、グレープフルーツ)",
  "桃・アプリコット",
  "トロピカルフルーツ",
  "ハチミツ",
  "バラ・白い花",
  "ハーブ・青草",
  "スパイス・黒胡椒",
  "バニラ・樽香",
  "トースト・酵母",
  "土・キノコ",
  "ミネラル・石灰",
  "革・ジビエ",
  "チョコレート・珈琲"
];

// Sample initial data (Full details)
const SAMPLE_WINES = [
  {
    id: "sample-1",
    name: "Chateau Lynch-Bages",
    winery: "Chateau Lynch-Bages",
    vintage: 2018,
    region: "ボルドー ポイヤック、フランス",
    tastingDate: "2026-06-15",
    type: "red",
    colorIntensity: 5,
    clarity: 5,
    sweetness: 1,
    acidity: 4,
    tannin: 5,
    body: 5,
    alcohol: 4,
    finish: 5,
    rating: 5,
    aromas: ["黒系果実 (カシス、プラム)", "バニラ・樽香", "スパイス・黒胡椒", "革・ジビエ"],
    notes: "非常に力強くリッチ。ブラックベリーやカシスの豊かな果実味に、オーク樽由来のバニラやクローブが複雑に調和しています。タンニンはきめ細かいですが、極めて頑健でスケールが大きい。余韻は驚くほど長く続きます。赤身肉のステーキと最高の相性です。",
    image: null
  },
  {
    id: "sample-2",
    name: "Chablis Premier Cru 'Montmains'",
    winery: "Domaine William Fèvre",
    vintage: 2020,
    region: "シャブリ、フランス",
    tastingDate: "2026-06-28",
    type: "white",
    colorIntensity: 2,
    clarity: 5,
    sweetness: 1,
    acidity: 5,
    tannin: 1,
    body: 3,
    alcohol: 3,
    finish: 4,
    rating: 4,
    aromas: ["柑橘類 (レモン、グレープフルーツ)", "桃・アプリコット", "ミネラル・石灰"],
    notes: "レモンや青リンゴのフレッシュな柑橘香に、シャブリ特有 of チョークや濡れた石のようなはっきりとしたミネラル感。酸味はクリスタルのようにクリーンで、非常に伸びやか。魚介類のカルパッチョや生牡蠣とのペアリングが鉄板です。",
    image: null
  },
  {
    id: "sample-3",
    name: "Miraval Rosé",
    winery: "Miraval",
    vintage: 2022,
    region: "プロヴァンス、フランス",
    tastingDate: "2026-07-01",
    type: "rose",
    colorIntensity: 1,
    clarity: 5,
    sweetness: 2,
    acidity: 4,
    tannin: 2,
    body: 3,
    alcohol: 3,
    finish: 3,
    rating: 4,
    aromas: ["赤系果実 (ベリー、イチゴ)", "バラ・白い花", "ミネラル・石灰"],
    notes: "淡く美しいクラシックなペールピンク。ラズベリーやワイルドストロベリー、野生のハーブ、および白い花のニュアンス。口当たりは非常に滑らかで、フレッシュな酸と繊細なミネラル感が心地よく広がります。テラスでのアペリティフに最適な、エレガントな仕上がり。",
    image: null
  }
];

// Color mapping for wine types
const WINE_COLORS = {
  red: "var(--color-red)",
  white: "var(--color-white)",
  rose: "var(--color-rose)",
  sparkling: "var(--color-sparkling)",
  dessert: "var(--color-dessert)"
};

const WINE_TYPE_LABELS = {
  red: "赤ワイン",
  white: "白ワイン",
  rose: "ロゼワイン",
  sparkling: "スパークリング",
  dessert: "デザートワイン"
};

// Application State
let wines = [];
let customAromas = [];
let currentCompressedImage = null; // Holds the base64 string for the currently uploading image

// DOM Elements
const wineGrid = document.getElementById("wineGrid");
const searchInput = document.getElementById("searchInput");
const filterTypeSelect = document.getElementById("filterTypeSelect");
const sortSelect = document.getElementById("sortSelect");

const tastingModal = document.getElementById("tastingModal");
const tastingForm = document.getElementById("tastingForm");
const modalTitle = document.getElementById("modalTitle");
const editWineIdInput = document.getElementById("editWineId");
const ratingValueInput = document.getElementById("ratingValue");
const starRatingInput = document.getElementById("starRatingInput");
const aromaSelectorContainer = document.getElementById("aromaSelector");
const customAromaInput = document.getElementById("customAromaInput");
const addCustomAromaBtn = document.getElementById("addCustomAromaBtn");

// Settings Elements
const settingsModal = document.getElementById("settingsModal");
const settingsForm = document.getElementById("settingsForm");
const settingsBtn = document.getElementById("settingsBtn");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");
const cancelSettingsBtn = document.getElementById("cancelSettingsBtn");
const geminiApiKeyInput = document.getElementById("geminiApiKey");

// Image Upload Elements
const wineImageInput = document.getElementById("wineImageInput");
const selectImageBtn = document.getElementById("selectImageBtn");
const imagePreviewContainer = document.getElementById("imagePreviewContainer");
const placeholderCamIcon = document.getElementById("placeholderCamIcon");
const imagePreview = document.getElementById("imagePreview");
const clearImageBtn = document.getElementById("clearImageBtn");
const imageScanTip = document.getElementById("imageScanTip");
const aiLoadingOverlay = document.getElementById("aiLoadingOverlay");

// Interactive Toggles
const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeIcon = document.getElementById("themeIcon");
const useDetailProfile = document.getElementById("useDetailProfile");
const detailedFields = document.getElementById("detailedFields");

// Trigger Buttons
const openAddModalBtn = document.getElementById("openAddModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelFormBtn = document.getElementById("cancelFormBtn");

// Stats Elements
const totalWinesCount = document.getElementById("totalWinesCount");
const avgRating = document.getElementById("avgRating");
const favoriteType = document.getElementById("favoriteType");
const typeRatioBar = document.getElementById("typeRatioBar");
const ratioLegend = document.getElementById("ratioLegend");
const tastingTrendText = document.getElementById("tastingTrendText");

// Data Management
const exportBtn = document.getElementById("exportBtn");
const importTriggerBtn = document.getElementById("importTriggerBtn");
const importInput = document.getElementById("importInput");

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  loadData();
  initFormEventListeners();
  initFilterEventListeners();
  initModalEventListeners();
  initDataManagementEventListeners();
  initSettingsModal();
  initImageUpload();
  
  // Set default date to today
  document.getElementById("tastingDate").valueAsDate = new Date();
  
  // Initial render
  renderAromaOptions();
  renderRatingStars(4); // Default 4 stars
  applyFilters();
});

// Theme Selector Logic
function initTheme() {
  const storedTheme = localStorage.getItem("somm_theme") || "dark";
  if (storedTheme === "light") {
    document.body.classList.add("light-theme");
    updateThemeIcon("light");
  } else {
    document.body.classList.remove("light-theme");
    updateThemeIcon("dark");
  }
  
  themeToggleBtn.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light-theme");
    const currentTheme = isLight ? "light" : "dark";
    localStorage.setItem("somm_theme", currentTheme);
    updateThemeIcon(currentTheme);
  });
}

function updateThemeIcon(theme) {
  if (theme === "light") {
    // Sun Icon
    themeIcon.innerHTML = `
      <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.01c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z"/>
    `;
  } else {
    // Moon Icon
    themeIcon.innerHTML = `
      <path d="M12.3 22h-.1c-5.5 0-10-4.5-10-10 0-4.8 3.5-8.9 8.2-9.7.5-.1 1 .2 1.2.7.2.5 0 1.1-.4 1.4-1.9 1.4-3 3.7-3 6.1 0 4.1 3.4 7.5 7.5 7.5 2.4 0 4.7-1.2 6.1-3 .3-.4.9-.6 1.4-.4.5.2.8.7.7 1.2-.8 4.7-4.9 8.2-9.7 8.2z"/>
    `;
  }
}

// Settings Modal Logic
function initSettingsModal() {
  const savedKey = localStorage.getItem("somm_gemini_key") || "";
  geminiApiKeyInput.value = savedKey;
  updateScanTip(savedKey);

  settingsBtn.addEventListener("click", () => {
    geminiApiKeyInput.value = localStorage.getItem("somm_gemini_key") || "";
    settingsModal.classList.add("active");
  });

  const closeSettings = () => settingsModal.classList.remove("active");
  closeSettingsBtn.addEventListener("click", closeSettings);
  cancelSettingsBtn.addEventListener("click", closeSettings);
  settingsModal.addEventListener("click", (e) => {
    if (e.target === settingsModal) closeSettings();
  });

  settingsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const key = geminiApiKeyInput.value.trim();
    localStorage.setItem("somm_gemini_key", key);
    updateScanTip(key);
    closeSettings();
    alert("設定を保存しました。");
  });
}

function updateScanTip(apiKey) {
  if (apiKey) {
    imageScanTip.innerHTML = "✨ Gemini APIキーが設定されています。写真選択時に銘柄等のAI解析を自動実行します。";
    imageScanTip.style.color = "var(--gold)";
  } else {
    imageScanTip.innerHTML = "💡 Gemini APIキーを設定すると、写真から銘柄やヴィンテージ等を自動入力します。";
    imageScanTip.style.color = "var(--text-muted)";
  }
}

// Image Selection & Compression Logic
function initImageUpload() {
  selectImageBtn.addEventListener("click", () => {
    wineImageInput.click();
  });

  imagePreviewContainer.addEventListener("click", (e) => {
    // If clicking close button, handle it
    if (e.target === clearImageBtn) {
      e.stopPropagation();
      clearSelectedImage();
      return;
    }
    // Else trigger selection
    wineImageInput.click();
  });

  wineImageInput.addEventListener("change", handleImageSelection);
}

function clearSelectedImage() {
  currentCompressedImage = null;
  wineImageInput.value = "";
  imagePreview.src = "";
  imagePreview.style.display = "none";
  clearImageBtn.style.display = "none";
  placeholderCamIcon.style.display = "block";
}

function handleImageSelection(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      // Compress using canvas
      const canvas = document.createElement("canvas");
      let width = img.width;
      let height = img.height;
      const maxDim = 500; // limit size to keep base64 short

      if (width > height) {
        if (width > maxDim) {
          height *= maxDim / width;
          width = maxDim;
        }
      } else {
        if (height > maxDim) {
          width *= maxDim / height;
          height = maxDim;
        }
      }

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);

      // Convert to compressed jpeg base64
      currentCompressedImage = canvas.toDataURL("image/jpeg", 0.7);
      
      // Update preview UI
      imagePreview.src = currentCompressedImage;
      imagePreview.style.display = "block";
      clearImageBtn.style.display = "flex";
      placeholderCamIcon.style.display = "none";

      // If Gemini Key is present, trigger scanner
      const apiKey = localStorage.getItem("somm_gemini_key");
      if (apiKey) {
        analyzeImageWithAI(currentCompressedImage, apiKey);
      }
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// AI Image Label Reader call
async function analyzeImageWithAI(base64DataUrl, apiKey) {
  aiLoadingOverlay.style.display = "flex";
  
  try {
    // Squeeze out prefix
    const base64Data = base64DataUrl.split(",")[1];
    
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [{
          parts: [
            {
              text: "このワインボトルの写真から、ワインの情報を識別して以下のJSONフォーマットでのみ返してください。他の解説や余計なテキストは一切含めないでください。JSONブロックのマークアップ(```json や ```)も不要です。プレーンなテキストのJSONで返してください。言語は日本語で記入してください。キー名は英語にし、値が特定できない場合はnullにしてください。\n\nJSONフォーマット:\n{\n  \"name\": \"ワイン名 (例: Chateau Margaux)\",\n  \"winery\": \"ワイナリー/生産者名\",\n  \"vintage\": 収穫年 (数値のみ、不明ならnull),\n  \"region\": \"産地・国 (例: ボルドー、フランス)\",\n  \"type\": \"ワインのタイプ (red, white, rose, sparkling, dessert のいずれか)\",\n  \"notes\": \"ワインについての簡単な解説や特徴\"\n}"
            },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: base64Data
              }
            }
          ]
        }],
        generationConfig: {
          responseMimeType: "application/json"
        }
      })
    });

    if (!response.ok) {
      throw new Error(`APIエラー: ステータスコード ${response.status}`);
    }

    const resJson = await response.json();
    
    // Safety check path to get content
    let rawText = "";
    if (resJson.candidates && resJson.candidates[0].content && resJson.candidates[0].content.parts) {
      rawText = resJson.candidates[0].content.parts[0].text;
    }
    
    if (rawText) {
      // Clean up markdown block wraps if AI added them despite prompts
      rawText = rawText.replace(/```json/g, "").replace(/```/g, "").trim();
      const parsedData = JSON.parse(rawText);

      // Auto fill form
      if (parsedData.name) document.getElementById("wineName").value = parsedData.name;
      if (parsedData.winery) document.getElementById("winery").value = parsedData.winery;
      if (parsedData.vintage) document.getElementById("vintage").value = parsedData.vintage;
      if (parsedData.region) document.getElementById("region").value = parsedData.region;
      
      // Auto check Wine Type
      if (parsedData.type) {
        const typeRadio = tastingForm.querySelector(`input[name="wineType"][value="${parsedData.type}"]`);
        if (typeRadio) typeRadio.checked = true;
      }
      
      // Auto fill Notes, check toggle, show detailedFields
      if (parsedData.notes) {
        document.getElementById("notes").value = parsedData.notes;
        useDetailProfile.checked = true;
        detailedFields.style.display = "grid";
      }
    }
  } catch (err) {
    console.error("Gemini API Error: ", err);
    alert("写真の自動解析に失敗しました。キーの有効性やネットワーク環境をご確認ください。(手動で登録することは可能です。)\nエラー詳細: " + err.message);
  } finally {
    aiLoadingOverlay.style.display = "none";
  }
}

// Load data from LocalStorage or pre-populate with samples
function loadData() {
  const storedWines = localStorage.getItem("somm_wines");
  const storedCustomAromas = localStorage.getItem("somm_custom_aromas");
  
  if (storedWines) {
    wines = JSON.parse(storedWines);
  } else {
    wines = [...SAMPLE_WINES];
    saveWinesToStorage();
  }
  
  if (storedCustomAromas) {
    customAromas = JSON.parse(storedCustomAromas);
  } else {
    customAromas = [];
  }
}

function saveWinesToStorage() {
  localStorage.setItem("somm_wines", JSON.stringify(wines));
}

function saveCustomAromasToStorage() {
  localStorage.setItem("somm_custom_aromas", JSON.stringify(customAromas));
}

// Render dynamic elements
function renderRatingStars(initialRating = 0) {
  starRatingInput.innerHTML = "";
  for (let i = 1; i <= 5; i++) {
    const starSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    starSvg.setAttribute("viewBox", "0 0 24 24");
    starSvg.setAttribute("data-value", i);
    starSvg.className.baseVal = i <= initialRating ? "active" : "inactive";
    
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z");
    starSvg.appendChild(path);
    
    // Star interaction
    starSvg.addEventListener("click", () => {
      ratingValueInput.value = i;
      updateFormRatingStars(i);
    });
    
    starRatingInput.appendChild(starSvg);
  }
}

function updateFormRatingStars(rating) {
  const stars = starRatingInput.querySelectorAll("svg");
  stars.forEach((star, index) => {
    star.className.baseVal = (index < rating) ? "active" : "inactive";
  });
}

function renderAromaOptions() {
  aromaSelectorContainer.innerHTML = "";
  const allAromas = [...PRESET_AROMAS, ...customAromas];
  
  allAromas.forEach((aroma, index) => {
    const label = document.createElement("label");
    label.className = "aroma-option";
    
    const input = document.createElement("input");
    input.type = "checkbox";
    input.name = "aromas";
    input.value = aroma;
    
    const span = document.createElement("span");
    span.className = "aroma-btn-label";
    span.textContent = aroma;
    
    label.appendChild(input);
    label.appendChild(span);
    aromaSelectorContainer.appendChild(label);
  });
}

// Event Listeners initialization
function initFormEventListeners() {
  // Update slider label values dynamically
  const sliders = [
    { id: "colorIntensity", valId: "valColorIntensity" },
    { id: "clarity", valId: "valClarity" },
    { id: "sweetness", valId: "valSweetness" },
    { id: "acidity", valId: "valAcidity" },
    { id: "tannin", valId: "valTannin" },
    { id: "body", valId: "valBody" },
    { id: "alcohol", valId: "valAlcohol" },
    { id: "finish", valId: "valFinish" }
  ];
  
  sliders.forEach(slider => {
    const el = document.getElementById(slider.id);
    const valEl = document.getElementById(slider.valId);
    el.addEventListener("input", () => {
      valEl.textContent = el.value;
    });
  });
  
  // Custom Aroma adding
  addCustomAromaBtn.addEventListener("click", () => {
    const aromaVal = customAromaInput.value.trim();
    if (aromaVal) {
      if (!PRESET_AROMAS.includes(aromaVal) && !customAromas.includes(aromaVal)) {
        customAromas.push(aromaVal);
        saveCustomAromasToStorage();
        renderAromaOptions();
        
        // Auto-check the newly created custom aroma
        setTimeout(() => {
          const checkbox = aromaSelectorContainer.querySelector(`input[value="${CSS.escape(aromaVal)}"]`);
          if (checkbox) checkbox.checked = true;
        }, 10);
      }
      customAromaInput.value = "";
    }
  });

  // Toggle detail fields collapse in form
  useDetailProfile.addEventListener("change", () => {
    if (useDetailProfile.checked) {
      detailedFields.style.display = "grid";
    } else {
      detailedFields.style.display = "none";
    }
  });

  // Form submission
  tastingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    saveWine();
  });
}

function initFilterEventListeners() {
  searchInput.addEventListener("input", applyFilters);
  filterTypeSelect.addEventListener("change", applyFilters);
  sortSelect.addEventListener("change", applyFilters);
}

function initModalEventListeners() {
  openAddModalBtn.addEventListener("click", () => {
    openModal();
  });
  
  closeModalBtn.addEventListener("click", closeModal);
  cancelFormBtn.addEventListener("click", closeModal);
  
  // Close modal when clicking outside contents
  tastingModal.addEventListener("click", (e) => {
    if (e.target === tastingModal) {
      closeModal();
    }
  });
}

function initDataManagementEventListeners() {
  exportBtn.addEventListener("click", exportData);
  importTriggerBtn.addEventListener("click", () => {
    importInput.click();
  });
  importInput.addEventListener("change", importData);
}

// Modal open/close actions
function openModal(editWine = null) {
  tastingForm.reset();
  clearSelectedImage();
  
  if (editWine) {
    modalTitle.textContent = "テイスティング記録の編集";
    editWineIdInput.value = editWine.id;
    document.getElementById("wineName").value = editWine.name;
    document.getElementById("winery").value = editWine.winery || "";
    document.getElementById("vintage").value = editWine.vintage || "";
    document.getElementById("region").value = editWine.region || "";
    document.getElementById("tastingDate").value = editWine.tastingDate;
    
    // Select type radio
    const typeRadio = tastingForm.querySelector(`input[name="wineType"][value="${editWine.type}"]`);
    if (typeRadio) typeRadio.checked = true;
    
    // Rating (always load for any wine)
    ratingValueInput.value = editWine.rating ?? 4;
    renderRatingStars(editWine.rating ?? 4);

    // Image load
    if (editWine.image) {
      currentCompressedImage = editWine.image;
      imagePreview.src = editWine.image;
      imagePreview.style.display = "block";
      clearImageBtn.style.display = "flex";
      placeholderCamIcon.style.display = "none";
    }
    
    // Check if it has taste profile / details
    const hasDetails = editWine.sweetness !== null && editWine.sweetness !== undefined;
    useDetailProfile.checked = hasDetails;
    
    if (hasDetails) {
      detailedFields.style.display = "grid";
      
      // Load sliders
      document.getElementById("colorIntensity").value = editWine.colorIntensity ?? 3;
      document.getElementById("valColorIntensity").textContent = editWine.colorIntensity ?? 3;
      document.getElementById("clarity").value = editWine.clarity ?? 5;
      document.getElementById("valClarity").textContent = editWine.clarity ?? 5;
      
      document.getElementById("sweetness").value = editWine.sweetness ?? 2;
      document.getElementById("valSweetness").textContent = editWine.sweetness ?? 2;
      document.getElementById("acidity").value = editWine.acidity ?? 3;
      document.getElementById("valAcidity").textContent = editWine.acidity ?? 3;
      document.getElementById("tannin").value = editWine.tannin ?? 3;
      document.getElementById("valTannin").textContent = editWine.tannin ?? 3;
      document.getElementById("body").value = editWine.body ?? 3;
      document.getElementById("valBody").textContent = editWine.body ?? 3;
      document.getElementById("alcohol").value = editWine.alcohol ?? 3;
      document.getElementById("valAlcohol").textContent = editWine.alcohol ?? 3;
      document.getElementById("finish").value = editWine.finish ?? 3;
      document.getElementById("valFinish").textContent = editWine.finish ?? 3;
      
      // Aromas
      renderAromaOptions();
      const wineAromas = editWine.aromas || [];
      wineAromas.forEach(aroma => {
        if (!PRESET_AROMAS.includes(aroma) && !customAromas.includes(aroma)) {
          customAromas.push(aroma);
        }
      });
      saveCustomAromasToStorage();
      renderAromaOptions();
      
      // Tick checked aromas
      wineAromas.forEach(aroma => {
        const checkbox = aromaSelectorContainer.querySelector(`input[value="${CSS.escape(aroma)}"]`);
        if (checkbox) checkbox.checked = true;
      });
      
      document.getElementById("notes").value = editWine.notes || "";
    } else {
      detailedFields.style.display = "none";
      // Load standard defaults except overwriting current rating
      loadFormDefaults(false);
    }
  } else {
    modalTitle.textContent = "新規テイスティング記録";
    editWineIdInput.value = "";
    document.getElementById("tastingDate").valueAsDate = new Date();
    
    // Default unchecked!
    useDetailProfile.checked = false;
    detailedFields.style.display = "none";
    
    loadFormDefaults(true);
  }
  
  tastingModal.classList.add("active");
}

function loadFormDefaults(resetRating = true) {
  if (resetRating) {
    ratingValueInput.value = "4";
    renderRatingStars(4);
  }
  renderAromaOptions();
  document.getElementById("notes").value = "";
  
  // Reset slider spans
  const sliders = ["colorIntensity", "clarity", "sweetness", "acidity", "tannin", "body", "alcohol", "finish"];
  sliders.forEach(id => {
    const el = document.getElementById(id);
    el.value = (id === "sweetness") ? "2" : "3"; // Default values matching HTML
    if (id === "clarity") el.value = "5";
    document.getElementById(`val${id.charAt(0).toUpperCase() + id.slice(1)}`).textContent = el.value;
  });
}

function closeModal() {
  tastingModal.classList.remove("active");
}

// Add or Update Wine
function saveWine() {
  const name = document.getElementById("wineName").value.trim();
  const winery = document.getElementById("winery").value.trim() || "";
  const vintageVal = document.getElementById("vintage").value;
  const vintage = vintageVal ? parseInt(vintageVal, 10) : null;
  const region = document.getElementById("region").value.trim() || "";
  const tastingDateVal = document.getElementById("tastingDate").value;
  // Default to today if date is empty
  const tastingDate = tastingDateVal || new Date().toISOString().slice(0, 10);
  const type = tastingForm.querySelector('input[name="wineType"]:checked').value;
  
  let colorIntensity = null;
  let clarity = null;
  let sweetness = null;
  let acidity = null;
  let tannin = null;
  let body = null;
  let alcohol = null;
  let finish = null;
  let rating = parseInt(ratingValueInput.value, 10) || 4; // Always read rating outside details
  let selectedAromas = [];
  let notes = "";
  
  if (useDetailProfile.checked) {
    colorIntensity = parseInt(document.getElementById("colorIntensity").value, 10);
    clarity = parseInt(document.getElementById("clarity").value, 10);
    sweetness = parseInt(document.getElementById("sweetness").value, 10);
    acidity = parseInt(document.getElementById("acidity").value, 10);
    tannin = parseInt(document.getElementById("tannin").value, 10);
    body = parseInt(document.getElementById("body").value, 10);
    alcohol = parseInt(document.getElementById("alcohol").value, 10);
    finish = parseInt(document.getElementById("finish").value, 10);
    
    const aromaCheckboxes = aromaSelectorContainer.querySelectorAll('input[name="aromas"]:checked');
    aromaCheckboxes.forEach(checkbox => {
      selectedAromas.push(checkbox.value);
    });
    
    notes = document.getElementById("notes").value.trim();
  }
  
  const wineId = editWineIdInput.value;
  if (wineId) {
    // Edit existing
    const index = wines.findIndex(w => w.id === wineId);
    if (index !== -1) {
      wines[index] = {
        id: wineId,
        name, winery, vintage, region, tastingDate, type,
        colorIntensity, clarity, sweetness, acidity, tannin, body, alcohol, finish,
        rating, aromas: selectedAromas, notes,
        image: currentCompressedImage // save base64 photo
      };
    }
  } else {
    // Add new
    const newWine = {
      id: "wine_" + Date.now(),
      name, winery, vintage, region, tastingDate, type,
      colorIntensity, clarity, sweetness, acidity, tannin, body, alcohol, finish,
      rating, aromas: selectedAromas, notes,
      image: currentCompressedImage // save base64 photo
    };
    wines.push(newWine);
  }
  
  saveWinesToStorage();
  closeModal();
  applyFilters();
}

// Delete Wine
function deleteWine(id) {
  const wine = wines.find(w => w.id === id);
  if (!wine) return;
  
  if (confirm(`「${wine.name}」のテイスティング記録を削除してもよろしいですか？`)) {
    wines = wines.filter(w => w.id !== id);
    saveWinesToStorage();
    applyFilters();
  }
}

// Filter, Sort and Search
function applyFilters() {
  const searchVal = searchInput.value.toLowerCase().trim();
  const typeVal = filterTypeSelect.value;
  const sortVal = sortSelect.value;
  
  let filtered = wines.filter(wine => {
    // Search match
    const nameMatch = wine.name.toLowerCase().includes(searchVal);
    const wineryMatch = wine.winery ? wine.winery.toLowerCase().includes(searchVal) : false;
    const regionMatch = wine.region ? wine.region.toLowerCase().includes(searchVal) : false;
    const notesMatch = wine.notes ? wine.notes.toLowerCase().includes(searchVal) : false;
    
    const matchesSearch = nameMatch || wineryMatch || regionMatch || notesMatch;
      
    // Type match
    const matchesType = (typeVal === "all" || wine.type === typeVal);
    
    return matchesSearch && matchesType;
  });
  
  // Sort match
  filtered.sort((a, b) => {
    if (sortVal === "date-desc") {
      return new Date(b.tastingDate) - new Date(a.tastingDate);
    } else if (sortVal === "date-asc") {
      return new Date(a.tastingDate) - new Date(b.tastingDate);
    } else if (sortVal === "rating-desc") {
      const rA = a.rating ?? -1;
      const rB = b.rating ?? -1;
      return rB - rA;
    } else if (sortVal === "vintage-desc") {
      const vA = a.vintage || 0;
      const vB = b.vintage || 0;
      return vB - vA;
    } else if (sortVal === "vintage-asc") {
      const vA = a.vintage || 9999;
      const vB = b.vintage || 9999;
      return vA - vB;
    }
    return 0;
  });
  
  renderWines(filtered);
  updateStats(wines); // Statistics represent the entire collection
}

// Render Wine Cards
function renderWines(wineList) {
  wineGrid.innerHTML = "";
  
  if (wineList.length === 0) {
    wineGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48" fill="rgba(255,255,255,0.1)" style="margin-bottom:15px;">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
        </svg>
        <p>該当するワインテイスティング記録が見つかりません。</p>
      </div>
    `;
    return;
  }
  
  wineList.forEach(wine => {
    const cardColor = WINE_COLORS[wine.type] || "var(--gold)";
    const card = document.createElement("article");
    card.className = "wine-card glass";
    card.style.setProperty("--wine-type-color", cardColor);
    
    // Rating HTML
    let ratingStarsHtml = "";
    if (wine.rating === null || wine.rating === undefined) {
      ratingStarsHtml = `<span style="font-size:0.8rem; color:var(--text-muted); font-style:italic;">未評価</span>`;
    } else {
      for (let i = 1; i <= 5; i++) {
        if (i <= wine.rating) {
          ratingStarsHtml += `<svg class="active" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
        } else {
          ratingStarsHtml += `<svg class="inactive" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
        }
      }
    }
    
    // Visual indicators for tasting profile
    const makeDots = (val) => {
      if (val === null || val === undefined) {
        return `<span style="color:var(--text-muted); font-size:0.8rem; font-weight:normal;">-</span>`;
      }
      let dots = "";
      for (let i = 1; i <= 5; i++) {
        dots += `<span class="taste-dot ${i <= val ? "active" : ""}"></span>`;
      }
      return dots;
    };
    
    // Aroma tags HTML
    let aromaTagsHtml = "";
    if (!wine.aromas || wine.aromas.length === 0) {
      aromaTagsHtml = `<span class="aroma-tag" style="opacity: 0.5; font-style: italic;">アロマ: -</span>`;
    } else {
      aromaTagsHtml = wine.aromas.map(a => `<span class="aroma-tag">${a}</span>`).join("");
    }
    
    // Format Date
    const formattedDate = new Date(wine.tastingDate).toLocaleDateString("ja-JP", {
      year: "numeric", month: "long", day: "numeric"
    });
    
    const wineryStr = wine.winery || "未登録";
    const vintageStr = wine.vintage ? `'${wine.vintage.toString().slice(-2)}` : "-";
    const regionStr = wine.region ? `📍 ${wine.region}` : "📍 -";
    const notesStr = wine.notes ? `<p class="wine-notes">${wine.notes}</p>` : `<p class="wine-notes" style="color: var(--text-muted); font-style: italic;">メモ: 未登録</p>`;
    
    // Header banner image if photo exists
    const imageHeaderHtml = wine.image ? `<div class="wine-card-image" style="background-image: url(${wine.image})"></div>` : "";

    card.innerHTML = `
      ${imageHeaderHtml}
      <div class="wine-card-header">
        <div class="wine-meta">
          <h3 class="wine-title">${wine.name}</h3>
          <span class="wine-winery">${wineryStr} (ヴィンテージ: ${vintageStr})</span>
        </div>
        <span class="wine-badge" style="color:${cardColor}">${WINE_TYPE_LABELS[wine.type] || wine.type}</span>
      </div>
      
      <div class="wine-card-body">
        <div class="wine-details">
          <span class="wine-detail-item">${regionStr}</span>
          <div class="wine-rating" aria-label="評価: ${wine.rating !== null ? wine.rating + '点' : '未評価'}">
            ${ratingStarsHtml}
          </div>
        </div>
        
        <div class="wine-taste-summary">
          <div class="taste-metric">
            <span>甘味</span>
            <div class="taste-dots">${makeDots(wine.sweetness)}</div>
          </div>
          <div class="taste-metric">
            <span>酸味</span>
            <div class="taste-dots">${makeDots(wine.acidity)}</div>
          </div>
          <div class="taste-metric">
            <span>タンニン</span>
            <div class="taste-dots">${makeDots(wine.tannin)}</div>
          </div>
          <div class="taste-metric">
            <span>ボディ</span>
            <div class="taste-dots">${makeDots(wine.body)}</div>
          </div>
        </div>
        
        <div class="wine-aromas">${aromaTagsHtml}</div>
        ${notesStr}
      </div>
      
      <div class="wine-card-footer">
        <span class="card-date">${formattedDate}</span>
        <div class="card-actions">
          <button class="btn-icon edit-btn" aria-label="編集">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
            </svg>
          </button>
          <button class="btn-icon delete btn-icon delete-btn" aria-label="削除">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
            </svg>
          </button>
        </div>
      </div>
    `;
    
    // Add actions event listeners
    card.querySelector(".edit-btn").addEventListener("click", () => openModal(wine));
    card.querySelector(".delete-btn").addEventListener("click", () => deleteWine(wine.id));
    
    wineGrid.appendChild(card);
  });
}

// Calculate and render statistics
function updateStats(allWines) {
  const count = allWines.length;
  totalWinesCount.textContent = count;
  
  if (count === 0) {
    avgRating.textContent = "0.0 / 5.0";
    favoriteType.textContent = "-";
    typeRatioBar.innerHTML = "";
    ratioLegend.innerHTML = "";
    tastingTrendText.textContent = "テイスティング結果を記録すると、こちらの統計およびソムリエAIによる好みの分析が開始されます。";
    return;
  }
  
  // Average Rating (exclude null ratings)
  const ratedWines = allWines.filter(w => w.rating !== null && w.rating !== undefined);
  if (ratedWines.length > 0) {
    const sumRating = ratedWines.reduce((acc, curr) => acc + curr.rating, 0);
    const avg = (sumRating / ratedWines.length).toFixed(1);
    avgRating.textContent = `${avg} / 5.0`;
  } else {
    avgRating.textContent = "- / 5.0";
  }
  
  // Count by wine types
  const typeCounts = { red: 0, white: 0, rose: 0, sparkling: 0, dessert: 0 };
  allWines.forEach(w => {
    if (typeCounts[w.type] !== undefined) {
      typeCounts[w.type]++;
    }
  });
  
  // Favorite Type
  let favType = "-";
  let maxCount = 0;
  Object.keys(typeCounts).forEach(type => {
    if (typeCounts[type] > maxCount) {
      maxCount = typeCounts[type];
      favType = WINE_TYPE_LABELS[type];
    }
  });
  favoriteType.textContent = favType;
  
  // Render type ratio bar (SVG style stacked horizontal bar)
  typeRatioBar.innerHTML = "";
  ratioLegend.innerHTML = "";
  
  Object.keys(typeCounts).forEach(type => {
    const typeCount = typeCounts[type];
    if (typeCount > 0) {
      const pct = ((typeCount / count) * 100).toFixed(1);
      const color = WINE_COLORS[type];
      
      // Bar element
      const bar = document.createElement("div");
      bar.className = "ratio-bar";
      bar.style.width = `${pct}%`;
      bar.style.backgroundColor = color;
      bar.title = `${WINE_TYPE_LABELS[type]}: ${typeCount}本 (${pct}%)`;
      typeRatioBar.appendChild(bar);
      
      // Legend element
      const legendItem = document.createElement("div");
      legendItem.className = "legend-item";
      legendItem.innerHTML = `
        <span class="legend-color" style="background-color: ${color}"></span>
        <span>${WINE_TYPE_LABELS[type]} (${pct}%)</span>
      `;
      ratioLegend.appendChild(legendItem);
    }
  });
  
  // Tasting trend analysis
  let redCount = typeCounts.red;
  let whiteCount = typeCounts.white;
  
  // Averages for wine profiles (exclude null profiles)
  const profileWines = allWines.filter(w => w.sweetness !== null && w.sweetness !== undefined);
  
  if (profileWines.length === 0) {
    tastingTrendText.textContent = "詳細評価（味わいやボディ）を入力したワインが記録されると、味わいの好みをソムリエAIが分析します。";
    return;
  }
  
  const avgProfile = { sweetness: 0, acidity: 0, tannin: 0, body: 0 };
  profileWines.forEach(w => {
    avgProfile.sweetness += w.sweetness;
    avgProfile.acidity += w.acidity;
    avgProfile.tannin += w.tannin;
    avgProfile.body += w.body;
  });
  
  Object.keys(avgProfile).forEach(k => {
    avgProfile[k] = avgProfile[k] / profileWines.length;
  });
  
  let analysis = "";
  if (redCount > whiteCount) {
    analysis += "これまでの記録では、赤ワインを中心にテイスティングされています。";
  } else if (whiteCount > redCount) {
    analysis += "これまでの記録では、白ワインを中心にテイスティングされています。";
  } else {
    analysis += "赤・白ワインなどをバランス良く楽しまれています。";
  }
  
  // Add taste profile comments
  if (avgProfile.body >= 3.8) {
    analysis += "味わいとしては、しっかりとしたフルボディの重厚感あるタイプがお好みのようです。";
  } else if (avgProfile.body <= 2.2) {
    analysis += "味わいとしては、軽快でライトなスッキリとした飲み口を好まれる傾向にあります。";
  }
  
  if (avgProfile.sweetness <= 1.8 && avgProfile.acidity >= 3.5) {
    analysis += "特にドライ（辛口）で、伸びやかな酸味を持つ凛とした味わいを好まれるようです。";
  } else if (avgProfile.sweetness >= 3.2) {
    analysis += "また、豊かな果実味や甘みを持つ親しみやすいタイプが多く記録されています。";
  }
  
  if (avgProfile.tannin >= 3.8 && redCount > 0) {
    analysis += "赤ワインでは、渋み（タンニン）が力強く豊かで、コクのあるワインが高く評価されています。";
  }
  
  tastingTrendText.textContent = analysis;
}

// Export data as JSON file
function exportData() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(wines, null, 2));
  const downloadAnchor = document.createElement("a");
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `sommeliers_journal_export_${new Date().toISOString().slice(0, 10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

// Import data from JSON file
function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const imported = JSON.parse(e.target.result);
      
      // Basic validation
      if (Array.isArray(imported) && (imported.length === 0 || (imported[0].name && imported[0].type))) {
        if (confirm(`${imported.length}件のテイスティング記録を取り込みます。既存のデータは上書きされます。よろしいですか？`)) {
          wines = imported;
          saveWinesToStorage();
          applyFilters();
          alert("データのインポートが完了しました。");
        }
      } else {
        alert("インポートしたファイルの形式が正しくありません。");
      }
    } catch (err) {
      alert("ファイルの読み込み中にエラーが発生しました。");
    }
  };
  reader.readAsText(file);
  importInput.value = ""; // Reset input
}
