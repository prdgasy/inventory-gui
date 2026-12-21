import type { SandstoneConfig } from 'sandstone'

export default {
  name: 'inventory-gui',
  packs: {
    datapack: {
      description: [ 'A ', { text: 'Sandstone', color: 'gold' }, ' datapack.' ],
      packFormat: 121,
    },
    resourcepack: {
      description: [ 'A ', { text: 'Sandstone', color: 'gold' }, ' resource pack.' ],
      packFormat: 97,
    }
  },
  onConflict: {
    default: 'warn',
  },
  namespace: 'inventory-gui',
  packUid: 'vRnTZbn5',
  mcmeta: 'latest',
  saveOptions: {},
} as SandstoneConfig
