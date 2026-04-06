/* Zen Type V2 - Japanese Typing Dojo */
(function() {
  'use strict';

  const HIRAGANA_BASE = [
    { char: 'あ', romaji: 'a' }, { char: 'い', romaji: 'i' }, { char: 'う', romaji: 'u' },
    { char: 'え', romaji: 'e' }, { char: 'お', romaji: 'o' },
    { char: 'か', romaji: 'ka' }, { char: 'き', romaji: 'ki' }, { char: 'く', romaji: 'ku' },
    { char: 'け', romaji: 'ke' }, { char: 'こ', romaji: 'ko' },
    { char: 'さ', romaji: 'sa' }, { char: 'し', romaji: 'shi' }, { char: 'す', romaji: 'su' },
    { char: 'せ', romaji: 'se' }, { char: 'そ', romaji: 'so' },
    { char: 'た', romaji: 'ta' }, { char: 'ち', romaji: 'chi' }, { char: 'つ', romaji: 'tsu' },
    { char: 'て', romaji: 'te' }, { char: 'と', romaji: 'to' },
    { char: 'な', romaji: 'na' }, { char: 'に', romaji: 'ni' }, { char: 'ぬ', romaji: 'nu' },
    { char: 'ね', romaji: 'ne' }, { char: 'の', romaji: 'no' },
    { char: 'は', romaji: 'ha' }, { char: 'ひ', romaji: 'hi' }, { char: 'ふ', romaji: 'fu' },
    { char: 'へ', romaji: 'he' }, { char: 'ほ', romaji: 'ho' },
    { char: 'ま', romaji: 'ma' }, { char: 'み', romaji: 'mi' }, { char: 'む', romaji: 'mu' },
    { char: 'め', romaji: 'me' }, { char: 'も', romaji: 'mo' },
    { char: 'や', romaji: 'ya' }, { char: 'ゆ', romaji: 'yu' }, { char: 'よ', romaji: 'yo' },
    { char: 'ら', romaji: 'ra' }, { char: 'り', romaji: 'ri' }, { char: 'る', romaji: 'ru' },
    { char: 'れ', romaji: 're' }, { char: 'ろ', romaji: 'ro' },
    { char: 'わ', romaji: 'wa' }, { char: 'を', romaji: 'wo' }, { char: 'ん', romaji: 'n' }
  ];

  let currentChar = null;
  let streak = 0;
  const charDisplay = document.getElementById('current-char');
  const inputField = document.getElementById('input-field');

  function newCharacter() {
    const randomIndex = Math.floor(Math.random() * HIRAGANA_BASE.length);
    currentChar = HIRAGANA_BASE[randomIndex];
    charDisplay.textContent = currentChar.char;
    inputField.value = '';
  }

  inputField.addEventListener('input', () => {
    const input = inputField.value.trim().toLowerCase();
    const correctRomaji = currentChar.romaji.toLowerCase();

    if (input === correctRomaji) {
      streak++;
      newCharacter();
    }
  });

  // FIX: Properly closed showAchievement function call
  function showAchievement(title, desc) {
    console.log(`Achievement: ${title} - ${desc}`);
  }

  // FIX: Properly closed updateDailyChallenge function
  function updateDailyChallenge() {
    if (streak === 10) {
      showAchievement('初級チャレンジ達成', '10文字タイプ完了');
    }
  }

  newCharacter();
})();
