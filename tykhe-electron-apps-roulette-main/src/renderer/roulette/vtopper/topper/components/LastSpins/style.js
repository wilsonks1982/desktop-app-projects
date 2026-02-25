import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';

export const Container = styled.div`
  width: 100%;
  height: 100%;
`;

export const ToggleSelectContainer = styled.div`
  height: 30px;
  width: 100%;
  text-transform: uppercase;
  font-size: 14px;
`;

export const toggleSelectClassName = css`
  padding: 0 15%;
`;

export const CellList = styled.div`
  width: calc(100% - 32px);
  height: calc(100% - 30px);
  position: relative;
  margin: 0 16px;
`;

export const cellClassName = css`
  display: inline-flex;
  margin: 2px;
  cursor: default;
`;
