import { useState } from "react"
import { proxy } from "valtio"
import type { Node } from "./document"
import node from "./document"
import './App.css'

const document = proxy<Node>(
    JSON.parse(localStorage.getItem("document")) ??
    {
        type: "root",
        data: null
    }
)

export default () => {
    const [edit, setEdit] = useState(false)
    function toggle() {
        if (edit)
            localStorage.setItem("document", JSON.stringify(document))
        setEdit(!edit)
    }
    return (
        <div>
            <div>
                {edit ? <node.Edit node={document} /> : <node.View node={document} />}
            </div>
            <div>
                <button onClick={toggle}>toggle edit mode</button>
            </div>
        </div>
    )
}