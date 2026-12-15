import test from 'node:test';
import assert from 'node:assert/strict';

import {
  CHOICE_SCENARIOS,
  evaluateChoice,
  createVirtualDriveState,
  applyVirtualDriveAction,
  isVirtualDriveComplete,
  ORDER_VARIANTS,
  simulateOrder,
  STUDENT_SUBMISSIONS
} from '../dist/components/l35-logic.js';

test('software-choice-lab: strict 3x2 symmetry and best selections pass all 3 scenarios', () => {
  for (const sc of CHOICE_SCENARIOS) {
    assert.equal(sc.software.length, 2, `${sc.id} software column must have 2 options`);
    assert.equal(sc.help.length, 2, `${sc.id} help column must have 2 options`);
    assert.equal(sc.archive.length, 2, `${sc.id} archive column must have 2 options`);

    const res = evaluateChoice(sc, sc.best);
    assert.equal(res.complete, true);
    assert.equal(res.ok, true, `Scenario ${sc.id} best choice should pass`);
    assert.equal(res.issues.length, 0);
  }
});

test('software-choice-lab: catches budget overflow, offline failure, illegal crack, and broken archive', () => {
  const lab = CHOICE_SCENARIOS[0];
  const overBudget = evaluateChoice(lab, { software: 'paid-office', help: 'official-f1', archive: 'zip-std' });
  assert.equal(overBudget.ok, false);
  assert.equal(overBudget.withinBudget, false);
  assert.equal(overBudget.totalCostEur, 1080);

  const offline = CHOICE_SCENARIOS[1];
  const badOffline = evaluateChoice(offline, { software: 'cloud-only', help: 'online-video', archive: 'zip-tested' });
  assert.equal(badOffline.ok, false);
  assert.equal(badOffline.offlineOk, false);

  const handoff = CHOICE_SCENARIOS[2];
  const badCrackAndExe = evaluateChoice(handoff, { software: 'cracked-suite', help: 'screentip-search', archive: 'renamed-exe' });
  assert.equal(badCrackAndExe.ok, false);
  assert.equal(badCrackAndExe.legalSafe, false);
  assert.equal(badCrackAndExe.recipientOk, false);
});

test('virtual-drive-lab: enforces mount -> setup -> clipboard -> save -> close -> eject -> uninstall -> shot -> close', () => {
  let s = createVirtualDriveState();
  assert.equal(isVirtualDriveComplete(s), false);

  // Cannot open setup before mount
  s = applyVirtualDriveAction(s, 'open-setup');
  assert.equal(s.setupStarted, false);
  assert.equal(s.lastTone, 'bad');

  // Mount ISO & launch Setup
  s = applyVirtualDriveAction(s, 'mount');
  assert.equal(s.mounted, true);
  s = applyVirtualDriveAction(s, 'open-setup');
  assert.equal(s.setupStarted, true);

  // Clicking Next triggers trap warning
  s = applyVirtualDriveAction(s, 'setup-next-trap');
  assert.equal(s.lastTone, 'bad');

  // Cannot eject while Setup is still open
  s = applyVirtualDriveAction(s, 'eject');
  assert.equal(s.mounted, true);
  assert.equal(s.lastTone, 'bad');

  // Print Screen puts image in clipboard only
  s = applyVirtualDriveAction(s, 'copy-clipboard');
  assert.equal(s.clipboardHasShot, true);
  assert.equal(s.windowsmediaSaved, false);

  // Save windowsmedia.png, close Setup, eject virtual drive
  s = applyVirtualDriveAction(s, 'save-windowsmedia');
  assert.equal(s.windowsmediaSaved, true);
  s = applyVirtualDriveAction(s, 'close-setup');
  assert.equal(s.setupClosed, true);
  s = applyVirtualDriveAction(s, 'eject');
  assert.equal(s.mounted, false);
  assert.equal(s.unmounted, true);

  // Start uninstall, hit Reboot now trap, recover by saving uninstall.png then Close
  s = applyVirtualDriveAction(s, 'start-uninstall');
  assert.equal(s.uninstallScreenOpen, true);
  s = applyVirtualDriveAction(s, 'click-reboot-now');
  assert.equal(s.rebootTrapHit, true);
  assert.equal(s.lastTone, 'bad');

  s = applyVirtualDriveAction(s, 'save-uninstall-shot');
  assert.equal(s.uninstallShotSaved, true);
  s = applyVirtualDriveAction(s, 'click-close-uninstall');
  assert.equal(s.uninstalledCleanly, true);
  assert.equal(isVirtualDriveComplete(s), true);
});

test('task-order-tester: detects broken initial order and passes exact correct order for both variants', () => {
  for (const variant of ORDER_VARIANTS) {
    const initial = simulateOrder(variant, variant.initialOrder);
    assert.equal(initial.ok, false, `Initial order for variant ${variant.id} should fail`);
    assert.ok(initial.failedIndex >= 0);

    const exact = simulateOrder(variant, variant.correctOrder);
    assert.equal(exact.ok, true, `Correct order for variant ${variant.id} should pass`);
    assert.equal(exact.passedCount, 6);
    assert.equal(exact.failedIndex, -1);
  }
});

test('folder-checker: every submission has 3 symmetrical diagnosis cards and valid correctOptionId', () => {
  assert.equal(STUDENT_SUBMISSIONS.length, 3);
  for (const sub of STUDENT_SUBMISSIONS) {
    assert.equal(sub.options.length, 3);
    const matches = sub.options.filter(o => o.id === sub.correctOptionId);
    assert.equal(matches.length, 1, `Submission ${sub.id} must have 1 matching correct option`);
  }
});
