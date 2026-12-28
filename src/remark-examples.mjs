import fs from 'node:fs';
import path from 'node:path';
import { getExample } from '../.sequelize/v7/dev/get-example.mjs';

export function remarkExamples({ dir }) {
  const visit = node => {
    const match =
      node.type === 'code' && /^([\w./-]+)#([\w-]*)(?: (\+imports))?$/.exec(node.meta ?? '');
    if (match) {
      const [, file, name, imports] = match;
      const source = fs.readFileSync(path.join(dir, `${file}.ts`), 'utf8');
      node.value = getExample(source, name, { imports: Boolean(imports) });
      node.meta = null;
    }

    for (const child of node.children ?? []) {
      visit(child);
    }
  };

  return visit;
}
