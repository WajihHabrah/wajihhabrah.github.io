// Keys follow the GLB node names, including the original spelling of Champer_Thigh.
const role = (en, sv, ar) => ({ en, sv, ar });
const parts = {
    "Shin Body": role(
        "Forms the lower leg of the model, below the knee joint.",
        "Bildar modellens underben nedanför knäleden.",
        "يمثّل الجزء السفلي من الساق تحت مفصل الركبة."),
    "Thigh Body": role(
        "Forms the upper leg of the model, above the knee joint.",
        "Bildar modellens lår ovanför knäleden.",
        "يمثّل الفخذ فوق مفصل الركبة."),
    "Shin Hinge": role(
        "Connects the lower leg to the knee pivot.",
        "Förbinder underbenet med knäledens rotationsaxel.",
        "يربط الساق بمحور دوران الركبة."),
    "Thigh Hinge": role(
        "Connects the thigh to the knee pivot.",
        "Förbinder låret med knäledens rotationsaxel.",
        "يربط الفخذ بمحور دوران الركبة."),
    "Thigh Locker": role(
        "Secures the thigh section of the assembly.",
        "Håller modellens lårdel på plats.",
        "يثبّت جزء الفخذ في مكانه."),
    "Thigh Rear Container": role(
        "Houses components at the back of the thigh.",
        "Rymmer komponenter på lårets baksida.",
        "يضمّ مكوّنات في الجهة الخلفية للفخذ."),
    "Thigh Rear Cover": role(
        "Closes the compartment at the back of the thigh.",
        "Täcker facket på lårets baksida.",
        "يغطّي الحيّز الخلفي للفخذ."),
    "Champer Thigh": role(
        "Inflates to simulate soft tissue around the thigh.",
        "Fylls med luft för att efterlikna mjukvävnad runt låret.",
        "تنتفخ الحجرة بالهواء لمحاكاة الأنسجة الرخوة حول الفخذ."),

    "Koala BEAR Muscle Build": role(
        "Drives the knee through a 20:1 transmission as one of two opposing actuators.",
        "Driver knäleden med utväxlingen 20:1 som ett av två motverkande ställdon.",
        "أحد مشغّلين متعاكسين يحرّكان الركبة، وتبلغ نسبة التخفيض فيه 20 إلى 1."),
    "Koala BEAR": role(
        "Drives the knee through a 9:1 transmission as one of two opposing actuators.",
        "Driver knäleden med utväxlingen 9:1 som ett av två motverkande ställdon.",
        "أحد مشغّلين متعاكسين يحرّكان الركبة، وتبلغ نسبة التخفيض فيه 9 إلى 1."),
    "KB Flange": role(
        "Provides a mounting point for the Koala BEAR actuator.",
        "Fungerar som fäste för ställdonet Koala BEAR.",
        "توفّر الشفّة موضعًا لتثبيت مشغّل Koala BEAR."),
    "KBMB Flange": role(
        "Provides a mounting point for the Koala BEAR Muscle Build actuator.",
        "Fungerar som fäste för ställdonet Koala BEAR Muscle Build.",
        "توفّر الشفّة موضعًا لتثبيت مشغّل Koala BEAR Muscle Build."),
    "Spiral Spring": role(
        "Flexes as it winds, giving the knee mechanism some compliance.",
        "Fjädrar när den vrids och ger knämekanismen eftergivlighet.",
        "ينثني النابض عند التفافه ليمنح آلية الركبة بعض المرونة."),
    "Spiral Spring Hub": role(
        "Supports the centre of the spiral spring.",
        "Håller spiralfjädern på plats i mitten.",
        "يسند النابض الحلزوني عند مركزه."),
    "Spiral Spring Housing": role(
        "Encloses the spiral spring in the knee mechanism.",
        "Omsluter spiralfjädern i knämekanismen.",
        "يحيط بالنابض الحلزوني داخل آلية الركبة."),

    "Raspberry Pi 5": role(
        "Runs ROS 2 and relays commands and feedback between the knee and Unity.",
        "Kör ROS 2 och förmedlar kommandon och återkoppling mellan knäet och Unity.",
        "يشغّل ROS 2 وينقل الأوامر وبيانات التغذية الراجعة بين الركبة وبيئة Unity."),
    "FeatherS3": role(
        "Collects motion, magnetic field and temperature readings from the leg sensors.",
        "Samlar in mätvärden för rörelse, magnetfält och temperatur från benets sensorer.",
        "يجمع قراءات الحركة والمجال المغناطيسي ودرجة الحرارة من مستشعرات الساق."),
    "IMU Thigh": role(
        "Measures the acceleration and angular velocity of the thigh.",
        "Mäter lårets acceleration och vinkelhastighet.",
        "تقيس وحدة الاستشعار تسارع الفخذ وسرعته الزاويّة."),
    "IMU Shin": role(
        "Measures the acceleration and angular velocity of the lower leg.",
        "Mäter underbenets acceleration och vinkelhastighet.",
        "تقيس وحدة الاستشعار تسارع الساق أسفل الركبة وسرعتها الزاويّة."),
    "Pressure Sensor Thigh": role(
        "Measures air pressure in the thigh chamber.",
        "Mäter lufttrycket i lårets luftkammare.",
        "يقيس ضغط الهواء في حجرة الفخذ."),
    "Pressure Sensor Shin": role(
        "Measures air pressure in the lower leg chamber.",
        "Mäter lufttrycket i underbenets luftkammare.",
        "يقيس ضغط الهواء في حجرة الساق أسفل الركبة."),
    "Pressure Sensor Reservoir": role(
        "Measures the pressure of the air stored in the reservoir.",
        "Mäter lufttrycket i behållaren.",
        "يقيس ضغط الهواء المخزّن في الخزّان."),
    "COM-18732": role(
        "Converts an 8–36 V DC input to a 12 V DC output.",
        "Omvandlar en likspänning på 8–36 V till 12 V.",
        "يحوّل جهد الدخل المستمر من نطاق 8 إلى 36 فولت إلى خرج ثابت قدره 12 فولت."),
    "RP5 Buck Converter Enclosure Bottom": role(
        "Forms the base of the Raspberry Pi voltage converter case.",
        "Bildar botten i höljet för Raspberry Pi-kortets spänningsomvandlare.",
        "يشكّل قاعدة علبة خافض الجهد الخاص بحاسوب Raspberry Pi."),
    "RP5 Buck Converter Enclosure Top": role(
        "Covers the Raspberry Pi voltage converter.",
        "Täcker spänningsomvandlaren för Raspberry Pi.",
        "يغطّي خافض الجهد الخاص بحاسوب Raspberry Pi."),
    "RP5 Drawer": role(
        "Holds the Raspberry Pi 5 in the assembly.",
        "Håller Raspberry Pi 5 på plats i modellen.",
        "يحمل حاسوب Raspberry Pi 5 داخل النموذج."),
    "RP5 Drawer Rear Cover": role(
        "Closes the back of the Raspberry Pi drawer.",
        "Täcker baksidan av lådan för Raspberry Pi.",
        "يغطّي الجهة الخلفية لدرج حاسوب Raspberry Pi."),

    "Solenoid Driver": role(
        "Switches the valves that fill and vent the air chambers.",
        "Styr ventilerna som fyller och tömmer luftkamrarna.",
        "يتحكّم في الصمامات التي تملأ الحجرات بالهواء وتفرّغها منه."),
    "Solenoid Driver Holder": role(
        "Holds the valve driver board in place.",
        "Håller ventilernas drivkort på plats.",
        "يثبّت لوحة تشغيل الصمامات في مكانها."),
    "Solenoid Valve Thigh Supply": role(
        "Controls airflow into the thigh chamber.",
        "Styr luftflödet in i lårets luftkammare.",
        "يتحكّم في تدفّق الهواء إلى حجرة الفخذ."),
    "Solenoid Valve Shin Supply": role(
        "Controls airflow into the lower leg chamber.",
        "Styr luftflödet in i underbenets luftkammare.",
        "يتحكّم في تدفّق الهواء إلى حجرة الساق أسفل الركبة."),
    "Solenoid Valve Thigh Vent": role(
        "Releases air from the thigh chamber to lower its pressure.",
        "Släpper ut luft ur lårets luftkammare för att sänka trycket.",
        "يُخرج الهواء من حجرة الفخذ لخفض الضغط فيها."),
    "Solenoid Valve Shin Vent": role(
        "Releases air from the lower leg chamber to lower its pressure.",
        "Släpper ut luft ur underbenets luftkammare för att sänka trycket.",
        "يُخرج الهواء من حجرة الساق أسفل الركبة لخفض الضغط فيها."),
    "Pneumatics Container": role(
        "Houses the components of the pneumatic system.",
        "Rymmer komponenter i tryckluftssystemet.",
        "يضمّ مكوّنات النظام الهوائي."),
    "Compressor": role(
        "Moves air through the pneumatic system.",
        "Pumpar luft genom det pneumatiska systemet.",
        "يضخّ الهواء عبر النظام الهوائي."),
    "Reservoir": role(
        "Stores air for the pneumatic system in a 100 mL tank.",
        "Lagrar luft för tryckluftssystemet i en behållare på 100 ml.",
        "يخزّن الهواء للنظام الهوائي في خزّان سعته 100 مل."),
    "Check Valve": role(
        "Lets air flow in one direction and blocks reverse flow.",
        "Släpper igenom luft i en riktning och hindrar återflöde.",
        "يسمح بمرور الهواء في اتجاه واحد ويمنع رجوعه."),
    "Reservoir Nipple 6mm": role(
        "Connects the 6 mm air line to the reservoir.",
        "Ansluter 6 mm-slangen till luftbehållaren.",
        "يربط أنبوب الهواء بقطر 6 مم بالخزّان."),
    "Reservoir Nipple 8mm": role(
        "Connects the 8 mm air line to the reservoir.",
        "Ansluter 8 mm-slangen till luftbehållaren.",
        "يربط أنبوب الهواء بقطر 8 مم بالخزّان."),
    "Spare Connector 6mm L": role(
        "A spare elbow fitting for routing a 6 mm hose around a corner.",
        "En extra vinkelkoppling för att leda en 6 mm-slang runt ett hörn.",
        "وصلة احتياطية على شكل زاوية لتغيير مسار خرطوم بقطر 6 مم."),
    "KQ2L06-00A": role(
        "Turns the air line through a right angle.",
        "Vinklar luftledningen 90 grader.",
        "تغيّر الوصلة مسار أنبوب الهواء بزاوية قائمة."),
    "KQ2T06-00A": role(
        "Joins three air lines at a T-shaped junction.",
        "Kopplar ihop tre luftledningar i en T-koppling.",
        "تربط ثلاثة أنابيب هواء في وصلة على شكل حرف T."),
    "KQ2H06-08A": role(
        "Connects the 6 mm and 8 mm air lines.",
        "Kopplar ihop luftslangar med diametrarna 6 och 8 mm.",
        "تصل بين أنبوبَي هواء بقطر 6 مم و8 مم."),
    "Polyurethane Tube OD [6mm] ID [4mm]": role(
        "Carries air between pneumatic components through a 4 mm bore.",
        "Leder luft mellan komponenterna genom en slang med 4 mm innerdiameter.",
        "ينقل الهواء بين المكوّنات عبر مجرى قطره الداخلي 4 مم."),
    "Polyurethane Tube OD [8mm] ID [6mm]": role(
        "Carries air between pneumatic components through a 6 mm bore.",
        "Leder luft mellan komponenterna genom en slang med 6 mm innerdiameter.",
        "ينقل الهواء بين المكوّنات عبر مجرى قطره الداخلي 6 مم."),
    "Silicone Tube OD [6mm] ID [2mm]": role(
        "Provides a flexible air connection with a 2 mm bore.",
        "Ger en flexibel luftförbindelse med 2 mm innerdiameter.",
        "يوفّر وصلة هواء مرنة بقطر داخلي يبلغ 2 مم.")
};

const unknown = role(
    "This component is part of the robotic knee assembly.",
    "Den här komponenten ingår i den robotbaserade knämodellen.",
    "هذا المكوّن جزء من نموذج الركبة الروبوتية.");

export function describePart(name, language) {
    // Blender appends .001, .002, etc. to duplicate fittings and tubes.
    const key = String(name ?? "").replaceAll("_", " ").trim().replace(/\.\d+$/, "").trimEnd();
    const text = Object.hasOwn(parts, key) ? parts[key] : unknown;
    return language === "sv" || language === "ar" ? text[language] : text.en;
}
