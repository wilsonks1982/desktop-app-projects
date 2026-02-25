import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';
import { theme, } from '../../../tykhe/bootstrap';

const { palette, } = theme;

export const Container = styled.div`
  display: flex;
  justify-content: center;

  table tbody tr:hover {
    background: ${palette.background};
  }
`;
