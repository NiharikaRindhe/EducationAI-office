import { useState } from 'react';
import { CH02_SIMS, getInitialSimState } from './ch02Configs';
import Class7ScienceLab from '../shared/Class7ScienceLab';
import {
  Sim02LitmusLab,
} from './sims/LitmusNatureSims';
import {
  Sim07RoseLab,
  Sim08NaturalMatrix,
  Sim11TurmericLimit,
} from './sims/NaturalTurmericSims';
import {
  Sim14OnionOlfactory,
  Sim15MysteryLab,
  Sim23CarbonateFizz,
} from './sims/ArtOdourMysterySims';
import {
  Sim16Neutralisation,
  Sim17ProductsHeat,
  Sim20GardenSoil,
  Sim21IndustrialWaste,
} from './sims/NeutralisationAppSims';

const SIM_COMPONENTS = {
  'CH02-S02': Sim02LitmusLab,
  'CH02-S07': Sim07RoseLab,
  'CH02-S08': Sim08NaturalMatrix,
  'CH02-S11': Sim11TurmericLimit,
  'CH02-S14': Sim14OnionOlfactory,
  'CH02-S15': Sim15MysteryLab,
  'CH02-S16': Sim16Neutralisation,
  'CH02-S17': Sim17ProductsHeat,
  'CH02-S20': Sim20GardenSoil,
  'CH02-S21': Sim21IndustrialWaste,
  'CH02-S23': Sim23CarbonateFizz,
};

export default function Chapter02Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH02_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH02_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH02_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH02_SIMS.length) % CH02_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH02_SIMS[clamped]));
    onSimChange?.(CH02_SIMS[clamped].id);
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
      chapterNum={2}
      chapterTitle="Exploring Substances: Acidic, Basic, and Neutral"
      bookPath="/class7/science/book/ch02"
      sims={CH02_SIMS}
      simIndex={simIndex}
      activeSim={activeSim}
      preset={simState.preset}
      values={simState.values}
      onSelectSim={selectSim}
      onPreset={handlePresetChange}
      onReset={handleReset}
    >
      {SimVisual && <SimVisual key={`${activeSim.id}:${resetToken}`} preset={simState.preset} values={simState.values} />}
    </Class7ScienceLab>
  );
}
