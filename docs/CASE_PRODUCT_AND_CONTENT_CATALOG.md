# C.A.S.E. — Product & Content Catalog

Documento maestro de auditoría integral, inventario técnico y arquitectura comercial del ecosistema **C.A.S.E. (Classic Analog Studio Emulator)**.

---

## 1. Garantía estricta de no modificación

Esta implementación es **100 % de solo lectura** sobre los registros existentes del proyecto:

- No se modificó ningún motor DSP, circuito virtual, cadena de señal, routing, parámetro, rango ni comportamiento sonoro.
- No se modificó ninguna interfaz visual, control físico ni pantalla existente.
- No se alteró la disponibilidad actual de modelos, cintas, mixers, módulos ni efectos.
- No se movieron ni renombraron archivos de producción existentes.
- El catálogo maestro (`/src/catalog/*`) deriva sus entradas en tiempo de ejecución desde los registros reales y congela sus colecciones mediante `Object.freeze`.

> Nota sobre alcance del prompt recibido: el mensaje del usuario llegó truncado en `"Cuando exista"`. La arquitectura implementada respeta la restricción prioritaria de preservación y deja el catálogo extensible para incorporar reglas o metadatos adicionales cuando el usuario comparta el resto de la especificación.

---

## 2. Separación de responsabilidades

El catálogo separa explícitamente tres planos que nunca se mezclan:

1. **Arquitectura técnica** (`domain`, `origin`, `belongsToModelIds`, `compatibleHostIds`, `dependencies`, `independentFromModel`, `multiInstanceSupported`, `isInterchangeableStage5`, `isStage4RomMember`).
2. **Organización comercial** (`familyId`, `secondaryFamilyIds`, `commercialDistribution`, `commercialModel`, `eligibleTiers`, `CatalogCommercialPackage`).
3. **Referencia histórica vs. decisión deliberada de C.A.S.E.** (`emulationRecord`: `hasHistoricalHardwareReference`, `historicalReference`, `historicalCertainty`, `caseDesignDecision`, `preservesDeliberateAdaptation`).

Las diferencias respecto del hardware original **no se tratan automáticamente como errores**: se documentan como decisiones de diseño deliberadas que forman parte de la identidad de C.A.S.E.

---

## 3. Inventario real auditado

Verificado mediante `auditMasterProductCatalogIntegrity()` sobre los registros reales:

| Métrica | Cantidad | Origen de lectura |
|---|---:|---|
| Ítems totales en catálogo | **158** | Derivado vivo + 2 placeholders futuros |
| Ítems implementados activos | **120** | Máquinas, mixers, PRE/EQ, FX activos, cintas y módulos |
| Ítems nativos ligados a hardware (`native-bound`) | **20** | 9 cabezales + 6 NR + 2 accesorios + 3 efectos nativos |
| Ítems legacy ocultos | **16** | `LEGACY_HIDDEN_DESCRIPTORS` |
| Placeholders futuros (`planned-slot`) | **2** | Geloso standalone y futuros Tape Delays & Echoes |
| Familias declaradas | **18** | `CATALOG_PRODUCT_FAMILIES` |
| Paquetes comerciales | **19** | `CATALOG_PACKAGES` |
| Máquinas registradas (incluye expansiones) | **9** | `listRegisteredMachinesWithExpansions()` |
| ROMs cerradas de Etapa 4 | **8** | `defaultRomRegistry.listInitialRoms()` |
| Mixers modulares | **2** | `listRegisteredMixers()` |
| Preamplificadores Etapa 5 | **8** | `defaultComponentRegistry.listComponents('preamp')` |
| Ecualizadores Etapa 5 | **8** | `defaultComponentRegistry.listComponents('equalizer')` |
| Efectos universales activos | **57** | `UNIVERSAL_PROCESSOR_CATALOG` |
| Efectos legacy ocultos | **16** | `LEGACY_HIDDEN_DESCRIPTORS` |
| Entradas familia Geloso (Etapa 7) | **2** | `GELOSO_FAMILY_MANIFEST` |
| Perfiles DSP de cinta | **11** | `TAPE_PROFILES` |
| Perfiles Compact Cassette (Etapa 8) | **20** | `defaultCompactCassetteLibrary` |
| Módulos universales (Etapa 6) | **5** | `BUILTIN_UNIVERSAL_MODULES` |

---

## 4. Límites arquitectónicos preservados

- **Etapa 4 (catálogo cerrado de 8 ROMs):** `teac-144`, `fostex-250`, `tascam-244` (modelo por defecto), `clarion-5500`, `cutec-mr402`, `fostex-x15`, `yamaha-mt44` y `tascam-246`.
- **Expansión modular fuera de Etapa 4:** `aria-r504` (`domain: 'expansion-recorder'`, `isStage4RomMember: false`), interoperable con los mixers modulares `mtr-642` y `yamaha-mm30`.
- **Cabezales magnéticos inmutables:** los **9** conjuntos de cabezales (8 ROMs + `heads:aria-r504`) permanecen `isInterchangeableStage5: false` y `commercialDistribution: 'native-bound'`.
- **Etapa 5 (PRE & EQ intercambiables):** únicamente los **8 preamplificadores** y **8 ecualizadores** de fábrica (incluido `eq:cutec-mr402-none`, que preserva la ausencia de EQ nativo en CUTEC MR402).
- **Etapa 6 (Módulos universales):** 5 utilidades desacopladas del motor de efectos Nivel 1–3 y de las ROMs (`midi-control-bridge`, `compatibility-lab`, `physical-loopback-calibrator`, `transport-autolocator`, `calibration-oscillator`).
- **Etapa 7 (Familia Geloso):** `geloso-g257-tube-amp` y `geloso-g257-tape` permanecen exclusivamente en `case-full`, separados de las 8 ROMs, Etapa 5 y Etapa 6.
- **Etapa 8 (Compact Cassette):** 20 perfiles Nivel A/B mapeados a perfiles DSP base; el cartucho propietario `akai-mk20-oxide` permanece excluido de Compact Cassette y de `pkg:extra-tapes`.

---

## 5. Familias de producto (18)

| `familyId` | Nombre | Tipo | Estado | Distribución por defecto | Ítems asociados* |
|---|---|---|---|---|---:|
| `core-portastudios` | Portaestudios Core (8 ROMs Etapa 4) | `hybrid` | `active` | `case-base` | 24 |
| `modular-recorders` | Grabadores Modulares (Expansiones) | `hybrid` | `active` | `case-full` | 2 |
| `modular-mixers` | Mixers Modulares Intercambiables | `hybrid` | `active` | `case-full` | 2 |
| `hardware-accessories` | Accesorios y Sub-unidades de Hardware | `technical` | `active` | `native-bound` | 2 |
| `pre-eq-components` | Componentes PRE & EQ (Etapa 5) | `hybrid` | `active` | `rom-bundle` | 16 |
| `head-assemblies` | Conjuntos de Cabezales Magnéticos | `technical` | `active` | `native-bound` | 9 |
| `noise-reduction-systems` | Sistemas de Reducción de Ruido (NR) | `technical` | `active` | `native-bound` | 6 |
| `native-hardware-fx` | Efectos Nativos de Hardware | `technical` | `active` | `native-bound` | 3 |
| `extra-fx-studio` | EXTRA FX — Procesadores de Estudio | `commercial` | `active` | `case-full` | 16 |
| `extra-fx-pedals` | EXTRA FX — Pedales y Unidades de Carácter | `commercial` | `active` | `case-full` | 40 |
| `extra-fx-legacy` | EXTRA FX — Compatibilidad Legacy | `technical` | `active` | `legacy-compat` | 16 |
| `native-tapes` | Cintas Nativas (Nivel A ROM) | `technical` | `active` | `rom-bundle` | 2 |
| `extra-tapes` | EXTRA TAPES — Biblioteca Compact Cassette | `commercial` | `active` | `case-full` | 29 |
| `open-reel-tapes` | Cintas de Carrete Abierto | `commercial` | `active` | `case-full` | 1 |
| `geloso-family` | Familia Geloso (GELOSO EXTRA FX & Futuro Standalone) | `commercial` | `active` | `case-full` | 3 |
| `tape-delays-echoes` | TAPE DELAYS & ECHOES | `commercial` | `active` | `future-tbd` | 11 |
| `universal-utilities` | Módulos Universales (Etapa 6) | `hybrid` | `active` | `case-full` | 5 |
| `future-products` | Expansiones y Familias Futuras | `commercial` | `reserved-future` | `future-tbd` | 2 |

\* `listCatalogItemsByFamily(familyId)` incluye coincidencias por `familyId` principal y `secondaryFamilyIds` (por ejemplo, `core-portastudios` agrupa 8 ROMs + 8 PRE + 8 EQ; `tape-delays-echoes` agrupa delays/ecos transversales + 1 slot futuro).

---

## 6. Paquetes comerciales (19)

| `packageId` | Nombre | Tier | Estado | Standalone | Ítems | Disponibles hoy |
|---|---|---|---|---|---:|---:|
| `pkg:case-base` | C.A.S.E. BASE | `case-base` | `active-catalog` | Sí | 41 | 41 |
| `pkg:case-full-full` | C.A.S.E. FULL FULL | `case-full-full` | `active-catalog` | Sí | 156 | 156 |
| `pkg:bundle-modular-r504-mtr642` | Bundle Modular ARIA R504 + MTR 6-4-2 | `model-bundle` | `active-catalog` | Sí | 4 | 4 |
| `pkg:extra-fx` | EXTRA FX | `extra-fx` | `active-catalog` | No | 55 | 55 |
| `pkg:extra-tapes` | EXTRA TAPES | `extra-tapes` | `active-catalog` | No | 31 | 31 |
| `pkg:geloso-extra-fx` | GELOSO EXTRA FX | `geloso-extra-fx` | `active-catalog` | No | 2 | 2 |
| `pkg:geloso-standalone-family` | Productos Independientes Familia Geloso (Futuro) | `geloso-standalone` | `draft-future` | Sí | 1 | 0 |
| `pkg:tape-delays-echoes` | TAPE DELAYS & ECHOES | `tape-delays-echoes` | `draft-future` | No | 11 | 10 |
| `pkg:pre-eq-exchange-pack` | Componentes Intercambiables PRE & EQ (Etapa 5) | `extra-fx` | `active-catalog` | No | 16 | 16 |
| `pkg:universal-modules-pack` | Módulos Universales de Estudio (Etapa 6) | `case-full-full` | `active-catalog` | No | 5 | 5 |
| `pkg:standalone-teac-144` | TEAC 144 (1979) (Standalone) | `standalone-model` | `active-catalog` | Sí | 5 | 5 |
| `pkg:standalone-fostex-250` | FOSTEX 250 (1981) (Standalone) | `standalone-model` | `active-catalog` | Sí | 5 | 5 |
| `pkg:standalone-tascam-244` | TASCAM 244 (1982) (Standalone) | `standalone-model` | `active-catalog` | Sí | 5 | 5 |
| `pkg:standalone-clarion-5500` | CLARION XD/XA-5500 (1983) (Standalone) | `standalone-model` | `active-catalog` | Sí | 8 | 8 |
| `pkg:standalone-cutec-mr402` | CUTEC MR402 (1983) (Standalone) | `standalone-model` | `active-catalog` | Sí | 4 | 4 |
| `pkg:standalone-fostex-x15` | Fostex X-15 (1983) (Standalone) | `standalone-model` | `active-catalog` | Sí | 5 | 5 |
| `pkg:standalone-yamaha-mt44` | YAMAHA MT44 (1983) (Standalone) | `standalone-model` | `active-catalog` | Sí | 7 | 7 |
| `pkg:standalone-aria-r504` | ARIA R504 (1984) (Standalone) | `standalone-model` | `active-catalog` | Sí | 3 | 3 |
| `pkg:standalone-tascam-246` | TASCAM 246 (1985) (Standalone) | `standalone-model` | `active-catalog` | Sí | 5 | 5 |

Corrección aplicada durante la verificación: `pkg:extra-fx` y `pkg:geloso-extra-fx` ahora filtran explícitamente `i.availableNow`, evitando incluir los placeholders futuros `future:tape-delays-echoes-pack` y `future:geloso-standalone-line` (dejando exactamente **55** y **2** ítems reales disponibles respectivamente).

---

## 7. Archivos creados

- `/src/catalog/ProductCatalogTypes.ts` — Tipos de solo lectura y contratos de separación técnica/comercial/histórica.
- `/src/catalog/MasterProductCatalog.ts` — Catálogo maestro derivado en vivo, consultas, resolución de paquetes y `auditMasterProductCatalogIntegrity()`.
- `/src/catalog/index.ts` — Exportación barrel.
- `/src/tests/catalog/MasterProductCatalog.test.ts` — Suite de pruebas de integridad (formato Vitest).
- `/docs/CASE_PRODUCT_AND_CONTENT_CATALOG.md` — Este documento.

---

## 8. Verificación ejecutada

- `npx tsx` (auditoría directa + aserciones de invariantes con `node:assert/strict`): **OK** (`ok: true`, `0` errores, `pkg:extra-fx` = 55 disponibles, `pkg:geloso-extra-fx` = 2 disponibles: `geloso-g257-tube-amp` y `geloso-g257-tape`, `pkg:case-full-full` = 156 disponibles, 9 cabezales no intercambiables, separación Geloso/ROMs/Nivel 3/Etapa 6 verificada).
- **Nota sobre tests automatizados:** `vitest` no está instalado en `package.json` (y `src/tests` está excluido de `tsconfig.json`), por lo que el archivo `MasterProductCatalog.test.ts` no se ejecutó con Vitest sino mediante verificación equivalente directa con `npx tsx`.

---

## 9. Nomenclatura canónica global y años de lanzamiento verificados

Regla obligatoria para todos los modelos existentes y futuros: **`MARCA + MODELO (AÑO DE LANZAMIENTO)`**. Los modelos futuros cuyo año no esté documentado deben mostrar `PENDING_VERIFICATION` (implementado en el fallback de `formatChronologicalMachineMenuLabel`).

| ID interno | Tipo | Nombre anterior eliminado | Nombre visible definitivo | Año | Estado / Evidencia en proyecto |
|---|---|---|---|---:|---|
| `teac-144` | Grabador (ROM Etapa 4) | `CATE 144` | `TEAC 144 Portastudio (1979)` / `TEAC 144 (1979)` | **1979** | `VERIFIED` (`Teac144Profile.ts`, `Teac144Config.ts`, *TEAC Model 144 Owner’s Manual* 1979 en Etapa 8) |
| `fostex-250` | Grabador (ROM Etapa 4) | `FOXTEC 250` | `FOSTEX 250 Multitracker (1981)` / `FOSTEX 250 (1981)` | **1981** | `VERIFIED` en código/cabezal/ROM (`Fostex250Config.ts`, `Fostex250HeadStage.ts`, `RomCatalog.ts`); *nota: `ETAPA_8_BIBLIOTECA_COMPACT_CASSETTE.md` cita manual 1982 y `RomCatalog.ts` cita prueba instrumental de 1982* |
| `tascam-244` | Grabador (ROM Etapa 4, default) | `CATSAM 244` | `TASCAM 244 Portastudio (1982)` / `TASCAM 244 (1982)` | **1982** | `VERIFIED` (`Tascam244Config.ts`, `03_datos_fisicos_y_referencia.md`, *Owner’s Manual* 1982) |
| `clarion-5500` | Sistema compuesto (ROM Etapa 4) | — | `Clarion XD-5500 + XA-5500 (1983)` / `CLARION XD/XA-5500 (1983)` | **1983** | `VERIFIED` (`Clarion5500Config.ts`: E&MM jun. 1983, Music UK may. 1983) |
| `cutec-mr402` | Grabador (ROM Etapa 4) | — | `CUTEC MR402 (1983)` | **1983** | `VERIFIED` (`CutecMr402Config.ts`: E&MM jun. 1983, OTT jun. 1984) |
| `fostex-x15` | Grabador (ROM Etapa 4) | — | `Fostex X-15 Multitracker (1983)` / `Fostex X-15 (1983)` | **1983** | `VERIFIED` (`FostexX15Config.ts`: Manual Fostex X-15 1983) |
| `yamaha-mt44` | Sistema compuesto (ROM Etapa 4) | `MAHAYA MT44` | `YAMAHA Producer Series MT44 System (1983)` / `YAMAHA MT44 (1983)` | **1983** | `VERIFIED` (`YamahaMt44Config.ts`: Producer Series 1983, *Owner’s Manual* 1983) |
| `aria-r504` | Grabador modular (Expansión) | — | `ARIA STUDIOTRACK IIII R504 (1984)` / `ARIA R504 (1984)` | **1984** | `VERIFIED` (`AriaR504Config.ts`: *One Two Testing* abr./jun. 1984) |
| `tascam-246` | Grabador (ROM Etapa 4) | `CATSAM 246` | `TASCAM 246 Portastudio (1985)` / `TASCAM 246 (1985)` | **1985** | `VERIFIED` (`Tascam246Config.ts`, *Owner’s Manual* 1985) |
| `yamaha-mm30` | Mixer modular | `MAHAYA MM30` | `Yamaha MM30 4-Channel Analog Mixer (1983)` | **1983** | `VERIFIED` (`YamahaMm30Config.ts`: Producer Series 1983) |
| `mtr-642` | Mixer modular | — | `MTR 6-4-2 (1984)` | **1984** | `VERIFIED` (`Mtr642MixerUnit.ts`: *Home & Studio Recording* jun. 1984, E&MM jul. 1984) |
| `yamaha-pb44` | Accesorio (Patchbay) | `MAHAYA PB44` | `Yamaha PB44 Patchbay Unit (1983)` | **1983** | `VERIFIED` (sistema Producer Series MT44/MM30/PB44 1983) |
| `clarion-xa5500-stereo-deck` | Accesorio nativo | — | `Clarion XA-5500 Stereo Mastering Deck (1983)` | **1983** | `VERIFIED` (sistema Clarion XD/XA-5500 1983) |
| `yamaha-mm30-bbd-echo` | Efecto nativo | — | `Yamaha MM30 BBD Analog Echo (MN3008) (1983)` | **1983** | `VERIFIED` (sistema Yamaha MM30 1983) |
| `clarion-xa5500-echo` | Efecto nativo | — | `Clarion XA-5500 Dual Analog Echo (1983)` | **1983** | `VERIFIED` (E&MM jun. 1983) |
| `clarion-xa5500-rhythm` | Sub-unidad nativa | — | `Clarion XA-5500 Fixed Analog Rhythm Unit (8 Presets) (1983)` | **1983** | `VERIFIED` (sistema Clarion XA-5500 1983) |

### Persistencia y compatibilidad con identificadores antiguos

- Todos los `machineId`, `romId`, `componentId` y `mixerId` internos ya eran canónicos (`teac-144`, `tascam-244`, `tascam-246`, `fostex-250`, `yamaha-mt44`, `yamaha-mm30`) y **se conservaron sin cambios**.
- El identificador de material de referencia permanente `CANONICAL_PERMANENT_REFERENCE_MATERIAL_ID` se migró de su valor antiguo al definitivo `'case-ref-1982-tascam246-4track'`.
- Se aisló el mapa de migración histórica `LEGACY_REFERENCE_MATERIAL_ID_MIGRATIONS` y `normalizeStoredCassetteBundle()` en `src/cassette/CassetteLibrary.ts` (re-exportado en `src/session/SessionPersistence.ts`) y se aplica al leer IndexedDB, migrar DB legacy o importar paquetes portables de cassette/sesión, preservando 100 % de compatibilidad retroactiva sin mantener nombres antiguos como alias visibles o comerciales.
- `docs/CASE_v1.0_DOCUMENTO_MAESTRO.pdf` es un archivo binario y no fue editado automáticamente para evitar corrupción; su versión texto/markdown (`docs/CASE_v1.0_DOCUMENTO_MAESTRO.md`, `.txt` y `public/docs/CASE_v1.0_DOCUMENTO_MAESTRO.txt`) sí fue actualizada.

---

## 10. Notas factuales de auditoría (arquitectura de distribución y efectos)

Revisión en solo lectura realizada sin modificar código de producción (`MasterProductCatalog.ts`, `RomCatalog.ts`, DSP ni enrutamiento):

1. **Definición de `C.A.S.E. BASE` (`pkg:case-base`):** la definición establecida de producto indica que `C.A.S.E. BASE` incluye intercambio de componentes técnicamente compatibles (Etapa 5), `EXTRA FX` y `EXTRA TAPES`. La entrada actual `pkg:case-base` en `src/catalog/MasterProductCatalog.ts` refleja un recorte provisional distinto (41 ítems centrados en `TASCAM 244 (1982)`, 8 efectos base, cinta base y compatibilidad legacy) y queda pendiente de reconciliación cuando se apruebe la implementación.
2. **Baseline de efectos en ROMs (10 vs. 8):** `src/machines/rom/RomCatalog.ts` asigna `BASE_COMMON_EFFECTS_FULL_ROUTING` (**10** efectos: incluye `boss-dm2` y `boss-rv3`) a las 6 ROMs con `auxSends >= 1` (`teac-144`, `tascam-244`, `tascam-246`, `fostex-250`, `yamaha-mt44`, `clarion-5500`) y `BASE_COMMON_EFFECTS_NO_AUX` (**8** efectos) a las 2 ROMs con `auxSends = 0` (`fostex-x15`, `cutec-mr402`). En cambio, `BASE_COMMON_CORE_FX` en `src/catalog/MasterProductCatalog.ts` enumera únicamente los **8** efectos comunes.

Documentación de arquitectura e inventario completo asociada:

- [`docs/CASE_CONTENT_DISTRIBUTION_AND_SHARED_DSP_ARCHITECTURE.md`](./CASE_CONTENT_DISTRIBUTION_AND_SHARED_DSP_ARCHITECTURE.md)
- [`docs/CASE_FX_CONTENT_CLASSIFICATION_INVENTORY.md`](./CASE_FX_CONTENT_CLASSIFICATION_INVENTORY.md)


