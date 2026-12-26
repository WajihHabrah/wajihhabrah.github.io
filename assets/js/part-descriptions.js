// Keys follow the GLB node names, including the original spelling of Champer_Thigh.
const translations = (en, sv, ar) => ({ en, sv, ar });
const labels = {
    "Shin Body": translations("Lower leg body", "Underbenets stomme", "هيكل الساق"),
    "Thigh Body": translations("Thigh body", "Lårets stomme", "هيكل الفخذ"),
    "Shin Hinge": translations("Lower leg hinge", "Underbenets gångjärn", "مفصلة الساق"),
    "Thigh Hinge": translations("Thigh hinge", "Lårets gångjärn", "مفصلة الفخذ"),
    "Thigh Locker": translations("Thigh lock", "Lås för lårdelen", "قفل الفخذ"),
    "Thigh Rear Container": translations("Rear thigh compartment", "Bakre fack i låret", "الحجرة الخلفية للفخذ"),
    "Thigh Rear Cover": translations("Rear thigh cover", "Bakre kåpa på låret", "الغطاء الخلفي للفخذ"),
    "Champer Thigh": translations("Thigh air chamber", "Lårets luftkammare", "حجرة هواء الفخذ"),
    "Koala BEAR Muscle Build": translations("Koala BEAR Muscle Build actuator", "Ställdon Koala BEAR Muscle Build", "مشغّل Koala BEAR Muscle Build"),
    "Koala BEAR": translations("Koala BEAR actuator", "Ställdon Koala BEAR", "مشغّل Koala BEAR"),
    "KB Flange": translations("Koala BEAR flange", "Fläns för Koala BEAR", "شَفَة تثبيت Koala BEAR"),
    "KBMB Flange": translations("Koala BEAR Muscle Build flange", "Fläns för Koala BEAR Muscle Build", "شَفَة تثبيت Koala BEAR Muscle Build"),
    "Spiral Spring": translations("Spiral spring", "Spiralfjäder", "نابض حلزوني"),
    "Spiral Spring Hub": translations("Spiral spring hub", "Nav för spiralfjädern", "محور النابض الحلزوني"),
    "Spiral Spring Housing": translations("Spiral spring housing", "Fjäderhus", "غلاف النابض الحلزوني"),
    "Raspberry Pi 5": translations("Raspberry Pi 5", "Raspberry Pi 5", "حاسوب Raspberry Pi 5"),
    "FeatherS3": translations("FeatherS3 board", "FeatherS3-kort", "لوحة FeatherS3"),
    "IMU Thigh": translations("Thigh inertial measurement unit (IMU)", "Tröghetsmätenhet i låret (IMU)", "وحدة قياس القصور الذاتي في الفخذ (IMU)"),
    "IMU Shin": translations("Lower leg inertial measurement unit (IMU)", "Tröghetsmätenhet i underbenet (IMU)", "وحدة قياس القصور الذاتي في الساق (IMU)"),
    "Pressure Sensor Thigh": translations("Thigh pressure sensor", "Trycksensor i låret", "مستشعر ضغط الفخذ"),
    "Pressure Sensor Shin": translations("Lower leg pressure sensor", "Trycksensor i underbenet", "مستشعر ضغط الساق"),
    "Pressure Sensor Reservoir": translations("Reservoir pressure sensor", "Trycksensor i luftbehållaren", "مستشعر ضغط الخزّان"),
    "COM-18732": translations("Voltage converter COM-18732", "Spänningsomvandlare COM-18732", "محوّل الجهد COM-18732"),
    "RP5 Buck Converter Enclosure Bottom": translations("Raspberry Pi step-down converter case base", "Botten till spänningsomvandlarens hölje (Raspberry Pi)", "قاعدة علبة خافض الجهد لحاسوب Raspberry Pi"),
    "RP5 Buck Converter Enclosure Top": translations("Raspberry Pi step-down converter cover", "Lock till spänningsomvandlaren (Raspberry Pi)", "غطاء خافض الجهد لحاسوب Raspberry Pi"),
    "RP5 Drawer": translations("Raspberry Pi tray", "Hållare för Raspberry Pi", "درج حاسوب Raspberry Pi"),
    "RP5 Drawer Rear Cover": translations("Rear cover of the Raspberry Pi tray", "Bakre kåpa på hållaren för Raspberry Pi", "الغطاء الخلفي لدرج حاسوب Raspberry Pi"),
    "Solenoid Driver": translations("Solenoid valve driver", "Drivkort för magnetventiler", "لوحة تشغيل الصمامات الكهرومغناطيسية"),
    "Solenoid Driver Holder": translations("Valve driver bracket", "Fäste för ventilernas drivkort", "حامل لوحة تشغيل الصمامات"),
    "Solenoid Valve Thigh Supply": translations("Thigh inlet valve", "Inloppsventil för låret", "صمام إدخال الهواء إلى الفخذ"),
    "Solenoid Valve Shin Supply": translations("Lower leg inlet valve", "Inloppsventil för underbenet", "صمام إدخال الهواء إلى الساق"),
    "Solenoid Valve Thigh Vent": translations("Thigh vent valve", "Avluftningsventil för låret", "صمام تنفيس الهواء من الفخذ"),
    "Solenoid Valve Shin Vent": translations("Lower leg vent valve", "Avluftningsventil för underbenet", "صمام تنفيس الهواء من الساق"),
    "Pneumatics Container": translations("Pneumatic system housing", "Hölje för tryckluftssystemet", "علبة مكوّنات النظام الهوائي"),
    "Compressor": translations("Air compressor", "Luftkompressor", "ضاغط الهواء"),
    "Reservoir": translations("Air reservoir", "Luftbehållare", "خزّان الهواء"),
    "Check Valve": translations("Non-return valve", "Backventil", "صمام عدم الرجوع"),
    "Reservoir Nipple 6mm": translations("6 mm reservoir connector", "Anslutning till luftbehållaren, 6 mm", "وصلة الخزّان بقطر 6 مم"),
    "Reservoir Nipple 8mm": translations("8 mm reservoir connector", "Anslutning till luftbehållaren, 8 mm", "وصلة الخزّان بقطر 8 مم"),
    "Spare Connector 6mm L": translations("Spare 6 mm elbow fitting", "Extra vinkelkoppling, 6 mm", "وصلة زاوية احتياطية بقطر 6 مم"),
    "KQ2L06-00A": translations("Elbow fitting KQ2L06-00A", "Vinkelkoppling KQ2L06-00A", "وصلة زاوية KQ2L06-00A"),
    "KQ2T06-00A": translations("T-fitting KQ2T06-00A", "T-koppling KQ2T06-00A", "وصلة ثلاثية KQ2T06-00A"),
    "KQ2H06-08A": translations("Straight reducer KQ2H06-08A", "Rak reduceringskoppling KQ2H06-08A", "وصلة تخفيض مستقيمة KQ2H06-08A"),
    "Polyurethane Tube OD [6mm] ID [4mm]": translations("Polyurethane tube, 6 mm OD × 4 mm ID", "Polyuretanslang, 6 mm utvändigt × 4 mm invändigt", "أنبوب بولي يوريثان بقطر خارجي 6 مم وداخلي 4 مم"),
    "Polyurethane Tube OD [8mm] ID [6mm]": translations("Polyurethane tube, 8 mm OD × 6 mm ID", "Polyuretanslang, 8 mm utvändigt × 6 mm invändigt", "أنبوب بولي يوريثان بقطر خارجي 8 مم وداخلي 6 مم"),
    "Silicone Tube OD [6mm] ID [2mm]": translations("Silicone tube, 6 mm OD × 2 mm ID", "Silikonslang, 6 mm utvändigt × 2 mm invändigt", "أنبوب سيليكون بقطر خارجي 6 مم وداخلي 2 مم")
};

const parts = {
    "Shin Body": translations(
        "Forms the lower leg of the model, below the knee joint.",
        "Bildar modellens underben nedanför knäleden.",
        "يمثّل الساق أسفل مفصل الركبة."),
    "Thigh Body": translations(
        "Forms the upper leg of the model, above the knee joint.",
        "Bildar modellens lår ovanför knäleden.",
        "يمثّل الفخذ فوق مفصل الركبة."),
    "Shin Hinge": translations(
        "Connects the lower leg to the knee pivot.",
        "Förbinder underbenet med knäledens rotationsaxel.",
        "يربط الساق بمحور دوران الركبة."),
    "Thigh Hinge": translations(
        "Connects the thigh to the knee pivot.",
        "Förbinder låret med knäledens rotationsaxel.",
        "يربط الفخذ بمحور دوران الركبة."),
    "Thigh Locker": translations(
        "Secures the thigh section of the assembly.",
        "Håller modellens lårdel på plats.",
        "يثبّت الفخذ في موضعه."),
    "Thigh Rear Container": translations(
        "Houses components at the back of the thigh.",
        "Rymmer komponenterna på lårets baksida.",
        "تضمّ مكوّنات في الجهة الخلفية للفخذ."),
    "Thigh Rear Cover": translations(
        "Closes the compartment at the back of the thigh.",
        "Täcker facket på lårets baksida.",
        "يغطّي الحجرة الخلفية للفخذ."),
    "Champer Thigh": translations(
        "Inflates to simulate soft tissue around the thigh.",
        "Fylls med luft för att efterlikna mjukvävnad runt låret.",
        "تنتفخ الحجرة بالهواء لمحاكاة الأنسجة الرخوة حول الفخذ."),

    "Koala BEAR Muscle Build": translations(
        "Drives the knee through a 20:1 transmission as one of two opposing actuators.",
        "Driver knäleden med utväxlingen 20:1 som ett av två motverkande ställdon.",
        "أحد مشغّلين متعاكسين يحرّكان الركبة، وتبلغ نسبة التخفيض فيه 20 إلى 1."),
    "Koala BEAR": translations(
        "Drives the knee through a 9:1 transmission as one of two opposing actuators.",
        "Driver knäleden med utväxlingen 9:1 som ett av två motverkande ställdon.",
        "أحد مشغّلين متعاكسين يحرّكان الركبة، وتبلغ نسبة التخفيض فيه 9 إلى 1."),
    "KB Flange": translations(
        "Provides a mounting point for the Koala BEAR actuator.",
        "Fungerar som fäste för ställdonet Koala BEAR.",
        "توفّر الشفّة موضعًا لتثبيت مشغّل Koala BEAR."),
    "KBMB Flange": translations(
        "Provides a mounting point for the Koala BEAR Muscle Build actuator.",
        "Fungerar som fäste för ställdonet Koala BEAR Muscle Build.",
        "توفّر الشفّة موضعًا لتثبيت مشغّل Koala BEAR Muscle Build."),
    "Spiral Spring": translations(
        "Flexes as it winds, giving the knee mechanism some compliance.",
        "Fjädrar när den vrids och ger knämekanismen eftergivlighet.",
        "ينثني النابض عند التفافه ليمنح آلية الركبة بعض المرونة."),
    "Spiral Spring Hub": translations(
        "Supports the centre of the spiral spring.",
        "Håller spiralfjäderns mitt på plats.",
        "يسند النابض الحلزوني عند مركزه."),
    "Spiral Spring Housing": translations(
        "Encloses the spiral spring in the knee mechanism.",
        "Omsluter spiralfjädern i knämekanismen.",
        "يحيط بالنابض الحلزوني داخل آلية الركبة."),

    "Raspberry Pi 5": translations(
        "Runs ROS 2 and relays commands and feedback between the knee and Unity.",
        "Kör ROS 2 och förmedlar kommandon och återkoppling mellan knäet och Unity.",
        "يشغّل ROS 2 وينقل الأوامر وبيانات التغذية الراجعة بين الركبة وبيئة Unity."),
    "FeatherS3": translations(
        "Collects motion, magnetic field and temperature readings from the leg sensors.",
        "Samlar in mätvärden för rörelse, magnetfält och temperatur från benets sensorer.",
        "يجمع قراءات الحركة والمجال المغناطيسي ودرجة الحرارة من مستشعرات الساق."),
    "IMU Thigh": translations(
        "Measures the acceleration and angular velocity of the thigh.",
        "Mäter lårets acceleration och vinkelhastighet.",
        "تقيس تسارع الفخذ وسرعته الزاوية."),
    "IMU Shin": translations(
        "Measures the acceleration and angular velocity of the lower leg.",
        "Mäter underbenets acceleration och vinkelhastighet.",
        "تقيس تسارع الساق وسرعتها الزاوية."),
    "Pressure Sensor Thigh": translations(
        "Measures air pressure in the thigh chamber.",
        "Mäter lufttrycket i lårets luftkammare.",
        "يقيس ضغط الهواء في حجرة الفخذ."),
    "Pressure Sensor Shin": translations(
        "Measures air pressure in the lower leg chamber.",
        "Mäter lufttrycket i underbenets luftkammare.",
        "يقيس ضغط الهواء في حجرة الساق."),
    "Pressure Sensor Reservoir": translations(
        "Measures the pressure of the air stored in the reservoir.",
        "Mäter lufttrycket i behållaren.",
        "يقيس ضغط الهواء داخل الخزّان."),
    "COM-18732": translations(
        "Converts an 8–36 V DC input to a 12 V DC output.",
        "Omvandlar en likspänning på 8–36 V till 12 V.",
        "يحوّل جهدًا مستمرًا يتراوح بين 8 و36 فولت إلى جهد مستمر قدره 12 فولت."),
    "RP5 Buck Converter Enclosure Bottom": translations(
        "Forms the base of the Raspberry Pi voltage converter case.",
        "Bildar botten i höljet för Raspberry Pi-kortets spänningsomvandlare.",
        "يشكّل قاعدة علبة خافض الجهد الخاص بحاسوب Raspberry Pi."),
    "RP5 Buck Converter Enclosure Top": translations(
        "Covers the Raspberry Pi voltage converter.",
        "Täcker spänningsomvandlaren för Raspberry Pi.",
        "يغطّي خافض الجهد الخاص بحاسوب Raspberry Pi."),
    "RP5 Drawer": translations(
        "Holds the Raspberry Pi 5 in the assembly.",
        "Håller Raspberry Pi 5 på plats i modellen.",
        "يحمل حاسوب Raspberry Pi 5 داخل النموذج."),
    "RP5 Drawer Rear Cover": translations(
        "Covers the back of the Raspberry Pi tray.",
        "Täcker baksidan av hållaren för Raspberry Pi.",
        "يغطّي الجهة الخلفية لدرج حاسوب Raspberry Pi."),

    "Solenoid Driver": translations(
        "Switches the valves that fill and vent the air chambers.",
        "Styr ventilerna som fyller och tömmer luftkamrarna.",
        "يتحكّم في الصمامات التي تملأ الحجرات بالهواء وتفرّغها منه."),
    "Solenoid Driver Holder": translations(
        "Holds the valve driver board in place.",
        "Håller ventilernas drivkort på plats.",
        "يثبّت لوحة تشغيل الصمامات في مكانها."),
    "Solenoid Valve Thigh Supply": translations(
        "Controls airflow into the thigh chamber.",
        "Styr luftflödet in i lårets luftkammare.",
        "يتحكّم في تدفّق الهواء إلى حجرة الفخذ."),
    "Solenoid Valve Shin Supply": translations(
        "Controls airflow into the lower leg chamber.",
        "Styr luftflödet in i underbenets luftkammare.",
        "يتحكّم في تدفّق الهواء إلى حجرة الساق."),
    "Solenoid Valve Thigh Vent": translations(
        "Releases air from the thigh chamber to lower its pressure.",
        "Släpper ut luft ur lårets luftkammare för att sänka trycket.",
        "يسمح بخروج الهواء من حجرة الفخذ لخفض الضغط فيها."),
    "Solenoid Valve Shin Vent": translations(
        "Releases air from the lower leg chamber to lower its pressure.",
        "Släpper ut luft ur underbenets luftkammare för att sänka trycket.",
        "يسمح بخروج الهواء من حجرة الساق لخفض الضغط فيها."),
    "Pneumatics Container": translations(
        "Houses the components of the pneumatic system.",
        "Rymmer komponenter i tryckluftssystemet.",
        "يضمّ مكوّنات النظام الهوائي."),
    "Compressor": translations(
        "Moves air through the pneumatic system.",
        "Pumpar luft genom tryckluftssystemet.",
        "يضخّ الهواء عبر النظام الهوائي."),
    "Reservoir": translations(
        "Stores air for the pneumatic system in a 100 mL tank.",
        "Rymmer 100 ml luft för tryckluftssystemet.",
        "يخزّن الهواء المضغوط وتبلغ سعته 100 مل."),
    "Check Valve": translations(
        "Lets air flow in one direction and blocks reverse flow.",
        "Släpper igenom luft i en riktning och hindrar återflöde.",
        "يسمح بمرور الهواء في اتجاه واحد ويمنع رجوعه."),
    "Reservoir Nipple 6mm": translations(
        "Connects the 6 mm air line to the reservoir.",
        "Ansluter 6 mm-slangen till luftbehållaren.",
        "يربط أنبوب الهواء بقطر 6 مم بالخزّان."),
    "Reservoir Nipple 8mm": translations(
        "Connects the 8 mm air line to the reservoir.",
        "Ansluter 8 mm-slangen till luftbehållaren.",
        "يربط أنبوب الهواء بقطر 8 مم بالخزّان."),
    "Spare Connector 6mm L": translations(
        "A spare elbow fitting for routing a 6 mm hose around a corner.",
        "En extra vinkelkoppling för att leda en 6 mm-slang runt ett hörn.",
        "وصلة احتياطية على شكل زاوية لتغيير مسار خرطوم بقطر 6 مم."),
    "KQ2L06-00A": translations(
        "Turns the air line through a right angle.",
        "Vinklar luftledningen 90 grader.",
        "تغيّر الوصلة مسار أنبوب الهواء بزاوية قائمة."),
    "KQ2T06-00A": translations(
        "Joins three air lines at a T-shaped junction.",
        "Kopplar ihop tre luftledningar i en T-koppling.",
        "تربط ثلاثة أنابيب هواء في وصلة على شكل حرف T."),
    "KQ2H06-08A": translations(
        "Connects the 6 mm and 8 mm air lines.",
        "Kopplar ihop luftslangar med diametrarna 6 och 8 mm.",
        "تصل أنبوب هواء قطره 6 مم بأنبوب آخر قطره 8 مم."),
    "Polyurethane Tube OD [6mm] ID [4mm]": translations(
        "Carries air between pneumatic components through a 4 mm bore.",
        "Leder luft mellan komponenterna genom en slang med 4 mm innerdiameter.",
        "ينقل الهواء بين المكوّنات عبر مجرى قطره الداخلي 4 مم."),
    "Polyurethane Tube OD [8mm] ID [6mm]": translations(
        "Carries air between pneumatic components through a 6 mm bore.",
        "Leder luft mellan komponenterna genom en slang med 6 mm innerdiameter.",
        "ينقل الهواء بين المكوّنات عبر مجرى قطره الداخلي 6 مم."),
    "Silicone Tube OD [6mm] ID [2mm]": translations(
        "Provides a flexible air connection with a 2 mm bore.",
        "Ger en flexibel luftförbindelse med 2 mm innerdiameter.",
        "يوفّر وصلة هواء مرنة بقطر داخلي يبلغ 2 مم.")
};

const unknown = translations(
    "This component is part of the robotic knee assembly.",
    "Den här komponenten ingår i den robotbaserade knämodellen.",
    "هذا المكوّن جزء من نموذج الركبة الروبوتية.");

function partKey(name) {
    // Blender adds .001, .002, etc. to duplicate fittings and tubes.
    const raw = String(name ?? "").replaceAll("_", " ").trim();
    const suffix = raw.match(/\.\d+$/)?.[0] ?? "";
    return { key: raw.slice(0, raw.length - suffix.length).trimEnd(), suffix };
}

export function partLabel(name, language) {
    const { key, suffix } = partKey(name);
    const label = Object.hasOwn(labels, key) ? labels[key] : null;
    const title = label?.[language] || label?.en || key;
    return suffix ? `${title} (${suffix.slice(1)})` : title;
}

export function describePart(name, language) {
    const { key } = partKey(name);
    const text = Object.hasOwn(parts, key) ? parts[key] : unknown;
    return text[language] || text.en;
}
