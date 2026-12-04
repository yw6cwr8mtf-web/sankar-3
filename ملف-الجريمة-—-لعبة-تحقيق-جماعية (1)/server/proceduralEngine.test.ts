import test from 'node:test';
import assert from 'node:assert/strict';
import {
  answerProceduralInterrogation,
  generateProceduralCase,
} from './proceduralEngine';

test('generateProceduralCase generates a complete solvable case for each setting', () => {
  for (const setting of ['manor', 'train', 'yacht'] as const) {
    const mystery = generateProceduralCase(setting);
    assert.equal(mystery.settingKey, setting);
    assert.equal(mystery.suspects.length, 4);
    assert.equal(mystery.clues.length, 9);
    assert.equal(mystery.twists.length, 2);

    const culprits = mystery.suspects.filter((s) => s.isCulprit);
    assert.equal(culprits.length, 1);
    assert.equal(culprits[0].id, mystery.culpritId);

    assert.equal(mystery.candidateWeapons.includes(mystery.trueWeapon), true);
    assert.equal(mystery.candidateMotives.includes(mystery.trueMotive), true);

    assert.equal(mystery.clues.filter((c) => c.roundAvailable === 1).length, 3);
    assert.equal(mystery.clues.filter((c) => c.roundAvailable === 2).length, 3);
    assert.equal(mystery.clues.filter((c) => c.roundAvailable === 3).length, 3);
  }
});

test('generateProceduralCase varies stories across consecutive runs', () => {
  const signatures = new Set<string>();
  const titles = new Set<string>();
  for (let i = 0; i < 6; i++) {
    const c = generateProceduralCase('manor', signatures);
    const culprit = c.suspects.find((s) => s.isCulprit)!;
    signatures.add(`${c.title}|${c.victimName}|${culprit.name}`);
    titles.add(`${c.victimName}|${culprit.name}|${c.trueWeapon}`);
  }
  assert.equal(titles.size >= 4, true);
});

test('answerProceduralInterrogation handles preset and custom questions', () => {
  const c = generateProceduralCase('train');
  const suspect = c.suspects[0];
  const presetReply = answerProceduralInterrogation(suspect, suspect.suggestedQuestions[0], 0);
  assert.equal(presetReply, suspect.presetAnswers[0]);

  const customReply = answerProceduralInterrogation(suspect, 'أين كنت وقت الجريمة؟');
  assert.equal(customReply.length > 10, true);
});
