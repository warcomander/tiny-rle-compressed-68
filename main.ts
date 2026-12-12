

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
writeFileSync('/output/' + readdirSync('/input')[0].slice(0, -2) + 'out', readFileSync('/input/' + readdirSync('/input')[0], 'utf8').split('\n').slice(1).join('\n').replace(/(.)\1*/g, (line, value) => line.length + value));
