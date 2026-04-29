import * as S from './Row.style';

export interface RowProps {
  title: string;
  icon?: React.ReactNode;
  selected?: boolean;
  focused?: boolean;
}

export const Row = ({ title, icon, selected, focused }: RowProps) => {
  return (
    <S.Row__Root className={`${selected ? 'selected' : ''} ${focused ? 'focused' : ''}`}>
      <S.Row__Content>
        <S.Row__Icon>{icon || '📁'}</S.Row__Icon>
        <S.Row__Title>{title}</S.Row__Title>
      </S.Row__Content>
    </S.Row__Root>
  )
}