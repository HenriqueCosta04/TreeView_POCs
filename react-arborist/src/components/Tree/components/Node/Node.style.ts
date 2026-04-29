import styled from "styled-components";

export const Node__Root = styled.div`
  display: flex;
  align-items: center;
  position: relative;
  user-select: none;
  outline: none;
  padding: 4px 8px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: #f5f5f5;
  }

  &.selected {
    background: #e3f2fd;
  }

  &.focused {
    outline: 2px solid #1976d2;
    outline-offset: -2px;
  }

  &.dragging {
    opacity: 0.5;
    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.1);
      pointer-events: none;
    }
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
`;

export const Node__Icon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  font-size: 14px;
`;