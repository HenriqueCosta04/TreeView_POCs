import { RichTreeView } from '@mui/x-tree-view/RichTreeView';
import type { TreeItem2Props } from '@mui/x-tree-view/TreeItem2';
import { TreeItem2 } from '@mui/x-tree-view/TreeItem2';
import type { TreeViewBaseItem } from '@mui/x-tree-view/models';
import styled from 'styled-components';

export type TreeData = TreeViewBaseItem;

interface TreeUIProps {
  data: TreeData[];
  width?: number | string;
  height?: number;
}

const StyledTreeView = styled.div<{ width: number | string; height: number }>`
  width: ${props => typeof props.width === 'number' ? `${props.width}px` : props.width};
  height: ${props => props.height}px;
  background: #fff;
  overflow: auto;
  
  .MuiTreeItem-content {
    padding: 4px 8px;
    border-radius: 4px;
    transition: background-color 0.15s ease;
    
    &:hover {
      background-color: #f5f5f5;
    }
    
    &.Mui-selected {
      background-color: #e3f2fd !important;
      
      &:hover {
        background-color: #bbdefb !important;
      }
    }
    
    &.Mui-focused {
      outline: 2px solid #1976d2;
      outline-offset: -2px;
    }
  }
  
  .MuiTreeItem-label {
    font-size: 14px;
    padding-left: 8px;
  }
  
  .MuiTreeItem-iconContainer {
    width: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    
    svg {
      font-size: 18px;
    }
  }
`;

const CustomTreeItem = (props: TreeItem2Props) => {
  return <TreeItem2 {...props} />;
};

export const TreeUI = ({ data, width = "100%", height = 600 }: TreeUIProps) => {
  return (
    <StyledTreeView width={width} height={height}>
      <RichTreeView
        items={data}
        slots={{
          item: CustomTreeItem,
        }}
        isItemEditable={false}
        multiSelect
        expansionTrigger="iconContainer"
      />
    </StyledTreeView>
  );
};
