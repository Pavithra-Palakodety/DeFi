import { access } from 'node:fs/promises'
import { constants } from 'node:fs'
import { spawnSync } from 'node:child_process'

const generatedClientPath = new URL('../src/contracts/DefiAi.ts', import.meta.url)

async function generatedClientExists() {
  try {
    await access(generatedClientPath, constants.R_OK)
    return true
  } catch {
    return false
  }
}

if (await generatedClientExists()) {
  console.log('Generated app client already exists at src/contracts/DefiAi.ts; skipping algokit project link.')
  process.exit(0)
}

const result = spawnSync('algokit', ['project', 'link', '--all'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
})

if (result.error) {
  console.error(`Failed to run algokit: ${result.error.message}`)
  process.exit(1)
}

process.exit(result.status ?? 1)
