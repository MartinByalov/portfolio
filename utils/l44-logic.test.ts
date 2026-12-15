import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_SAY_ORDER,
  TRACE_PROGRAMS,
  VOICE_BUG_CASES,
  applyIdeSimAction,
  createIdeSimState,
  evaluateReturnChallenge,
  isIdeSimComplete,
  simulateSayOrder
} from '../dist/components/l44-logic.js';

test('1. ide-module-sim starts unsolved and requires package install, import alignment, run, play, and param exploration', () => {
  let state = createIdeSimState();
  assert.equal(isIdeSimComplete(state), false);

  // Running before installing gtts yields ModuleNotFoundError
  state = applyIdeSimAction(state, { type: 'run' });
  assert.equal(state.lastTone, 'bad');
  assert.match(state.shellOutput, /ModuleNotFoundError/);

  // Install gtts via package manager
  state = applyIdeSimAction(state, { type: 'open-pkg-modal' });
  assert.equal(state.packageModalOpen, true);
  state = applyIdeSimAction(state, { type: 'install-gtts' });
  assert.equal(state.gttsInstalled, true);
  assert.equal(state.packageModalOpen, false);

  // Running with mismatched import yields NameError
  state = applyIdeSimAction(state, { type: 'run' });
  assert.equal(state.lastTone, 'bad');
  assert.match(state.shellOutput, /NameError/);

  // Align import syntax and run
  state = applyIdeSimAction(state, { type: 'set-import', mode: 'import_module' });
  state = applyIdeSimAction(state, { type: 'run' });
  assert.equal(state.mp3Created, true);
  assert.equal(isIdeSimComplete(state), false);

  // Play mp3 and explore lang='bg' (Task 3)
  state = applyIdeSimAction(state, { type: 'play-mp3' });
  assert.equal(state.mp3Played, true);
  state = applyIdeSimAction(state, { type: 'set-lang', lang: 'bg' });
  assert.equal(state.exploredParams, true);
  assert.equal(isIdeSimComplete(state), true);
});

test('2. return-trace-lab traces print() -> None vs return -> value and validates bigger2 challenge', () => {
  const printProg = TRACE_PROGRAMS[0];
  const returnProg = TRACE_PROGRAMS[1];

  assert.equal(printProg.frames[printProg.frames.length - 1].varX, 'None');
  assert.equal(returnProg.frames[returnProg.frames.length - 1].varX, '12');

  const wrongRes = evaluateReturnChallenge({ branchIf: 'print_a', branchElse: 'return_b' });
  assert.equal(wrongRes.allPassed, false);

  const rightRes = evaluateReturnChallenge({ branchIf: 'return_a', branchElse: 'return_b' });
  assert.equal(rightRes.allPassed, true);
  assert.equal(rightRes.cases.length, 3);
});

test('3. say-order-builder starts scrambled and detects missing seek(0) or out-of-order buffer calls', () => {
  // Initial scrambled order must fail
  const initialCheck = simulateSayOrder(INITIAL_SAY_ORDER);
  assert.equal(initialCheck.ok, false);

  // Order where load runs before seek(0) must fail at load
  const missingSeekOrder = ['synth', 'buffer', 'write', 'load', 'seek', 'play'];
  const seekFail = simulateSayOrder(missingSeekOrder);
  assert.equal(seekFail.ok, false);
  assert.equal(seekFail.failedIndex, 3);
  assert.match(seekFail.reason, /seek\(0\)/);

  // Valid order where synth and buffer are created before write, then seek(0), load, play
  const validOrder1 = ['synth', 'buffer', 'write', 'seek', 'load', 'play'];
  assert.equal(simulateSayOrder(validOrder1).ok, true);

  const validOrder2 = ['buffer', 'synth', 'write', 'seek', 'load', 'play'];
  assert.equal(simulateSayOrder(validOrder2).ok, true);
});

test('4. voice-bug-inspector defines 3 distinct Task 6 bug cases with exact line numbers and single correct fix', () => {
  assert.equal(VOICE_BUG_CASES.length, 3);
  for (const c of VOICE_BUG_CASES) {
    assert.ok(c.buggyLineNumber >= 1 && c.buggyLineNumber <= c.codeLines.length);
    const correctFixes = c.fixOptions.filter(f => f.isCorrect);
    assert.equal(correctFixes.length, 1);
  }
});
