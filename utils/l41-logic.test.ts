import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  AI_STAGES,
  AI_SYSTEM_CASES,
  getSpectrumCaseById,
  getStageMetaById,
  HISTORY_CURVE_POINTS,
  getClosestHistoryPoint,
  SMART_ASSISTANTS,
  SMART_ROOM_MISSIONS,
  simulateSmartAgentCommand,
  simulatePersonalizationFeed,
} from '../dist/components/l41-logic.js';

test('AI Spectrum Lab logic: 3 stages (ANI, AGI, ASI) and 6 systems with 5-axis domainScores', () => {
  assert.equal(AI_STAGES.length, 3);
  assert.equal(AI_SYSTEM_CASES.length, 6);

  const stageIds = new Set(AI_SYSTEM_CASES.map((s) => s.stageId));
  assert.deepEqual(stageIds, new Set(['ani', 'agi', 'asi']));

  for (const sys of AI_SYSTEM_CASES) {
    assert.ok(sys.domainScores, `Missing domainScores for ${sys.id}`);
    assert.equal(typeof sys.domainScores.languageAndCode, 'number');
    assert.equal(typeof sys.domainScores.strategyGames, 'number');
    assert.equal(typeof sys.domainScores.physicalWorld, 'number');
    assert.equal(typeof sys.domainScores.scienceAndMedicine, 'number');
    assert.equal(typeof sys.domainScores.selfAwareTransfer, 'number');
  }

  assert.equal(getSpectrumCaseById('spam-filter').stageId, 'ani');
  assert.equal(getSpectrumCaseById('agi-android').stageId, 'agi');
  assert.equal(getSpectrumCaseById('asi-supermind').stageId, 'asi');
  assert.equal(getStageMetaById('ani').code, 'ANI');
});

test('AI History Curve logic: milestones include Turing/Dartmouth, ELIZA, AI Winter, Deep Blue, Modern AI', () => {
  assert.ok(HISTORY_CURVE_POINTS.length >= 5);
  const closest1980 = getClosestHistoryPoint(1980);
  assert.equal(closest1980.id, 'winter-1980');
  assert.ok(closest1980.probes.length >= 2);
});

test('Smart Agent Lab logic: assistants and command precision simulation', () => {
  assert.equal(SMART_ASSISTANTS.length, 4);
  assert.equal(SMART_ROOM_MISSIONS.length, 3);

  const mission = SMART_ROOM_MISSIONS[0];
  const fullPrecise = simulateSmartAgentCommand(
    mission,
    'precise-act',
    'precise-tgt',
    'precise-val'
  );
  assert.equal(fullPrecise.clarityPercent, 100);
  assert.equal(fullPrecise.statusLevel, 'precise');
  assert.equal(fullPrecise.roomState.lampBrightness, 30);
  assert.equal(fullPrecise.roomState.thermostatTemp, 21);
});

test('AI Domains & Privacy Shield Simulator logic: calculates exposure score and feed share in Euro (€)', () => {
  const highRisk = simulatePersonalizationFeed({
    topic: 'tech',
    watchHistoryTracking: true,
    commercialAdProfiling: true,
    locationAndContactsSharing: true,
    diversityBoostPercent: 10,
  });
  assert.equal(highRisk.dataExposureScore, 100);
  assert.equal(
    highRisk.bubbleSharePercent + highRisk.commercialSharePercent + highRisk.diverseSharePercent,
    100
  );
  assert.ok(highRisk.feedCards.some((c) => c.title.includes('€')));
});

test('Canonical GUIDELINES.md validation for curriculum/lessons/it-8/it-8-4-1.json', () => {
  const filePath = path.resolve(process.cwd(), 'curriculum/lessons/it-8/it-8-4-1.json');
  const raw = fs.readFileSync(filePath, 'utf-8');

  assert.equal(raw.includes('—'), false, 'File must not contain em-dash (—)');
  assert.equal(raw.includes('–'), false, 'File must not contain en-dash (–)');

  const lesson = JSON.parse(raw);
  assert.equal(lesson.id, 'it-8-4-1');
  assert.equal(lesson.grade, 8);
  assert.equal(lesson.subject, 'Информационни технологии');
  assert.equal(lesson.layout?.type, 'lesson');

  const lessonPlan = lesson.components[1];
  assert.equal(lessonPlan.type, 'accordion');
  assert.equal(lessonPlan.id, 'lesson-plan');
  assert.equal(lessonPlan.items.length, 4);

  for (const item of lessonPlan.items) {
    assert.equal(item.tone, undefined, `Main section ${item.id} must not have a tone`);
    assert.equal(item.icon, undefined, `Main section ${item.id} must not have an icon`);

    for (const block of item.content) {
      // Rule: NEVER nest an accordion inside an accordion item
      assert.notEqual(
        block.type,
        'accordion',
        `Section ${item.id} must NOT contain a nested accordion`
      );

      // Rule: subsection must have heading AND non-empty content array
      if (block.type === 'subsection') {
        assert.ok(block.heading, `Subsection ${block.id} must use "heading"`);
        assert.equal(block.title, undefined, `Subsection ${block.id} must not use "title"`);
        assert.ok(
          Array.isArray(block.content) && block.content.length > 0,
          `Subsection ${block.id} must wrap its text inside "content"`
        );
      }

      // Rule: image-placeholder must have label, src, description (not title or expectedFile)
      if (block.type === 'image-placeholder') {
        assert.ok(block.label, `image-placeholder ${block.id} must have "label"`);
        assert.ok(block.src, `image-placeholder ${block.id} must have "src"`);
        assert.ok(block.description, `image-placeholder ${block.id} must have "description"`);
        assert.equal(block.expectedFile, undefined, 'Must use "src", not "expectedFile"');
        assert.equal(block.title, undefined, 'Must use "label", not "title"');
      }

      // Rule: concept-media-grid must use items (not cards)
      if (block.type === 'concept-media-grid') {
        assert.ok(
          Array.isArray(block.items) && block.items.length > 0,
          `concept-media-grid ${block.id} must use "items"`
        );
        assert.equal(block.cards, undefined, 'concept-media-grid must not use "cards"');
      }
    }
  }
});
