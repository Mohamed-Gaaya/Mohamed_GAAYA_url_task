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

async function handleCheck() {
  const input = document.getElementById('urlInput');
  const resultDisplay = document.getElementById('resultDisplay');
  const url = input.value.trim();

  if (!url) {
    resultDisplay.textContent = 'Please enter a URL';
    return;
  }

  if (!isValidURL(url)) {
    resultDisplay.textContent = 'Invalid URL format';
    return;
  }

  resultDisplay.textContent = 'Checking...';

  const result = await fetchURLType(url);

  resultDisplay.textContent = result.exists
    ? `URL exists and it is a ${result.type}`
    : 'URL does not exist';
}

document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('checkButton');
  const input = document.getElementById('urlInput');

  const debouncedCheck = debounce(handleCheck, 500);

  input.addEventListener('input', debouncedCheck);
  button.addEventListener('click', handleCheck);
});