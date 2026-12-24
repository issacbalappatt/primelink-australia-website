/**
 * Extra content for the product pages.
 * `look` matches the numbered points on the rendered image (src/data/product-points.json).
 */
export interface ProductExtra {
  look: { name: string; text: string }[];
  faq: { q: string; a: string }[];
}

export const extra: Record<string, ProductExtra> = {
  'conveyor-parts': {
    look: [
      { name: 'Roller', text: 'Diameter and face length of the shell, without the shaft.' },
      { name: 'Shaft end', text: 'Shaft diameter and the distance across the flats.' },
      { name: 'Trough angle', text: 'Angle of the side rollers. 35 degrees is common.' },
      { name: 'Frame feet', text: 'Distance between the bolt holes, and the hole size.' },
      { name: 'Belt edge', text: 'Width and thickness. The plies show at a cut edge.' },
    ],
    faq: [
      { q: 'How do I measure a conveyor roller?', a: 'Measure five things: the shell diameter, the face length, the total shaft length, the shaft diameter and the distance across the flats at the shaft end. Most rollers can be matched with these numbers.' },
      { q: 'Can you quote rollers for an underground coal mine?', a: 'Yes, but tell us that it is for underground coal. Belts and accessories there need fire-resistant, antistatic material, and the mine asks for the test reports. We quote only parts that come with those reports.' },
      { q: 'Do I need the maker of the old roller?', a: 'It helps, but the dimensions decide. Rollers from different makers fit the same frame if the shaft, the length and the diameter are the same.' },
    ],
  },
  'crusher-screen-earthmoving-parts': {
    look: [
      { name: 'Bucket tooth', text: 'The number cast on the tooth shows the system and the size.' },
      { name: 'Pin and retainer', text: 'Order them with the teeth, because they wear too.' },
      { name: 'Track roller', text: 'Single or double flange, and the distance between the bolt holes.' },
      { name: 'Screen panel', text: 'Panel size, thickness, aperture and fixing type.' },
    ],
    faq: [
      { q: 'Are these original or replacement parts?', a: 'We can quote both. The quote names the maker of each part. If it is not the original maker, the quote says so.' },
      { q: 'How do I choose between manganese steel and chrome iron liners?', a: 'Manganese steel gets harder under impact, so it suits jaw and cone crushers with hard, large feed. High-chrome iron is hard from the start but can crack under heavy impact, so it is used where the wear is mostly sliding. Ask your crusher specialist before you change the material.' },
      { q: 'What do you need to quote screen panels?', a: 'The panel size, the thickness, the size and shape of the aperture, the fixing type and a photo of the underside. Tell us the deck and the position if the screen uses more than one aperture.' },
    ],
  },
  'bearings-drives': {
    look: [
      { name: 'Bearing number', text: 'On the side face of the ring. Copy every letter and digit.' },
      { name: 'Housing', text: 'The type number is cast on the cap or on the base.' },
      { name: 'Shaft', text: 'Diameter at the bearing and at the coupling, and the key size.' },
      { name: 'Coupling', text: 'Type, outside diameter and the bores of both halves.' },
    ],
    faq: [
      { q: 'What does C3 mean on a bearing?', a: 'It is the internal clearance, one step larger than normal. It is common where the inner ring gets warmer than the outer ring, for example in electric motors. Do not change it without a reason.' },
      { q: 'Can I use another brand with the same number?', a: 'The main dimensions are standard, so the bearing fits. The load rating, the cage, the seals and the clearance can differ. We show the differences in the quote.' },
      { q: 'How do I know that a bearing is genuine?', a: 'Copies of well-known brands are a real problem. Ask where the bearing comes from. Several makers have an app that checks the code on the box. Our quote names the source of every bearing.' },
    ],
  },
  'hydraulics-pneumatics': {
    look: [
      { name: 'Cylinder plate', text: 'Bore, rod, stroke and maximum pressure.' },
      { name: 'Rod', text: 'Rod diameter, and any damage to the chrome.' },
      { name: 'Ports', text: 'Thread or flange size, and where they sit.' },
      { name: 'Pin eyes', text: 'Pin size, width, and the distance between centres when closed.' },
      { name: 'Hose', text: 'The text on the cover: type, inside diameter and pressure.' },
    ],
    faq: [
      { q: 'How do I measure a cylinder that has no plate?', a: 'Measure the outside of the barrel, the rod, the pin sizes and the distance between the pin centres, closed and open. The difference between open and closed is the stroke. The bore is inside, so give the wall thickness of the barrel if you can.' },
      { q: 'What does the text on a hydraulic hose mean?', a: 'It gives the maker, the type or standard, the inside diameter, the working pressure and the date of manufacture. A clear photo of that line is the fastest way to the right hose.' },
      { q: 'Can hoses come with a test certificate?', a: 'Yes. Ask for it in the request, and give the tag text that you want on each hose.' },
    ],
  },
  pumps: {
    look: [
      { name: 'Nameplate', text: 'Model, serial number, flow, head and impeller diameter.' },
      { name: 'Flanges', text: 'Size, pressure class and drilling of the inlet and the outlet.' },
      { name: 'Seal area', text: 'Seal type, shaft size and flush plan.' },
      { name: 'Coupling', text: 'Type, and the gap between the shaft ends.' },
      { name: 'Motor', text: 'Output, speed, frame size and Ex marking.' },
    ],
    faq: [
      { q: 'Can you supply slurry pump parts that fit another maker’s pump?', a: 'Yes. Replacement liners and impellers exist for many slurry pumps. The quote names the maker and the material, and shows any difference from the original part.' },
      { q: 'What do you need for a mechanical seal?', a: 'The shaft diameter, the seal type, the liquid, the temperature and the pressure. A photo of the old seal and any number on it help. If the pump has a flush plan, for example Plan 11, send that too.' },
      { q: 'Should I repair the pump or replace it?', a: 'Compare the price and the lead time of the parts with those of a complete pump. We can quote both, so that you see them side by side.' },
    ],
  },
  'valves-flanges-gaskets': {
    look: [
      { name: 'Valve plate', text: 'Size, pressure class, body material and trim.' },
      { name: 'End flange', text: 'Number of holes, hole size and bolt circle.' },
      { name: 'Operator', text: 'Handwheel, gear or actuator, and rising or fixed stem.' },
      { name: 'Gasket', text: 'The colour of the outer ring shows the metal of the winding.' },
      { name: 'Stud bolts', text: 'Diameter, length and the grade stamped on the end.' },
    ],
    faq: [
      { q: 'Table E or Class 150: which flange do I have?', a: 'Count the holes and measure the bolt circle. Many Australian water and low-pressure lines use AS 2129 Table D or Table E, or AS 4087. Oil and gas lines usually use ASME Class 150 and higher. Most sizes do not bolt to each other, so send the measurements if you are not sure.' },
      { q: 'Can I get a 3.1 certificate after delivery?', a: 'Often not. The certificate belongs to the heat or batch of the material, so ask for it in the request. We then list it in the quote.' },
      { q: 'Can I use a spiral wound gasket again?', a: 'No. The winding is compressed when the joint is tightened, so it does not seal the same way a second time. Order new gaskets together with the stud bolts.' },
    ],
  },
  'electrical-ex-equipment': {
    look: [
      { name: 'Ex marking', text: 'The complete line, for example Ex eb IIC T6 Gb.' },
      { name: 'Enclosure', text: 'Width, height, depth and material.' },
      { name: 'Cable glands', text: 'Thread size, cable diameter and armour.' },
      { name: 'Earth studs', text: 'Number and size, inside and outside.' },
    ],
    faq: [
      { q: 'Can I drill another hole in an Ex junction box?', a: 'Only if the certificate allows it, and then the work needs a competent person. The certificate limits the number, the size and the position of the entries. Tell us the entries that you need and we quote a box that is made with them.' },
      { q: 'Is an ATEX certificate enough in Australia?', a: 'Usually not on its own. Australian sites normally ask for an IECEx certificate. ATEX equipment without one needs a conformity assessment first. Our guide on IECEx and ATEX explains the difference.' },
      { q: 'Can you find a discontinued PLC module?', a: 'We can search for it. Send the full catalogue number and the series or revision letter. The quote says if the module is new, unused surplus or repaired, and what warranty it has.' },
    ],
  },
  'process-instruments': {
    look: [
      { name: 'Tag plate', text: 'Model code, range, output and Ex marking.' },
      { name: 'Display', text: 'Units, and any error code.' },
      { name: 'Cable entry', text: 'Thread size, for example M20 x 1.5 or 1/2 in NPT.' },
      { name: 'Process connection', text: 'Thread, flange or manifold type.' },
    ],
    faq: [
      { q: 'Can an instrument come with a calibration certificate?', a: 'Yes. Ask for it in the request. Say if your site needs a NATA-endorsed report, because that changes the price and the lead time.' },
      { q: 'Can I replace a transmitter with another maker’s model?', a: 'Often, yes. The range, the output, the connection and the certificate must match, and the control system can need a new device file. Your instrument engineer approves the change.' },
      { q: 'How long do gas detector sensors last?', a: 'It depends on the type. Many electrochemical sensors last two to three years. Infrared sensors usually last longer. The maker gives the date on the label, so check it before you order stock.' },
    ],
  },
  'data-centre-equipment': {
    look: [
      { name: 'Rack PDU', text: 'Input plug, phases, current and number of outlets.' },
      { name: 'UPS module', text: 'Model, rating and battery block code.' },
      { name: 'Empty rack units', text: 'Count them, so that each one gets a blanking panel.' },
      { name: 'Rack door', text: 'Rack maker, height in units, width and depth.' },
    ],
    faq: [
      { q: 'When should UPS batteries be replaced?', a: 'Sealed lead-acid batteries are sold with a design life, often 5 or 10 years at 20 to 25 °C. In a warm room they fail earlier. Let the test results and the maker’s advice decide, and replace complete strings.' },
      { q: 'Do blanking panels really matter?', a: 'Yes. Without them, hot air goes back through the empty spaces to the front of the rack. The servers then take in warm air and the cooling units work harder.' },
      { q: 'Can you deliver inside a delivery window?', a: 'Tell us the access rules, the window and the contact name. The quote then shows the freight option that fits.' },
    ],
  },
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
