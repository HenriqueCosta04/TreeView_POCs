import styled from "styled-components";

export const Row__Root = styled.div`
  display: flex;
  align-items: center;
  padding: 4px 8px;
  cursor: pointer;
  &.selected {
    background: #e0e0e0;
  }
  &.focused {
    outline: 2px solid #cc7a00;
  }
`;

export const Row__Content = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
`;

export const Row__Title = styled.span`
  margin-left: 4px;
`;

export const Row__Icon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
`;