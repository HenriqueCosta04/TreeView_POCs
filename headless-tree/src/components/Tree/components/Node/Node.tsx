import type { ItemInstance } from '@headless-tree/core';
import type { TreeItemData } from '../../Tree';
import * as S from './Node.style';

interface NodeProps {
  item: ItemInstance<TreeItemData>;
}

export const Node = ({ item }: NodeProps) => {
  const isFolder = item.isFolder();
  const isExpanded = item.isExpanded();
  const isDragging = item.isDragging?.() ?? false;
  const canDrop = item.willReceiveDrop?.() ?? false;
  
  const icon = isFolder 
    ? (isExpanded ? '📂' : '📁')
    : '📄';
  
  return (
    <S.Node__Root 
      {...item.getProps()}
      style={{
        paddingLeft: `${item.getItemMeta().level * 24}px`,
        opacity: isDragging ? 0.5 : 1,
        backgroundColor: canDrop ? '#e3f2fd' : undefined,
      }}
      className={`
        ${item.isSelected() ? 'selected' : ''} 
        ${item.isFocused() ? 'focused' : ''}
        ${isDragging ? 'dragging' : ''}
        ${canDrop ? 'can-drop' : ''}
      `.trim()}
    >
      <S.Node__Content>
        {isFolder && (
          <S.Node__Arrow onClick={(e) => {
            e.stopPropagation();
            item.toggleExpanded();
          }}>
            {isExpanded ? '▼' : '▶'}
          </S.Node__Arrow>
        )}
        <S.Node__Icon>{icon}</S.Node__Icon>
        <S.Node__Title>{item.getItemName()}</S.Node__Title>
      </S.Node__Content>
    </S.Node__Root>
  );
};