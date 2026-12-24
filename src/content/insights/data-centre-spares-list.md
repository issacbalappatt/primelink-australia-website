---
title: 'Data centre spares list: cooling and power'
description: Which parts to keep for the cooling and the power of a data hall, what to write down for each one, and who may change it.
date: 2026-12-25
topic: Guide
minutes: 4
---

With one cooling unit more than you need, the first fault does not stop the servers. The second one can. The part on your shelf decides how long you stay in between.

## Parts for the cooling

| Part | What happens when it fails | Write down |
| --- | --- | --- |
| EC fan or fan motor | Less airflow, or none | Motor nameplate and the settings of the speed signal |
| Compressor contactor | The compressor does not start | Coil voltage, current and auxiliary contacts |
| TX valve and filter drier | Low cooling. The drier is changed each time the circuit is opened | Refrigerant, capacity and connection size |
| Humidifier cylinder | Scale fills it, and the output falls | Cylinder code, voltage and kilograms an hour |
| Condensate pump | Water alarm, or a wet floor | Lift height, flow and voltage |
| Actuator of the water valve | The valve stays in its last position | Torque, signal, voltage and shaft size |
| Air filters | The pressure drop rises and the airflow falls | Frame size, depth and grade |
| Sensors and display | The unit controls to a wrong value | Type, signal and cable length |

The page about [CRAC unit parts](/equipment/crac-unit-parts/) shows where these parts are in the unit.

## Parts for the power

| Part | What happens when it fails | Write down |
| --- | --- | --- |
| [UPS batteries](/products/data-centre-equipment/ups-batteries/) | The load drops before the generator runs | Code of the block, number of blocks and terminal |
| UPS fans and capacitors | Alarm, then a change to bypass | UPS model and serial number |
| [Rack PDU](/products/data-centre-equipment/rack-pdus/) | The rack loses one feed | Plug, phases, current and outlets |
| Circuit breaker | A row stays without power | Frame size, trip curve, rating and breaking capacity |
| Surge protection cartridge | The next surge reaches the equipment | Type, voltage and number of poles |
| Fuses | One circuit stays without power | Size, class, voltage and current |

## Who may change them

- **Refrigerant circuit.** A person with a refrigerant handling licence.
- **Fixed wiring and switchboards.** A licensed electrician.
- **Inside a UPS, and battery strings.** The service team of the UPS maker, or a person who is trained for that model. A battery string has a dangerous voltage even when the UPS is off.
- **Filters, plug-in sensors and rack PDUs with a plug.** Your own staff, if the site rules allow it.

Write the name and the phone number of that person next to the part, so that the night shift can call.

## How many to keep

Count the units that use the same part. One fan motor for twelve equal units is a better stock than one motor for each of three different units. The [critical spares calculator](/guides/critical-spares-calculator/) shows the number for your own fault rate and order time.

Do not keep a complete battery string for years. Sealed lead-acid blocks lose their charge on the shelf and have to be charged again. Agree a delivery time with your supplier instead.

## Keep the settings with the part

A new controller or speed drive without its settings does not help at three in the morning. Save the configuration file, or take a photo of each settings page. Store it with the part, and do it again after each change.

## Check the shelf once a year

- Is the label still readable, with the complete part number?
- Does the fan or the motor turn freely by hand?
- Is the date on batteries, cylinders and seals still good?
- Does the part still fit a unit that you use? Remove it if not.
