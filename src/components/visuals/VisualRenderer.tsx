import React from 'react';
import {
  AtomElectricFieldVisual,
  BohrShellsVisual,
  OrbitalShapesAufbauVisual,
  ElectronConfigBuilderVisual,
  AtomicIonicRadiusVisual,
  IonisationEnergyChartsVisual,
} from './Unit1Visuals';
import {
  MoleTriangleFlowVisual,
  LimitingReagentVisual,
  TitrationSetupVisual,
} from './Unit2Visuals';
import {
  DotCrossAndMetallicVisual,
  VseprShapesVisual,
  HybridizationSigmaPiVisual,
  BondLengthEnergyVisual,
  PolarityDipoleVisual,
  IntermolecularBoilingVisual,
  HydrogenBondWaterVisual,
  CrystalStructuresVisual,
} from './Unit3Visuals';
import {
  OxidationRulesCheatVisual,
  RedoxTransferAndBalanceVisual,
  EquilibriumRateChartsVisual,
  LeChatelierSimulatorVisual,
  HaberContactVisual,
  PhScaleBronstedVisual,
  TitrationPhCurvesVisual,
} from './Unit45Visuals';

export const VisualRenderer: React.FC<{ visualId: string }> = ({ visualId }) => {
  switch (visualId) {
    case 'atom-electric-field':
      return <AtomElectricFieldVisual />;
    case 'bohr-shells-k-q':
      return <BohrShellsVisual />;
    case 'orbital-shapes-aufbau':
      return <OrbitalShapesAufbauVisual />;
    case 'electron-config-builder':
      return <ElectronConfigBuilderVisual />;
    case 'atomic-ionic-radius-chart':
      return <AtomicIonicRadiusVisual />;
    case 'ionisation-energy-charts':
      return <IonisationEnergyChartsVisual mode="both" />;
    case 'period2-ie-chart':
      return <IonisationEnergyChartsVisual mode="p2" />;
    case 'period3-ie-chart':
      return <IonisationEnergyChartsVisual mode="p3" />;
    case 'mole-triangle-flowchart':
      return <MoleTriangleFlowVisual />;
    case 'limiting-reagent-diagram':
      return <LimitingReagentVisual />;
    case 'titration-setup-diagram':
      return <TitrationSetupVisual />;
    case 'bonding-dot-cross-diagrams':
      return <DotCrossAndMetallicVisual mode="all" />;
    case 'metallic-sea-diagram':
      return <DotCrossAndMetallicVisual mode="metallic" />;
    case 'vsepr-molecular-shapes':
      return <VseprShapesVisual />;
    case 'hybridization-sigma-pi':
      return <HybridizationSigmaPiVisual />;
    case 'bond-length-energy-chart':
      return <BondLengthEnergyVisual />;
    case 'polarity-dipole-cancellation':
      return <PolarityDipoleVisual />;
    case 'intermolecular-forces-diagrams':
    case 'noble-gases-boiling-chart':
      return <IntermolecularBoilingVisual />;
    case 'hydrogen-bond-water-curves':
      return <HydrogenBondWaterVisual />;
    case 'crystal-structures-comparison':
      return <CrystalStructuresVisual />;
    case 'oxidation-rules-cheat':
      return <OxidationRulesCheatVisual />;
    case 'redox-electron-transfer':
    case 'redox-balancing-flowchart':
      return <RedoxTransferAndBalanceVisual />;
    case 'equilibrium-rate-concentration-charts':
      return <EquilibriumRateChartsVisual />;
    case 'le-chatelier-simulator':
      return <LeChatelierSimulatorVisual />;
    case 'haber-contact-industrial':
      return <HaberContactVisual mode="both" />;
    case 'haber-yield-temp-chart':
      return <HaberContactVisual mode="barOnly" />;
    case 'ph-scale-bronsted':
      return <PhScaleBronstedVisual />;
    case 'titration-ph-curves':
      return <TitrationPhCurvesVisual />;
    default:
      return null;
  }
};
