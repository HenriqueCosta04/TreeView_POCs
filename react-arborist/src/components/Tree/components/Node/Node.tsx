import type { NodeRendererProps } from 'react-arborist';
import type { TreeData } from '../../Tree';
import * as S from './Node.style';

export const Node = ({ node, style, dragHandle }: NodeRendererProps<TreeData>) => {
  const icon = node.isLeaf ? '📄' : node.isOpen ? '📂' : '📁';
  
  return (
    <S.Node__Root 
      style={style} 
      ref={dragHandle}
      className={`
        ${node.state.isSelected ? 'selected' : ''} 
        ${node.state.isFocused ? 'focused' : ''}
        ${node.state.isDragging ? 'dragging' : ''}
      `.trim()}
      onClick={(e) => node.handleClick(e)}
    >
      <S.Node__Content>
        {node.isInternal && (
          <S.Node__Arrow onClick={() => node.toggle()}>
            {node.isOpen ? '▼' : '▶'}
          </S.Node__Arrow>
        )}
        <S.Node__Icon>{icon}</S.Node__Icon>
        <S.Node__Title>{node.data.name}</S.Node__Title>
      </S.Node__Content>
    </S.Node__Root>
  );
};