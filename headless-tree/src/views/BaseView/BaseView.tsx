import { useState } from 'react';
import type { TreeData } from '../../components/Tree/Tree';
import { TreeUI } from '../../components/Tree/Tree';
import * as S from './BaseView.style';

const sampleTreeData: TreeData = {
  'root': { 
    id: 'root', 
    name: 'My Files', 
    children: ['1', '2', '3', '4'], 
    isFolder: true 
  },
  '1': { 
    id: '1', 
    name: 'Documents', 
    children: ['1-1', '1-2', '1-3'], 
    isFolder: true 
  },
  '1-1': { 
    id: '1-1', 
    name: 'Work', 
    children: ['1-1-1', '1-1-2', '1-1-3'], 
    isFolder: true 
  },
  '1-1-1': { id: '1-1-1', name: 'Project A.docx' },
  '1-1-2': { id: '1-1-2', name: 'Project B.pdf' },
  '1-1-3': { id: '1-1-3', name: 'Meeting Notes.txt' },
  '1-2': { 
    id: '1-2', 
    name: 'Personal', 
    children: ['1-2-1', '1-2-2'], 
    isFolder: true 
  },
  '1-2-1': { id: '1-2-1', name: 'Resume.pdf' },
  '1-2-2': { id: '1-2-2', name: 'Cover Letter.docx' },
  '1-3': { id: '1-3', name: 'README.md' },
  '2': { 
    id: '2', 
    name: 'Projects', 
    children: ['2-1', '2-2'], 
    isFolder: true 
  },
  '2-1': { 
    id: '2-1', 
    name: 'react-app', 
    children: ['2-1-1', '2-1-2', '2-1-3'], 
    isFolder: true 
  },
  '2-1-1': { 
    id: '2-1-1', 
    name: 'src', 
    children: ['2-1-1-1', '2-1-1-2', '2-1-1-3'], 
    isFolder: true 
  },
  '2-1-1-1': { id: '2-1-1-1', name: 'App.tsx' },
  '2-1-1-2': { id: '2-1-1-2', name: 'index.tsx' },
  '2-1-1-3': { id: '2-1-1-3', name: 'components', isFolder: true, children: [] },
  '2-1-2': { id: '2-1-2', name: 'package.json' },
  '2-1-3': { id: '2-1-3', name: 'tsconfig.json' },
  '2-2': { 
    id: '2-2', 
    name: 'node-api', 
    children: ['2-2-1', '2-2-2', '2-2-3'], 
    isFolder: true 
  },
  '2-2-1': { id: '2-2-1', name: 'server.js' },
  '2-2-2': { id: '2-2-2', name: 'routes.js' },
  '2-2-3': { id: '2-2-3', name: 'package.json' },
  '3': { 
    id: '3', 
    name: 'Downloads', 
    children: ['3-1', '3-2', '3-3'], 
    isFolder: true 
  },
  '3-1': { id: '3-1', name: 'image1.png' },
  '3-2': { id: '3-2', name: 'image2.jpg' },
  '3-3': { id: '3-3', name: 'document.pdf' },
  '4': { 
    id: '4', 
    name: 'Desktop', 
    children: ['4-1', '4-2'], 
    isFolder: true 
  },
  '4-1': { id: '4-1', name: 'screenshot.png' },
  '4-2': { id: '4-2', name: 'notes.txt' },
};

export const BaseView = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <S.BaseView__Root>
      <S.BaseView__Header>
        <S.BaseView__Title>Headless Tree Demo</S.BaseView__Title>
        <S.BaseView__Subtitle>
          A completely unstyled, headless tree view library with full control over rendering
        </S.BaseView__Subtitle>
      </S.BaseView__Header>
      
      <S.BaseView__Content>
        <S.BaseView__TreeContainer>
          <S.SearchInput
            type="text"
            placeholder="Search files..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <TreeUI 
            data={sampleTreeData}
            rootId="root"
            height={550}
            width="100%"
            searchTerm={searchTerm}
          />
        </S.BaseView__TreeContainer>
        
        <S.BaseView__Info>
          <S.BaseView__InfoTitle>Features:</S.BaseView__InfoTitle>
          <S.BaseView__InfoList>
            <li>Real-time search filtering</li>
            <li>Drag & drop to reorder (try it!)</li>
            <li>Fully customizable rendering</li>
            <li>Arrow keys for navigation</li>
            <li>Multiple selection with Ctrl/Cmd + Click</li>
            <li>Headless architecture - complete control</li>
          </S.BaseView__InfoList>
        </S.BaseView__Info>
      </S.BaseView__Content>
    </S.BaseView__Root>
  );
};