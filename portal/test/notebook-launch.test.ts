import { describe, expect, it } from 'vitest';
import { NOTEBOOK_DOWN, QUBINS_DOWN, notebookHref, notebookTarget, qubinsLaunch } from '../src/lib/notebook-launch';
import { LOCALES } from '../src/lib/qcoin/i18n';
import { GAME_LOCALES } from '../src/lib/games/locale';

describe('notebook links, and the QUBINS_DOWN switch for an outage', () => {
  const launch = qubinsLaunch('CHSH-Game.ipynb');

  it('builds the QuBins launch link with classic RISE', () => {
    expect(launch).toBe('https://qubins.org/launch/?image=2.5-xl&repo=https://github.com/JanLahmann/Fun-with-Quantum&branch=master&path=CHSH-Game.ipynb&ui=rise-classic');
  });

  it('sends every link to the launch link, or to the notebook on GitHub during an outage', () => {
    expect(QUBINS_DOWN).toBe(false);
    expect(notebookHref(launch, 'CHSH-Game.ipynb')).toBe(launch);
    expect(notebookTarget(launch)).toBe('qubins');
    expect(notebookHref(launch, 'CHSH-Game.ipynb', true)).toBe('https://github.com/JanLahmann/Fun-with-Quantum/blob/master/CHSH-Game.ipynb');
    expect(notebookTarget(launch, true)).toBe('github');
  });

  it('has the note in every language of the game pages, with the link text it names', () => {
    for (const l of new Set([...LOCALES, ...GAME_LOCALES])) {
      const t = NOTEBOOK_DOWN[l];
      expect(t, l).toBeDefined();
      expect(t.note.length, l).toBeGreaterThan(t.noteNoWeb.length);
      expect(t.link, l).toContain('GitHub');
      expect(t.note, l).toContain('GitHub');
    }
  });
});
