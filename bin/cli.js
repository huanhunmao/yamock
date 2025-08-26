
#!/usr/bin/env node
import minimist from 'minimist';
import chalk from 'chalk';
import { loadConfig } from '../src/loadConfig.js';
import { buildServer } from '../src/server.js';

const args = minimist(process.argv.slice(2));
const file = args.file || args.f || 'mock.yml';
const port = Number(args.port || args.p || process.env.PORT || 3000);

try {
  const conf = loadConfig(file);
  const app = buildServer(conf);
  app.listen(port, () => {
    console.log(chalk.cyan(`yamock running on http://localhost:${port}`));
    console.log(chalk.cyan(`config: ${file}`));
  });
} catch (e) {
  console.error(chalk.red('启动失败：'), e.message);
  process.exit(1);
}
