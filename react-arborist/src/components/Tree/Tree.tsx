import { Tree } from "react-arborist"
import { Node } from "./components/Node/Node"

export type TreeData = {
  id: string
  name: string
  children?: TreeData[]
}

interface TreeUIProps {
  data: TreeData[]
  width?: number | string
  height?: number
  indent?: number
  rowHeight?: number
  searchTerm?: string
}

export const TreeUI = ({ data, width = "100%", height = 400, indent = 24, rowHeight = 32, searchTerm = "" }: TreeUIProps) => {
  return (
    <div style={{ width, height, background: '#fff' }}>
      <Tree<TreeData>
        initialData={data}
        width={width}
        height={height}
        indent={indent}
        rowHeight={rowHeight}
        openByDefault={false}
        searchTerm={searchTerm}
        searchMatch={(node, term) => 
          node.data.name.toLowerCase().includes(term.toLowerCase())
        }
      >
        {Node}
      </Tree>
    </div>
  )
}
