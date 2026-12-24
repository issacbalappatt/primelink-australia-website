/** Which rendered image heads each industry and service page, and why it fits. */
export interface PageImage {
  image: string;
  alt: string;
}
const compressor: PageImage = { image: 'parts/compressors', alt: 'Semi-hermetic refrigeration compressor with copper suction and discharge lines' };
const heater: PageImage = { image: 'parts/heaters-electrical', alt: 'Electric duct heater with tubular elements and a bolted terminal box' };
const exbox: PageImage = { image: 'scenes/exbox', alt: 'Bolted flameproof terminal box with a rating plate and a warning label' };
const unit: PageImage = { image: 'scenes/unit', alt: 'Packaged HVAC unit of the type used for switchrooms and control rooms' };
const conveyor: PageImage = { image: 'parts/conveyor-parts', alt: 'Conveyor idler frames with trough rollers under a cut piece of belt' };
const wear: PageImage = { image: 'parts/crusher-screen-earthmoving-parts', alt: 'Bucket tooth on its adapter, a track roller and a polyurethane screen panel' };
const bearing: PageImage = { image: 'parts/bearings-drives', alt: 'Spherical roller bearing in front of a split housing with a shaft' };
const hydraulic: PageImage = { image: 'parts/hydraulics-pneumatics', alt: 'Hydraulic cylinder with a chrome rod and two hoses' };
const pump: PageImage = { image: 'parts/pumps', alt: 'Horizontal pump with a mechanical seal, a coupling guard and a motor on a steel base' };
const valve: PageImage = { image: 'parts/valves-flanges-gaskets', alt: 'Gate valve with a handwheel, next to a flange, a gasket and stud bolts' };
const junction: PageImage = { image: 'parts/electrical-ex-equipment', alt: 'Stainless steel Ex junction box with cable glands on a channel stand' };
const transmitter: PageImage = { image: 'parts/process-instruments', alt: 'Pressure transmitter with a display on a valve manifold' };
const rack: PageImage = { image: 'parts/data-centre-equipment', alt: 'Server rack with its mesh door open, with switches, a UPS and a power strip' };

export const pageImages: Record<string, PageImage> = {
  // Industries
  'offshore-platforms': valve,
  'fpso-marine': hydraulic,
  'lng-gas-processing': unit,
  'refining-petrochemical': transmitter,
  'mining-minerals': conveyor,
  'power-utilities': junction,
  'hydrogen-renewables': exbox,
  'chemical-pharmaceutical': heater,
  'defence-dangerous-goods': exbox,
  'data-centres': rack,
  'water-wastewater': pump,
  'commercial-industrial': bearing,
  // Services
  'global-sourcing': hydraulic,
  'obsolete-parts': compressor,
  'hazardous-area-supply': exbox,
  'testing-and-certification': heater,
  'shutdown-support': wear,
  'spares-programmes': bearing,
  'logistics-export': unit,
};
