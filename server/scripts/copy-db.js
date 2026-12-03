#!/usr/bin/env node
// Copies the users table from one PostgreSQL database to another (for example Render -> Neon).
// Works between any two Postgres URLs and needs no pg_dump/psql, so it also covers future moves.
//
//   SOURCE_URL="postgresql://...render..." TARGET_URL="postgresql://...neon..." node scripts/copy-db.js
//
// Add --replace to wipe and overwrite a target that already contains users.
//
// The target gets the schema from schema.sql first (safe on an empty database). Only `users` is copied:
// `sessions` rows are short-lived duel records that nobody needs after a game.
// The source is only read. Passwords are never printed (only host names).
const fs = require('fs')
const path = require('path')
const { Client } = require('pg')

const { SOURCE_URL, TARGET_URL } = process.env
const replace = process.argv.includes('--replace')

if (!SOURCE_URL || !TARGET_URL) {
  console.error('Set SOURCE_URL and TARGET_URL (see the comment at the top of this file).')
  process.exit(1)
}
if (SOURCE_URL === TARGET_URL) {
  console.error('SOURCE_URL and TARGET_URL are the same database. Refusing.')
  process.exit(1)
}

const host = (url) => { try { return new URL(url).hostname } catch { return '(unparseable url)' } }
// Render's external URLs require TLS but do not say so in the URL. Local databases do not use TLS.
const sslFor = (url) => (/sslmode=|localhost|127\.0\.0\.1/.test(url) ? undefined : { rejectUnauthorized: false })
const quote = (name) => '"' + name.replace(/"/g, '""') + '"'

async function main() {
  const src = new Client({ connectionString: SOURCE_URL, ssl: sslFor(SOURCE_URL) })
  const dst = new Client({ connectionString: TARGET_URL, ssl: sslFor(TARGET_URL) })
  await src.connect()
  await dst.connect()
  console.log(`source: ${host(SOURCE_URL)}\ntarget: ${host(TARGET_URL)}`)

  try {
    // 1) make sure the target has the schema
    await dst.query(fs.readFileSync(path.join(__dirname, '..', 'schema.sql'), 'utf8'))

    // 2) never silently mix into existing data
    const existing = Number((await dst.query('SELECT COUNT(*) AS n FROM users')).rows[0].n)
    if (existing > 0 && !replace) {
      throw new Error(`the target already has ${existing} users. Re-run with --replace to overwrite them.`)
    }

    // 3) read everything from the source
    const { rows, fields } = await src.query('SELECT * FROM users ORDER BY id')
    const targetCols = new Set(
      (await dst.query(
        "SELECT column_name FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'users'"
      )).rows.map((r) => r.column_name)
    )
    const cols = fields.map((f) => f.name).filter((c) => targetCols.has(c))
    const ignored = fields.map((f) => f.name).filter((c) => !targetCols.has(c))
    if (ignored.length) console.log('source columns not in the target schema (skipped):', ignored.join(', '))
    console.log(`copying ${rows.length} users (${cols.length} columns each)...`)

    // 4) write in one transaction: either everything arrives or nothing does
    await dst.query('BEGIN')
    try {
      if (existing > 0) await dst.query('TRUNCATE users RESTART IDENTITY')
      const BATCH = 200
      for (let i = 0; i < rows.length; i += BATCH) {
        const batch = rows.slice(i, i + BATCH)
        const values = []
        const tuples = batch.map((row) => '(' + cols.map((c) => { values.push(row[c]); return '$' + values.length }).join(',') + ')')
        await dst.query(`INSERT INTO users (${cols.map(quote).join(',')}) VALUES ${tuples.join(',')}`, values)
      }
      // new sign-ups must continue after the highest copied id, not collide with it
      await dst.query(
        `SELECT setval(pg_get_serial_sequence('users', 'id'),
                       GREATEST((SELECT COALESCE(MAX(id), 0) FROM users), 1),
                       (SELECT COUNT(*) > 0 FROM users))`
      )
      await dst.query('COMMIT')
    } catch (err) {
      await dst.query('ROLLBACK')
      throw err
    }

    // 5) prove it: compare row counts and checksums on both sides
    const check = `SELECT COUNT(*)::int AS n, COALESCE(SUM(id), 0)::bigint AS ids,
                          COALESCE(SUM(best_solo_score), 0)::float AS solo, COALESCE(SUM(duel_victories), 0)::int AS wins,
                          COALESCE(MD5(STRING_AGG(username || password_hash, ',' ORDER BY id)), '') AS creds
                     FROM users`
    const a = (await src.query(check)).rows[0]
    const b = (await dst.query(check)).rows[0]
    const same = ['n', 'ids', 'solo', 'wins', 'creds'].every((k) => String(a[k]) === String(b[k]))
    console.log(`verify  source: ${a.n} users   target: ${b.n} users   checksums ${same ? 'MATCH' : 'DO NOT MATCH'}`)
    if (!same) throw new Error('verification failed: the target does not match the source')
    console.log('done.')
  } finally {
    await src.end()
    await dst.end()
  }
}

main().catch((err) => {
  console.error('FAILED:', err.message)
  process.exit(1)
})
