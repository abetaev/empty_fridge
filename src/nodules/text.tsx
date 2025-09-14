import { useSnapshot } from 'valtio'
import type {Node, NodeElement, Nodule} from '../core'

type TextNode = Node<"text", string>
type ViewProps = { node: TextNode }
const View = ({ node }: ViewProps) => <span>{node.data}</span>
const Edit = ({ node }: ViewProps) => (
    <input
        value={useSnapshot(node).data}
        onChange={({ target: { value } }) => node.data = value}
    />
)

export default {
    View,
    Edit,
    init: () => ({
        type: "text",
        data: ""
    })
} as Nodule<TextNode>