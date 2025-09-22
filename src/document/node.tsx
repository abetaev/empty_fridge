import { useSnapshot } from "valtio"
import type { Node, Nodule } from "./types"
import { registry } from "./config"

type NodeViewProps = { node: Node }
const View = ({ node }: NodeViewProps) => {
    if (!node)
        return null
    const View = useSnapshot(registry)[node.type]?.View
    if (!View) {
        console.warn(`node ${node.type} view unavailable`)
        return null
    }
    // @ts-ignore
    return <View {...{ node }} />
}
type NodeEditProps = { node: Node }
const Edit = ({ node }: NodeEditProps) => {
    if (!node)
        return null
    const Edit = useSnapshot(registry)[node.type]?.Edit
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