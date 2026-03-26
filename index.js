function debounce(func, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => func.apply(this, args), delay);
  };
}


async function fetchURLType(url) {
  const path = new URL(url).pathname;
  const isFolder =
    path === '/' || path.endsWith('/') || !path.split('/').pop().includes('.');
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        exists: Math.random() > 0.1,
        type: isFolder ? 'folder' : 'file'
      });
    }, 1000);
  });
}
  

  


function isValidURL(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}


let currentPendingURL = "";

async function performServerCheck(url) {
  const resultDisplay = document.getElementById('resultDisplay');
  currentPendingURL = url;
  resultDisplay.textContent = 'Checking server...';
  const result = await fetchURLType(url);


  if (url === currentPendingURL) {
    resultDisplay.textContent = result.exists
      ? `URL exists and it is a ${result.type}`
      : 'URL does not exist';
  }
}

const debouncedServerCheck = debounce(performServerCheck, 500);

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('urlInput');
  const resultDisplay = document.getElementById('resultDisplay');
  const button = document.getElementById('checkButton');

  const runLogic = (immediate = false) => {
    const url = input.value.trim();


    if (!url) {
      resultDisplay.textContent = 'Please enter a URL';
      return;
    }

    if (!isValidURL(url)) {
      resultDisplay.textContent = 'Invalid URL format';
      return;
    }

    resultDisplay.textContent = 'Valid format, waiting to check server...';
    
    if (immediate) {
      performServerCheck(url);
    } else {
      debouncedServerCheck(url);
    }
  };

  input.addEventListener('input', () => runLogic(false));
  button.addEventListener('click', () => runLogic(true));
});