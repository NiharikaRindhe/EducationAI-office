import { useState } from 'react';
import { CH03_SIMS, getInitialSimState } from './ch03Configs';
import Class7ScienceLab from '../shared/Class7ScienceLab';
import {
  Sim02Torchlight,
  Sim04BatteryArrange,
  Sim06LampAnatomy,
} from './sims/SourcesComponentsSims';
import {
  Sim09Table31,
  Sim10TraceCurrent,
  Sim11FusedLamp,
  Sim12LedPolarity,
  Sim14OpenClosed,
} from './sims/LoopPolaritySims';
import {
  Sim15Symbols,
  Sim16DiagramSync,
  Sim18MaterialTester,
} from './sims/DiagramsConductorsSims';
import {
  Sim20TwoLamps,
  Sim22FindFault,
  Sim24SolarFan,
} from './sims/MultiFaultAppsSims';

const SIM_COMPONENTS = {
  'CH03-S02': Sim02Torchlight,
  'CH03-S04': Sim04BatteryArrange,
  'CH03-S06': Sim06LampAnatomy,
  'CH03-S09': Sim09Table31,
  'CH03-S10': Sim10TraceCurrent,
  'CH03-S11': Sim11FusedLamp,
  'CH03-S12': Sim12LedPolarity,
  'CH03-S14': Sim14OpenClosed,
  'CH03-S15': Sim15Symbols,
  'CH03-S16': Sim16DiagramSync,
  'CH03-S18': Sim18MaterialTester,
  'CH03-S20': Sim20TwoLamps,
  'CH03-S22': Sim22FindFault,
  'CH03-S24': Sim24SolarFan,
};

export default function Chapter03Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH03_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH03_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH03_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH03_SIMS.length) % CH03_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH03_SIMS[clamped]));
    onSimChange?.(CH03_SIMS[clamped].id);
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
      chapterNum={3}
      chapterTitle="Electricity: Circuits and their Components"
      bookPath="/class7/science/book/ch03"
      sims={CH03_SIMS}
      simIndex={simIndex}
      activeSim={activeSim}
      preset={simState.preset}
      onSelectSim={selectSim}
      onPreset={handlePresetChange}
      onReset={handleReset}
    >
      {SimVisual && <SimVisual key={`${activeSim.id}:${simState.preset}:${resetToken}`} preset={simState.preset} />}
    </Class7ScienceLab>
  );
}
