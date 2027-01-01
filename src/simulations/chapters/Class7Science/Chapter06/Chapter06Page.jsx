import { useState } from 'react';
import { CH06_SIMS, getInitialSimState } from './ch06Configs';
import Class7ScienceLab from '../shared/Class7ScienceLab';
import {
  Sim04HeightCurves,
} from './sims/GrowthPubertySims';
import {
  Sim11MenstrualCalendar,
} from './sims/MenstruationEmotionSims';
import {
  Sim29LungsSmoke,
  Sim31Hormones,
  Sim32NeckAnatomy,
} from './sims/SafetyHormonesSims';

const SIM_COMPONENTS = {
  'CH06-S04': Sim04HeightCurves,
  'CH06-S11': Sim11MenstrualCalendar,
  'CH06-S29': Sim29LungsSmoke,
  'CH06-S31': Sim31Hormones,
  'CH06-S32': Sim32NeckAnatomy,
};

export default function Chapter06Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH06_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH06_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH06_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH06_SIMS.length) % CH06_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH06_SIMS[clamped]));
    onSimChange?.(CH06_SIMS[clamped].id);
  }

  function handlePresetChange(presetId) {
    setSimState((prev) => ({ ...prev, preset: presetId }));
  }

  function handleReset() {
    setSimState(getInitialSimState(activeSim));
    setResetToken((t) => t + 1);
  }

  const SimVisual = SIM_COMPONENTS[activeSim.id];

  return (
    <Class7ScienceLab
      embedded={embedded}
      chapterNum={6}
      chapterTitle="Adolescence: A Stage of Growth and Change"
      bookPath="/class7/science/book/ch06"
      sims={CH06_SIMS}
      simIndex={simIndex}
      activeSim={activeSim}
      preset={simState.preset}
      onSelectSim={selectSim}
      onPreset={handlePresetChange}
      onReset={handleReset}
    >
      {SimVisual && <SimVisual key={`${activeSim.id}:${resetToken}`} preset={simState.preset} />}
    </Class7ScienceLab>
  );
}
