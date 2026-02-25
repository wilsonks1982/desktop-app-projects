import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';
import { hex2rgba, } from '../../../../../tykhe/utils';
import { theme, } from '../../../../../tykhe/bootstrap';

const { palette, tints, } = theme;

const PORTRAIT_SPACING = 15;
const LANDSCAPE_SPACING = 120;
const EDGES_HEIGHT = 40;
const NAME_HEIGHT = 40;

const headerAndFooterCommon = css`
  padding: 0 ${PORTRAIT_SPACING}px;
  font-weight: bold;
  font-size: 14px;

  @media screen and (orientation: landscape) {
    padding: 0 ${LANDSCAPE_SPACING}px;
  }
`;

export const Container = styled.div`
  height: 100%;
  padding: 0;
  table {
    th:last-child,
    td:last-child {
      text-align: right;
    }
  }
`;

export const mobileClassName = css`
  @media screen and (orientation: landscape) {
    table {
      th:first-child,
      td:first-child {
        padding-left: ${LANDSCAPE_SPACING}px;
      }

      th:last-child,
      td:last-child {
        text-align: right;
        padding-right: ${LANDSCAPE_SPACING}px;
      }
    }
  }
`;

export const TableName = styled.p`
  ${headerAndFooterCommon};
  margin: 0;
  display: flex;
  width: auto;
  align-items: center;
  height: ${NAME_HEIGHT}px;
  padding-top: ${PORTRAIT_SPACING}px;
`;

export const PayoutsWrapper = styled.div`
  max-height: calc(100% - ${NAME_HEIGHT + EDGES_HEIGHT}px);
  overflow: auto;
`;

export const Edges = styled.div`
  display: flex;
  width: auto;
  height: ${EDGES_HEIGHT}px;
  align-items: center;
  justify-content: space-between;
  ${headerAndFooterCommon};
  border-top: 1px solid ${hex2rgba(palette.foreground, tints.divider)};
  border-bottom: 1px solid ${hex2rgba(palette.foreground, tints.divider)};

  span {
    text-overflow: ellipsis;
    overflow: hidden;
  }
`;
