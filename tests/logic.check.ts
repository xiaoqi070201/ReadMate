import {
  calcStreak,
  dayKey,
  estimateDifficulty,
  lemmaOf,
  lookup,
  nextDue,
  readabilityGrade,
  sentenceAt,
  splitWords,
} from '../src/lib/text';
import { ARTICLES } from '../src/data/articles';

let failed = 0;

function check(name: string, actual: unknown, expected: unknown) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (ok) {
    console.log(`ok   ${name}`);
    return;
  }
  failed += 1;
  console.log(`FAIL ${name}: got ${JSON.stringify(actual)}, want ${JSON.stringify(expected)}`);
}

// 词形还原
check('lemma studies', lemmaOf('studies'), 'study');
check('lemma blew', lemmaOf('blew'), 'blow');
check('lemma reading', lemmaOf('reading'), 'read');
check('lemma failed', lemmaOf('failed'), 'fail');
check('lemma countries', lemmaOf('countries'), 'country');
check('lemma happily', lemmaOf('happily'), 'happy');

// 查词
check('lookup gently -> gentle', lookup('gently').entry?.zh, '温和的；轻柔的');
check('lookup sharply pos', lookup('sharply').entry?.pos, 'adv.');
check('lookup unknown', lookup('zzqqxx').entry, null);
check('lookup case-insensitive', lookup('Vocabulary').entry?.pos, 'n.');

// 文本处理
check('splitWords count', splitWords('Hello, world! It is 2026.').length, 4);
check('difficulty short text', estimateDifficulty('The sun is hot. The wind is cold. I like tea.'), 'A2');
check(
  'difficulty hard text',
  estimateDifficulty(
    'Notwithstanding the considerable methodological ambiguity inherent in comparative institutional analysis, ' +
      'contemporary scholarship has increasingly emphasised the constitutive significance of discursive practices ' +
      'embedded within transnational governance arrangements, thereby problematising conventional accounts of policy ' +
      'convergence while simultaneously foregrounding the contested character of legitimacy claims advanced by ' +
      'supranational bodies in moments of fiscal consolidation and democratic retrenchment.',
  ),
  'C1',
);
check('sentenceAt', sentenceAt('First one. Second one here. Third one.', 15), 'Second one here.');

// 打卡与复习
check('streak today', calcStreak([dayKey()]), 1);
check('streak empty', calcStreak([]), 0);
check('nextDue 首次当天', Math.round((nextDue(0) - Date.now()) / 86400000), 0);
check('nextDue 第二次 1 天', Math.round((nextDue(1) - Date.now()) / 86400000), 1);
check('nextDue capped', Math.round((nextDue(99) - Date.now()) / 86400000), 30);

// 内置文章的静态难度标注应与自动估计一致
console.log('--- 内置文章难度一致性 ---');
for (const article of ARTICLES) {
  const plain = article.paragraphs.join(' ');
  const grade = readabilityGrade(plain);
  const estimated = estimateDifficulty(plain);
  console.log(`  ${article.difficulty} / ${estimated} / FK=${grade.toFixed(1)}  ${article.title}`);
  check(`difficulty label: ${article.id}`, estimated, article.difficulty);
}

console.log(failed === 0 ? 'ALL PASS' : `${failed} FAILED`);
if (failed > 0) process.exitCode = 1;
