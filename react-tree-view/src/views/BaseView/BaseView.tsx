import { useMemo, useState } from 'react';
import type { TreeData } from '../../components/Tree/Tree';
import { TreeUI } from '../../components/Tree/Tree';
import * as S from './BaseView.style';

const sampleTreeData: TreeData[] = [
  {
    id: '1',
    label: 'Documents',
    children: [
      {
        id: '1-1',
        label: 'Work',
        children: [
          { id: '1-1-1', label: 'Project A.docx' },
          { id: '1-1-2', label: 'Project B.pdf' },
          { id: '1-1-3', label: 'Meeting Notes.txt' },
        ],
      },
      {
        id: '1-2',
        label: 'Personal',
        children: [
          { id: '1-2-1', label: 'Resume.pdf' },
          { id: '1-2-2', label: 'Cover Letter.docx' },
        ],
      },
      { id: '1-3', label: 'README.md' },
    ],
  },
  {
    id: '2',
    label: 'Projects',
    children: [
      {
        id: '2-1',
        label: 'react-app',
        children: [
          {
            id: '2-1-1',
            label: 'src',
            children: [
              { id: '2-1-1-1', label: 'App.tsx' },
              { id: '2-1-1-2', label: 'index.tsx' },
              { id: '2-1-1-3', label: 'components' },
            ],
          },
          { id: '2-1-2', label: 'package.json' },
          { id: '2-1-3', label: 'tsconfig.json' },
        ],
      },
      {
        id: '2-2',
        label: 'node-api',
        children: [
          { id: '2-2-1', label: 'server.js' },
          { id: '2-2-2', label: 'routes.js' },
          { id: '2-2-3', label: 'package.json' },
        ],
      },
    ],
  },
  {
    id: '3',
    label: 'Downloads',
    children: [
      { id: '3-1', label: 'image1.png' },
      { id: '3-2', label: 'image2.jpg' },
      { id: '3-3', label: 'document.pdf' },
    ],
  },
  {
    id: '4',
    label: 'Desktop',
    children: [
      { id: '4-1', label: 'screenshot.png' },
      { id: '4-2', label: 'notes.txt' },
    ],
  },
];

export const BaseView = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filterTree = (items: TreeData[], search: string): TreeData[] => {
    if (!search) return items;
    
    const filtered: TreeData[] = [];
    
    for (const item of items) {
      const matches = item.label?.toLowerCase().includes(search.toLowerCase());
      const hasMatchingChildren = item.children && item.children.length > 0;
      
      if (matches || hasMatchingChildren) {
        const newItem = { ...item };
        if (item.children) {
          newItem.children = filterTree(item.children, search);
        }
        if (matches || (newItem.children && newItem.children.length > 0)) {
          filtered.push(newItem);
        }
      }
    }
    
    return filtered;
  };

  const filteredData = useMemo(() => 
    filterTree(sampleTreeData, searchTerm), 
    [searchTerm]
  );

  return (
    <S.BaseView__Root>
      <S.BaseView__Header>
        <S.BaseView__Title>MUI X Tree View Demo</S.BaseView__Title>
        <S.BaseView__Subtitle>
          A complete tree view component powered by Material-UI with rich features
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
            data={filteredData} 
            height={550}
            width="100%"
          />
        </S.BaseView__TreeContainer>
        
        <S.BaseView__Info>
          <S.BaseView__InfoTitle>Features:</S.BaseView__InfoTitle>
          <S.BaseView__InfoList>
            <li>Real-time search filtering</li>
            <li>Material-UI styled components</li>
            <li>Arrow keys for navigation</li>
            <li>Multiple selection with Ctrl/Cmd + Click</li>
            <li>Click arrows to expand/collapse folders</li>
            <li>Smooth animations and transitions</li>
          </S.BaseView__InfoList>
        </S.BaseView__Info>
      </S.BaseView__Content>
    </S.BaseView__Root>
  );
};