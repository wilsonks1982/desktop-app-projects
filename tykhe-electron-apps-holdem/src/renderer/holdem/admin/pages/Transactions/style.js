import styled from "@emotion/styled";

import bgImage from "../../assets/images/Background.png";

export const Container = styled.div`
  width: 1920px;
  height: 1200px;
  position: relative;
  overflow: hidden;

  background-image: url(${bgImage});
  background-repeat: no-repeat;
  background-size: cover;
  background-position: top;

  padding-top: 80px;  
`;