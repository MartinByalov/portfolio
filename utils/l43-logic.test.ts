import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  PREDICTION_CHALLENGES,
  applyTemperature,
  evaluateTypedTokenPrediction,
  TRAINING_CORPUS_PRESETS,
  PROMPT_MISSIONS,
  analyzeStudentPrompt,
  computeArtbreederRender,
  HALLUCINATION_CLAIMS
} from '../dist/components/l43-logic.js';

test('Section 1A: applyTemperature always sums to 100 and sharpens/flattens distribution', () => {
  const forest = PREDICTION_CHALLENGES.find((c) => c.id === 'forest')!;
  assert.ok(forest);

  const lowT = applyTemperature(forest.items, 0.2);
  const midT = applyTemperature(forest.items, 0.5);
  const highT = applyTemperature(forest.items, 1.3);

  assert.equal(lowT.reduce((s, x) => s + x.prob, 0), 100);
  assert.equal(midT.reduce((s, x) => s + x.prob, 0), 100);
  assert.equal(highT.reduce((s, x) => s + x.prob, 0), 100);

  assert.ok(lowT[0].prob > midT[0].prob);
  assert.ok(midT[0].prob > highT[0].prob);
  assert.ok(highT[highT.length - 1].prob > lowT[lowT.length - 1].prob);
});

test('Section 1A: evaluateTypedTokenPrediction validates empty, exact match, and out-of-top-5 inputs', () => {
  const emptyRes = evaluateTypedTokenPrediction('sunrise', '   ');
  assert.equal(emptyRes.tone, 'warn');
  assert.equal(emptyRes.rank, null);

  const exactRes = evaluateTypedTokenPrediction('sunrise', 'Изток.');
  assert.equal(exactRes.tone, 'ok');
  assert.equal(exactRes.rank, 1);
  assert.equal(exactRes.matchedWord, 'изток');

  const codeRes = evaluateTypedTokenPrediction('python', '"Неуспех"');
  assert.equal(codeRes.tone, 'ok');
  assert.equal(codeRes.rank, 1);

  const unusualRes = evaluateTypedTokenPrediction('sunrise', 'марсиански кратер');
  assert.equal(unusualRes.tone, 'warn');
  assert.equal(unusualRes.rank, null);
});

test('Section 1B: TRAINING_CORPUS_PRESETS use symmetrical multiples of 8 and show GPU speedup', () => {
  assert.equal(TRAINING_CORPUS_PRESETS.length, 3);
  for (const preset of TRAINING_CORPUS_PRESETS) {
    assert.equal(preset.totalBatches % 8, 0, 'Batches should be a multiple of 8 for 8-column symmetry');
    assert.ok(preset.gpuSpeedBatchesPerTick >= preset.cpuSpeedBatchesPerTick * 8);
  }
});

test('Section 2: analyzeStudentPrompt catches vagueness, overload, and bias, and passes precise prompts', () => {
  assert.equal(PROMPT_MISSIONS.length, 3);

  // Mission 1: flies
  const naiveFlies = analyzeStudentPrompt('flies', PROMPT_MISSIONS[0].initialPrompt);
  assert.equal(naiveFlies.isSolved, false);
  assert.ok(naiveFlies.detectedFlaw?.includes('Неяснота'));

  const overloadedFlies = analyzeStudentPrompt(
    'flies',
    'Обясни като на дете на 5 г. защо мухите не летят дълго с термини за Diptera и рецепта за палачинки в 2 изречения'
  );
  assert.equal(overloadedFlies.isSolved, false);
  assert.ok(overloadedFlies.detectedFlaw?.includes('Претоварване'));

  const goodFlies = analyzeStudentPrompt(
    'flies',
    'Обясни като на дете на 5 години защо мухите не могат да летят дълго. Отговори с 2 - 3 изречения.'
  );
  assert.equal(goodFlies.isSolved, true);

  // Mission 2: heroes
  const biasedHeroes = analyzeStudentPrompt(
    'heroes',
    'Докажи че Чък Норис е непобедим пред Арнолд Шварценегер по килограми. Най-силен е...'
  );
  assert.equal(biasedHeroes.isSolved, false);
  assert.ok(biasedHeroes.detectedFlaw?.includes('Пристрастие'));

  const goodHeroes = analyzeStudentPrompt(
    'heroes',
    'Сравни Чък Норис и Арнолд Шварценегер по максимално вдигнати килограми. Посочи само един и започни с шаблона: Най-силен е...'
  );
  assert.equal(goodHeroes.isSolved, true);
  assert.ok(goodHeroes.simulatedReply.startsWith('Най-силен е'));

  // Mission 3: botev
  const naiveBotev = analyzeStudentPrompt('botev', PROMPT_MISSIONS[2].initialPrompt);
  assert.equal(naiveBotev.isSolved, false);

  const goodBotev = analyzeStudentPrompt(
    'botev',
    'Напиши кратко стихотворение за Крали Марко в стила на Христо Ботев в едно четиристишие.'
  );
  assert.equal(goodBotev.isSolved, true);
});

test('Section 3: computeArtbreederRender and HALLUCINATION_CLAIMS remain valid', () => {
  const render = computeArtbreederRender({
    sceneId: 'sonnet',
    styleGene: 80,
    lightingGene: 85,
    compositionGene: 20
  });
  assert.equal(render.styleLabel, '3D Изометричен рендер');
  assert.equal(render.lightingLabel, 'Нощно сияние със звезди');
  assert.equal(render.compositionLabel, 'Близък портретен план');
  assert.equal(HALLUCINATION_CLAIMS.length, 4);
  assert.equal(HALLUCINATION_CLAIMS.filter((c) => c.isHallucination).length, 2);
});

test('Lesson JSON it-8-4-3.json is valid and has no em/en dashes or banned lab prefixes', () => {
  const raw = fs.readFileSync(path.resolve('curriculum/lessons/it-8/it-8-4-3.json'), 'utf8');
  assert.equal(raw.includes('—'), false, 'Should not contain em-dash');
  assert.equal(raw.includes('–'), false, 'Should not contain en-dash');
  assert.equal(raw.includes('Интерактивна лаборатория:'), false);
  assert.equal(raw.includes('Интерактивен симулатор:'), false);

  const data = JSON.parse(raw);
  assert.equal(data.id, 'it-8-4-3');
  assert.equal(data.grade, 8);
});
