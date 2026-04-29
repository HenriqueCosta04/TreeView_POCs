import * as S from './DragPreview.style';

interface DragPreviewProps {
  isDragging: boolean;
  itemName?: string;
}

export const DragPreview = ({ isDragging, itemName }: DragPreviewProps) => {
  if (!isDragging || !itemName) return null;

  return (
    <S.DragPreview__Root>
      <S.DragPreview__Content>
        <S.DragPreview__Icon>📦</S.DragPreview__Icon>
        <S.DragPreview__Text>{itemName}</S.DragPreview__Text>
      </S.DragPreview__Content>
    </S.DragPreview__Root>
  );
};
