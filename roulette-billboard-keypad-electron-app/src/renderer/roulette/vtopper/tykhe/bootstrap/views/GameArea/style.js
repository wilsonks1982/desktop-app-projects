import { css } from "@emotion/react";
import styled from "@emotion/styled";

// import bgImage from '../../assets/images/topper/background.png'
// import bgImageCasinoSikkim from "../../assets/images/topper/casinoSikkim.png"
// import bgImageCasinoSikkim2 from "../../assets/images/topper/casinoSikkim2.png";
import bgImageCasinoDubai from "../../assets/images/topper/casinoDubai.png";

export const Container = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;

  background-image: url(${bgImageCasinoDubai});
  background-repeat: no-repeat;
  background-size: cover;
  background-position: top;
`;
