import type { JsxElement } from "typescript"
import { proxy, useSnapshot } from "valtio"

const data = proxy<Node>({
    type: "list",
    data: [
        {
            type: "text",
            data: "hello world!!!"
        },
        {
            type: "text",
            data: "goodbye world..."
        },
        {
            type: "list",
            data: [
                { type: "text", data: "one" },
                { type: "text", data: "two" },
                { type: "text", data: "six" },
                { type: "text", data: "ten" },
            ]
        }
    ]
})

export default () => {
    return (
        <GenericNodeView node={data} />
    )
}

type GenericNodeViewProps = { node: Node }
const GenericNodeView = ({ node }: GenericNodeViewProps) => {
    const snapshot = useSnapshot(data)
    const View = useSnapshot(nodeViewers)[node.type]
    if (!View) {
        console.warn(`node ${node.type} view unavailable`)
        return null
    }
    return <View {...{ node }} />
}

type Node<Type extends string = string, Data = any, Configuration = any> = {
    type: Type
    data: Data
    readonly?: boolean
    configuration?: Configuration
}
type NodeViewProps<NodeType extends Node> = { node: NodeType }
type NodeView<NodeType extends Node = Node> = (props: NodeViewProps<NodeType>) => JsxElement

type TextNode = Node<"text", string>
type TextViewProps = { node: TextNode }
const TextView = ({ node }: TextViewProps) => node.data

type ListNode = Node<"list", Array<Node>>
type ListNodeProps = { node: ListNode }
const ListView = ({ node }: ListNodeProps) => (
    <ul>
        {node.data.map((node, key) => (
            <li key={key}>
                <GenericNodeView {...{ node }} />
            </li>
        ))}
    </ul>
)

const nodeViewers = proxy<{ [key: string]: NodeView }>({
    "text": TextView,
    "list": ListView
})