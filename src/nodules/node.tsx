import { useSnapshot } from "valtio"
import type { Node, Nodule } from "../core"
import { configuration } from "./common"

type NodeViewProps = { node: Node }
const View = ({ node }: NodeViewProps) => {
    const View = useSnapshot(configuration)[node.type]?.View
    if (!View) {
        console.warn(`node ${node.type} view unavailable`)
        return null
    }
    // @ts-ignore
    return <View {...{ node }} />
}
type NodeEditProps = { node: Node }
const Edit = ({ node }: NodeEditProps) => {
    const Edit = useSnapshot(configuration)[node.type]?.Edit
    if (!Edit) {
        console.warn(`node ${node.type} edit unavailable`)
        return null
    }
    // @ts-ignore
    return <Edit {...{ node }} />
}

export default {
    View,
    Edit
} as Nodule<Node>