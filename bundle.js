const pack = require('bare-pack-drive')
const Localdrive = require('localdrive')
const os = require('bare-os')
const path = require('bare-path')

async function bundle() {
    const pathname = path.join(os.cwd())
    const target = ['android', 'ios']
    const builtins = []
  const drive = new Localdrive(pathname)
  const bundle = await pack(drive, '/bundle-this/index.js', { target, builtins })
  await drive.put('./app.bundle.mjs', bundle)
}

bundle()