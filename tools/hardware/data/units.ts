// The units of measurement that appear in the technical specifications, with a short explanation of each

import type { LocalizedText } from './types.js';

export interface Unit {
  symbol: string;
  /** Finds the unit in the value of a specification */
  pattern: RegExp;
  name: LocalizedText;
  about: LocalizedText;
}

const unit = (symbol: string, pattern: RegExp, bg: [string, string], en: [string, string]): Unit =>
  ({ symbol, pattern, name: { bg: bg[0], en: en[0] }, about: { bg: bg[1], en: en[1] } });

export const UNITS: Unit[] = [
  unit('mm', /\d\s*mm\b/, ['милиметър', 'Дължина. Една хилядна част от метъра.'], ['millimetre', 'Length. One thousandth of a metre.']),
  unit('g', /\d\s*g\b/, ['грам', 'Маса. 1000 грама са един килограм.'], ['gram', 'Mass. 1000 grams make one kilogram.']),
  unit('kg', /\d\s*kg\b/, ['килограм', 'Маса. Равен е на 1000 грама.'], ['kilogram', 'Mass. Equal to 1000 grams.']),
  unit('gf', /\d\s*gf\b/, ['грам-сила', 'Сила, колкото тежи 1 грам. Показва колко силно трябва да се натисне.'], ['gram-force', 'The force of a 1 gram weight. It shows how hard you have to press.']),
  unit('G', /\d\s*G\b/, ['земно ускорение', 'Ускорение. 1 G е колкото ускорението при свободно падане.'], ['standard gravity', 'Acceleration. 1 G equals the acceleration of free fall.']),
  unit('m', /\d\s*m\b/, ['метър', 'Дължина.'], ['metre', 'Length.']),
  unit('V', /\d\s*V\b/, ['волт', 'Електрическо напрежение. AC е променливо, а DC - постоянно напрежение.'], ['volt', 'Electric voltage. AC is alternating and DC is direct voltage.']),
  unit('kV', /\d\s*kV\b/, ['киловолт', 'Електрическо напрежение. Равен е на 1000 волта.'], ['kilovolt', 'Electric voltage. Equal to 1000 volts.']),
  unit('mA', /\d\s*mA\b/, ['милиампер', 'Сила на тока. Една хилядна част от ампера.'], ['milliampere', 'Electric current. One thousandth of an ampere.']),
  unit('W', /\d\s*W\b(?!-)/, ['ват', 'Мощност. Показва колко енергия се използва за една секунда.'], ['watt', 'Power. It shows how much energy is used every second.']),
  unit('Ω', /\d\s*Ω/, ['ом', 'Електрическо съпротивление.'], ['ohm', 'Electrical resistance.']),
  unit('kΩ', /\d\s*kΩ/, ['килоом', 'Електрическо съпротивление. Равен е на 1000 ома.'], ['kilohm', 'Electrical resistance. Equal to 1000 ohms.']),
  unit('MΩ', /\d\s*MΩ/, ['мегаом', 'Електрическо съпротивление. Равен е на един милион ома.'], ['megohm', 'Electrical resistance. Equal to one million ohms.']),
  unit('µF', /µF/, ['микрофарад', 'Електрически капацитет - колко заряд побира кондензаторът. Милионна част от фарада.'], ['microfarad', 'Capacitance - how much charge a capacitor holds. A millionth of a farad.']),
  unit('Hz', /\d\s*Hz\b/, ['херц', 'Честота. Брой повторения за една секунда.'], ['hertz', 'Frequency. The number of repetitions per second.']),
  unit('MHz', /MHz\b/, ['мегахерц', 'Честота. Един милион повторения за секунда.'], ['megahertz', 'Frequency. One million repetitions per second.']),
  unit('MT/s', /MT\/s/, ['мегатрансфера в секунда', 'Брой прехвърляния на данни за секунда (в милиони). При DDR паметта е два пъти повече от тактовата честота.'], ['megatransfers per second', 'Millions of data transfers per second. On DDR memory this is double the clock rate.']),
  unit('µH', /µH/, ['микрохенри', 'Индуктивност - мярка колко енергия в магнитно поле може да натрупа бобината.'], ['microhenry', 'Inductance - how much magnetic energy a coil can store.']),
  unit('ms', /\d\s*ms\b/, ['милисекунда', 'Време. Една хилядна част от секундата.'], ['millisecond', 'Time. One thousandth of a second.']),
  unit('ns', /\d\s*ns\b/, ['наносекунда', 'Време. Една милиардна част от секундата.'], ['nanosecond', 'Time. One billionth of a second.']),
  unit('ppm', /ppm\b/, ['части на милион', 'Относителна грешка. 30 ppm са 0,003 процента.'], ['parts per million', 'Relative error. 30 ppm is 0.003 percent.']),
  unit('nm', /\d\s*nm\b/, ['нанометър', 'Дължина. Милиардна част от метъра. Тук описва цвета на светлината.'], ['nanometre', 'Length. A billionth of a metre. Here it describes the colour of light.']),
  unit('dpi', /dpi\b/i, ['точки на инч', 'Разделителна способност. Колко точки се различават в 2,54 см.'], ['dots per inch', 'Resolution. How many dots fit into 2.54 cm.']),
  unit('IPS', /\d\s*IPS\b/, ['инчове в секунда', 'Скорост. Колко бързо движение следи сензорът.'], ['inches per second', 'Speed. How fast a movement the sensor can follow.']),
  unit('lines/inch', /lines\/inch/, ['линии на инч', 'Колко чертички има в 2,54 см от лентата.'], ['lines per inch', 'How many lines there are in 2.54 cm of the strip.']),
  unit('pl', /\d\s*pl\b/, ['пиколитър', 'Обем. Една трилионна част от литъра.'], ['picolitre', 'Volume. One trillionth of a litre.']),
  unit('KB', /\d\s*KB\b/, ['килобайт', 'Количество информация. 1024 байта.'], ['kilobyte', 'Amount of data. 1024 bytes.']),
  unit('MB', /\d\s*MB\b/, ['мегабайт', 'Количество информация. 1024 килобайта.'], ['megabyte', 'Amount of data. 1024 kilobytes.']),
  unit('GB', /\d\s*GB\b/, ['гигабайт', 'Количество информация. 1024 мегабайта.'], ['gigabyte', 'Amount of data. 1024 megabytes.']),
  unit('bit', /\d-bit\b/, ['бит', 'Най-малката единица информация - 0 или 1.'], ['bit', 'The smallest unit of data - 0 or 1.']),
  unit('M', /\d\s*M(?![\wΩ])/, ['милиона', 'Съкращение за милион.'], ['million', 'Short for million.']),
  unit('cd/m²', /cd\/m²/, ['кандела на квадратен метър', 'Яркост на екрана.'], ['candela per square metre', 'Brightness of a screen.']),
  unit('°', /\d\s*°/, ['градус', 'Мярка за ъгъл. Пълният кръг е 360 градуса.'], ['degree', 'A measure of angle. A full circle is 360 degrees.']),
  unit('%', /\d\s*%/, ['процент', 'Една стотна част от цялото.'], ['percent', 'One hundredth of the whole.']),
  unit('u', /\d\s*u\b/, ['клавиатурна единица', 'Ширина на клавиш. 1u е един обикновен клавиш, около 19 мм.'], ['keyboard unit', 'Width of a key. 1u is one ordinary key, about 19 mm.']),
];

export const findUnits = (value: string): Unit[] => UNITS.filter(item => item.pattern.test(value));
