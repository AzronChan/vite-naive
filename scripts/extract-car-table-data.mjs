import fs from 'node:fs'

const sourcePath = new URL('../src/components/DataTableDemo.vue', import.meta.url)
const targetPath = new URL('../src/components/carTableData.ts', import.meta.url)

const source = fs.readFileSync(sourcePath, 'utf8')

const match = source.match(
  /data\.value\s*=\s*(\[[\s\S]*?\n\s*\])\s*\n\s*\},\s*3000\);/
)

if (!match) {
  console.error('Could not extract data array from DataTableDemo.vue')
  process.exit(1)
}

const dataArrayLiteral = match[1]

const output = `export type CarTableRow = Record<string, any>\n\nexport const carTableData: CarTableRow[] = ${dataArrayLiteral}\n`

fs.writeFileSync(targetPath, output, 'utf8')
console.log('Wrote carTableData.ts; extracted chars:', dataArrayLiteral.length)
