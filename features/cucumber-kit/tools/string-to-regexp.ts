import { escapeRegExp } from 'lodash';

export function conventStringToRegexp(value: string): RegExp
{
  value = value.replace('*', 'replace_pattern');
  value = escapeRegExp(value);
  value = value.replace('replace_pattern', '(.*)');

  return new RegExp(`^${value}$`);
}
