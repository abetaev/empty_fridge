import node from './node'
import root from './root'
import list from './list'
import text from './text'
import table from './table'

import { register } from './config'

register("root", root)
register("list", list)
register("text", text)
register("table", table)

export default node

export * from './types'