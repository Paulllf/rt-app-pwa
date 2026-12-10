// Sammelt alle Musterantworten. Neue Inhaltsdateien hier importieren (und in sw.js FILES eintragen).
import { ANTWORTEN as grundlagen } from './theorie-grundlagen.js';
import { ANTWORTEN as glieder } from './theorie-glieder.js';
import { ANTWORTEN as sps } from './sps-theorie.js';
import { ANTWORTEN as python } from './python-theorie.js';
import { ANTWORTEN as ergaenzung } from './theorie-ergaenzung.js';

import { ANTWORTEN as v01 } from './vorlesung-01.js';
import { ANTWORTEN as v02 } from './vorlesung-02.js';
import { ANTWORTEN as v03 } from './vorlesung-03.js';
import { ANTWORTEN as v04 } from './vorlesung-04.js';
import { ANTWORTEN as v05 } from './vorlesung-05.js';
import { ANTWORTEN as v06 } from './vorlesung-06.js';
import { ANTWORTEN as v07 } from './vorlesung-07.js';
import { ANTWORTEN as v08 } from './vorlesung-08.js';
import { ANTWORTEN as v09 } from './vorlesung-09.js';
import { ANTWORTEN as v10 } from './vorlesung-10.js';
import { ANTWORTEN as v11 } from './vorlesung-11.js';

import { ANTWORTEN as uk02n } from './uk-02n.js';
import { ANTWORTEN as uk01 } from './uk-01.js';
import { ANTWORTEN as uk02 } from './uk-02.js';
import { ANTWORTEN as uk03 } from './uk-03.js';
import { ANTWORTEN as uk04 } from './uk-04.js';
import { ANTWORTEN as uk05 } from './uk-05.js';
import { ANTWORTEN as uk06 } from './uk-06.js';
import { ANTWORTEN as uk07 } from './uk-07.js';
import { ANTWORTEN as uk08 } from './uk-08.js';

export const ANTWORTEN = [...grundlagen, ...glieder, ...ergaenzung, ...sps, ...python,
  ...v01, ...v02, ...v03, ...v04, ...v05, ...v06, ...v07, ...v08, ...v09, ...v10, ...v11,
  ...uk02n, ...uk01, ...uk02, ...uk03, ...uk04, ...uk05, ...uk06, ...uk07, ...uk08];
