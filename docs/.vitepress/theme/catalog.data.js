import { readCatalog } from '../../../scripts/catalog.mjs'
export default { watch:['../../genres/*.md','../../techniques/*.md','../../frameworks/*.md','../../features/*.md'], load() { return readCatalog() } }
