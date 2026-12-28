import { execSync } from 'node:child_process';

/** Arguments of the `nest g` calls that create each kind of file. */
const generators: Record<string, (name: string) => string[]> = {
  decorator: (name) => [`decorator common/decorators/${name} --flat`],
  repository: (name) => [
    `mo modules/repositories/${name} --no-spec`,
    `pr modules/repositories/${name}/${name}Repository --no-spec --flat`,
  ],
  service: (name) => [
    `mo modules/services/${name} --no-spec`,
    `s modules/services/${name}/${name} --no-spec --flat`,
  ],
  client: (name) => [
    `mo modules/integrations/${name} --no-spec`,
    `pr modules/integrations/${name}/${name}Client --no-spec --flat`,
  ],
  controller: (name) => [`co entrypoints/api/${name} --no-spec`],
};

const [kind = '', name = ''] = process.argv.slice(2);
const generator = generators[kind];

// The name becomes part of a shell command
if (!generator || !/^[a-z][a-z0-9-]*$/i.test(name)) {
  throw new Error('Usage: pnpm --filter api add:<kind> <name>, e.g. add:service bookings');
}

for (const args of generator(name)) {
  execSync(`nest g ${args}`, { stdio: 'inherit' });
}
