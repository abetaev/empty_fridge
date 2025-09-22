import { useSnapshot } from "valtio"
import type { Node, Nodule } from "./types"
import { registry } from "./config"
import node from './node'
import Init from "./Init"

type RootNode = Node<"root", Node | undefined>
type Props = { node: RootNode }

const View = ({ node: rootNode }: Props) => (
    <node.View node={rootNode.data} />
)
const Edit = ({ node: rootNode }: Props) => {
    useSnapshot(rootNode)
    return (
        <>
            <node.Edit node={rootNode.data} />
            {rootNode.data ?
                <button onClick={() => delete rootNode.data}>x</button> :
                <Init onCreate={node => rootNode.data = node}/>}
        </>
    )
}

export default {
    View,
    Edit
} as Nodule<RootNode>