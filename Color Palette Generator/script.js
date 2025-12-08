const generateBtn = document.getElementById('generate-btn');
const paletteContainer = document.querySelector('.palette-container');

generateBtn.addEventListener('click', generatePalette);
paletteContainer.addEventListener('click', handlePaletteClick);

// -------- Event Handlers -------- //

function handlePaletteClick(e) {
  const copyBtn = e.target.closest('.copy-btn');
  const colorDiv = e.target.closest('.color');

  // 點到 copy 按鈕
  if (copyBtn) {
    const hexValue = getHexValueFromBox(copyBtn);
    copyColor(hexValue, copyBtn);
    return;
  }

  // 點到顏色方塊
  if (colorDiv) {
    const box = colorDiv.closest('.color-box');
    const hexValue = getHexValueFromBox(box);
    const btn = box.querySelector('.copy-btn');
    copyColor(hexValue, btn);
  }
}

// -------- Helper Functions -------- //

function getHexValueFromBox(element) {
  return element.closest('.color-box').querySelector('.hex-value').textContent;
}

// -------- Clipboard Copy -------- //

function copyColor(hexValue, buttonElement) {
  navigator.clipboard
    .writeText(hexValue)
    .then(() => showCopySuccess(buttonElement))
    .catch(console.error);
}

// -------- UI Effects -------- //

function showCopySuccess(element) {
  element.classList.remove('fa', 'fa-copy');
  element.classList.add('fas', 'fa-check');
  element.style.color = '#48bb78';

  setTimeout(() => {
    element.classList.remove('fas', 'fa-check');
    element.classList.add('fa', 'fa-copy');
    element.style.color = '';
  }, 1500);
}

// -------- Palette Generation -------- //

function generatePalette() {
  const colors = Array.from({ length: 5 }, generateRandomColor);
  updatePaletteDisplay(colors);
}

function generateRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';

  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

function updatePaletteDisplay(colors) {
  const colorBoxes = document.querySelectorAll('.color-box');

  colorBoxes.forEach((box, i) => {
    const color = colors[i];
    box.querySelector('.color').style.backgroundColor = color;
    box.querySelector('.hex-value').textContent = color;
  });
}

// 初始化
generatePalette();
