import { useState } from 'react';
import { CH12_SIMS, getInitialSimState } from './ch12Configs';
import Class7ScienceLab from '../shared/Class7ScienceLab';
import {
  Sim06GlobeAndTorch,
} from './sims/RotationDayNightSims';
import {
  Sim10FoucaultPendulum,
  Sim11BigDipper,
} from './sims/NightSkyEvidenceSims';
import {
  Sim16RotationVsRevolution,
} from './sims/RevolutionSkySims';
import {
  Sim21AxialTilt,
  Sim22SunlightSpread,
  Sim24DayLength,
  Sim26SolsticeEquinox,
} from './sims/SeasonsTiltSims';
import {
  Sim29DistanceMisconception,
  Sim33ApparentSizeSunMoon,
} from './sims/TiltProjectsApparentSizeSims';
import {
  Sim35SolarEclipseAlign,
  Sim36TotalPartialSolar,
  Sim40LunarEclipseAlign,
} from './sims/EclipsesLabSims';

const SIM_COMPONENTS = {
  'CH12-S06': Sim06GlobeAndTorch,
  'CH12-S10': Sim10FoucaultPendulum,
  'CH12-S11': Sim11BigDipper,
  'CH12-S16': Sim16RotationVsRevolution,
  'CH12-S21': Sim21AxialTilt,
  'CH12-S22': Sim22SunlightSpread,
  'CH12-S24': Sim24DayLength,
  'CH12-S26': Sim26SolsticeEquinox,
  'CH12-S29': Sim29DistanceMisconception,
  'CH12-S33': Sim33ApparentSizeSunMoon,
  'CH12-S35': Sim35SolarEclipseAlign,
  'CH12-S36': Sim36TotalPartialSolar,
  'CH12-S40': Sim40LunarEclipseAlign,
};

const PRESET_SLIDER_SYNC = {

  'CH12-S10': { h0: { hours: 0 }, h6: { hours: 6 }, h12: { hours: 12 } },

  'CH12-S11': { h0: { step: 0 }, h2: { step: 2 }, h4: { step: 4 }, h6: { step: 6 } },

  'CH12-S22': { direct: { angle: 90 }, slanted: { angle: 45 }, grazing: { angle: 25 } },

  'CH12-S35': { aligned: { moonY: 0 }, tilted: { moonY: -38 } },

  'CH12-S40': { aligned: { moonY: 0 }, above: { moonY: -42 } },
};

export default function Chapter12Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH12_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH12_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH12_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH12_SIMS.length) % CH12_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH12_SIMS[clamped]));
    onSimChange?.(CH12_SIMS[clamped].id);
  }

  function handlePresetChange(presetId) {
    const synced = PRESET_SLIDER_SYNC[activeSim.id]?.[presetId];
    setSimState((prev) => ({
      preset: presetId,
      values: synced ? { ...prev.values, ...synced } : prev.values,
    }));
  }

  function handleSliderChange(key, value) {
    setSimState((prev) => ({
      ...prev,
      values: { ...prev.values, [key]: value },
    }));
  }

  function handleReset() {
    setSimState(getInitialSimState(activeSim));
    setResetToken((t) => t + 1);
  }

  const SimVisual = SIM_COMPONENTS[activeSim.id];

  return (
    <Class7ScienceLab
      embedded={embedded}
      chapterNum={12}
      chapterTitle="Earth, Moon, and the Sun"
      bookPath="/class7/science/book/ch12"
      sims={CH12_SIMS}
      simIndex={simIndex}
      activeSim={activeSim}
      preset={simState.preset}
      values={simState.values}
      onSelectSim={selectSim}
      onPreset={handlePresetChange}
      onSlider={handleSliderChange}
      onReset={handleReset}
    >
      {SimVisual && (
        <SimVisual
          key={`${activeSim.id}:${resetToken}`}
          preset={simState.preset}
          values={simState.values}
        />
      )}
    </Class7ScienceLab>
  );
}
