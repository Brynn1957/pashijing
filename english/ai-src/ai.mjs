/*
 * 英语阶梯 · AI 批改（调用 Claude API）
 * 修改后在这个文件夹运行 `npm install && npm run build`，会重新生成 ../ai.js
 *
 * 密钥只保存在用户自己的设备上（localStorage），请求直接从浏览器发到 Anthropic。
 * 如果配置了“代理地址”，请求改发到代理，由代理补上密钥（见 ../ai-proxy-worker.js）。
 */
import Anthropic from '@anthropic-ai/sdk';

const MODEL = 'claude-opus-5-5';

const LEVEL_NOTES = {
  A1: 'A1 (beginner): simple present, basic vocabulary, very short sentences. Praise effort; correct only clear errors.',
  A2: 'A2 (elementary): past and present perfect, everyday topics, linked simple sentences.',
  B1: 'B1 (intermediate): can give opinions with reasons, uses conditionals and linking words.',
  B2: 'B2 (upper-intermediate): clear argued text, a range of complex structures, few errors that impede meaning.',
  C1: 'C1 (advanced): precise, flexible and well-organised language; judge register, cohesion and nuance strictly.'
};

const TEACHER = `You are an experienced, encouraging English teacher for Chinese-speaking learners.
Rules:
- Write every explanation, summary and tip in Simplified Chinese. Quote English words and sentences in English.
- Judge the learner against the target CEFR level given, not against a native speaker.
- In corrections, "original" must be copied exactly from the learner's text (a short phrase or sentence), and "corrected" is the fixed version of that same span.
- Only correct real mistakes or clearly unnatural English. British and American spellings are both correct. Do not rewrite for style unless it is a clear improvement at this level.
- Keep the number of corrections focused: the most useful ones first, at most 8.
- Be honest about the score, but kind and specific.`;

const str = { type: 'string' };
const int = { type: 'integer' };
const obj = (properties) => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false });
const arr = (items) => ({ type: 'array', items });

const CORRECTION = obj({ original: str, corrected: str, type: { type: 'string', enum: ['语法', '用词', '拼写', '标点', '表达'] }, explanation_zh: str });

const ESSAY_SCHEMA = obj({
  scores: obj({ content: int, organization: int, vocabulary: int, grammar: int }),
  summary_zh: str,
  strengths_zh: arr(str),
  corrections: arr(CORRECTION),
  improved_version: str,
  next_step_zh: str
});

const TALK_SCHEMA = obj({
  scores: obj({ task: int, vocabulary: int, grammar: int, coherence: int }),
  summary_zh: str,
  strengths_zh: arr(str),
  corrections: arr(CORRECTION),
  better_version: str,
  useful_phrases: arr(obj({ en: str, zh: str })),
  follow_up_question: str
});

const TRANSLATE_SCHEMA = obj({
  acceptable: { type: 'boolean' },
  score: int,
  feedback_zh: str,
  corrected: str
});

const SHADOW_SCHEMA = obj({
  issues: arr(obj({ word: str, heard_as: str, tip_zh: str })),
  summary_zh: str
});

export class AIError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}

function client(cfg) {
  if (!cfg.apiKey && !cfg.baseURL) throw new AIError('no-key', '还没有设置 API Key');
  return new Anthropic({
    apiKey: cfg.apiKey || 'via-proxy', // 用代理时由代理补上真正的密钥
    baseURL: cfg.baseURL || undefined,
    dangerouslyAllowBrowser: true,
    maxRetries: 2,
    timeout: 120 * 1000
  });
}

async function ask(cfg, { prompt, schema, effort }) {
  let res;
  try {
    res = await client(cfg).beta.messages.create({
      model: MODEL,
      max_tokens: 16000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort, format: { type: 'json_schema', schema } },
      system: TEACHER,
      messages: [{ role: 'user', content: prompt }]
    });
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) throw new AIError('auth', 'API Key 无效，请在设置里检查');
    if (e instanceof Anthropic.PermissionDeniedError) throw new AIError('auth', '这个 API Key 没有权限调用该模型');
    if (e instanceof Anthropic.RateLimitError) throw new AIError('rate', '请求太频繁或额度不足，稍后再试');
    if (e instanceof Anthropic.APIConnectionError) throw new AIError('network', '连不上 AI 服务，请检查网络');
    if (e instanceof Anthropic.APIError) throw new AIError('api', `AI 服务出错（${e.status ?? ''}）：${e.message}`);
    throw e;
  }
  if (res.stop_reason === 'refusal') throw new AIError('refusal', 'AI 拒绝了这次请求，换个内容再试');
  if (res.stop_reason === 'max_tokens') throw new AIError('truncated', 'AI 的回答太长被截断了，请再试一次');
  const text = res.content.filter(b => b.type === 'text').map(b => b.text).join('');
  try { return JSON.parse(text); } catch { throw new AIError('parse', 'AI 返回的格式不对，请再试一次'); }
}

const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, Math.round(Number(n) || 0)));
function fixScores(r, keys) {
  keys.forEach(k => r.scores[k] = clamp(r.scores[k], 0, 25));
  r.total = keys.reduce((s, k) => s + r.scores[k], 0);
  return r;
}

/** 短文写作批改。返回 { scores{content,organization,vocabulary,grammar} 各 0-25, total 0-100, ... } */
export async function gradeEssay(cfg, { cefr, prompt, zh, minWords, text }) {
  const r = await ask(cfg, {
    effort: 'medium',
    schema: ESSAY_SCHEMA,
    prompt: `Target level: ${LEVEL_NOTES[cefr] || cefr}
Writing task: ${prompt}
Task in Chinese (what the learner was asked): ${zh}
Required length: at least ${minWords} words.

Learner's text:
"""
${text}
"""

Grade this text. Each score is an integer from 0 to 25, judged against the target level:
- content: answers the task fully, relevant ideas, enough length
- organization: clear structure, paragraphing, linking words
- vocabulary: range and accuracy of words for this level
- grammar: accuracy and range of structures for this level
summary_zh: 2-3 sentences of overall feedback. strengths_zh: 1-3 specific things done well.
improved_version: the learner's own text rewritten to be correct and natural at the target level, keeping their ideas (not a new essay).
next_step_zh: one concrete thing to practise next.`
  });
  return fixScores(r, ['content', 'organization', 'vocabulary', 'grammar']);
}

/** 口语表达批改（基于语音识别出的文字）。 */
export async function gradeTalk(cfg, { cefr, prompt, zh, transcript, spoken }) {
  const r = await ask(cfg, {
    effort: 'medium',
    schema: TALK_SCHEMA,
    prompt: `Target level: ${LEVEL_NOTES[cefr] || cefr}
Speaking task: ${prompt}
Task in Chinese: ${zh}

${spoken
    ? 'Below is an automatic speech-recognition transcript of what the learner SAID. It has no reliable punctuation or capitals, and recognition may have misheard some words: do not correct punctuation, capitalisation or spelling, and if a word looks like a recognition error rather than a learner error, ignore it. Pronunciation and fluency cannot be judged from text; do not score them.'
    : 'The learner typed this answer to a speaking task. Treat it as spoken English: do not correct punctuation or capitalisation.'}
"""
${transcript}
"""

Each score is an integer from 0 to 25, judged against the target level:
- task: answers the question with relevant, developed ideas
- vocabulary: range and accuracy of words
- grammar: accuracy and range of structures
- coherence: ideas connected logically, uses linking phrases
summary_zh: 2-3 sentences of overall feedback. strengths_zh: 1-3 specific things done well.
better_version: how a strong speaker at this level might say the same ideas (natural spoken English, similar length).
useful_phrases: 3-5 phrases useful for this topic, with Chinese meaning.
follow_up_question: one short follow-up question in English the learner could answer next.`
  });
  return fixScores(r, ['task', 'vocabulary', 'grammar', 'coherence']);
}

/** 汉译英判断：意思对、换了说法也算对。 */
export async function checkTranslation(cfg, { cefr, zh, references, answer }) {
  const r = await ask(cfg, {
    effort: 'low',
    schema: TRANSLATE_SCHEMA,
    prompt: `Target level: ${LEVEL_NOTES[cefr] || cefr}
Chinese sentence: ${zh}
Reference translations (examples, not the only correct answers):
${references.map(x => '- ' + x).join('\n')}
Learner's translation: ${answer}

Decide whether the learner's translation is correct English that conveys the same meaning. Different wording from the references is fine.
acceptable: true if a teacher would mark it correct (ignore capitalisation and final punctuation).
score: integer 0-100 (100 = fully correct and natural; deduct for each grammar error, missing or wrong meaning).
feedback_zh: one or two sentences explaining what is right or wrong.
corrected: the learner's sentence with the minimum changes needed to make it correct (repeat it unchanged if already correct).`
  });
  r.score = clamp(r.score, 0, 100);
  return r;
}

/** 跟读：根据语音识别结果推测哪些词没读清楚。 */
export async function explainShadow(cfg, { target, heard }) {
  return ask(cfg, {
    effort: 'low',
    schema: SHADOW_SCHEMA,
    prompt: `A Chinese-speaking learner read this sentence aloud:
"${target}"
Speech recognition heard (best guesses):
${heard.map(x => '- "' + x + '"').join('\n')}

Compare them. For each target word that was missed or heard as something else, guess the likely pronunciation problem a Chinese speaker might have (for example final consonants dropped, th/s, v/w, l/r, vowel length, linking, stress), and give a short practical tip in Chinese.
Only list words that actually differ. If the recognition also could simply be a recognition error, say so in the tip.
issues: at most 5. word = the target word, heard_as = what was recognised instead ("" if nothing).
summary_zh: one encouraging sentence with the most important thing to work on. This is a guess from recognition results, not a real acoustic analysis, so avoid certainty.`
  });
}
