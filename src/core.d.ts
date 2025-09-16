export type Node<Type extends string = string, Data = any, Configuration = any> = {
    type: Type
    data: Data
    readonly?: boolean
    configuration?: Configuration
}
export type NodeElementProps<NodeType extends Node> = { node?: NodeType }
export type NodeElement<NodeType extends Node = Node> = (props: NodeElementProps<NodeType>) => JsxElement

export type Nodule<NodeType extends Node = Node> = {
    View: NodeElement<NodeType>
    Edit: NodeElement<NodeType>
    init?: () => NodeType
}

