import { useState } from 'react';
import { CH11_SIMS, getInitialSimState } from './ch11Configs';
import Class7ScienceLab from '../shared/Class7ScienceLab';
import {
  Sim03LuminousNonLuminous,
} from './sims/LightSourcesSims';
import {
  Sim07ThreeMatchboxes,
  Sim10MaterialsTest,
  Sim11ShadowFormation,
} from './sims/PropagationMaterialsSims';
import {
  Sim13ShadowSize,
  Sim15RotateObject,
  Sim18TwoTorches,
  Sim19ShadowSharpness,
} from './sims/ShadowGeometrySims';
import {
  Sim24ThinBeamReflection,
} from './sims/NaturalShadowsReflectionSims';
import {
  Sim27ObjectImageDist,
  Sim29MirrorWriting,
} from './sims/PlaneMirrorSims';
import {
  Sim31CandlePinhole,
  Sim33PinholeSize,
  Sim35BuildPeriscope,
  Sim39TwoMirrorAngles,
} from './sims/OpticalInstrumentsSims';

const SIM_COMPONENTS = {
  'CH11-S03': Sim03LuminousNonLuminous,
  'CH11-S07': Sim07ThreeMatchboxes,
  'CH11-S10': Sim10MaterialsTest,
  'CH11-S11': Sim11ShadowFormation,
  'CH11-S13': Sim13ShadowSize,
  'CH11-S15': Sim15RotateObject,
  'CH11-S18': Sim18TwoTorches,
  'CH11-S19': Sim19ShadowSharpness,
  'CH11-S24': Sim24ThinBeamReflection,
  'CH11-S27': Sim27ObjectImageDist,
  'CH11-S29': Sim29MirrorWriting,
  'CH11-S31': Sim31CandlePinhole,
  'CH11-S33': Sim33PinholeSize,
  'CH11-S35': Sim35BuildPeriscope,
  'CH11-S39': Sim39TwoMirrorAngles,
};

const PRESET_SLIDER_SYNC = {

  'CH11-S07': { aligned: { offset: 0 }, up: { offset: -36 }, down: { offset: 36 } },

  'CH11-S13': { nearTorch: { objX: 185 }, middle: { objX: 285 }, nearScreen: { objX: 405 } },

  'CH11-S15': { upright: { angle: 0 }, tilted: { angle: 45 }, end: { angle: 90 } },

  'CH11-S19': { point: { sourceSize: 6, objX: 280 }, extended: { sourceSize: 38, objX: 280 }, close: { sourceSize: 36, objX: 420 } },

  'CH11-S27': { near: { cm: 4 }, mid: { cm: 8 }, far: { cm: 12 } },

  'CH11-S33': { close: { screenDist: 75 }, mid: { screenDist: 120 }, far: { screenDist: 175 } },

  'CH11-S39': { a90: { angle: 90 }, a60: { angle: 60 }, a45: { angle: 45 }, parallel: { angle: 30 } },
};

export default function Chapter11Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH11_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH11_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH11_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH11_SIMS.length) % CH11_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH11_SIMS[clamped]));
    onSimChange?.(CH11_SIMS[clamped].id);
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
      chapterNum={11}
      chapterTitle="Light: Shadows and Reflections"
      bookPath="/class7/science/book/ch11"
      sims={CH11_SIMS}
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
