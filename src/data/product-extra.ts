/**
 * Extra content for the product pages.
 * `look` matches the numbered points on the rendered image (src/data/product-points.json).
 */
export interface ProductExtra {
  look: { name: string; text: string }[];
  faq: { q: string; a: string }[];
}

export const extra: Record<string, ProductExtra> = {
  compressors: {
    look: [
      { name: 'Nameplate', text: 'Model with every suffix, serial number, refrigerant and voltage.' },
      { name: 'Terminal box', text: 'Supply voltage and the code on the motor protection module.' },
      { name: 'Suction valve', text: 'Pipe size and connection type: brazed, flanged or threaded.' },
      { name: 'Oil sight glass', text: 'The oil type is on the nameplate or a sticker next to it.' },
    ],
    faq: [
      { q: 'Do you need the compressor model or the unit model?', a: 'Send both. One packaged unit can be built with several compressors, and the unit model alone does not show which one you have.' },
      { q: 'Can I replace only the valve plate or the motor protection module?', a: 'Often, yes. Send the compressor model and serial number and tell us which part failed. We quote the service part and, if you want, a complete compressor next to it.' },
      { q: 'The refrigerant is being phased down. What should I ask for?', a: 'Ask for the same compressor and for the maker’s approved refrigerants on that model. A change of refrigerant also affects the oil, the expansion valve and the pressure settings, so your engineer must review it.' },
    ],
  },
  'coils-heat-exchangers': {
    look: [
      { name: 'Finned area', text: 'Fin height and fin length in millimetres, without the casing.' },
      { name: 'Tube side', text: 'Number of rows, and the number of tubes in one row.' },
      { name: 'Connections', text: 'Pipe size, and left or right hand when you look with the air.' },
      { name: 'Casing', text: 'Overall size and the position of the fixing holes.' },
    ],
    faq: [
      { q: 'Can you quote a coil without a drawing?', a: 'Yes, if you send the fin height, fin length, number of rows, fin spacing, tube size, connection size and connection side. Photos of both ends help to confirm the circuit.' },
      { q: 'Which coating should I ask for near the coast?', a: 'Ask for the coating in your site specification first. If there is none, tell us the distance to the sea and whether the coil is washed. Epoxy and polyurethane coatings are common for salt air.' },
      { q: 'How do I measure fin spacing?', a: 'Count the fins along 100 mm. We convert it to fins per inch, which is how many makers state it.' },
    ],
  },
  'fans-motors': {
    look: [
      { name: 'Motor nameplate', text: 'Frame size, output, speed, voltage, mounting and Ex marking.' },
      { name: 'Impeller', text: 'Diameter, number of blades and the direction of rotation.' },
      { name: 'Inlet plate', text: 'Overall size and fixing holes, if you need the complete fan.' },
      { name: 'Motor feet', text: 'Height from the feet to the shaft centre. A 132 frame is 132 mm.' },
    ],
    faq: [
      { q: 'Does a new motor need the same frame size?', a: 'Yes, if you want it to fit the same base and coupling. The frame size, for example 132M, sets the shaft height and the foot holes. The mounting code, for example IM B3 or IM B5, must match too.' },
      { q: 'Can I use a standard motor in a hazardous area for a short time?', a: 'No. The motor must have a certificate that suits the zone, gas group and temperature class. Tell us the area details and we look for a motor that matches.' },
      { q: 'Will an Ex motor work with a variable speed drive?', a: 'Only if its certificate allows it. Tell us that a drive is fitted, and give the speed range, so that we can check the certificate conditions.' },
    ],
  },
  'controls-instrumentation': {
    look: [
      { name: 'Controller and modules', text: 'Order code, hardware revision and software version from the label.' },
      { name: 'Contactors', text: 'Type code, coil voltage and the overload setting range.' },
      { name: 'Circuit breakers', text: 'Number of poles, current rating and trip curve.' },
      { name: 'Cable entries', text: 'Gland size and cable outside diameter.' },
    ],
    faq: [
      { q: 'Does a replacement controller come with the site program?', a: 'Usually not. Keep a copy of the program and the settings before you remove the old controller. Tell us the software version so that the new hardware can run it.' },
      { q: 'My controller is discontinued. What are the options?', a: 'We look for the original part first, then for the successor from the same maker. If the successor needs a new program or new wiring, we tell you before you order.' },
      { q: 'What do you need for a sensor or transmitter?', a: 'The order code if it is readable. If not, send the type of signal, for example 4 to 20 mA or Pt100, the range, the probe length and the thread.' },
    ],
  },
  'refrigeration-components': {
    look: [
      { name: 'Filter drier', text: 'Connection size, and whether the core can be replaced.' },
      { name: 'Sight glass', text: 'Connection size. A yellow indicator means moisture in the system.' },
      { name: 'Solenoid coil', text: 'Voltage and frequency. The coil and the valve body have separate codes.' },
      { name: 'TX valve', text: 'Refrigerant, orifice size, connections and equaliser type.' },
      { name: 'Distributor', text: 'Number and size of the outlet tubes, if the coil is changed as well.' },
    ],
    faq: [
      { q: 'Can I buy the solenoid coil without the valve body?', a: 'Yes. Send the code printed on the coil, with the voltage and frequency. If the valve body is worn as well, send that code too, because it is a different number.' },
      { q: 'How do I choose a filter drier?', a: 'Match the connection size, the refrigerant and the liquid line capacity. After a compressor burnout, ask for a burnout drier in the suction line as well.' },
      { q: 'Who can fit these parts in Australia?', a: 'Work on the refrigerant circuit needs a person with an Australian refrigerant handling licence, known as the ARCtick licence.' },
    ],
  },
  'dampers-airflow': {
    look: [
      { name: 'Actuator label', text: 'Order code, torque, supply voltage and fail position.' },
      { name: 'Frame', text: 'Clear opening, width by height, then the flange size and hole pattern.' },
      { name: 'Blades', text: 'Parallel or opposed, and the seal material on the blade edge.' },
      { name: 'Linkage', text: 'Which side the actuator sits on when you look with the air.' },
    ],
    faq: [
      { q: 'Can I replace only the actuator?', a: 'On most control and shut-off dampers, yes. On a fire damper, the actuator is part of the tested assembly, so use the type that the damper maker lists.' },
      { q: 'What does fail position mean?', a: 'It is where the damper goes when power or air supply is lost. A spring-return actuator drives the damper to that position. Copy it from the site specification.' },
      { q: 'What do you need for a fire or gas-tight damper?', a: 'The damper tag, the required rating or leakage class, the opening size, the actuator details and the test documents that your site asks for.' },
    ],
  },
  'filters-air-quality': {
    look: [
      { name: 'Label', text: 'Filter grade and nominal size. Send a photo if the text is worn.' },
      { name: 'Media', text: 'Panel, pleated, bag or HEPA, and the depth in millimetres.' },
      { name: 'Holding frame', text: 'Actual opening and the type of clip.' },
    ],
    faq: [
      { q: 'What is the difference between nominal and actual size?', a: 'A filter sold as 500 by 500 mm is often 495 by 495 mm, so that it slides into the frame. Send the actual size that you measure on the old filter.' },
      { q: 'What replaced the old G4 and F7 grades?', a: 'ISO 16890 replaced EN 779. It rates filters by particle size, for example ePM10 or ePM1, with a percentage. There is no exact conversion, so tell us the old grade and the maker and we find the match.' },
      { q: 'How many filters should I order for a shutdown?', a: 'Count the filters in each bank, multiply by the number of banks and by the number of changes until the next delivery. List each stage on its own line.' },
    ],
  },
  'heaters-electrical': {
    look: [
      { name: 'Heater nameplate', text: 'Output, voltage, number of stages and Ex marking.' },
      { name: 'Elements', text: 'Length, diameter and the number of elements in the bank.' },
      { name: 'Cover bolts', text: 'Type and property class. A flameproof cover needs every bolt, in the right grade.' },
      { name: 'Cable entries', text: 'Thread size and the marking on the glands.' },
    ],
    faq: [
      { q: 'Can I change one element in an Ex heater?', a: 'Only with the maker’s part and in the way the certificate allows. Many sites replace the complete heater, because the certificate covers the assembly.' },
      { q: 'What is the difference between the two thermal cut-outs?', a: 'The first resets by itself when the heater cools. The second is a safety limit and has to be reset by hand, after someone finds the cause.' },
      { q: 'What do you need for a duct heater quote?', a: 'Duct width and height, output in kW, voltage and phases, airflow, number of stages and the hazardous-area details if there are any.' },
    ],
  },
};
