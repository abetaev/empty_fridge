import { useSnapshot } from "valtio"
import type { Node } from "./types"
import Init from "./Init"
import range from 'lodash/range'
import node from "./node"

type TableNode = Node<"table", { cols: number, rows: number, content: Array<Array<Node>> }>
type Props = { node: TableNode }
const View = ({ node: tableNode }: Props) => (
    <table>
        <tbody>
            {range(tableNode.data.rows).map((row) => (
                <tr key={row}>
                    {range(tableNode.data.cols).map(col => (
                        <td key={col}>
                            <node.View node={tableNode.data.content[row][col]} />
                        </td>
                    ))}
                </tr>
            ))}
        </tbody>
    </table>
)
const Edit = ({ node: tableNode }: Props) => {
    useSnapshot(tableNode)
    return (
        <table>
            <tbody>
                <tr>
                    <td />
                    {range(tableNode.data.cols).map(id => (
                        <td key={id}>[&lt;][x][&gt;]</td>
                    ))}
                    <td rowSpan={tableNode.data.rows + 1}>
                        <button onClick={() => tableNode.data.cols++}>[+]</button>
                    </td>
                </tr>
                {range(tableNode.data.rows).map((row) => {
                    if (!tableNode.data.content[row])
                        tableNode.data.content[row] = []
                    return (
                        <tr key={row}>
                            <td>
                                {row > 0 ? (<><button onClick={() => {
                                    const save = tableNode.data.content[row]
                                    tableNode.data.content[row] = tableNode.data.content[row - 1]
                                    tableNode.data.content[row - 1] = save
                                }}>[^]</button><br /></>) : null}
                                <button onClick={() => {
                                    tableNode.data.content.splice(row, 1)
                                    tableNode.data.rows --
                                }}>[x]</button><br />
                                {row + 1 < tableNode.data.content.length ?(<><button onClick={() => {
                                    const save = tableNode.data.content[row]
                                    tableNode.data.content[row] = tableNode.data.content[row + 1]
                                    tableNode.data.content[row + 1] = save
                                }}>[v]</button><br /></>) : null}
                            </td>
                            {range(tableNode.data.cols).map(col => (
                                <td key={col}>
                                    {!tableNode.data.content[row][col] ?
                                        <Init onCreate={created => tableNode.data.content[row][col] = created} /> :
                                        <node.Edit node={tableNode.data.content[row][col]} />
                                    }
                                </td>
                            ))}
                        </tr>
                    )
                })}
                <tr>
                    <td colSpan={tableNode.data.cols + 1}>
                        <button onClick={() => tableNode.data.rows++}>[+]</button>
                    </td>
                </tr>
            </tbody>
        </table>
    )
}

export default {
    View,
    Edit,
    init: () => ({
        type: "table",
        data: {
            cols: 1,
            rows: 1,
            content: [[]]
        }
    })
}
