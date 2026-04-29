import FolderIcon from '@mui/icons-material/Folder';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import * as S from './Node.style';

interface CustomNodeProps {
  label: string;
  isExpanded?: boolean;
  hasChildren?: boolean;
  isSelected?: boolean;
  isFocused?: boolean;
}

export const Node = ({ 
  label, 
  isExpanded = false, 
  hasChildren = false,
  isSelected = false,
  isFocused = false 
}: CustomNodeProps) => {
  const icon = hasChildren 
    ? (isExpanded ? <FolderOpenIcon /> : <FolderIcon />)
    : <InsertDriveFileIcon />;
  
  return (
    <S.Node__Root 
      className={`
        ${isSelected ? 'selected' : ''} 
        ${isFocused ? 'focused' : ''}
      `.trim()}
    >
      <S.Node__Content>
        <S.Node__Icon>{icon}</S.Node__Icon>
        <S.Node__Title>{label}</S.Node__Title>
      </S.Node__Content>
    </S.Node__Root>
  );
};