import { useState } from "react"
import { proxy } from "valtio"
import type { Node } from "./core"
import node from "./nodules"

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
    const [edit, setEdit] = useState(false)
    return (
        <>
            {edit ? <node.Edit node={data} /> : <node.View node={data} />}
            <button onClick={() => setEdit(!edit)}>toggle edit mode</button>
        </>
    )
}