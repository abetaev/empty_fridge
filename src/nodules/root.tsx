import { useSnapshot } from "valtio"
import type { Node, Nodule } from "../core"
import { configuration } from "./common"
import node from './node'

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
            {rootNode.data ? <button onClick={() => delete rootNode.data}>x</button> :
                Object.entries(configuration)
                    .filter(([_, nodule]) => !!nodule.init)
                    .map(([name, nodule]) => (
                        // @ts-ignore
                        <button key={name} onClick={() => rootNode.data = nodule.init()}>+{name}</button>
                    ))

            }
        </>
    )
}

export default {
    View,
    Edit
} as Nodule<RootNode>