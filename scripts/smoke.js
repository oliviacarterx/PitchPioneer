import { existsSync } from 'fs';
import { execSync } from 'child_process';

try {
  execSync('node -v', { stdio: 'ignore' });
  console.log('node ok');
} catch(e){
  console.log('node missing');
}
console.log('repo files present:', existsSync('README.md'));

