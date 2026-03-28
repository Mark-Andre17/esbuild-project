import { usedFunction } from './utils'

console.log(usedFunction(21));

import('./utils').then(module => {
  console.log('Dynamic import:', module.usedFunction(10));
});