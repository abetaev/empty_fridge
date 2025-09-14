import { useSnapshot } from "valtio"
import type { Node } from "../core"
import node from "./node"
import { configuration } from "./common"

type ListNode = Node<"list", Array<Node>>
type Props = { node: ListNode }
const View = ({ node: listNode }: Props) => (
    <ul>
        {listNode.data.map((itemNode, key) => (
            <li key={key}>
                <node.View {...{ node: itemNode }} />
            </li>
        ))}
    </ul>
)
const Edit = ({ node: listNode }: Props) => {
    useSnapshot(listNode)
    return (
        <ul>
            {listNode.data.map((itemNode, id) => (
                <li key={id}>
                    <node.Edit {...{ node: itemNode }} />
                    {id > 0 ? <button onClick={() => {
                        const data = listNode.data
                        const save = data[id]
                        data[id] = data[id - 1]
                        data[id - 1] = save
                    }}>^</button> : null}
                    {id + 1 < listNode.data.length ? <button onClick={() => {
                        const data = listNode.data
                        const save = data[id]
                        data[id] = data[id - 1]
                        data[id + 1] = save
                    }}
                    >v</button> : null}
                    <button onClick={() => listNode.data.splice(id, 1)}>x</button>
                </li>
            ))}
            <li>
                {
                    Object.entries(configuration)
                        .filter(([_, nodule]) => !!nodule.init)
                        .map(([name, nodule]) => (
                            // @ts-ignore
                            <button key={name} onClick={() => listNode.data = [...listNode.data, nodule.init()]}>+{name}</button>
                        ))
                }
            </li>
        </ul>
    )
}

export default {
    View,
    Edit,
    init: () => ({
        type: "list",
        data: []
    })
}
