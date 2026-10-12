import { parseApiEnvironment, type ApiEnvironment } from '@pdp/validation';

let configuration: ApiEnvironment | undefined;

export function loadApiConfiguration(): ApiEnvironment {
  configuration ??= parseApiEnvironment(process.env);
  return configuration;
}
