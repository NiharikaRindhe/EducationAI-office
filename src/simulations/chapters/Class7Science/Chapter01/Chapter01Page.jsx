import { useState } from 'react';
import { useProcessPlayback } from '../../Class10Science/shared/useProcessPlayback';
import { CH01_SIMS, getInitialSimState } from './ch01Configs';
import Class7ScienceLab from '../shared/Class7ScienceLab';
import {
  Sim02PaperPlane,
  Sim05FairTest,
} from './sims/CuriosityFlightSims';
import {
  Sim16Sundial,
  Sim17LightShadow,
  Sim19Eclipses,
} from './sims/TimeLightSpaceSims';

const SIM_COMPONENTS = {
  'CH01-S02': Sim02PaperPlane,
  'CH01-S05': Sim05FairTest,
  'CH01-S16': Sim16Sundial,
  'CH01-S17': Sim17LightShadow,
  'CH01-S19': Sim19Eclipses,
};

// Keep preset pills synchronized with key angle/time sliders
const PRESET_SLIDER_SYNC = {

  'CH01-S16': {
    morning: { timeOfDay: 18 },
    noon: { timeOfDay: 50 },
    afternoon: { timeOfDay: 84 },
  },

  'CH01-S19': {
    solar: { phase: 50 },
    lunar: { phase: 0 },
  },
};

export default function Chapter01Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH01_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH01_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH01_SIMS[initialIdx]));

  // Only auto-play process sliders when not pinned to a static preset on S18/S19
  const playbackSim =
    activeSim.id === 'CH01-S19' && simState.preset !== 'orbit'
      ? null
      : activeSim;
  const playback = useProcessPlayback(playbackSim, setSimState);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH01_SIMS.length) % CH01_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH01_SIMS[clamped]));
    onSimChange?.(CH01_SIMS[clamped].id);
  }

  function handleSliderChange(key, nextValue) {
    setSimState((prev) => {
      const nextPreset = activeSim.id === 'CH01-S19' ? 'orbit' : prev.preset;
      return {
        ...prev,
        preset: nextPreset,
        values: { ...prev.values, [key]: nextValue },
      };
    });
  }

  function handlePresetChange(presetId) {
    const synced = PRESET_SLIDER_SYNC[activeSim.id]?.[presetId];
    setSimState((prev) => ({
      ...prev,
      preset: presetId,
      values: synced ? { ...prev.values, ...synced } : prev.values,
    }));
  }

  function handleReset() {
    setSimState(getInitialSimState(activeSim));
    playback.restart();
  }

  const SimVisual = SIM_COMPONENTS[activeSim.id];

  return (
    <Class7ScienceLab
      embedded={embedded}
      chapterNum={1}
      chapterTitle="The Ever-Evolving World of Science"
      bookPath="/class7/science/book/ch01"
      sims={CH01_SIMS}
      simIndex={simIndex}
      activeSim={activeSim}
      preset={simState.preset}
      values={simState.values}
      onSlider={handleSliderChange}
      onSliderHold={playback.hold}
      onSliderRelease={playback.release}
      onSelectSim={selectSim}
      onPreset={handlePresetChange}
      onReset={handleReset}
    >
      {SimVisual && <SimVisual key={activeSim.id} preset={simState.preset} values={simState.values} />}
    </Class7ScienceLab>
  );
}
