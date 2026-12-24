/** Which rendered image heads each industry and service page, and why it fits. */
export interface PageImage {
  image: string;
  alt: string;
}
const damper: PageImage = { image: 'parts/dampers-airflow', alt: 'Galvanised damper with airfoil blades and an electric actuator' };
const actuator: PageImage = { image: 'parts/damper-actuators', alt: 'Electric actuator fitted to the side of a galvanised damper' };
const filters: PageImage = { image: 'parts/filters-air-quality', alt: 'Bank of four pleated panel filters in a steel frame' };
const coil: PageImage = { image: 'parts/coils-heat-exchangers', alt: 'Finned coil with copper headers and a drain tray' };
const fan: PageImage = { image: 'parts/fans-motors', alt: 'Centrifugal fan with a foot-mounted electric motor on a steel base' };
const compressor: PageImage = { image: 'parts/compressors', alt: 'Semi-hermetic refrigeration compressor with copper suction and discharge lines' };
const controls: PageImage = { image: 'parts/controls-instrumentation', alt: 'Open HVAC control panel with a controller, circuit breakers and contactors' };
const line: PageImage = { image: 'parts/refrigeration-components', alt: 'Refrigerant line with filter drier, sight glass, solenoid valve and expansion valve' };
const heater: PageImage = { image: 'parts/heaters-electrical', alt: 'Electric duct heater with tubular elements and a bolted terminal box' };
const exbox: PageImage = { image: 'scenes/exbox', alt: 'Bolted flameproof terminal box with a rating plate and a warning label' };
const unit: PageImage = { image: 'scenes/unit', alt: 'Packaged HVAC unit of the type used for switchrooms and control rooms' };

export const pageImages: Record<string, PageImage> = {
  // Industries
  'offshore-platforms': damper,
  'fpso-marine': fan,
  'lng-gas-processing': unit,
  'refining-petrochemical': actuator,
  'mining-minerals': filters,
  'power-utilities': controls,
  'hydrogen-renewables': exbox,
  'chemical-pharmaceutical': heater,
  'defence-dangerous-goods': exbox,
  'telecommunications-data-centres': compressor,
  'water-wastewater': coil,
  'commercial-industrial': line,
  // Services
  'global-sourcing': fan,
  'obsolete-parts': compressor,
  'hazardous-area-supply': exbox,
  'testing-and-certification': heater,
  'shutdown-support': filters,
  'spares-programmes': controls,
  'logistics-export': unit,
};
