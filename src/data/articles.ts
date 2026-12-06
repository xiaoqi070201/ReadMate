import type { Article } from '../types';

/**
 * 内置文章库。
 * 全部为「原创示例文本」或「公有领域寓言改写」，不含任何受版权保护的期刊原文。
 * 详见 README「内容与版权说明」一节。
 */
export const ARTICLES: Article[] = [
  {
    id: 'slow-reading',
    title: 'The Quiet Power of Slow Reading',
    titleZh: '慢读的力量',
    source: '原创示例文本（本项目自撰）',
    difficulty: 'B1',
    tags: ['学习方法', '精读'],
    paragraphs: [
      'Most of us read faster than we think. A screen invites us to scroll, to skim, to jump from one headline to the next. Speed feels like progress, and yet the words slip away almost as soon as they arrive.',
      'Slow reading is a different habit. You stop at a sentence that surprises you. You ask why the writer chose that word, and what the paragraph is doing in the argument. Instead of counting pages, you measure how much you actually understood.',
      'This is not nostalgia for paper. It is a practical skill. Research on memory suggests that we remember far more when we pause to explain an idea in our own language. A short pause, a quick note, a question written in the margin — these small actions turn a paragraph from something we have seen into something we know.',
      'There is a cost, of course. Slow reading means finishing fewer books. It means admitting that a difficult page may take ten minutes. For a student with a long reading list, that can feel like a luxury.',
      'But the goal of reading is not to finish. It is to carry something away: an argument you can use, a phrase you can borrow, a question you did not have before. The reader who finishes forty books and remembers none has not read forty books. The reader who finishes four and can explain them has.',
    ],
  },
  {
    id: 'north-wind',
    title: 'The North Wind and the Sun',
    titleZh: '北风与太阳',
    source: '公有领域寓言改写（Aesop’s Fables）',
    difficulty: 'A2',
    tags: ['寓言', '入门'],
    paragraphs: [
      'The North Wind and the Sun were arguing about which of them was stronger. They could not agree, so they decided to test their power on a traveller walking along the road below.',
      '“Whoever can make that man take off his coat,” said the Sun, “will be called the stronger.”',
      'The North Wind went first. He blew with all his strength. The trees bent, the dust rose, and the traveller’s coat flapped around his shoulders. But the harder the wind blew, the more tightly the man held his coat. At last the wind gave up.',
      'Then the Sun came out from behind a cloud. He shone gently, and the air grew warm. The traveller opened his coat, then took it off and sat down in the shade to rest.',
      'The Sun turned to the Wind and said, “Gentleness and patience can do what force cannot.”',
      'Moral: persuasion works better than pressure.',
    ],
  },
  {
    id: 'foreign-articles',
    title: 'Why Foreign Articles Feel Harder Than They Are',
    titleZh: '外刊为什么比想象中难',
    source: '原创示例文本（本项目自撰）',
    difficulty: 'B2',
    tags: ['外刊写作', '语篇'],
    paragraphs: [
      'Ask a student why a foreign magazine article feels difficult, and the answer is usually vocabulary. That is partly true, but it is rarely the whole story.',
      'The first problem is not words but chunks. Fluent readers do not process “take”, “into”, “account” as three separate items; they see one unit. When you read word by word, every chunk becomes a small puzzle, and the sentence falls apart before you reach the verb.',
      'The second problem is expectation. A news article usually announces its point in the first paragraph, then adds evidence. An essay may delay the point until the end. If you read both the same way, one of them will feel broken.',
      'The third problem is speed. Slowing down helps, but only if you slow down in the right place: at the sentence that carries the argument, not at every unknown word.',
      'None of this means grammar does not matter. It means that comprehension is built from units larger than the word. Once you notice the chunks, the difficulty drops sharply — often before your vocabulary has grown at all.',
    ],
  },
  {
    id: 'attention-economics',
    title: 'The Economics of Attention in the Reading Room',
    titleZh: '阅读室里的注意力经济学',
    source: '原创示例文本（本项目自撰）',
    difficulty: 'C1',
    tags: ['长难句', '议论文'],
    paragraphs: [
      'Every reading list is an optimistic document. It assumes that time is elastic, that attention is divisible, and that the reader will return to the list with the same enthusiasm that produced it.',
      'In practice, attention behaves like a scarce resource with a strange property: it is consumed by switching, not by work. A reader who moves between six tabs in an hour accomplishes less than a reader who stays with one difficult page for twenty minutes, even though the second reader appears to be doing nothing.',
      'This has an uncomfortable implication for students. The visible metric — pages read, articles finished — rewards the behaviour that produces the weakest learning. The invisible metric — the number of ideas you can restate without notes — rewards the behaviour that feels slow and unproductive.',
      'The remedy is not to abandon the list but to change what counts as progress. A page that you can summarise in one sentence is worth more than ten pages you have merely seen. The list is a map, not a debt.',
    ],
  },
];
