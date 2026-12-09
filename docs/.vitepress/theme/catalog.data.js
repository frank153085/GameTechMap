import { readCatalog } from '../../../scripts/catalog.mjs'
export default { watch:['../../genres/*.md','../../techniques/*.md'], load() { return readCatalog() } }
