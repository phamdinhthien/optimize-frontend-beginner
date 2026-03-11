const { execSync } = require('child_process')
const path = require('path')

const projects = [
  '3.Code Split',
  '4. Tree Shaking',
  '7. Async Defer/vue3-app',
]

for (const project of projects) {
  const dir = path.join(__dirname, project)
  console.log(`\n=== Building: ${project} ===`)
  execSync('npm install', { cwd: dir, stdio: 'inherit' })
  execSync('npm run build', { cwd: dir, stdio: 'inherit' })
  console.log(`✓ Done: ${project}`)
}

console.log('\n=== All builds complete ===')
