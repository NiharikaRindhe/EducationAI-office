import { useState } from 'react';
import { CH10_SIMS, getInitialSimState } from './ch10Configs';
import Class7ScienceLab from '../shared/Class7ScienceLab';
import {
  Sim02ThreePots,
  Sim06StarchLab,
  Sim08VariegatedLeaf,
} from './sims/GrowthStarchSims';
import {
  Sim12HalfLeafBottle,
  Sim14AquaticBubbles,
  Sim16PhotosynthesisSim,
} from './sims/PhotosynthesisExpSims';
import {
  Sim21Stomata,
  Sim23RootsAbsorb,
} from './sims/LeafStomataSims';
import {
  Sim29XylemVsPhloem,
  Sim31GerminatingSeeds,
} from './sims/TransportRespSims';
import {
  Sim35PhotoVsResp,
} from './sims/EcosystemCropSims';

const SIM_COMPONENTS = {
  'CH10-S02': Sim02ThreePots,
  'CH10-S06': Sim06StarchLab,
  'CH10-S08': Sim08VariegatedLeaf,
  'CH10-S12': Sim12HalfLeafBottle,
  'CH10-S14': Sim14AquaticBubbles,
  'CH10-S16': Sim16PhotosynthesisSim,
  'CH10-S21': Sim21Stomata,
  'CH10-S23': Sim23RootsAbsorb,
  'CH10-S29': Sim29XylemVsPhloem,
  'CH10-S31': Sim31GerminatingSeeds,
  'CH10-S35': Sim35PhotoVsResp,
};

export default function Chapter10Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH10_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH10_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH10_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH10_SIMS.length) % CH10_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH10_SIMS[clamped]));
    onSimChange?.(CH10_SIMS[clamped].id);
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
      chapterNum={10}
      chapterTitle="Life Processes in Plants"
      bookPath="/class7/science/book/ch10"
      sims={CH10_SIMS}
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
