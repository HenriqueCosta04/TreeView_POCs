import { useState } from 'react';
import type { TreeData } from '../../components/Tree/Tree';
import { TreeUI } from '../../components/Tree/Tree';
import * as S from './BaseView.style';

const sampleTreeData: TreeData[] = [
  {
    id: '1',
    name: 'Documents',
    children: [
      {
        id: '1-1',
        name: 'Work',
        children: [
          { id: '1-1-1', name: 'Project A.docx' },
          { id: '1-1-2', name: 'Project B.pdf' },
          { id: '1-1-3', name: 'Meeting Notes.txt' },
        ],
      },
      {
        id: '1-2',
        name: 'Personal',
        children: [
          { id: '1-2-1', name: 'Resume.pdf' },
          { id: '1-2-2', name: 'Cover Letter.docx' },
        ],
      },
      { id: '1-3', name: 'README.md' },
    ],
  },
  {
    id: '2',
    name: 'Projects',
    children: [
      {
        id: '2-1',
        name: 'react-app',
        children: [
          {
            id: '2-1-1',
            name: 'src',
            children: [
              { id: '2-1-1-1', name: 'App.tsx' },
              { id: '2-1-1-2', name: 'index.tsx' },
              { id: '2-1-1-3', name: 'components' },
            ],
          },
          { id: '2-1-2', name: 'package.json' },
          { id: '2-1-3', name: 'tsconfig.json' },
        ],
      },
      {
        id: '2-2',
        name: 'node-api',
        children: [
          { id: '2-2-1', name: 'server.js' },
          { id: '2-2-2', name: 'routes.js' },
          { id: '2-2-3', name: 'package.json' },
        ],
      },
    ],
  },
  {
    id: '3',
    name: 'Downloads',
    children: [
      { id: '3-1', name: 'image1.png' },
      { id: '3-2', name: 'image2.jpg' },
      { id: '3-3', name: 'document.pdf' },
    ],
  },
  {
    id: '4',
    name: 'Desktop',
    children: [
      { id: '4-1', name: 'screenshot.png' },
      { id: '4-2', name: 'notes.txt' },
    ],
  },
];

export const BaseView = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <S.BaseView__Root>
      <S.BaseView__Header>
        <S.BaseView__Title>React Arborist - Tree View Demo</S.BaseView__Title>
        <S.BaseView__Subtitle>
          A complete tree view component with drag & drop, keyboard navigation, and more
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
            height={550}
            width="100%"
            indent={24}
            rowHeight={32}
            searchTerm={searchTerm}
          />
        </S.BaseView__TreeContainer>
        
        <S.BaseView__Info>
          <S.BaseView__InfoTitle>Features:</S.BaseView__InfoTitle>
          <S.BaseView__InfoList>
            <li>Real-time search filtering</li>
            <li>Drag & drop to reorder (try it!)</li>
            <li>Arrow keys for navigation</li>
            <li>Multiple selection with Ctrl/Cmd + Click</li>
            <li>Range selection with Shift + Click</li>
            <li>Click arrows to expand/collapse folders</li>
          </S.BaseView__InfoList>
        </S.BaseView__Info>
      </S.BaseView__Content>
    </S.BaseView__Root>
  );
};