import styled from "styled-components";

export const Node__Root = styled.div`
  display: flex;
  align-items: center;
  position: relative;
  user-select: none;
  outline: none;
  padding: 6px 8px;
  cursor: pointer;
  transition: background-color 0.15s ease;
  border-radius: 4px;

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
`;

export const Node__Content = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  gap: 8px;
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
  width: 20px;
  height: 20px;
  
  svg {
    font-size: 18px;
    color: rgba(0, 0, 0, 0.54);
  }
`;