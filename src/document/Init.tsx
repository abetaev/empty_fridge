import { registry } from "./config"

type Props = { onCreate : (node: Node) => unknown }
export default ( {onCreate: onInit} : Props ) => Object.entries(registry)
    .filter(([_, nodule]) => !!nodule.init)
    .map(([name, nodule]) => (
        // @ts-ignore
        <button key={name} onClick={() => onInit(nodule.init())}>+{name}</button>
    ))
