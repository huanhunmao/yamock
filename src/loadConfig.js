
import fs from 'fs';
import YAML from 'yaml';

export function loadConfig(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const conf = YAML.parse(raw);
  if (!conf) throw new Error('配置为空');
  if (!Array.isArray(conf.routes)) throw new Error('配置需包含 routes 数组');
  return conf;
}
