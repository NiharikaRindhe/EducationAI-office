import { useState } from 'react';
import { CH07_SIMS, getInitialSimState } from './ch07Configs';
import Class7ScienceLab from '../shared/Class7ScienceLab';
import {
  Sim02FallingPins,
  Sim03ParticleConduction,
  Sim04ConductivityLab,
  Sim07WoollenClothes,
} from './sims/ConductionSims';
import {
  Sim10RisingPaperCup,
  Sim11BalloonSun,
  Sim13WaterConvection,
  Sim14SoilVsWater,
} from './sims/InsulationConvectionSims';
import {
  Sim17CoastalExplorer,
  Sim19SunToEarth,
  Sim20LightDarkClothes,
  Sim21ThreeModes,
} from './sims/RadiationCombinedSims';
import {
  Sim38TestTubePositions,
  Sim39PaperMetalRod,
} from './sims/ApplicationsProjectsSims';

const SIM_COMPONENTS = {
  'CH07-S02': Sim02FallingPins,
  'CH07-S03': Sim03ParticleConduction,
  'CH07-S04': Sim04ConductivityLab,
  'CH07-S07': Sim07WoollenClothes,
  'CH07-S10': Sim10RisingPaperCup,
  'CH07-S11': Sim11BalloonSun,
  'CH07-S13': Sim13WaterConvection,
  'CH07-S14': Sim14SoilVsWater,
  'CH07-S17': Sim17CoastalExplorer,
  'CH07-S19': Sim19SunToEarth,
  'CH07-S20': Sim20LightDarkClothes,
  'CH07-S21': Sim21ThreeModes,
  'CH07-S38': Sim38TestTubePositions,
  'CH07-S39': Sim39PaperMetalRod,
};

export default function Chapter07Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH07_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH07_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH07_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH07_SIMS.length) % CH07_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH07_SIMS[clamped]));
    onSimChange?.(CH07_SIMS[clamped].id);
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
      chapterNum={7}
      chapterTitle="Heat Transfer in Nature"
      bookPath="/class7/science/book/ch07"
      sims={CH07_SIMS}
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
