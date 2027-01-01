import { useState } from 'react';
import { CH09_SIMS, getInitialSimState } from './ch09Configs';
import Class7ScienceLab from '../shared/Class7ScienceLab';
import {
  Sim02DigestiveSystem,
  Sim05RiceIodine,
  Sim07Peristalsis,
} from './sims/DigestionUpperSims';
import {
  Sim11DigestiveJuices,
  Sim12Villi,
} from './sims/DigestionLowerSims';
import {
  Sim17CowRumination,
  Sim22BottleLung,
  Sim24LimeWater,
} from './sims/AnimalDigestAndBreathSims';
import {
  Sim25AlveoliExchange,
  Sim29HeartTransport,
} from './sims/GasExchangeAndHeartSims';
import {
  Sim36AnimalBreathingCompare,
} from './sims/AnimalBreathAndHabitsSims';

const SIM_COMPONENTS = {
  'CH09-S02': Sim02DigestiveSystem,
  'CH09-S05': Sim05RiceIodine,
  'CH09-S07': Sim07Peristalsis,
  'CH09-S11': Sim11DigestiveJuices,
  'CH09-S12': Sim12Villi,
  'CH09-S17': Sim17CowRumination,
  'CH09-S22': Sim22BottleLung,
  'CH09-S24': Sim24LimeWater,
  'CH09-S25': Sim25AlveoliExchange,
  'CH09-S29': Sim29HeartTransport,
  'CH09-S36': Sim36AnimalBreathingCompare,
};

export default function Chapter09Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH09_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH09_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH09_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH09_SIMS.length) % CH09_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH09_SIMS[clamped]));
    onSimChange?.(CH09_SIMS[clamped].id);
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
      chapterNum={9}
      chapterTitle="Life Processes in Animals"
      bookPath="/class7/science/book/ch09"
      sims={CH09_SIMS}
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
