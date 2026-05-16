import fs from 'fs';
import path from 'path';
import { pool } from './connection';

async function migrate() {
  const dir = path.join(__dirname, 'migrations');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.sql')).sort();
  for (const file of files) {
    const sql = fs.readFileSync(path.join(dir, file), 'utf-8');
    console.log(`Aplicando ${file}...`);
    await pool.query(sql);
  }
  await pool.end();
  console.log('Migrations concluídas.');
}

migrate().catch(err => {
  console.error(err);
  process.exit(1);
});
