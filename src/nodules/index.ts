import node from './node'
import list from './list'
import text from './text'
import {register} from './common'
register("list", list)
register("text", text)

export default node