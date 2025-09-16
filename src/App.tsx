import { useState } from "react"
import { proxy } from "valtio"
import type { Node } from "./core"
import node from "./nodules"

const data = proxy<Node>({
    type: "root",
    data: null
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