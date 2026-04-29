import {
  dragAndDropFeature,
  hotkeysCoreFeature,
  selectionFeature,
  syncDataLoaderFeature
} from '@headless-tree/core';
import { useTree } from '@headless-tree/react';
import styled from 'styled-components';
import { Node } from './components/Node/Node';

export interface TreeItemData {
  id: string;
  name: string;
  children?: string[];
  isFolder?: boolean;
}

export type TreeData = Record<string, TreeItemData>;

interface TreeUIProps {
  data: TreeData;
  rootId: string;
  width?: number | string;
  height?: number;
  searchTerm?: string;
}

const StyledTreeContainer = styled.div<{ width: number | string; height: number }>`
  width: ${props => typeof props.width === 'number' ? `${props.width}px` : props.width};
  height: ${props => props.height}px;
  background: #fff;
  overflow: auto;
  padding: 8px;
  
  &:focus {
    outline: 2px solid #1976d2;
    outline-offset: -2px;
  }
`;

export const TreeUI = ({ data, rootId, width = "100%", height = 600, searchTerm = "" }: TreeUIProps) => {
  const tree = useTree<TreeItemData>({
    rootItemId: rootId,
    getItemName: (item) => item.getItemData().name,
    isItemFolder: (item) => Boolean(item.getItemData().isFolder),
    dataLoader: {
      getItem: (itemId) => data[itemId],
      getChildren: (itemId) => data[itemId]?.children ?? [],
    },
    indent: 24,
    initialState: { 
      expandedItems: [rootId],
    },
    features: [
      syncDataLoaderFeature, 
      selectionFeature, 
      hotkeysCoreFeature,
      dragAndDropFeature
    ],
  });

  const filteredItems = tree.getItems().filter(item => {
    if (!searchTerm) return true;
    return item.getItemName().toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <StyledTreeContainer 
      {...tree.getContainerProps()} 
      width={width} 
      height={height}
    >
      {filteredItems.map((item) => (
        <Node 
          key={item.getId()} 
          item={item}
        />
      ))}
    </StyledTreeContainer>
  );
};
