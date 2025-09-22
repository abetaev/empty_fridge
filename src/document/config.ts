import { proxy } from "valtio"
import type { Node, Nodule } from "./types"

export const registry = proxy<{ [key: string]: Nodule<Node<string>> }>()
export const register = (name: string, nodule: Nodule) => registry[name] = nodule