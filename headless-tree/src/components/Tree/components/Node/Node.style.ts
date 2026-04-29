import styled from "styled-components";

export const Node__Root = styled.div`
  display: flex;
  align-items: center;
  position: relative;
  user-select: none;
  outline: none;
  padding: 6px 8px;
  cursor: grab;
  transition: all 0.15s ease;
  border-radius: 4px;

  &:active {
    cursor: grabbing;
  }

  &:hover {
    background: rgba(0, 0, 0, 0.04);
  }

  &.selected {
    background: #e3f2fd;
    
    &:hover {
      background: #bbdefb;
    }
  }

  &.focused {
    outline: 2px solid #1976d2;
    outline-offset: -2px;
  }

  &.dragging {
    opacity: 0.5;
    cursor: grabbing;
    background: #f5f5f5;
  }

  &.can-drop {
    background: #c8e6c9 !important;
    border: 2px dashed #4caf50;
  }
`;

export const Node__Content = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  gap: 4px;
`;

export const Node__Arrow = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  font-size: 10px;
  cursor: pointer;
  user-select: none;
  
  &:hover {
    background: rgba(0, 0, 0, 0.05);
    border-radius: 2px;
  }
`;

export const Node__Title = styled.span`
  font-size: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: rgba(0, 0, 0, 0.87);
`;

export const Node__Icon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  font-size: 14px;
`;