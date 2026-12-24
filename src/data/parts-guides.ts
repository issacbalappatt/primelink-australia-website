export const guides = {
  'mining-minerals': {
    title: 'Mining HVAC spares for switchrooms and E-houses',
    description: 'Request filters, fan motors and condenser coils for Australian mine switchrooms and E-houses. Compare what to include for each part before a shutdown.',
    heading: 'Mine switchroom cooling spares',
    context: 'Mine switchroom',
    tip: 'If the switchroom has two cooling units, list each unit tag and model separately. Give the quantity per unit and the total needed on site.',
    lines: [
      { part: 'Pressurisation filter', category: 'filters-air-quality', details: 'Include the filter label, frame width, height and depth in millimetres, and the number fitted per bank.' },
      { part: 'Fan motor', category: 'fans-motors', details: 'Send the motor nameplate and fan model. Specify whether you need the motor alone or the complete fan assembly.' },
      { part: 'Condenser coil', category: 'coils-heat-exchangers', details: 'Attach the unit model and a drawing or photos showing the coil dimensions, connection side and mounting points.' },
    ],
  },
  'lng-gas-processing': {
    title: 'LNG plant and analyser shelter HVAC spares',
    description: 'Request analyser shelter HVAC spares for Australian LNG and gas plants. Prepare compressor, controller and intake filter details for a planned outage.',
    heading: 'Analyser shelter HVAC spares',
    context: 'Analyser shelter',
    tip: 'Include the shelter tag and the cooling unit model. For a hazardous area, attach the original marking and list the certificates your site requires.',
    lines: [
      { part: 'Compressor', category: 'compressors', details: 'Attach the compressor and packaged unit nameplates. Include the refrigerant designation and full model suffix.' },
      { part: 'HVAC controller', category: 'controls-instrumentation', details: 'Include the controller order code and revision. Specify whether you need the display, control board or a complete module.' },
      { part: 'Intake filter', category: 'filters-air-quality', details: 'Identify the air intake or pressurisation unit. Include the filter grade, frame dimensions and quantity for each stage.' },
    ],
  },
  'offshore-platforms': {
    title: 'Offshore oil and gas HVAC spare parts',
    description: 'Request fan motors, damper actuators and complete dampers for Australian offshore oil and gas platforms. Include equipment tags and supply base dates.',
    heading: 'Which part of the ventilation system do you need?',
    context: 'Offshore platform',
    tip: 'A damper and its actuator can have different order codes. If the work order lists only the damper tag, check the drawing or parts list before choosing the scope.',
    lines: [
      { part: 'Fan motor', category: 'fans-motors', details: 'Include the motor nameplate, fan model and mounting details. If you also need the impeller or housing, list those items separately.' },
      { part: 'Damper actuator', category: 'dampers-airflow', details: 'Send the actuator code and damper tag. Include the electrical or pneumatic supply, control signal and specified fail position.' },
      { part: 'Complete damper', category: 'dampers-airflow', details: 'Attach the assembly drawing with duct opening, flange dimensions and actuator side marked. State which actuator, switches and accessories to include.' },
    ],
  },
};
