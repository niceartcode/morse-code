// script.js

const morseMap = {
  a: '.-',    b: '-...',  c: '-.-.', d: '-..',   e: '.',
  f: '..-.',  g: '--.',   h: '....', i: '..',    j: '.---',
  k: '-.-',   l: '.-..',  m: '--',   n: '-.',    o: '---',
  p: '.--.',  q: '--.-',  r: '.-.',  s: '...',   t: '-',
  u: '..-',   v: '...-',  w: '.--', x: '-..-',  y: '-.--',
  z: '--..',
  '0': '-----', '1': '.----', '2': '..---', '3': '...--',
  '4': '....-', '5': '.....', '6': '-....', '7': '--...',
  '8': '---..', '9': '----.'
};


function textToMorse(text) {
  const words = text.toLowerCase().trim().split(' ');

  const morseWords = words.map(word => {
    const letters = word.split('');
    const morseLetters = letters
      .map(letter => morseMap[letter] || '')
      .filter(code => code !== '');
    return morseLetters.join(' ');   // үсэг хоорондоо нэг зай
  });

  return morseWords.join('   ');     // үг хоорондоо 3 зай (илүү урт завсарлага)
}


const messageInput = document.getElementById('message');
const outputCode = document.getElementById('outputCode');

messageInput.addEventListener('input', () => {
  const text = messageInput.value;
  outputCode.textContent = textToMorse(text);
});


function morseToVibrationPattern(morse) {
  const pattern = [];

  for (const symbol of morse) {
    if (symbol === '.') {
      pattern.push(100);   // цэг = богино чичиргээ
      pattern.push(100);   // дараа нь богино амралт
    } else if (symbol === '-') {
      pattern.push(300);   // зураас = урт чичиргээ
      pattern.push(100);   // дараа нь богино амралт
    } else if (symbol === ' ') {
      pattern.push(0);     // чичрэхгүй
      pattern.push(200);   // үсэг хоорондын завсарлага илүү урт
    }
  }

  return pattern;
}

const helperText = document.getElementById('helperText');

function vibrationSupported() {
  return 'vibrate' in navigator;
}


const vibrateBtn = document.getElementById('vibrateBtn');

vibrateBtn.addEventListener('click', () => {
  const morse = outputCode.textContent;

  if (!morse) {
    return; // текст хоосон бол юу ч хийхгүй
  }

  if (vibrationSupported()) {
    const pattern = morseToVibrationPattern(morse);
    navigator.vibrate(pattern);
  } else {
    helperText.textContent = "Chichirgee darah dukhgui - taniy tuhairel deer duugarahgui baina";
  }
});

messageInput.addEventListener('input', () => {
  const text = messageInput.value;
  outputCode.textContent = textToMorse(text);

  if (text.trim() === '') {
    vibrateBtn.classList.add('disabled');
    vibrateBtn.disabled = true;
  } else {
    vibrateBtn.classList.remove('disabled');
    vibrateBtn.disabled = false;
  }
});

// Хуудас нээгдэх үед анхны төлвийг тохируулъя
vibrateBtn.classList.add('disabled');
vibrateBtn.disabled = true;


window.addEventListener('load', () => {
  if (!vibrationSupported()) {
    helperText.textContent = "Vibration isn't supported on this device.";
    helperText.style.color = '#FF3DAE';
  }
});