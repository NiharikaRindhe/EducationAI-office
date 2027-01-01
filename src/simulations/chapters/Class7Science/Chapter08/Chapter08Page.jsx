import { useState } from 'react';
import { CH08_SIMS, getInitialSimState } from './ch08Configs';
import Class7ScienceLab from '../shared/Class7ScienceLab';
import {
  Sim12Oscillation,
  Sim13TimePeriod,
  Sim14LengthComparison,
  Sim15BobMass,
} from './sims/PendulumSims';
import {
  Sim24SameTime,
  Sim25SpeedLab,
  Sim26UnitConverter,
} from './sims/UnitsAndSpeedSims';
import {
  Sim29SDTExplorer,
  Sim32SpeedOdo,
  Sim33UniformMotion,
  Sim34NonUniformMotion,
} from './sims/JourneysAndGaugesSims';
import {
  Sim36TrainXvsY,
  Sim38AverageSpeed,
  Sim40MultiStage,
} from './sims/LinearMotionProjectsSims';

const SIM_COMPONENTS = {
  'CH08-S12': Sim12Oscillation,
  'CH08-S13': Sim13TimePeriod,
  'CH08-S14': Sim14LengthComparison,
  'CH08-S15': Sim15BobMass,
  'CH08-S24': Sim24SameTime,
  'CH08-S25': Sim25SpeedLab,
  'CH08-S26': Sim26UnitConverter,
  'CH08-S29': Sim29SDTExplorer,
  'CH08-S32': Sim32SpeedOdo,
  'CH08-S33': Sim33UniformMotion,
  'CH08-S34': Sim34NonUniformMotion,
  'CH08-S36': Sim36TrainXvsY,
  'CH08-S38': Sim38AverageSpeed,
  'CH08-S40': Sim40MultiStage,
};

export default function Chapter08Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH08_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH08_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH08_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH08_SIMS.length) % CH08_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH08_SIMS[clamped]));
    onSimChange?.(CH08_SIMS[clamped].id);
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
      chapterNum={8}
      chapterTitle="Measurement of Time and Motion"
      bookPath="/class7/science/book/ch08"
      sims={CH08_SIMS}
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
