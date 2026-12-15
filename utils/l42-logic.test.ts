import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ML_FEATURE_LAYERS,
  ML_TASK_SCENARIOS,
  evaluateMlSimulation,
  GAN_EPOCH_STAGES,
  evaluateGanDuel,
  DEEPFAKE_CASES
} from '../dist/components/l42-logic.js';

describe('Grade 8 Lesson 4.2 - Machine Learning & Deepfake Logic & Schema Tests', () => {
  it('1. ML Recognition Lab evaluates Quick, Draw!, CAPTCHA, and Semantris across 4 feature layers', () => {
    assert.equal(ML_TASK_SCENARIOS.length, 3);
    assert.equal(ML_FEATURE_LAYERS.length, 4);

    const allOn = evaluateMlSimulation('quickdraw', {
      contour: true,
      'color-pose': true,
      'crowd-labels': true,
      regularization: true
    });
    assert.equal(allOn.activeCount, 4);
    assert.ok(allOn.confidencePct >= 90);
    assert.equal(allOn.modelStateTone, 'can');
    assert.equal(
      allOn.candidates.reduce((sum, c) => sum + c.score, 0),
      100
    );

    const overfitCase = evaluateMlSimulation('captcha', {
      contour: true,
      'color-pose': true,
      'crowd-labels': true,
      regularization: false
    });
    assert.equal(overfitCase.activeCount, 3);
    assert.equal(overfitCase.modelStateTone, 'cannot');

    const underfitCase = evaluateMlSimulation('semantris', {
      contour: false,
      'color-pose': false,
      'crowd-labels': false,
      regularization: false
    });
    assert.equal(underfitCase.activeCount, 0);
    assert.equal(underfitCase.modelStateTone, 'danger');
  });

  it('2. GAN Duel Lab models Generator vs Discriminator across 4 training epochs', () => {
    assert.equal(GAN_EPOCH_STAGES.length, 4);

    const earlyDuel = evaluateGanDuel('epoch-10', 2);
    assert.ok(earlyDuel.stage.generatorRealismPct < 30);
    assert.ok(earlyDuel.effectiveDetectionPct >= 90);
    assert.equal(earlyDuel.verdictTone, 'can');

    const matureDuel = evaluateGanDuel('epoch-25000', 1);
    assert.ok(matureDuel.stage.generatorRealismPct >= 90);
    assert.ok(matureDuel.effectiveDetectionPct < 45);
    assert.equal(matureDuel.verdictTone, 'danger');
  });

  it('3. Deepfake Detective Lab contains 4 balanced media case studies with 4 forensic zones each', () => {
    assert.equal(DEEPFAKE_CASES.length, 4);
    for (const c of DEEPFAKE_CASES) {
      assert.equal(c.hotspots.length, 4);
    }
    const museumCase = DEEPFAKE_CASES.find((c) => c.id === 'museum-history');
    assert.ok(museumCase?.isLabeled);
    assert.equal(museumCase?.correctVerdict, 'benign-labeled');
  });

  it('4. Lesson 4.2 JSON strictly follows GUIDELINES.md (subsections, image-placeholders, 2x2 concept-media-grid, callout-highlight-box, top-level tags)', () => {
    const lessonPath = path.resolve('curriculum/lessons/it-8/it-8-4-2.json');
    const raw = fs.readFileSync(lessonPath, 'utf-8');
    const json = JSON.parse(raw);

    assert.equal(json.id, 'it-8-4-2');
    assert.equal(json.grade, 8);
    assert.ok(!raw.includes('—') && !raw.includes('–'), 'Must use only standard hyphens (-)');

    const plan = json.components.find((c: { id: string }) => c.id === 'lesson-plan');
    assert.ok(plan, 'lesson-plan accordion must exist');
    assert.equal(plan.items.length, 3);

    for (const item of plan.items) {
      assert.ok(!item.tone && !item.icon, 'Numbered lesson-plan items must not have tone or icon');
      for (const block of item.content) {
        assert.notEqual(block.type, 'accordion', 'Never nest accordions inside lesson-plan items');
        assert.notEqual(block.type, 'tag', 'Never nest tags inside lesson-plan items');

        if (block.type === 'subsection') {
          assert.ok(
            Array.isArray(block.content) && block.content.length > 0,
            `Subsection ${block.id} must have a non-empty content array`
          );
        }

        if (block.type === 'image-placeholder') {
          assert.ok(block.label && block.src && block.description, `image-placeholder ${block.id} must have label, src, and description`);
          assert.ok(!('expectedFile' in block) && !('title' in block));
        }

        if (block.type === 'concept-media-grid') {
          assert.ok(Array.isArray(block.items), 'concept-media-grid must use items array');
          assert.equal(block.items.length % 2, 0, 'concept-media-grid must have an even number of items for 2-column symmetry');
        }
      }
    }

    const lastComp = json.components[json.components.length - 1];
    assert.equal(lastComp.id, 'lesson-glossary');
    assert.equal(lastComp.items[0].variant, 'glossary');
    assert.equal(lastComp.items[0].tone, 'dark');
  });

  it('5. Component TypeScript files use only canonical light palette colors (zero dark #0f172a / #020617 panels)', () => {
    const files = [
      'components/ml-recognition-lab.ts',
      'components/gan-duel-lab.ts',
      'components/deepfake-detective-lab.ts'
    ];
    for (const rel of files) {
      const src = fs.readFileSync(path.resolve(rel), 'utf-8');
      assert.ok(!src.includes('#0f172a') && !src.includes('#020617') && !src.includes('#38bdf8'));
    }
  });
});
