/* İngilizce metinler */
'use strict';
/* İngilizce metinler. Kart sırası: görev, çalışma, parçalar, arıza, kod */
const enKart=`#hava-filtresi
Traps dust, sand and insects in the air entering the engine.
Air passes through a pleated paper or cotton element. More pleats mean more filtering surface and less resistance.
Filter housing, pleated element, seal
On dirt roads an engine can draw in up to 50 grams of dust per 1,000 km, so off-road use needs more frequent changes. When clogged, the engine is starved of air: less pull, higher consumption, black smoke on a diesel.
#maf-sensoru
Measures the mass of air entering the engine.
A thin wire or film is heated electrically. Passing air cools it; the current needed to hold the temperature gives the amount of air.
Measuring duct, hot wire, connector
If the signal is lost, the ECU falls back on a fixed value. A dirty sensor upsets fuelling: uneven idle, black smoke, weak pull.
#turbo
Compresses air using exhaust energy. More air, and so more fuel and power, fits into an engine of the same size.
The exhaust turbine drives a compressor on the same shaft. The shaft spins on a thin oil film; small turbos can reach 300,000 rpm.
Compressor, turbine, shaft and bearings, boost control (wastegate or variable vanes)
"The turbo is leaking" usually means a leaking hose: whistling and loss of power. If the bearing fails, it burns oil and gives blue smoke. Most failures come from lack of oil or dirty oil.
P0299 (underboost), P0234 (overboost)
#intercooler
Cools the hot air leaving the turbo. Cool air is denser, so more oxygen enters the cylinder.
It works like a radiator: boosted air flows through thin passages while outside air carries the heat away. Water-cooled types also exist.
Core passages, air fins, end tanks
If a hose or the core splits, boost escapes: hissing under throttle, loss of pull, black smoke.
#gaz-kelebegi
On a petrol engine it sets the amount of air going to the cylinders, and so the power.
In newer cars the pedal sends an electrical signal and a small motor turns the plate. A diesel is controlled by fuel; if it has a throttle, it is used for EGR and shutdown.
Body, plate, shaft, actuator motor, position sensor
Carbon build-up makes the idle hunt, delays throttle response and can stall the engine.
#emme-manifoldu
Shares the incoming air evenly between the cylinders.
A separate runner leads from a common chamber to each cylinder. Runner length affects at which speed the engine pulls best.
Plenum, runners, gasket, swirl flaps on some engines
A leaking gasket lets in unmeasured air: high or hunting idle, lean mixture, whistling.
P0171 (lean mixture)
#yakit-filtresi
Holds back dirt in the fuel and, on a diesel, water as well.
Fuel passes through fine-pored paper. Water is heavier than fuel, so it settles at the bottom of a diesel filter and is drained by a screw.
Housing, paper element, water bowl, drain screw
When clogged, the engine chokes under load and starts badly. In severe cold, waxing diesel blocks it too: people say "the diesel froze". Petrol or paraffin used to be added to diesel; winter diesel has made that unnecessary and makers no longer advise it.
P0087 (low rail pressure)
#yakit-pompasi
Sends fuel from the tank to the engine.
Most newer cars use two pumps: an electric one in the tank supplies fuel at low pressure, and a mechanical one on the engine raises it to high pressure.
Electric motor, impeller, strainer, fuel level float
The starter turns but the engine does not fire, it cuts out under load, or stalls when hot. Check the fuse, relay and filter first.
P0087, P0230 (pump circuit)
#yuksek-basinc-pompasi
Raises fuel to the pressure needed for injection.
A cam driven by the engine pushes small plungers. Modern diesel systems peak at 2,500-2,700 bar, direct-injection petrol at up to 350 bar.
Camshaft, pump plunger, pressure control valve
Long cranking, loss of power, metal swarf in the fuel. In newer diesels even a little petrol can strip the pump of lubrication and wear it. If the wrong fuel went in, do not crank the engine.
#common-rail
Keeps high-pressure fuel ready for all injectors in one shared pipe.
Pressure does not depend on engine speed; the ECU can inject whenever it wants, several times per cycle. That makes it quieter than older diesels.
Rail, pressure sensor, pressure valve, injector pipes
With a leak or sensor fault the engine will not run or goes into protection mode. Do not undo the pipes yourself: pressure remains after the engine stops, and a fuel jet causes severe injury. Never feel for a leak by hand.
#enjektor
Sprays fuel as a fine mist into the cylinder or intake port.
Current from the ECU drives a coil (or piezo crystal); the needle opens and closes within milliseconds. The time open sets the fuel quantity.
Coil or piezo, needle, nozzle, return line
If it drips: black or white smoke, knocking and shaking; if blocked, one cylinder stops working. Piezo injectors carry up to 200 volts; do not touch the connector with the engine running.
P0201-P0204 (cylinder 1-4 circuit)
#motor-blogu
The main body of the engine. It carries the cylinders, crankshaft, and water and oil passages.
Made of cast iron or aluminium. Water flowing around the cylinders carries heat to the radiator.
Cylinders, water jacket, oil passages, sump mounting
If the water freezes, the block can crack; that is why antifreeze matters. Overheating wears the cylinders.
#silindir-kapagi
Closes the top of the cylinders and carries the valves and the spark plug or injector.
It holds the ports where air enters and exhaust leaves, and forms the roof of the combustion chamber.
Ports, valve seats, camshaft bearings
Overheating warps or cracks it: coolant drops, white smoke appears and the engine overheats again.
#silindir-kapak-contasi
Keeps combustion gas, water and oil apart between block and head.
Multi-layer steel is squeezed as the bolts are tightened and seals the surfaces.
Fire rings, water holes, oil holes, bolt holes
This is a "blown head gasket": overheating, falling coolant, white smoke, brown foam under the oil cap.
#piston
Takes the combustion pressure and passes it to the connecting rod.
It slides up and down in the cylinder. In a four-stroke engine it does work once in every two crank turns.
Crown, ring grooves, skirt, gudgeon pin
If the crown melts or is holed, compression is lost: power drops, gas blows into the sump and a metallic knock is heard.
P0300 (misfire)
#segman
Seals the gap between piston and cylinder and scrapes off excess oil.
They are springy rings. The upper ones hold combustion pressure, the lowest returns oil to the sump.
Compression ring, scraper ring, oil ring
When worn it burns oil: blue smoke, falling oil level, low compression.
#biyel
Connects the piston to the crankshaft.
The small end moves up and down with the piston, the big end turns with the crank.
Small end, rod, big end, cap, bearing
A worn bearing gives a dull knock that grows with throttle: "big-end knock". Keep driving and the rod can punch through the block.
#krank-mili
Turns the up-and-down movement of the pistons into rotation.
The rods push on offset points and the shaft turns. It passes power through the flywheel to the clutch or gearbox.
Main journal, crankpin, counterweight, flywheel mount
Without oil, a bearing seizes and the engine locks. If the position sensor fails, the engine may not run at all.
P0335 (crank sensor)
#eksantrik-mili
Opens the valves at the right moment.
Its egg-shaped lobes push the valves. It turns at half crank speed.
Lobes, bearing journals, sprocket
A worn lobe causes ticking at the top of the engine and loss of power.
P0340 (cam sensor), P0011
#supap
A mushroom-shaped part that opens and closes the way in for air and out for exhaust.
The cam pushes it, a spring closes it. The intake valve is usually larger than the exhaust valve.
Head, stem, spring, stem seal, seat
If it burns, compression leaks. If the stem seal hardens, blue smoke appears on the first start after standing.
#triger
Keeps the crankshaft and camshaft turning in step.
The cam sprocket has twice as many teeth as the crank sprocket; two crank turns give one cam turn.
Belt or chain, tensioner, idler pulley, sprockets
If the belt breaks, on most engines the pistons hit the valves and cause heavy damage. Follow the maker's mileage or age limit, whichever comes first.
P0016 (crank-cam mismatch)
#buji
A spark plug ignites the mixture in a petrol engine. A glow plug warms the cold combustion chamber of a diesel.
In a spark plug high voltage jumps between two electrodes. In a diesel, fuel ignites from the heat of compressed air; the glow plug only helps cold starting.
Spark plug: porcelain, thread, electrodes. Glow plug: heating tip
A spark plug tip must reach about 500 °C to clean itself. A glow plug reaches around 850 °C in a few seconds. A bad spark plug causes misfiring and shaking. A bad glow plug causes hard cold starts and white smoke.
P0300-P0304 (misfire), P0380 (glow plug)
#egzoz-manifoldu
Gathers burnt gas from the cylinders into one pipe.
On a turbo engine it feeds the turbine directly. Made of cast iron or stainless steel, it withstands very high temperatures.
Runners, flange, gasket, studs
A crack or gasket leak gives a clear ticking when cold, exhaust smell and loss of power. Exhaust leaking into the cabin is poisonous.
#egr
Sends part of the exhaust gas back to the intake side.
The returned gas lowers combustion temperature, which reduces nitrogen oxides (NOx).
Valve, electric motor, EGR cooler
Stuck open with soot, it causes black smoke, shaking and loss of pull; stuck closed, the warning lamp comes on.
#lambda
Measures oxygen in the exhaust and tells the ECU whether the mixture is rich or lean.
At around 600 °C the zirconia ceramic tip makes a voltage from the oxygen difference between exhaust and outside air; a built-in heater speeds this up. The sensor before the catalyst adjusts fuel, the one after it checks the catalyst.
Ceramic tip, heater, protective tube, cable
With age, consumption rises, idle gets worse and emission tests fail.
#katalizor
Turns carbon monoxide, unburnt fuel and nitrogen oxides into less harmful gases.
Platinum, palladium and rhodium on the honeycomb speed up the reaction without being used up. Below about 250 °C it barely works; it is most effective at 400-800 °C.
Ceramic honeycomb, metal coating, steel shell
When the engine misfires, unburnt fuel ignites here; above 1,000 °C the honeycomb melts: the engine chokes, and you hear rattling or smell rotten eggs.
#dpf
Traps soot in diesel exhaust. The petrol equivalent is called GPF or OPF.
Channels are closed at alternate ends; gas passes through the wall and soot stays behind. When full, the temperature is raised and the soot burnt off (regeneration).
Porous wall, closed channels, differential pressure sensor
Constant short trips interrupt regeneration: warning lamp, reduced power, rising oil level.
P2002, P2463 (soot accumulation), P242F
#debriyaj
Disconnects the engine from the gearbox while changing gear.
A sprung pressure plate clamps the lined disc against the flywheel. Pressing the pedal pulls the plate back and frees the disc.
Pressure plate, clutch disc, release bearing, slave cylinder
When it slips, revs rise but the car does not speed up. Long straining in snow or mud overheats it and gives a sharp burning smell.
#volan
The heavy disc behind the crankshaft. It smooths rotation and gives the clutch a surface.
Its weight keeps the engine turning between firings. The starter motor drives the ring gear around it. Dual-mass types contain springs that absorb vibration.
Ring gear, friction face, crank bolts, springs
A worn dual-mass flywheel rattles at idle and shudders when pulling away or switching off.
#manuel-sanziman
Converts engine speed to a ratio that suits speed and load. Low gears give force, high gears give speed.
The gears are always meshed. The lever locks the chosen gear to its shaft; a synchroniser matches the speeds.
Input shaft, layshaft, output shaft, synchroniser, shift fork
With worn synchronisers it grinds or jumps out of gear. Low oil causes whining.
#otomatik-sanziman
Selects gears by itself. A torque converter takes the place of the clutch.
In the converter an impeller driven by the engine throws oil, which turns the turbine opposite. When pulling away it multiplies engine torque about 1.7-2.5 times. Planetary gears change ratio through hydraulic clutches.
Impeller, turbine, stator, planetary gears, valve body
Burnt fluid causes late or harsh shifts and slipping. Long wheelspin overheats the transmission fluid.
#arazi-vitesi
Splits power between front and rear axles in a 4x4. In 4L it multiplies pulling force.
2H drives two wheels, 4H drives four. 4L lowers speed through an extra gear; the gain depends on the vehicle, for example 2.72 or 4 times.
Input shaft, chain or gears, front output, rear output, 4L gear
In part-time systems, 4x4 on dry tarmac binds the driveline. A stretched chain clatters under load.
#porya-kilidi
Connects or disconnects the front wheel from its axle on some 4x4s.
In LOCK the wheel turns with the axle. In FREE the axle stands still, reducing noise, wear and consumption on the road.
Dial, sliding ring, splines, hub
With the hub in FREE, the front wheels do not pull even if 4x4 is selected. Dirt and rust jam the dial.
#radyator
Cools the hot water from the engine with air.
As water flows through thin tubes, fins pass its heat to the air. Moving air is enough at speed, the fan helps when slow. The water contains antifreeze and corrosion inhibitor.
Core, tanks, cap, hoses
If snow or mud blocks the front, temperature rises. If the engine is hot and the radiator cold, water is not circulating: check the thermostat or water pump.
P0217 (overheating)
#devirdaim
Circulates coolant between the engine and the radiator.
A belt or electric motor turns the impeller, which throws the water outwards.
Impeller, shaft, bearing, seal, pulley
If the seal leaks, water drips from below. If the impeller breaks or slips, the engine overheats while the radiator stays cold.
#termostat
Stops water going to the radiator until the engine is warm.
Wax inside expands with heat and opens the valve. On most engines it opens at about 80-95 °C.
Wax capsule, valve, spring, housing
Stuck closed, the engine overheats quickly. Stuck open, it warms slowly, the heater stays cool and consumption rises.
P0128 (engine warms up too slowly)
#fan
Pulls air through the radiator when the car is slow.
For most driving the airflow is enough and the fan runs only when needed. The ECU switches an electric fan by temperature. On older off-roaders a viscous coupling ties the fan to the engine as it heats up.
Blades, electric motor or viscous coupling, shroud
If temperature climbs in traffic or heavy terrain and drops at speed, look at the fan first.
P0480 (fan circuit)
#antifriz
Stops the water freezing, boiling and rusting the metal.
A half-and-half mix protects to between -37 and -39 °C depending on the source, a 30% mix to between -14 and -17 °C. Strength is measured with a refractometer or hydrometer.
Glycol, water, corrosion inhibitors
Freezing water expands and can crack the block. Mixing different types can form sludge; go by the standard in the handbook, not the colour. It is poisonous and tastes sweet: keep it away from children and animals.
#genlesme-kabi
Makes room for water as it expands with heat and keeps the system under pressure.
Pressure and antifreeze raise the boiling point; at 1.4 bar the system can run up to about 120 °C. The valve in the cap releases excess pressure.
Tank, MIN-MAX marks, pressure cap, hose
If the level keeps falling, there is a leak or a gasket problem. Never open the cap on a hot engine: the jet of water causes severe burns.
#yag-pompasi
Draws oil from the sump and sends it under pressure to all bearings.
Two turning gears carry oil in the gaps at their edges. A relief valve releases excess pressure.
Gears, strainer, relief valve
If the red oil lamp comes on, stop the engine at once. Even a short time without pressure can seize the bearings.
P0524 (low oil pressure)
#yag-filtresi
Traps metal dust and soot in the oil.
Oil enters from outside, passes through paper and leaves from the centre. If the filter clogs, a bypass valve opens; the engine still gets oil, even if dirty.
Can, paper element, bypass valve, seal
Changed together with the oil. If the old seal stays on the block there are two seals, and the oil drains out fast.
#karter
The lower tank where engine oil collects.
Oil drains back here from the bearings, cools and is drawn up again by the pump. The level is checked with a dipstick.
Pan, drain plug, strainer, dipstick
Hitting a rock can hole it; off-roaders fit a steel guard. On steep slopes the oil shifts and the pump may suck air.
#amortisor
Damps the bouncing of the spring and keeps the wheel on the ground.
A piston moves through oil by way of small holes. The oil's resistance turns the vibration into heat.
Rod, piston, oil, gas chamber, mounts
When worn out, the car keeps bouncing after a bump, stopping distance grows and tyres wear in waves. Oil on it means it is leaking.
#yay
Carries the car's weight and lets the wheel move up and down.
A coil spring is comfortable and needs separate locating arms. A leaf spring is a stack of steel strips; it carries load and also holds the axle in place.
Coil, leaves, U-bolt, shackle
A broken spring makes the car lean and bangs over bumps.
#salincak-rotil
The control arm ties the wheel to the body. The ball joint lets it move in every direction.
The arm hinges on bushes at the body side. The ball of the joint turns in greased housing.
Arm, bushes, ball, dust boot
Play causes knocking over bumps and looseness in the steering. If the joint pops out, the wheel folds and control is lost.
#direksiyon-kutusu
Turns steering wheel rotation into left-right movement of the wheels.
A pinion at the end of the shaft pushes a toothed rack sideways. An electric motor or hydraulic pump assists.
Steering shaft, pinion, rack, tie rod, tie rod end
A loose tie rod end gives steering play and wears the inner or outer edge of the tyre. A hydraulic leak makes the steering heavy.
C0545 (steering torque sensor; mostly GM vehicles)
#viraj-demiri
Reduces body roll in corners.
A steel bar links the two wheels; when one side sinks it twists and pulls on the other side too.
Bar, bushes, drop link
A loose drop link rattles on rough roads. Off-road, some people disconnect the bar so the wheels can droop further.
#arazi-lastigi
Deeper and wider-spaced tread grips better in mud and snow.
AT is a balance of road and off-road. MT has large, widely spaced blocks. Paddle types have deep bars like a tractor tyre and clean themselves.
Blocks, gaps, shoulder lugs
Large blocks hum on tarmac and may grip poorly in the wet and on ice. Ice needs winter tyres or chains.
#sase
The skeleton that carries the engine, axles and body.
A ladder frame has two long rails and cross members, and resists twisting and load. In most passenger cars body and frame are one piece (monocoque).
Side rails, cross members, body mounts
Being "high-centred" means the frame rests on snow or mud while the wheels spin. Rust and cracks must not be welded up at random.
#kaporta
The outer sheet-metal shell of the car.
Panels are shaped to absorb impact and guide air. Zinc coating and paint protect the metal from rust.
Bonnet, wing, door, roof, boot
Rust begins where paint lifts; winter salt speeds it up. In a pre-purchase inspection, paint thickness reveals past repairs.
#vinc
Pulls your own or another vehicle by winding rope onto a drum.
An electric motor turns slowly but very strongly through planetary gears. Pull is greatest on the first layer of the drum and falls with each layer.
Motor, drum, gearbox, rope, fairlead, remote control
A snapping rope can kill: never step over or stand beside a tight rope, lay a weight (blanket) on it and do not hold it by hand. Use a wide strap around a tree.
#kurtarma-halati
Used to pull out a stuck vehicle with another one.
A kinetic rope stretches, stores energy and pulls gently. Steel cable or a static strap does not stretch and shocks when snatched.
Rope, shackle, recovery hook, steel plate
Attach only to recovery points fixed to the chassis. Never use a tow ball: if it breaks it flies like a bullet. Keep people further away than the length of the rope.
#kurtarma-paleti
Gives a spinning wheel something to grip.
Dig in front of the wheel, push the board firmly under it and drive out with very little throttle. A high-lift jack raises the wheel so you can fill the hole.
Toothed surface, handles, jack, shovel
Too much throttle melts the teeth or throws the board backwards. Never go under a car held only by a jack.
#ecu
Reads the sensors and controls fuel, ignition and boost.
It compares speed, air, temperature and throttle data with tables and gives commands in milliseconds. "Remapping" or "chipping" means changing those tables.
Processor, memory, driver stages, connector
It rarely fails; most faults come from connectors, water or the ground cable. Measure supply and connections before replacing the ECU.
#atesleme-bobini
Raises 12 volts to tens of thousands of volts for the spark.
Current in the primary coil with few turns is cut suddenly, and high voltage appears in the secondary with many turns: a kind of transformer. Found only on petrol and LPG engines.
Primary winding, secondary winding, iron core, plug boot
One cylinder misfires, the engine shakes and the engine lamp flashes. It is worse in rain and damp.
#obd
A 16-pin socket for reading fault codes and live data.
Usually under the steering wheel. P means powertrain, C chassis, B body, U network. The CAN lines are on pins 6 and 14.
16 pins, 12 V supply (16), ground (4 and 5), CAN
A code shows where the problem was seen, not which part is broken. Note it before clearing. A device left plugged in can drain the battery and open a security hole.
#map-sensoru
Measures pressure in the intake manifold. On a turbo engine it reports boost to the ECU.
A flexible membrane bends with pressure, its resistance changes and is read as a voltage. When the ignition is first switched on, it takes atmospheric pressure as reference. The ECU combines this with speed and temperature to work out the air quantity.
Measuring port, membrane, connector, seal ring
If soot blocks the port, pull drops and you see black smoke and uneven idle.
#snorkel
Moves the air intake from under the bonnet to roof height.
Air is less dusty up high, and the engine is less likely to swallow water when wading. Every joint must be airtight.
Head, pipe, sealed joint, filter housing
It does not make a vehicle waterproof: electrics, axle breathers and door height set the limit. Cranking an engine that has swallowed water can bend a connecting rod.
#susturucu
Reduces exhaust noise.
Gas flows through perforated pipes and chambers. Sound waves cancel each other and a material such as glass wool absorbs the rest.
Shell, perforated pipe, chambers, rubber hangers
On short trips water collects inside and rusts it. A hole makes it louder; gas leaking into the cabin can cause carbon monoxide poisoning.
#adblue-scr
Turns nitrogen oxides in diesel exhaust into nitrogen and water vapour.
AdBlue is a mix of 32.5% urea and pure water. Sprayed into hot exhaust it becomes ammonia, which reacts with NOx in the SCR catalyst.
AdBlue tank, pump, injector, SCR catalyst, NOx sensor
It freezes at about -11 °C; a heater in the car thaws it. If the tank runs empty, most cars will not restart. If it is put in the diesel tank, do not crank the engine: the fuel system would be badly damaged.
P20EE (low SCR efficiency)
#hararet-sensoru
Reports coolant temperature to the ECU and the gauge.
The resistance of the thermistor in its tip falls as it warms. The ECU adjusts fuel, fan and cold starting by it. A warm engine usually reads 80-105 °C.
Thermistor, body, seal, connector
A wrong reading causes hard starting hot or cold, a fan that never stops and higher consumption. If the gauge suddenly drops to zero, the coolant may be gone: stop and let the engine cool.
#v-kayisi
Drives the alternator, air conditioning and, on some engines, the water pump from the crankshaft.
A ribbed belt runs around all the pulleys; a sprung tensioner keeps it tight.
Belt, crank pulley, tensioner, idler pulley
It squeals when wet or loose. If it breaks, charging stops; if it also drives the water pump, the engine soon overheats. Cracks and fraying mean it is due for replacement.
#krank-kam-sensoru
Reports crank speed and where the pistons are.
Each tooth of a toothed ring passing the sensor makes a signal. The common ring lacks 2 of its 60 teeth, and that gap marks the starting point; the cam sensor tells which cylinder is on compression.
Sensor, toothed (trigger) ring, cable
If the crank sensor goes silent, the engine will not run or stalls. If the cam sensor fails while driving, the engine usually keeps running at reduced power. The gap to the ring is normally 0.5-1.5 mm.
#vuruntu-sensoru
Hears early or uncontrolled combustion through vibration.
A piezo crystal bolted to the block makes a voltage when shaken. When the ECU hears knock it retards only that cylinder's ignition step by step and restores it when the knock stops.
Piezo ring, weight, centre bolt, connector
Without a signal, the ECU retards ignition everywhere: less power, more consumption. Low octane and carbon cause real knock.
#emme-havasi-sensoru
Tells the ECU the temperature of the air entering the engine.
The resistance of the thermistor in its tip falls as it warms. The ECU combines temperature with pressure to work out air density, and from that the fuel quantity.
Thermistor, plastic guard, body, connector
A wrong reading upsets the mixture. If the displayed value makes no sense against the outside air, check the sensor, connector or wiring. In most cars it sits inside the air flow meter.
#gaz-pedali-sensoru
Sends the pedal position to the ECU as an electrical signal. There is no cable between pedal and throttle.
The pedal turns a potentiometer or Hall sensor. It makes two separate signals, and the ECU compares them to catch errors.
Pedal, pivot, two sensor tracks, connector
If the signal is lost, the ECU cannot sense the pedal; the engine runs at a fixed speed high enough to reach a workshop. If the signals disagree, power is cut.
P2135 (the two signals disagree)
#yag-basinc-sensoru
Watches oil pressure and the level in the sump, and warns the driver when they fall.
The pressure sensor sits in the main oil gallery, the level sensor in the sump. On a warm engine pressure is usually 1-5 bar and rises with speed.
Pressure sensor, level sensor, connector, warning lamp
If the red lamp comes on, stop the engine at once; check the level first, then measure the real pressure. A faulty sensor can also light the lamp, but testing that by driving can seize the engine.
P0524 (low pressure)
#yag-sogutucu
Passes heat from engine or transmission oil to water or air.
Oil flows on one side of stacked thin plates and water on the other. In most passenger cars it sits between block and oil filter; for heavy work there is a separate air-cooled core at the front.
Plates, oil inlet and outlet, water connection, seals
If it leaks inside, oil and water mix: an oily layer shows in the expansion tank. It can be mistaken for a blown head gasket; a pressure test tells them apart.
#darbe-sensoru
Stops the fuel pump in a crash and lowers the risk of fire.
A steel ball held by a magnet jumps out of place in a hard impact and opens the pump circuit. In most newer cars the airbag module does this job.
Steel ball, conical seat, magnet, contact, reset button
It can also trip in a deep pothole: the starter turns but the engine will not fire. Before resetting, make sure there is no fuel smell or leak.
#direksiyon-pompasi
Makes the pressure that lightens hydraulic steering.
A vane pump driven by the engine belt pushes fluid to the steering box. A valve inside limits the pressure. In most newer cars an electric motor has replaced it.
Pulley, vane rotor, pressure valve, fluid reservoir, hoses
With low fluid it whines when turning and the steering gets heavy. Holding the wheel at full lock heats the pump.
#fren-hidroligi
The fluid that carries pedal pressure to the wheels.
Fluid does not compress, so pressure is passed on as it is. DOT 3 and DOT 4 absorb moisture from the air, which lowers the boiling point. The minimum boiling point of DOT 4 is 230 °C dry and 155 °C wet.
Glycol-based fluid, additives, reservoir, hoses
Old fluid boils on a long descent, vapour forms and the pedal goes soft. Fluid is changed when a tester shows a boiling point below 165 °C. If air gets in, the pedal turns spongy and the system is bled. Use the type in the handbook; mineral oil ruins the rubber seals. It also strips paint.
#cekis-kontrol
Brakes a wheel that spins when pulling away or accelerating, sending power to the side with grip.
It uses the ABS wheel speed sensors. When a wheel starts to spin it brakes that wheel and, if needed, cuts engine power. That is why it has replaced the mechanical lock in many cars.
Speed sensors, ABS unit, engine ECU, off switch
In deep snow and mud it can cut power and stop the car; when stuck, switching it off briefly helps. Some cars have a separate setting for snow chains that allows a little more slip. The brakes heat up under long strain.
C0035 (wheel speed sensor)
#jant
Carries the tyre and bolts to the hub.
6J x 15 ET 40 means 6 inches wide, 15 inches in diameter, 40 mm offset. The number of bolts, the bolt circle and the centre bore must also suit the car.
Flange, bead seat, disc, centre bore, bolt holes
If bent by a pothole, it shakes at speed or leaks air slowly. After refitting, tighten the bolts crosswise to torque and check again after 50-100 km.
#istavroz
Joins two shafts that are not in line and passes power at an angle.
The four ends of a cross-shaped body sit in two yokes through needle roller bearings. It works up to about 30 degrees. If the joints at the two ends are not at equal angles, the shaft does not turn smoothly.
Cross, four journals, needle rollers, caps, circlips, grease nipple
It knocks under load and in sudden braking. Hold the shaft in one hand and move the joint with the other; if you feel play, replace it. Types with a nipple are greased at service.
#yag-kecesi
Keeps oil in and dust and water out where a turning shaft leaves its housing.
The thin rubber lip on a steel ring touches the shaft, and a small garter spring tightens it. Found at the crankshaft, gearbox, differential and axle outlets.
Steel ring, rubber lip, garter spring, dust lip
If it hardens or is scratched while fitting an axle, oil leaks. A leaking axle seal can put oil on the brake linings and weaken the brakes, so do not leave it. When fitting a new seal, check its seat and the shaft surface too.
#fren-limitoru
Limits pressure to the rear wheels in hard braking so the rear does not lock and slide.
Braking shifts weight forward and lightens the rear. A stepped piston in the valve restricts the rear line above a certain pressure. On vans a spring tied to the axle senses load: the heavier the load, the more pressure to the rear. In newer cars the ABS unit usually does this.
Body, stepped piston, spring, load-sensing lever
Suspect it if the rear wheels lock early or the car slides under braking. Front and rear pressure are measured with gauges; a valve that cannot be adjusted is replaced.
#fren-hortumu
Carries pressure from the master cylinder to the wheels.
Corrosion-resistant steel pipe runs along the body. Because the wheel steers and moves on its springs, the last part is a flexible hose; the braid over its inner lining stops it swelling.
Steel pipe, union, flexible hose, braid, seal
Replace a cracked, swollen or rubbing hose at once: if it bursts, that circuit has no brakes. A hose blocked inside will not release the brake or pulls the car to one side. With chains, big tyres or lifted suspension, check hose length as well.
#elektrikli-park-freni
Applies the rear brakes with a button instead of a handbrake lever.
The button signals a control unit. A small motor on the caliper drives a gearbox and then a screw, which presses the piston against the pad. It can release by itself when pulling away and stop the car rolling back on a hill.
Button, control unit, electric motor, belt, gearbox, screw
If the red lamp flashes, the brake is not fully applied or there is a fault. With a flat battery it neither applies nor releases. When changing rear pads, put the piston in service position first; do not force it back.
#havali-fren
Applies the brakes of trucks, buses and tractor units with compressed air.
A compressor driven by the engine dries the air and fills the tanks; pressure is usually 7-11 bar. The pedal only opens a valve, and the air pushes the brake chamber. The parking brake works the other way round: a strong spring applies it, air releases it.
Compressor, air dryer, tanks, pedal valve, brake chamber, parking brake valve
Do not move the vehicle with low air pressure. Water from the tank points to the dryer, oil to the compressor. In winter, water in the lines can freeze if the dryer is not working. The hiss you hear is air leaving the brakes.
#motor-freni
Slows the car with the engine's resistance when you lift off. It is not a part but a driving method.
In gear, the wheels force the engine to turn; compression and friction resist. The lower the gear, the faster the engine turns and the greater the resistance. Low range strengthens it further.
Engine, gearbox, transfer case
Using only the foot brake on a long descent overheats pads and fluid, and the pedal can go soft. Select a low gear before the descent and never coast in neutral. On ice, a sudden downshift can make the driven wheels slide.
#balans
Prevents vibration by spreading the weight of wheel and tyre evenly.
A machine spins the wheel, finds the light spot and a small weight is fitted there. Static imbalance makes the wheel hop, dynamic imbalance makes it wobble. It differs from alignment, which corrects the wheel's angle.
Balance weight, rim, tyre, balancing machine
The steering wheel or body shakes at a certain speed and the tyre wears unevenly. It is redone whenever the tyre is removed. Mud and ice stuck to the rim also cause temporary shaking; clean them off first.
#volt-amper-ohm
The four basic measures of electricity. Volts are the pressure that pushes, amperes the amount that flows, ohms the resistance, watts the work done.
Think of a water pipe: more pressure means more flow, a narrower pipe means less. Current = voltage / resistance, power = voltage x current. A 60 W headlamp bulb draws 5 A at 12 V; a 3 ohm load draws 4 A.
Volt (V), ampere (A), ohm (Ω), watt (W)
If resistance is lower than expected, current rises and the fuse blows. If higher, the part works weakly. With the engine running the voltage is close to 14 V, so real current differs a little.
#seri-paralel
Describes how parts or batteries are connected to each other.
In series there is one path: current is the same and voltages add up. Two 12 V batteries in series give 24 V, as in many trucks. In parallel each branch has the same voltage and currents add up. Jump leads connect two batteries in parallel, so the voltage stays 12 V.
Source, branches, joints
In a series circuit one break stops everything. Headlamps are in parallel, so if one fails the other still works. Never jump-start a 12 V car from 24 V: the ECU and bulbs would burn out.
#kisa-devre
The two most common electrical faults. In a short circuit the current returns without passing the load, in an open circuit the path is broken.
If a bare positive wire touches the body, resistance drops to almost zero, current surges and the fuse blows. A broken wire, loose connector or blown fuse opens the circuit: no current flows.
Source, fuse, switch, load, conductor
If a new fuse blows at once, look for a short; if the fuse is good but the part is dead, look for a break. If there is a burning smell or a hot cable, disconnect the battery and do not drive.
#gerilim-dusumu
The volts lost as current passes through cable and connections.
The longer and thinner the cable, the greater its resistance and the loss. A rusty terminal adds resistance too. That is why the starter cable is thick and wiring for extra lamps is calculated.
Cable cross-section, cable length, terminals, connectors
Lamps are dim and the starter turns slowly. With the part working, connect a voltmeter to both ends of the cable. A good ground line usually shows under 0.2 V, a starter line under about 0.5 V while cranking. An ohmmeter often misses this because it does not test under load.
#multimetre
A hand tool that measures volts, amperes and ohms. It is the first instrument used for an electrical fault.
For voltage, the probes go in parallel with the part. For current, the circuit is opened and the meter goes in series. Resistance is measured with the part disconnected and unpowered. For the battery, choose the DC volt range.
Display, selector, red and black probes, sockets, internal fuse
Never touch the battery terminals with the meter set to amperes: that is a short circuit and burns its fuse or the meter itself. Do not measure starter current directly. On hybrids and electric cars, untrained people must not touch the orange high-voltage cables.
#pens-ampermetre
Measures current by clamping around a cable without cutting it.
A cable carrying current has a magnetic field around it; the jaw measures that field. Clamp only one cable: if both supply and return are inside, the fields cancel and it reads zero. For cars you need a type that measures DC; cheap AC-only types are no use.
Opening jaw, trigger, selector, display
Use it for starter current, charging current and parasitic drain when parked. Once the car has gone to sleep, drain should normally be under 50 mA; more can flatten the battery in a few days. Such small currents need a sensitive clamp.
#hibrit-turleri
Describes how a vehicle shares work between a petrol engine and electricity.
In a mild hybrid (MHEV) a small electric motor only assists. A full hybrid (HEV) can go short distances on electricity but is not plugged in; it charges by braking and from the engine. A plug-in hybrid (PHEV) charges from a socket and goes further on electricity. A battery electric car (BEV) has no petrol engine.
Petrol engine, electric motor, battery, charging inlet
If a plug-in hybrid is never plugged in, most of its fuel advantage is lost. Hybrids also have a high-voltage line with orange cables; mild hybrids are usually 48 V.
#elektrik-motoru
Turns electricity into rotation and works as a generator when braking.
Three-phase current in the stator windings makes a rotating magnetic field, and the rotor follows it. The most common type is the permanent-magnet synchronous motor. An induction motor has no magnets and is mostly used as a second motor. Some makers use windings instead of magnets in the rotor.
Stator, windings, rotor, magnets, position sensor, bearings
A worn bearing hums louder with speed. If insulation weakens, the system cuts the high voltage and the car will not move. It needs no oil changes, but the coolant is checked.
#invertor
Converts the battery's direct current into the three-phase alternating current the motor needs.
Power transistors (IGBT or SiC MOSFET) switch thousands of times a second. The frequency of the current sets motor speed, its size sets torque. When braking it works in reverse and prepares the motor's current for the battery.
Power transistors, capacitor, control board, cooling channel
If it overheats, power is reduced. With a fault the car suddenly loses power or will not move. Its capacitor stays charged for a while after the car is switched off; only trained people open it.
#reduktor
Lowers the motor's high speed and increases torque.
An electric motor pulls hard from zero, so it needs neither many gears nor a clutch. Almost all have a single ratio; a few performance cars have two. For reverse the motor turns backwards. The differential is usually in the same casing.
Input gear, intermediate gear, differential, bearings, oil
Worn bearings or gears whine, easily heard in a quiet car. It does contain a little oil; see the handbook for the change interval.
#rejeneratif-fren
Turns motion into electricity while slowing and sends it back to the battery.
When you lift off, the motor becomes a generator and brakes the car as it produces power. Its strength can be set in a menu or with paddles. At the strongest setting most daily driving needs one pedal. Friction brakes join in for hard stops.
Electric motor, inverter, battery, brake control unit
It weakens when the battery is full or very cold; the car slows less than usual, so be ready to use the brake pedal. Little-used discs can rust; an occasional firm stop cleans them.
#surus-bataryasi
Stores the energy that moves the car.
Hundreds of lithium-ion cells are grouped into modules in a pack in the floor. Most cars run at about 400 V, some at 800 V. Capacity is given in kWh. LFP cells are heavier but tolerate frequent full charging; NMC holds more energy for the same weight.
Cells, modules, cooling plate, contactors, protective case
Range falls slowly with age. For NMC a daily limit of 80% is often advised; the handbook has the exact figure. After a hard hit from below, or with smell or smoke, move away from the car and call emergency services (112 in Turkey); a damaged battery can also catch fire later.
#bms
Monitors, balances and protects the battery cells.
It measures the voltage and temperature of each cell group, limits charging and discharging power, and evens out the cells. The range estimate also starts here. If it sees danger, it opens the contactors and isolates the battery.
Measuring boards, main board, temperature sensors, current sensor, contactors
If cells drift apart, range drops suddenly and power is reduced. The percentage display can drift; if the handbook advises it, charge fully once. It is checked by reading cell voltages with a diagnostic tool.
#dc-dc
Steps high voltage down to 12 volts; in an electric car it does the alternator's job.
It feeds lamps, screens and control units from the traction battery and charges the small 12 V battery. That 12 V battery also supplies the energy that wakes the car and closes the contactors.
Input, high-frequency transformer, transistors, 12 V output
If the 12 V battery is flat, the car will not open even with a full traction battery. See the handbook for the jump-start point and method. If the converter fails, a 12 V warning appears while driving and the car may soon shut down.
#arac-ici-sarj
Converts alternating current from a socket or AC station into direct current and charges the battery.
With AC charging, this unit usually sets the speed, not the station: an 11 kW unit draws at most 11 kW even at a 22 kW station. With DC fast charging the station does the conversion and this unit is bypassed.
Rectifier, power stage, cooling, communication board
If the car charges on DC but not on AC, suspect this unit first. Try another cable and another station. Long charging from a household socket heats weak wiring; a suitable circuit and fuse are needed.
#sarj-soketi
Connects the cable to the car and lets car and station communicate.
Europe and Turkey use Type 2 for AC and CCS2 for DC. CCS2 is a Type 2 with two thick DC pins added below. An AC station gives up to 22 kW, a DC station 50 to 400 kW. Time is roughly energy / power: 60 kWh at 11 kW takes about 5.5 hours; losses add a little.
AC pins, two DC pins, communication pins, lock, cover
DC charging slows clearly after 80%; on long trips people usually stop there. If the cable will not come out, unlock it first and do not force it. Never use melted, wet or cracked pins.
#isi-yonetimi
Keeps the battery at the right temperature and heats the cabin with little energy.
Battery, motor and electronics are liquid-cooled; in the cold the same circuit warms the battery. A heat pump works like air conditioning in reverse: it moves heat from outside to inside and is more efficient than a resistance heater. That advantage shrinks as it gets very cold.
Compressor, heat exchangers, pump, valves, cooling plate
In winter range falls and charging slows. If the car is pre-heated while plugged in, the energy comes from the grid; use battery preconditioning before fast charging. This circuit takes the fluid named in the handbook, not ordinary antifreeze.
#yuksek-gerilim
Carries high voltage; the disconnect cuts this line safely for service.
High-voltage cables are marked in orange worldwide. When the car is switched off, contactors open the circuit and the voltage stays in the battery pack. The system constantly measures insulation; if it finds a leak it warns or cuts the line.
Orange cables, contactors, service disconnect, insulation monitoring
Never touch orange cables or a damaged or flooded car. After a crash, assume voltage is present even if the car looks off, and tell emergency services (112 in Turkey) that it is electric. Only trained people remove the disconnect.
#aku
Supplies the high current for starting and electricity when the engine is off.
It turns chemical energy into electricity. Six cells of about 2 volts are connected in series. A full, rested battery shows about 12.6 V. Cold lowers its capacity just when the starter needs more.
Terminals, lead plates, acid, cells
A slow starter and dimming lamps are the first signs. To jump-start: red from positive to positive, black from the good battery to bare metal on the other car. A spark can ignite the hydrogen given off by the battery. A full battery practically never freezes, but a flat one can freeze between -3 and -11 °C; never jump-start a frozen battery. If a rested battery is below 12.2 volts, charge it.
P0562 (low voltage)
#mars-motoru
The electric motor that first turns the crankshaft to start the engine.
Current in the windings makes magnetic fields whose push and pull turn the shaft. The key pulls in a solenoid, which both pushes the pinion into the flywheel and connects the high current. The pinion is far smaller than the flywheel, cutting speed 10-20 times and raising force. When the engine starts, a one-way clutch frees the pinion and it is pulled back.
Electric motor, solenoid, pinion, fork, brushes
A single click points to the solenoid or a weak battery. Grinding means the pinion is not meshing. Long cranking overheats it; let it rest in between.
P0615 (starter relay)
#alternator
Makes electricity while the engine runs and charges the battery.
A magnetised rotor turned by the belt makes alternating current in the windings; diodes turn it into direct current. While running, the battery terminals usually show 13.7-14.7 V; cars with smart charging can go outside this range.
Rotor, stator winding, diode bridge, voltage regulator, pulley
The battery lamp comes on, the headlamps fade and finally the car stalls. If the regulator fails, excess voltage boils the battery.
#sigorta-role
A fuse protects a line by melting at excess current. A relay switches a large current with a small one.
The relay's coil becomes a magnet and pulls the contact; so a thin wire from a switch can run the starter, headlamps or fan.
Fuse element, blade terminals, coil, contact
For a new line, choose a fuse at least 25% above the working current: 2.5 A for 2 A. The upper limit is what the cable can carry. Never replace a blown fuse with a bigger one or a wire: the cable burns. If the new fuse blows too, look for a short circuit.
#soket-tesisat
Links the sensors, the ECU and the components.
Connectors have locking tabs so vibration cannot loosen them. A rubber seal keeps water out.
Pins, locking tab, seal, wiring loom
Plastic goes brittle in the cold and breaks, pins corrode, and the fault comes and goes. Tape is temporary; the lasting fix is a new connector and heat-shrink tubing.
#sase-baglantisi
Connects the battery's negative terminal to the body and engine. The car's metal acts as a shared return cable.
Most parts get only a positive wire, and current returns to negative through the body. So one bad ground affects many parts at once.
Braided cable, terminal, bare metal surface, bolt
When rusty, the starter weakens, lamps flicker and unrelated sensor faults appear. It is found by measuring voltage drop under load.
#abs
Stops the wheels locking in hard braking and keeps the steering working.
A speed sensor detects locking, and valves release and apply the brake many times a second. Pulsing in the pedal is normal. Brake assist senses a very fast pedal press and raises pressure to the ABS limit.
Speed sensor, toothed ring, hydraulic unit, control unit
If its lamp is on, normal braking works but without lock protection. On loose gravel and soft snow stopping distance can grow.
C0035 (front wheel speed sensor; left front in most sources, right front on some vehicles)
#diferansiyel-kilidi
Locks the two axle shafts together so a wheel in the air or on ice cannot steal the power.
An air, electric or mechanical sliding ring makes the shafts turn as one. The air type has a thin hose from a compressor to the differential. A limited-slip type (LSD) does not lock fully: its plates squeeze together and reduce the speed difference between the shafts.
Locking ring, air hose, compressor, switch
If the hose comes off, the lock will not engage. When locked, the car resists turning; on hard ground an axle shaft can break.
#kar-zinciri
Puts metal grips between the tyre and packed snow or ice.
The chain breaks through the snow under the car's weight and bites in. It goes on the driven wheels; for a 4x4 the handbook names the correct axle.
Side rings, cross chains, tensioner, lock
Re-tension after a few hundred metres. Drive slowly and remove it on bare tarmac: a loose chain hits the brake hose and wheel arch.
#saft
The long shaft that carries power from the gearbox to the differential.
Universal joints at the ends let the shaft turn at an angle as the axle moves up and down. A sliding section takes up changes in length.
Tube, universal joint, sliding yoke, centre bearing, balance weight
An unbalanced or bent shaft shakes more as speed rises. If the shaking comes and goes only at one speed, check the joint angles. If run-out exceeds 0.8 mm the shaft is replaced. Mark its position before removal, or the balance is lost.
#diferansiyel
Lets the outer wheel turn faster than the inner one in a corner.
The pinion drives the large crown wheel. The motion turns through 90°, speed falls and torque rises. The small spider gears inside do not spin on a straight road; in a corner they turn and absorb the speed difference between the axle shafts. Example: on a corner of 8 m radius the inner wheel travels about 12.6 m and the wheel 1.5 m further out 14.9 m.
Pinion, crown wheel, spider gears, side gears
The weakness of an open differential: if one wheel spins on ice, the other cannot pull either. Without oil or with water inside, the gears wear and howl with speed. If drained oil contains metal particles, inspect the gears. See the handbook for the oil; hypoid gears mostly use SAE 80W-90.
#aks
Carries power from the differential to the wheel.
One end joins the differential, the other the hub or wheel flange. In solid-axle off-roaders it turns inside a housing. In a full-floating axle the housing carries the weight and the shaft only turns; if it breaks, the wheel stays on. A semi-floating shaft carries the load too.
Shaft, splines, flange, seal
A "snapped axle" is this shaft breaking: the wheel does not pull and the engine spins freely. Big tyres, a locker and sudden throttle together raise the risk. The splines at the ends wear most.
#aks-kafasi
Passes power at constant speed even while the wheel is steered.
Six balls in a round cage move in grooves. A rubber boot keeps grease in and mud out.
Outer housing, balls, cage, boot, clamp
If the boot splits, grease escapes and sand gets in. Clicking at full lock points to the CV joint.
#disk-kaliper
Slows the car by squeezing a turning disc from both sides.
It turns motion into heat; double the speed means four times the energy. The pedal pushes fluid, pressure moves the piston in the caliper and the piston presses the pad onto the disc. Channels inside a ventilated disc cool it faster.
Disc, caliper, piston, pad, hose
A warped disc shakes the steering wheel under braking. A sticking caliper heats the wheel, smells and pulls the car to one side.
#balata
The part that rubs on the disc and wears away.
Friction material is bonded to a steel plate. Some have a tab that squeals when worn or an electric sensor. The groove in the middle is a wear mark. Asbestos, used in old pads, was dropped because it causes cancer.
Friction material, steel plate, wear indicator
Replace it if the groove has gone or thickness is below 2 mm. A high squeal means it is nearly worn out, grinding means metal is touching the disc. Overheating on a long descent weakens the brakes; use a lower gear.
#kampana
Brakes a turning drum by pressing shoes against it from inside.
A wheel cylinder pushes two shoes outwards. The turning drum pulls the leading shoe in and strengthens the brake. A small adjuster takes up the gap as the lining wears. It is cheap and suits the handbrake; it is weaker than a disc when wet or hot.
Cast-iron drum, shoes and linings, wheel cylinder, return springs, adjuster, backing plate
Replace the lining as it nears 1 mm. If the wheel cylinder leaks, the lining gets oily and the car pulls to one side. Packed with mud it slips or drags. In winter, if the handbrake is left on, the shoes can freeze in place.
#el-freni
Holds a parked car in place.
A steel cable applies the rear brakes mechanically. In a drum it opens the shoes, on a disc it pushes the caliper piston. Some off-roaders apply a separate drum at the gearbox output. It should hold a loaded vehicle on a dry 16% slope.
Lever, steel cable, equaliser, rear brake
The lever should usually grip within 4-8 clicks; the exact figure is in the handbook. If the cable stretches, the lever comes up too far and the car rolls. In freezing wet weather the cable and lining can freeze; on level ground, leave the car in gear with a wheel chock instead. On a slope, do not rely on gear alone.
#fren-merkezi
Multiplies pedal force and turns it into hydraulic pressure.
A pressure difference across the servo helps the pedal, multiplying foot force about 4-5 times. Vacuum comes from the intake manifold on a petrol engine and from a separate pump on a diesel. Pistons in the master cylinder feed two separate circuits; if one leaks the other still works.
Servo (brake booster), master cylinder, pistons, fluid reservoir
If the pedal slowly sinks to the floor, check the master cylinder or look for a leak. If the pedal is very hard with the engine running, there is no servo help: the brakes still work but need much more force. A cracked vacuum hose also upsets the idle. Brake fluid absorbs moisture and is changed on time.
#lastik-yapisi
Carries the load and passes drive and braking to the ground.
In 265/70 R17, 265 is the width in mm, 70 the sidewall height as a percentage of width, R means radial and 17 is the rim diameter in inches. "33-inch tyre" means the overall diameter is about 33 inches.
Tread, sidewall, steel belt, bead
The legal minimum tread depth is 1.6 mm; replacing winter tyres at 4 mm is advised. A worn centre means too much air, both edges worn too little, one edge worn poor alignment. Low pressure heats the sidewall and can burst it. In deep snow it is lowered on purpose and pumped up again on tarmac.
#porya-bilyasi
Carries the wheel and lets it turn with little friction.
Balls roll in grease between an inner and outer race. The disc and wheel bolt to the hub flange.
Hub flange, balls, races, seal, wheel bolts
It hums louder with speed; if the sound changes in corners, that tells you the side. If play grows, the wheel wobbles. A bent axle ruins a new bearing quickly too. Check the seal after deep water.`;
/* Diziyle aynı sıradaki İngilizce karşılıklar */
const enLamba=`Oil pressure|Oil pressure has dropped. One of the most serious warnings.|Stop at once in a safe place and switch off the engine. Check the level; if the lamp stays on even at a normal level, do not run it, call a recovery truck.
Engine temperature|The engine has overheated or coolant is low.|Stop in a safe place, switch off and let it cool. Do not open the radiator cap while hot: scalding water sprays out.
Charging system|The battery is not charging: the alternator, belt or a connection may be faulty.|Turn off the air conditioning and other loads and drive to the nearest workshop. If temperature rises or steering gets heavy at the same time, the belt has broken: stop at once.
Brake system|The handbrake is on, brake fluid is low or the brakes have a fault.|Release the handbrake. If the lamp stays on, stop; if the pedal is soft or sinks, do not drive.
Airbag|There is a fault in the airbag or belt tensioner system.|The car drives, but the airbag may not open in a crash. Have it checked soon; do not touch the yellow connector under the seat.
Seat belt|A belt is not fastened.|Fasten it. A heavy bag on a seat can be mistaken for a passenger.
Engine warning lamp|The ECU has stored a fault in the engine or exhaust treatment.|If steady, have the codes read soon. If flashing, there is a misfire: ease off and stop as soon as you can; the catalyst can burn out.
ABS|Anti-lock braking is not working.|Normal braking works, but wheels can lock in a hard stop. Keep more distance and have it checked. If the red brake lamp is on too, stop.
Traction and stability control|Flashing means the system is working right now. Steady means it is off or faulty.|If it flashes, ease off: the road is slippery. If steady, check whether it was switched off with its button.
Tyre pressure|One or more tyres are low.|Stop somewhere suitable and look at the tyres. Inflate them cold to the figure on the door label. If it keeps coming on, there is a puncture.
Glow plugs|On a diesel, the glow plugs are heating.|Start the engine when it goes out. If it flashes while driving, there is an engine or glow plug fault: have the codes read.
Particulate filter|The diesel particulate filter is full of soot.|Drive outside town without stopping, at the speed and time in the handbook, and let it clean itself. If the lamp stays on, go to a workshop.
Brake pad wear|The brake pads are near their limit.|Replace the pads soon. If you hear metal grinding, do not drive.
Steering assistance|The power steering has a fault. It can also be red.|Steering may get heavy but still works. If switching off and on does not clear it, go to a workshop. If red, stop.
Low fuel|The tank is on reserve.|Fill up at the next station. The pump is cooled by fuel and heats up in an empty tank.
Reduced power (electric)|The battery is very low or very cold, or the system is limiting power. Some cars show a tortoise.|Drive slowly to the nearest charger. If it appears with a charged battery, have it checked.
Low beam and side lights|The lights are on.|Information only. Daytime lights may not switch on the tail lamps; turn on the headlamps in tunnels and fog.
High beam|High beam is on. It is blue.|Dip your lights for oncoming traffic and when close behind another car.
Indicator|An indicator or the hazard lights are on.|If it flashes faster than normal, an indicator bulb has failed.
Engine cold|The engine has not reached working temperature. Blue on many makes.|Avoid high revs until it goes out. If it never goes out on a long trip, the thermostat may be stuck open.`;
const enUsta=`An axle shaft snaps; the engine runs but the car does not move.
A crank or rod bearing without oil overheats and sticks to the shaft.
A connecting rod breaks and punches through the engine block.
The head gasket leaks; water, oil and combustion gas mix.
The engine overheats.
Oil gets into the combustion chamber and leaves as blue smoke.
One cylinder does not fire and the engine shakes.
Too much fuel wets the spark plugs and the engine will not start.
Cylinder and crank surfaces are re-machined and the engine rebuilt.
Lining up the timing marks of crankshaft and camshaft.
The belt or chain skips teeth; valves can hit the pistons.
Firing the spark before the piston reaches the top.
The engine's electronic control unit.
A temperature or pressure sensor that feeds a gauge.
The water pump that circulates coolant.
The plate that controls air entering the engine.
The soot filter in a diesel exhaust.
The clutch kit: pressure plate, disc and bearing.
The disc slips; revs rise but the car does not speed up.
Another name for the clutch.
Selecting the low range of the transfer case.
Gears scrape and wear while shifting, with a grinding sound.
The vacuum brake servo; also called hidrovak. It comes from a manufacturer's name.
Air gets into the brake circuit; the pedal turns soft.
The pedal goes to the floor when a hose or the master cylinder leaks.
The bolt or nut that fixes the wheel to the hub.
Two separate jobs: rot sets the wheel angle, balans the weight balance.
The straight toothed bar in the steering box.
Everyday word for the alternator, the part that charges.
The regulator that keeps alternator voltage steady.
A brush that wears as it carries current to a rotating part.
The solenoid that pushes the starter pinion into the flywheel and connects the current.
Starting a flat battery by connecting another one in parallel.
A positive wire touches the body and makes a short circuit.`;
const enRehber=`Starter does not turn|Flat battery|Switch on the headlamps: if they dim badly while cranking, the battery is weak. If it is below 12.2 V at rest, charge it.|Loose terminal or ground|Move the terminals by hand and look for rust and white deposits.|Fuse or starter relay|Find it on the diagram in the box lid and swap in a relay of the same rating.|Starter motor|If the battery is good and you hear a single click, check the solenoid or brushes.
Starter turns, engine does not fire|No fuel|With the ignition on you should hear the pump hum for about 2 seconds from the rear. Do not trust the fuel gauge.|Fuel cut-off has tripped|If the car took a knock, make sure nothing leaks, then reset it at the place shown in the handbook.|No spark or glow|Check plugs and coils on a petrol engine, glow plugs on a diesel.|Crank sensor|Suspect it if the rev counter does not move while cranking; read the codes.|Timing belt slipped or broken|If it cranks unusually fast and freely, stop trying: you will damage the engine.
Overheating|Low coolant|Check the level once the engine is cold. Never open the cap while hot.|Fan not running|If it heats up at idle but recovers on the move, check the fan, its fuse and relay.|Broken belt|If the battery lamp came on as well, look at the belt.|Thermostat stuck closed|Suspect it if one radiator hose is still cold with a hot engine.|Head gasket|Look for these together: bubbles in the tank, milky oil, sweet-smelling white smoke.
Black smoke, weak pull|Turbo hose off or split|Listen for a hiss under throttle and look for oily marks on the hoses.|Clogged air filter|Take it out and hold it up to the light.|Dirty air flow meter|Clean it with its own special spray and do not touch the wire.|EGR stuck open|It may be jammed with soot; test it by opening and closing it with a diagnostic tool.|Turbo|If the hoses are sound, check the vane mechanism and shaft play.|Injector over-fuelling|Measure the return flow.
Blue smoke, losing oil|Too much oil|Check the dipstick on level ground; it must not be above the upper mark.|Turbo seal|Suspect it if smoke grows when you lift off and press again, and there is a lot of oil in the hose.|Valve stem seal|Look for one puff after long idling or at first start that then stops.|Piston rings|If it smokes all the time, do a compression test.
Engine misfires and shakes|Old spark plugs|Check the mileage at the last change. The last digit of the code gives the cylinder.|Coil|Swap the suspect coil with its neighbour: if the fault moves, the coil is bad.|Air leak|Listen for hissing at idle and look for a cracked hose.|Injector|Check it if coil and plug are good.|Low compression|Measure it if the same cylinder always misfires.
Battery keeps going flat|Battery worn out|Check its age and have it load-tested.|Alternator not charging|With the engine running the terminals should usually show 13.7-14.7 V.|Parasitic drain|Measure once the car is asleep: normally under 50 mA. Then pull the fuses one by one.|Short trips|Try one long drive a week or a battery charger.
Shakes or pulls under braking|Uneven tyre pressures|Set the pressures equal first; it is the cheapest cause.|Disc warped or thin|If the steering shakes only when braking, measure the disc.|Sticking caliper|After a short drive, if one wheel is clearly hotter as you come near, that is the one. Do not touch it, you can be burnt.|Pads oily or worn out|Compare both sides and replace below 2 mm.|Hose blocked inside|Check it if the wheel will not turn after you release the brake.
Shakes at a certain speed|Out of balance|Clean mud and ice off the rim; if that does not help, have the wheels balanced.|Bent rim or bulging tyre|Look at the sidewall and rim edge. Do not drive on a tyre with a bulge.|CV joint|Suspect it if it shakes only under throttle and the boot is split.|Driveshaft or universal joint|Check it on rear-wheel-drive and 4x4 vehicles when the shaking comes from below.
Particulate filter fills often|Only short trips|The filter is not getting hot enough to clean itself; drive at the speed and time in the handbook.|Oil level has risen|Interrupted cleaning puts diesel into the oil. If it is above the upper mark, do not drive until the oil is changed.|EGR or turbo leak|More soot is being made; fix these first.|Differential pressure hose|Look for cracks in the thin hoses to the filter.`;
const enHesap=`Tyre change|See how far off the speedometer will be with a new size.|Current size|New size|Diameter = 2 x width x aspect ratio + rim x 25.4
Speed from engine revs|Find road speed from the gear ratio.|Engine speed|Gear ratio|Transfer case ratio (1 if none)|Final drive ratio|Tyre|Speed = revs / total ratio x tyre circumference. Ratios are in the service manual.
Fuse and cable size|Choose a line for extra lamps, a radio or a compressor.|Power of the load|Voltage|Cable length (one way)|Allowed voltage drop|The fuse is at least 1.25 times the current. The cable must carry the fuse rating and keep the drop within the limit. Figures are for a single thin-wall copper cable in a cool place; in a loom or near the engine choose one size up. Fit the fuse close to the battery.
How long the battery lasts|How many hours will it last with a parasitic drain or something left on?|Battery capacity|Load|Unit|Usable share|Time = capacity x share / current. In the cold and with an old battery it is much shorter.
Electric car charging|Find time and cost.|Battery|Charge now|Target charge|Station power|Power the car accepts|Electricity price|A 10% charging loss is assumed. On DC fast charging, power falls as the battery fills, so the real time is longer. The price is an example; enter your own tariff.
Fuel consumption|Real consumption between two fill-ups.|Distance|Fuel added|Fuel price|Fill to the brim twice and enter the litres of the second fill. The price is an example.
Engine size and compression|Find displacement from bore and stroke.|Bore|Stroke|Number of cylinders|Combustion chamber (one cylinder, with gasket)|Displacement = π/4 x bore² x stroke x cylinders. Ratio = (cylinder + chamber) / chamber.
Torque and power|Convert torque to horsepower.|Torque|Engine speed at this torque|kW = Nm x rpm / 9549, 1 kW = 1.36 PS. Peak torque and peak power do not occur at the same speed.
Unit converter|Convert the unit in your manual.|Value|Unit`;
const enGrup=`Air path|The engine's windpipe: air is filtered, measured, compressed, cooled and shared between the cylinders.
Fuel path|Takes fuel from the tank, pressurises it and sprays it into the cylinder as very fine droplets.
Inside the engine|Mechanical parts that turn combustion pressure into straight-line motion and then rotation.
Exhaust and emissions|Carries burnt gas away, measures it and reduces its harmful parts.
Clutch and gears|Disconnects, connects and gears the engine's power to suit the speed.
Path to the wheels|Shares gearbox output between axles and wheels.
Cooling|Takes surplus combustion heat with water and gives it to the air.
Lubrication|Puts an oil film between moving parts to reduce friction and heat.
Suspension and steering|Keeps the wheels on the ground, absorbs shocks and steers the car.
Brakes|Stop the car by turning motion into heat through friction.
Tyres and wheels|The only part of the car that touches the ground.
Body and recovery|The skeleton that carries the car and the gear that gets it out when stuck.
Power and starting|Stores and makes electricity and gives the engine its first turn.
Control and wiring|The brain that runs the engine and the lines that link it to the parts.
Electric drive|Turns battery electricity into motion, and motion back into electricity when braking.
Battery and charging|Stores, charges, distributes and protects the energy.`;
const enBolum=['Engine, air and fuel','Drivetrain','Cooling and lubrication','Running gear, body and recovery','Electrics and starting','Hybrid and electric cars'];
const enBelirti=['Black smoke','Blue smoke','White smoke','Weak pull','Hard starting','Shaking, misfire','Overheating','Unusual noise','Burning smell','Oil or water leak','Wobble, pulls to one side'];
/* Tek tek karşılıklar: Türkçe=İngilizce */
const enSoz=`Ana sayfa=Home|Oyun=Game|Arızayı bul=Find the fault|Müşteri geldi, suçlu parçayı bul.=A customer is waiting: find the guilty part.|Parçalar=Parts|Ara=Search|Arıza rehberi=Fault finder|Lambalar=Warning lamps|Hesaplayıcılar=Calculators|Usta dili=Workshop slang|Kaynaklar=Sources|Araba sözlüğü=Car dictionary
Motordan vince, bir arabanın parçaları: ne işe yarar, nasıl çalışır, bozulunca ne yapar. Şemada bir parçaya dokun, açıklamasına git.=The parts of a car, from engine to winch: what they do, how they work, what happens when they fail. Tap a part in the diagram to open its page.
Hava=Air|Yakıt=Fuel|Egzoz=Exhaust|Emme=Intake|Sıkıştırma=Compression|Ateşleme=Ignition|Durdur=Pause|Çalıştır=Play|Sonraki adım=Next step
Emme supabı açık, piston iniyor: temiz hava silindire doluyor.=Intake valve open, piston moving down: fresh air fills the cylinder.|İki supap da kapalı, piston çıkıyor: hava sıkışıp ısınıyor.=Both valves closed, piston moving up: air is squeezed and heats up.|Enjektör püskürtüyor, yakıt tutuşuyor ve piston aşağı itiliyor. Güç burada üretilir.=The injector sprays, fuel ignites and pushes the piston down. This is where power is made.|Egzoz supabı açık, piston çıkıyor: yanmış gaz türbine gidiyor.=Exhaust valve open, piston moving up: burnt gas goes to the turbine.
Terim, parça veya arıza kodu ara=Search for a term, part or fault code|Yardımcı sayfalar=Tools|Kendini dene=Test yourself|Her gün yeni 10 soru.=10 new questions every day.|Şikâyetten nedene, sırayla kontrol.=From symptom to cause, step by step.|Gösterge lambaları=Warning lamps|Hangisi yanınca durulur?=Which one means stop?|Lastik, kablo, şarj, yakıt, birim.=Tyres, cable, charging, fuel, units.|Sanayide duyulan sözlerin anlamı.=What Turkish mechanics' words mean.
Genel bilgi içindir. Onarımda aracın kendi servis kitabı esas alınır.=For general information. For repairs, follow the vehicle's own service manual.|Belirtiden bul (birden çok seçebilirsin)=Find by symptom (you can choose several)|Filtreleri temizle=Clear filters|Eşleşen terim yok. Daha kısa bir kelime dene veya seçili belirtiyi kaldır.=No match. Try a shorter word or remove a symptom.|Önceki sayfa=Previous page|Sonraki sayfa=Next page
Şikâyetini seç, kolay ve ucuz kontrolden başla. Sıra genel bir yol gösterir; aracın servis kitabı önce gelir.=Choose the symptom and start with the easy, cheap checks. The order is a general guide; the service manual comes first.|Kontak açılınca birçoğunun yanıp sönmesi normaldir. Önemli olan, motor çalışırken yanık kalandır. Simge ve renk markaya göre değişebilir.=It is normal for many to light up briefly with the ignition. What matters is the one that stays on with the engine running. Symbols and colours can vary by make.|Değerleri değiştir, sonuç hemen güncellenir. Örnek değerler dolu gelir; yazdıkların bu tarayıcıda kalır.=Change the values and the result updates at once. Example values are filled in; what you type stays in this browser.|Sanayide duyulan sözler ve gerçek anlamları. Söze dokununca ilgili karta gidersin.=Words heard in Turkish workshops and what they really mean. Tap a word to open its card.
Kırmızı: dur=Red: stop|Sarı: ilgilen=Amber: attend to it|Yeşil ve mavi: bilgi=Green and blue: information|Güvenli yerde dur ve nedenine bak. Yağ, hararet ve fren lambasında sorun çözülmeden araç sürülmez.=Stop in a safe place and find out why. With the oil, temperature or brake lamp on, do not drive until it is fixed.|Araç gider ama ertelenmez. Motor lambası yanıp sönüyorsa durum ciddidir.=The car drives, but do not put it off. A flashing engine lamp is serious.|Bir sistemin açık olduğunu gösterir.=Shows that a system is on.|İlgili kart=Related card
Nasıl çalışır, arızası ne?=How it works and fails|Nasıl çalışır=How it works|Parçaları=Its parts|Arızalanınca=When it fails|Sık görülen kod=Common code|İlgili:=Related:|Kaydet=Save|Kaydedildi=Saved|Özeti kopyala=Copy summary|Kopyalandı=Copied|Kopyalanamadı, metni elle seç=Could not copy, select the text by hand|Kaydettiklerin:=Saved:|Son baktıkların:=Recently viewed:
Günün testi=Daily test|Parçayı tanı=Name the part|Görevden bul=Guess from its job|Gösterge lambası=Warning lamp|Her gün yeni 10 soru: parça, görev, lamba ve usta sözü karışık.=10 new questions every day: a mix of parts, jobs, lamps and workshop slang.|Yazıları silinmiş çizimi gör, parçanın adını bul. Cevaptan sonra etiketler görünür.=See a drawing without labels and name the part. The labels appear after you answer.|Parçanın ne iş yaptığını oku, adını bul.=Read what the part does and name it.|Göstergedeki simgenin anlamını bul.=Find the meaning of the dashboard symbol.|Sanayide duyduğun sözün anlamını bul.=Find the meaning of a Turkish workshop word.|Yanlış bildiklerin burada birikir, doğru bilince listeden çıkar.=Your wrong answers collect here and leave the list once you get them right.|Bölüm=Chapter|Bütün bölümler=All chapters|Başla=Start|Bu parça hangisi?=Which part is this?|Bu hangi parçanın işi?=Which part does this job?|Bu lamba neyi anlatır?=What does this lamp mean?|Doğru.=Correct.|Sonraki soru=Next question|Sonucu gör=See result|Yanlışları tekrar sor=Ask the wrong ones again|Yeni test seç=Choose a new test|Hepsi doğru.=All correct.|İyi gidiyorsun, aşağıdakilere bir daha bak.=Going well; look at these again.|Aşağıdaki kartları okuyup yeniden dene.=Read the cards below and try again.
Gösterge 100 derken gerçek hız=Real speed when the dial shows 100|Çap=Diameter|Yerden yükseklik=Ground clearance|Yeni lastik=New tyre|Dikkat=Note|Fark %3’ten büyük. Hız göstergesi, sürtme payı ve ruhsata uygunluk ayrıca kontrol edilir.=The difference is over 3%. Check speedometer error, rubbing clearance and legal approval.|Hız=Speed|Toplam oran=Total ratio|Tekerlek devri=Wheel speed|Akım=Current|En az kablo kesiti=Minimum cable size|Gerilim düşümü=Voltage drop|Sonuç=Result|Bu akım için hazır tablo yetmez. Hat, üretici kılavuzuna göre seçilmeli.=This current is beyond the table. Choose the line from the maker's guide.|25 mm² bile yetmiyor. Hattı kısalt veya 24 V düşün.=Even 25 mm² is not enough. Shorten the line or consider 24 V.|Süre=Time|Harcanan=Used|Çalışan güç=Working power|Bataryaya giren=Into the battery|Maliyet=Cost|Tüketim=Consumption|Kilometre maliyeti=Cost per km|100 km maliyeti=Cost per 100 km|Bir litreyle=On one litre|Motor hacmi=Displacement|Sıkıştırma oranı=Compression ratio|Bir silindir=One cylinder|Tip=Type|Kare motor=Square engine|Uzun strok=Long stroke|Kısa strok=Short stroke|Güç=Power|Kilovat=Kilowatts|Basınç=Pressure|Kilopaskal=Kilopascals|Tork=Torque|İngiliz birimi=Imperial|Uzunluk=Length
Lastik ölçüsünü 265/70 R17 biçiminde yaz.=Enter the tyre size like 265/70 R17.|Sıfırdan büyük bir sayı gir.=Enter a number greater than zero.|Oran en çok 100 olabilir.=The share can be 100 at most.|Hedef, şimdiki doluluktan büyük ve en çok 100 olmalı.=The target must be above the current charge and at most 100.|Fiyat boş kalmasın; bilmiyorsan 0 yaz.=Do not leave the price empty; enter 0 if unknown.|Bir sayı gir.=Enter a number.|Değerleri kontrol et.=Check the values.|d/d=rpm|TL/kWh=TRY/kWh|TL/L=TRY/L|kW → BG=kW → PS|BG → kW=PS → kW|inç → mm=in → mm|mm → inç=mm → in
Örnek: turbo, segman, P0299=Example: turbo, piston ring, P0299|Sayfalar=Pages|Bölümler=Chapters|Sistemler=Systems|Sayfa geçişi=Page navigation|Turbolu dizel motorda havanın, yakıtın ve egzozun izlediği yol=Path of air, fuel and exhaust in a turbo diesel engine|Adı sorulan parçanın çizimi=Drawing of the part to name
Katlı eleman=Pleated element|Filtre kabı=Housing|Conta=Gasket|Soket=Connector|Sıcak tel=Hot wire|Ölçüm borusu=Measuring duct|Mil ve yatak=Shaft and bearings|Hava kanalları=Air passages|Yan tank=End tank|Sıcak=Hot|Soğuk=Cold|Disk=Disc|Mil=Shaft|Sensör=Sensor|Hazne=Chamber|Kanal=Runner|Conta yüzeyi=Gasket face|Esnek zar=Membrane|Ölçüm ucu=Port|Temiz hava=Clean air|Boru=Pipe|Termistör=Thermistor|Koruma=Guard|İki sinyal=Two signals|Kâğıt eleman=Paper element|Biriken su=Collected water|Tahliye vidası=Drain screw|Pompa=Pump|Süzgeç=Strainer|Şamandıra=Float|Kam=Cam|Ayar valfi=Control valve|Ray=Rail|Valf=Valve|Enjektörler=Injectors|Bobin=Coil|İğne=Needle|Meme=Nozzle|Silindir=Cylinder|Su tapası=Core plug|Gövde=Body|Buji / enjektör yeri=Plug / injector seat|Yanma halkası=Fire ring|Su deliği=Water hole|Yağ deliği=Oil hole|Tepe=Crown|Segman yuvası=Ring groove|Pim=Pin|Etek=Skirt|Kompresyon=Compression|Sıyırıcı=Scraper|Yağ=Oil|Ağız aralığı=End gap|Küçük uç=Small end|Yatak=Bearing|Kep=Cap|Kol muylusu=Crankpin|Ana muylu=Main journal|Karşı ağırlık=Counterweight|Volan=Flywheel|Muylu=Journal|Dişli=Gear|Yay=Spring|Keçe=Seal|Tabla=Head|Sap=Stem|Eksantrik dişlisi=Cam sprocket|Kayış=Belt|Krank dişlisi=Crank sprocket|Gergi=Tensioner|Buji=Spark plug|Kızdırma=Glow plug|Porselen=Porcelain|Elektrot=Electrodes|Isıtıcı uç=Heating tip|Flanş=Flange|Kol=Arm|Türbine=To turbine|Kablo=Cable|Uç=Tip
Kaplamalı petek=Coated core|Çelik gövde=Steel shell|Gözenekli duvar=Porous wall|Kurum=Soot|Kapalı uç=Closed end|Delikli boru=Perforated pipe|Odacık=Chamber|SCR katalizörü=SCR catalyst|NOx girer=NOx in|N2 + su=N2 + water|Baskı=Pressure plate|Bilya=Bearing|Şanzıman mili=Gearbox shaft|Yüzey=Friction face|Cıvatalar=Bolts|Giriş=Input|Çıkış=Output|Senkromeç=Synchro|Planet dişliler=Planetary gears|Arka aks=Rear axle|Ön aks=Front axle|Motordan=From engine|Zincir=Chain|İstavroz=U-joint|Kayar kaplin=Sliding yoke|Mahruti=Pinion|Ayna dişli=Crown wheel|Aks=Axle|İstavroz dişli=Spider gear|Kilit açık=Unlocked|Kilitli=Locked|Biri boşa döner=One spins|İkisi birden çeker=Both pull|Freze=Splines|Körük=Boot|Bilye=Ball|Dış kovan=Housing|Porya ucu=Hub end|Kadran=Dial|Bijon=Wheel bolt|2 çeker=2 driven|4 çeker=4 driven|Haç gövde=Cross|Yüksük=Cap|İğne masura=Needle rollers|Halka yay=Garter spring|Dudak=Lip|Kapak=Cap|Petek=Core|Sıcak su=Hot water|Soğuk su=Cold water|Çark=Impeller|Su girişi=Water in|Motora=To engine|Soğuk: kapalı=Cold: closed|Sıcak: açık=Hot: open|Su motorda döner=Stays in engine|Su radyatöre gider=Goes to radiator|Göbek=Hub|Kanat=Blade|Kasa=Shroud|Saf su=Pure water|%30=30%|%50=50%|Donma noktası (yaklaşık)=Freezing point (approx.)|Basınçlı kapak=Pressure cap|Antifrizli su=Coolant|Diş=Tooth|Karterden=From sump|Kâğıt=Paper|Baypas=Bypass|Çubuk=Bar|Tapa=Drain plug|Tekne=Pan|Yağ kanalı=Oil gallery|Basınç sensörü=Pressure sensor|Seviye sensörü=Level sensor|Plakalar=Plates|Sıcak yağ=Hot oil|Su=Water|Serin yağ=Cool oil|Delikli piston=Piston with holes|Gaz=Gas|Helezon=Coil spring|Makas=Leaf spring|Yaprak=Leaf|Burç=Bush|Salıncak=Control arm|Rotil=Ball joint|Lastik=Tyre|Pinyon=Pinion|Kremayer=Rack|Rot başı=Tie rod end|Askı rotu=Drop link|Dış bilezik=Outer race|İç bilezik=Inner race|Aks deliği=Axle bore|Kasnak=Pulley|Kanatlar=Vanes|Depo=Tank|Kutuya=To steering|Kaliper=Caliper|Hortum=Hose|Sürtünme malzemesi=Friction material|Çelik plaka=Steel plate|İkaz sacı=Wear tab|Tambur=Drum|Pabuç=Shoe|Dişli halka=Toothed ring|Hidrolik ünite=Hydraulic unit|Bas-bırak=Apply-release|Hidrolik deposu=Fluid reservoir|İki ayrı devre=Two circuits|Çelik tel=Steel cable|Denge=Equaliser|Arka frenler=Rear brakes|Kuru=Dry|Nemli=Wet|Fren basılı=Brake on|Buzda patinaj=Spins on ice|Güç buraya=Power here|Diferansiyel=Differential|Merkez=Master cyl.|Ön: tam basınç=Front: full|Limitör=Valve|Arka: kısılmış=Rear: reduced|Çelik boru=Steel pipe|Rekor=Union|Esnek hortum=Flexible hose|Örgü=Braid|Düğme=Button|Dişli kutusu=Gearbox|Vidalı mil=Screw|Hava tankı=Air tank|Pedal valfi=Pedal valve|Fren körüğü=Brake chamber|Kampana=Drum|Direnç geriye çeker=Drag holds back|1. vites: güçlü=1st gear: strong|5. vites: zayıf=5th gear: weak|Sırt=Tread|Yanak=Sidewall|Jant=Rim|Çavuş=Paddle|Enine zincir=Cross chain|Yan halka=Side ring|Kenar=Flange|Göbek deliği=Centre bore|Bijon deliği=Bolt hole|Ağır nokta=Heavy spot|Ağırlık=Weight|Statik: zıplar=Static: hops|Dinamik: yalpalar=Dynamic: wobbles|Boyuna kiriş=Side rail|Travers=Cross member|Kaput=Bonnet|Tavan=Roof|Kapı=Door|Çamurluk=Wing|Kılavuz=Fairlead|Halat ve kanca=Rope and hook|Esneyen halat=Stretching rope|D kilit=Shackle|Şase kancası=Chassis hook|Halat esner, darbeyi yumuşatır=The rope stretches and softens the shock|Dişler=Teeth|Tutma yeri=Handle
+ artı=+ positive|- eksi=- negative|Hücreler ve plakalar=Cells and plates|Otomatik=Solenoid|Elektrik motoru=Electric motor|Akü=Battery|Tel=Element|Sigorta=Fuse|Röle=Relay|Alternatör=Alternator|Klima=A/C|Krank=Crank|Örgü kablo=Braided cable|Cıvata=Bolt|Gövde sacı=Body metal|Ohm: dar boğaz=Ohm: bottleneck|Amper=Ampere|Watt: yapılan iş=Watt: work done|Seri=Series|Paralel: 12 V=Parallel: 12 V|Gerilim artar=Voltage rises|Kapasite artar=Capacity rises|Kısa devre=Short circuit|Kopukluk=Open circuit|Sigorta atar=Fuse blows|Akım geçmez=No current|1,5 V=1.5 V|Paslı ek=Rusty joint|Lambada 10,5 V=10.5 V at lamp|Aküde 12 V=12 V at battery|12,6 V=12.6 V|Seçme düğmesi=Selector|Tek kablo=One cable|Çene=Jaw|Kablo kesilmez=No cutting|Devir=Speed|Sıcaklık=Temperature|Sensörler=Sensors|Komutlar=Commands|Birincil=Primary|İkincil=Secondary|Çekirdek=Core|Buji lastiği=Plug boot|Tırnak=Locking tab|Kablo demeti=Wiring loom|1-8 üst sıra=1-8 top row|Şase (4, 5)=Ground (4, 5)|Eksik diş=Missing teeth|Motor bloğu=Engine block|Mıknatıs=Magnet|Kontak=Contact|Sıfırlama=Reset|Benzin=Petrol|Sargı=Winding|3 fazlı AC=3-phase AC|Transistör=Transistor|Akım yön değiştirir=Current alternates|Ara dişli=Middle gear|Hızlı=Fast|Yavaş, güçlü=Slow, strong|Frende=Braking|Gazda=Driving|Batarya=Battery|Yüksek gerilim çıkışı=High-voltage outlet|Modül=Module|Soğutma plakası=Cooling plate|Ana kart=Main board|Zayıf hücre=Weak cell|Gerilim ve sıcaklık=Voltage and temperature|Düşürür=Steps down|Sürüş=Traction|Küçük akü=Small battery|DC hızlı şarj=DC fast charging|Araç içi cihaz=Onboard unit|Tip 2: AC uçları=Type 2: AC pins|İki DC ucu=Two DC pins|AC: en çok 22 kW=AC: up to 22 kW|Dışarı=Outside|Kabin=Cabin|Genleşme valfi=Expansion valve|Isıyı alır=Takes heat|Isıyı verir=Gives heat|Ayırıcı açık=Disconnect open|Turuncu kablo=Orange cable|Gaz kelebeği=Throttle|Yakıt pompası=Fuel pump|Krank mili=Crankshaft|Katalizör=Catalyst|Enjektör=Injector|Hava filtresi=Air filter|Kompresör=Compressor|Türbin=Turbine|Intercooler=Intercooler|Turbo=Turbo|AFDC hibrit=AFDC hybrid|AFDC şarjlı hibrit=AFDC plug-in hybrid|Bosch dizel=Bosch diesel|Bosch benzin=Bosch petrol|Avustralya ürün güvenliği=Product Safety Australia`;
