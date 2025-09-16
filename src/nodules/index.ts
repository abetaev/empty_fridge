import node from './node'
import root from './root'
import list from './list'
import text from './text'
import {register} from './common'
register("root", root)
register("list", list)
register("text", text)

export default node