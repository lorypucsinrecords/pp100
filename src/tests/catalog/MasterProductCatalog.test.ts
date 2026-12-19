import { describe, expect, it } from 'vitest';
import {
  auditMasterProductCatalogIntegrity,
  getCatalogItemById,
  getCatalogPackageById,
  getCommercialPackagesForItem,
  getMasterProductCatalogSnapshot,
  getPackageResolvedItems,
  listCatalogItemsByDomain,
  listCatalogItemsByFamily,
  listCatalogItemsCompatibleWithModel,
} from '../../catalog';

describe('C.A.S.E. Master Product & Content Catalog', () => {
  it('pasa la auditoría de integridad sin errores y cubre todos los registros reales', () => {
    const report = auditMasterProductCatalogIntegrity();
    expect(report.ok).toBe(true);
    expect(report.issues.filter((i) => i.severity === 'error')).toHaveLength(0);
    expect(report.checkedAtCounts.stage4Roms).toBe(8);
    expect(report.checkedAtCounts.machinesWithExpansions).toBe(9);
    expect(report.checkedAtCounts.mixers).toBe(2);
    expect(report.checkedAtCounts.stage5Preamps).toBe(8);
    expect(report.checkedAtCounts.stage5Equalizers).toBe(8);
    expect(report.checkedAtCounts.universalFxActive).toBe(57);
    expect(report.checkedAtCounts.universalFxLegacy).toBe(16);
    expect(report.checkedAtCounts.gelosoEntries).toBe(2);
    expect(report.checkedAtCounts.tapeDspProfiles).toBe(11);
    expect(report.checkedAtCounts.compactCassetteProfiles).toBe(20);
    expect(report.checkedAtCounts.universalModules).toBe(5);
  });

  it('separa arquitectura técnica de organización comercial y preserva inmutabilidad', () => {
    const snapshot = getMasterProductCatalogSnapshot();
    expect(snapshot.readOnly).toBe(true);
    expect(snapshot.preservesExistingBehavior).toBe(true);
    expect(Object.isFrozen(snapshot.families)).toBe(true);
    expect(Object.isFrozen(snapshot.items)).toBe(true);
    expect(Object.isFrozen(snapshot.packages)).toBe(true);

    // Ningún cabezal es intercambiable en Etapa 5
    const heads = listCatalogItemsByDomain('head-assembly');
    expect(heads.length).toBe(9);
    for (const h of heads) {
      expect(h.isInterchangeableStage5).toBe(false);
    }

    // ARIA R504 no pertenece al catálogo cerrado de 8 ROMs de Etapa 4
    const r504 = getCatalogItemById('model:aria-r504')!;
    expect(r504.isStage4RomMember).toBe(false);
    expect(r504.domain).toBe('expansion-recorder');

    // Geloso Etapa 7 permanece en case-full y separado de las ROMs individuales
    const gelosoAmp = getCatalogItemById('fx:geloso-g257-tube-amp')!;
    const gelosoTape = getCatalogItemById('fx:geloso-g257-tape')!;
    expect(gelosoAmp.commercialDistribution).toBe('case-full');
    expect(gelosoTape.commercialDistribution).toBe('case-full');
    const gelosoPkgs = getCommercialPackagesForItem('fx:geloso-g257-tube-amp').map((p) => p.packageId);
    expect(gelosoPkgs).toContain('pkg:geloso-extra-fx');
    expect(gelosoPkgs).not.toContain('pkg:standalone-tascam-244');
  });

  it('diferencia referencia histórica de decisión deliberada de diseño C.A.S.E.', () => {
    const cutec = getCatalogItemById('model:cutec-mr402')!;
    expect(cutec.emulationRecord.hasHistoricalHardwareReference).toBe(true);
    expect(cutec.emulationRecord.historicalReference.length).toBeGreaterThan(0);
    expect(cutec.emulationRecord.caseDesignDecision.length).toBeGreaterThan(0);
    expect(cutec.emulationRecord.preservesDeliberateAdaptation).toBe(true);

    const reelTape = getCatalogItemById('fx:case-reel-tape')!;
    expect(reelTape.emulationRecord.caseDesignDecision).toContain('A80 RC');
  });

  it('resuelve paquetes comerciales, placeholders futuros y compatibilidad por modelo', () => {
    const fullItems = getPackageResolvedItems('pkg:case-full-full');
    expect(fullItems.every((i) => i.availableNow)).toBe(true);

    const extraFxItems = getPackageResolvedItems('pkg:extra-fx');
    expect(extraFxItems).toHaveLength(55);
    expect(extraFxItems.every((i) => i.availableNow)).toBe(true);

    const gelosoExtraFxItems = getPackageResolvedItems('pkg:geloso-extra-fx');
    expect(gelosoExtraFxItems).toHaveLength(2);
    expect(gelosoExtraFxItems.every((i) => i.availableNow)).toBe(true);

    const futureGeloso = getCatalogPackageById('pkg:geloso-standalone-family')!;
    expect(futureGeloso.status).toBe('draft-future');
    const futureTapeDelays = listCatalogItemsByFamily('tape-delays-echoes');
    expect(futureTapeDelays.some((i) => i.implementationStatus === 'planned-slot')).toBe(true);
    expect(futureTapeDelays.some((i) => i.catalogId === 'native-fx:yamaha-mm30-bbd-echo')).toBe(true);

    const compat244 = listCatalogItemsCompatibleWithModel('tascam-244');
    expect(compat244.some((i) => i.catalogId === 'fx:proco-rat')).toBe(true);
    expect(compat244.some((i) => i.catalogId === 'native-fx:clarion-xa5500-echo')).toBe(false);

    // Todos los modelos, mixers, accesorios y FX nativos llevan año entre paréntesis
    for (const domain of [
      'portastudio-rom',
      'expansion-recorder',
      'modular-mixer',
      'hardware-accessory',
      'native-effect',
    ] as const) {
      for (const item of listCatalogItemsByDomain(domain)) {
        expect(item.displayName).toMatch(/\(\d{4}\)/);
      }
    }
    expect(getCatalogPackageById('pkg:standalone-teac-144')?.name).toBe('TEAC 144 (1979) (Standalone)');
    expect(getCatalogPackageById('pkg:standalone-tascam-244')?.name).toBe('TASCAM 244 (1982) (Standalone)');
    expect(getCatalogPackageById('pkg:standalone-tascam-246')?.name).toBe('TASCAM 246 (1985) (Standalone)');
    expect(getCatalogPackageById('pkg:standalone-fostex-250')?.name).toBe('FOSTEX 250 (1981) (Standalone)');
    expect(getCatalogPackageById('pkg:standalone-yamaha-mt44')?.name).toBe('YAMAHA MT44 (1983) (Standalone)');
  });
});
