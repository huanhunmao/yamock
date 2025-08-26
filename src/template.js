
import Handlebars from 'handlebars';
import { faker } from '@faker-js/faker';

/**
 * Register helpers:
 *  - {{fake "person.firstName"}} -> faker.person.firstName()
 *  - {{now}}                     -> ISO timestamp
 */
Handlebars.registerHelper('fake', function(path) {
  const val = path.split('.').reduce((o,k)=> (o? o[k] : undefined), faker);
  if (typeof val === 'function') return val();
  return val ?? '';
});
Handlebars.registerHelper('now', () => new Date().toISOString());

export function renderTemplate(str, ctx) {
  try {
    const tpl = Handlebars.compile(String(str), { noEscape: true });
    return tpl(ctx);
  } catch (e) {
    return String(str);
  }
}
