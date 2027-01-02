const fs = require('fs');
const vm = require('vm');

const source = fs.readFileSync('ui-enhancements.js', 'utf8');
const pick = name => {
  const found = new RegExp('\\n  function ' + name + '\\([\\s\\S]*?\\r?\\n  }').exec(source);
  if (!found) throw new Error(name + ' not found');
  return found[0];
};
const load = (languages, saved) => vm.runInNewContext(pick('systemLanguage') + pick('storedLanguage') + '\nstoredLanguage()', {
  languageCatalog: { ja: {}, en: {}, 'zh-CN': {}, ko: {}, th: {}, es: {}, de: {} },
  localStorage: { getItem: () => saved || null },
  navigator: { languages, language: languages[0] }
});
const check = (languages, expected, saved) => {
  const actual = load(languages, saved);
  if (actual !== expected) throw new Error(JSON.stringify(languages) + ' / ' + saved + ': expected ' + expected + ', got ' + actual);
};

check(['ja'], 'ja');
check(['ja-JP', 'en-US'], 'ja');
check(['en-GB'], 'en');
check(['zh-CN'], 'zh-CN');
check(['zh-TW'], 'zh-CN');
check(['ko-KR'], 'ko');
check(['th-TH'], 'th');
check(['es-MX'], 'es');
check(['de-AT'], 'de');
check(['fr-FR', 'ja-JP'], 'en');
check(['pt-BR'], 'en');
check([], 'en');
check(['fr-FR'], 'ko', 'ko');
check(['de-DE'], 'de', 'xx');
console.log('language detection checks passed');
