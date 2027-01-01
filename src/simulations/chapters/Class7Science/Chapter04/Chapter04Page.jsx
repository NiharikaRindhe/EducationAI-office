import { useState } from 'react';
import { CH04_SIMS, getInitialSimState } from './ch04Configs';
import Class7ScienceLab from '../shared/Class7ScienceLab';
import {
  Sim03Malleability,
  Sim05Exceptions,
  Sim08Sonority,
} from './sims/PhysicalPropsSims';
import {
  Sim09SpoonsHeat,
  Sim11ConductivityLab,
  Sim13ThreeBottles,
  Sim15ProtectIron,
} from './sims/ConductivityRustSims';
import {
  Sim17BurnMg,
  Sim18TestMgO,
  Sim19SodiumKerosene,
  Sim20BurnSulfur,
  Sim21TestSO2,
  Sim23CompareOxides,
} from './sims/OxidesReactivitySims';

const SIM_COMPONENTS = {
  'CH04-S03': Sim03Malleability,
  'CH04-S05': Sim05Exceptions,
  'CH04-S08': Sim08Sonority,
  'CH04-S09': Sim09SpoonsHeat,
  'CH04-S11': Sim11ConductivityLab,
  'CH04-S13': Sim13ThreeBottles,
  'CH04-S15': Sim15ProtectIron,
  'CH04-S17': Sim17BurnMg,
  'CH04-S18': Sim18TestMgO,
  'CH04-S19': Sim19SodiumKerosene,
  'CH04-S20': Sim20BurnSulfur,
  'CH04-S21': Sim21TestSO2,
  'CH04-S23': Sim23CompareOxides,
};

export default function Chapter04Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH04_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH04_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH04_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH04_SIMS.length) % CH04_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH04_SIMS[clamped]));
    onSimChange?.(CH04_SIMS[clamped].id);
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
      chapterNum={4}
      chapterTitle="The World of Metals and Non-metals"
      bookPath="/class7/science/book/ch04"
      sims={CH04_SIMS}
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
