import { useState } from 'react';
import { CH05_SIMS, getInitialSimState } from './ch05Configs';
import Class7ScienceLab from '../shared/Class7ScienceLab';
import {
  Sim02WaterStates,
  Sim08VinegarSoda,
  Sim09GasTest,
  Sim10MixtureCompare,
} from './sims/PhysicalChangesSims';
import {
  Sim14CandleCover,
  Sim17IgnitionTemp,
  Sim18MagnifyingLens,
  Sim19FireTriangle,
  Sim20Extinguish,
} from './sims/CombustionSims';
import {
  Sim21CandleAnatomy,
  Sim24MilkCurd,
} from './sims/CandleReversibilitySims';
import {
  Sim28PhysicalWeathering,
  Sim29ChemicalWeathering,
  Sim35YeastBalloon,
  Sim37VennDiagram,
} from './sims/EarthExtensionsSims';

const SIM_COMPONENTS = {
  'CH05-S02': Sim02WaterStates,
  'CH05-S08': Sim08VinegarSoda,
  'CH05-S09': Sim09GasTest,
  'CH05-S10': Sim10MixtureCompare,
  'CH05-S14': Sim14CandleCover,
  'CH05-S17': Sim17IgnitionTemp,
  'CH05-S18': Sim18MagnifyingLens,
  'CH05-S19': Sim19FireTriangle,
  'CH05-S20': Sim20Extinguish,
  'CH05-S21': Sim21CandleAnatomy,
  'CH05-S24': Sim24MilkCurd,
  'CH05-S28': Sim28PhysicalWeathering,
  'CH05-S29': Sim29ChemicalWeathering,
  'CH05-S35': Sim35YeastBalloon,
  'CH05-S37': Sim37VennDiagram,
};

export default function Chapter05Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH05_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH05_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH05_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH05_SIMS.length) % CH05_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH05_SIMS[clamped]));
    onSimChange?.(CH05_SIMS[clamped].id);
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
      chapterNum={5}
      chapterTitle="Changes Around Us: Physical and Chemical"
      bookPath="/class7/science/book/ch05"
      sims={CH05_SIMS}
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
