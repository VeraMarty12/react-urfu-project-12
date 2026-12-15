import filter from 'leo-profanity';

// Встроенный словарь библиотеки по умолчанию английский — добавляем к нему русский.
filter.loadDictionary('en');
filter.add(filter.getDictionary('ru'));

// Библиотека делит текст только по пробелам, запятым и точкам, поэтому слово
// с «!», «?» или в скобках проскочило бы мимо фильтра. Режем текст на слова
// из букв и цифр и проверяем каждое целиком: нецензурное слово заменяется
// звёздочками той же длины, а обычные слова (например, «class») не страдают.
const wordPattern = /[\p{L}\p{N}]+/gu;

const censorText = (text) => {
  if (!text) {
    return text;
  }

  return text.replace(wordPattern, (word) => (
    filter.check(word) ? '*'.repeat(word.length) : word
  ));
};

export default censorText;
