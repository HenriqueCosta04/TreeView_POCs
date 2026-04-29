import type { DragPreviewProps } from 'react-arborist';
import * as S from './DragPreview.style';

export const DragPreview = ({ dragIds, offset }: DragPreviewProps) => {
  if (!offset) return null;

  return (
    <S.DragPreview__Root style={{ top: offset.y, left: offset.x }}>
      <S.DragPreview__Content>
        <S.DragPreview__Icon>📦</S.DragPreview__Icon>
        <S.DragPreview__Text>
          {dragIds.length} item{dragIds.length > 1 ? 's' : ''}
        </S.DragPreview__Text>
      </S.DragPreview__Content>
    </S.DragPreview__Root>
  );
};