import { proxy } from "valtio"
import type { Node, Nodule } from "../core"

export const configuration = proxy<{ [key: string]: Nodule<Node<string>> }>()
export const register = (name: string, nodule: Nodule) => configuration[name] = nodule