import styled from "styled-components";

export const BaseView__Root = styled.div`
  min-height: 100vh;
  width: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40px 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
`;

export const BaseView__Header = styled.div`
  text-align: center;
  margin-bottom: 40px;
  color: white;
`;

export const BaseView__Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0 0 10px 0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
`;

export const BaseView__Subtitle = styled.p`
  font-size: 1.1rem;
  font-weight: 400;
  margin: 0;
  opacity: 0.9;
`;

export const BaseView__Content = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const BaseView__TreeContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  overflow: hidden;
`;

export const SearchInput = styled.input`
  width: 100%;
  padding: 12px 16px;
  margin-bottom: 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.2s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
  }

  &::placeholder {
    color: #999;
  }
`;

export const BaseView__Info = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  height: fit-content;
`;

export const BaseView__InfoTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0 0 16px 0;
  color: #333;
`;

export const BaseView__InfoList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;

  li {
    padding: 10px 0;
    font-size: 0.95rem;
    color: #555;
    border-bottom: 1px solid #eee;
    
    &:last-child {
      border-bottom: none;
    }

    &::before {
      content: '✓';
      color: #667eea;
      font-weight: bold;
      margin-right: 10px;
    }
  }
`;