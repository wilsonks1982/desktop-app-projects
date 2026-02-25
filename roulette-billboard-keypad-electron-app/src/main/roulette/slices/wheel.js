/*
* *********************************************************************************************************************************************************************
* Copyright (c) 2017 Tykhe Gaming Private Limited - All Rights Reserved

Licensed under the Software License Agreement (the "License") of Tykhe Gaming Private Limited.
You may not use this file except in compliance with the License.
You may obtain a copy of the License at http://tykhegaming.github.io/LICENSE.txt.

NOTICE
ALL INFORMATION CONTAINED HEREIN IS, AND REMAINS THE PROPERTY OF TYKHE GAMING PRIVATE LIMITED.
THE INTELLECTUAL AND TECHNICAL CONCEPTS CONTAINED HEREIN ARE PROPRIETARY TO TYKHE GAMING PRIVATE LIMITED AND ARE PROTECTED BY TRADE SECRET OR COPYRIGHT LAW.
DISSEMINATION OF THIS INFORMATION OR REPRODUCTION OF THIS MATERIAL IS STRICTLY FORBIDDEN UNLESS PRIOR WRITTEN PERMISSION IS OBTAINED FROM TYKHE GAMING PRIVATE LIMITED.

* **********************************************************************************************************************************************************************
* Change History
* **********************************************************************************************************************************************************************
* |     Date      |     Name     |      Change     |      Details
* |  14/11/2024   | Wilson Sam   |     Created     |  First Milestone
* **********************************************************************************************************************************************************************
* */
import { createSlice } from "@reduxjs/toolkit";

const INITIAL_STATE = {
  state: "IDLE",
  number: -1,
  digits: "",
};

const wheelSlice = createSlice({
  name: "wheel",
  initialState: INITIAL_STATE,
  reducers: {
    wheelOpened(state, { payload }) {
      return { ...state, state: "OPENED", number: -1, digits: "" };
    },
    wheelLocked(state, { payload }) {
      return { ...state, state: "LOCKED", number: -1, digits: "" };
    },
    wheelClosed(state, { payload }) {
      return { ...state, state: "CLOSED", number: -1, digits: "" };
    },
    WinNumber(state, { payload }) {
      return { ...state, number: payload, digits: "" };
    },
    DigitPressed(state, { payload }) {
      return { ...state, digits: state.digits + payload };
    },
    DigitReset(state, { payload }) {
      return { ...state, digits: "" };
    },
  },
});

export const {
  wheelOpened,
  wheelLocked,
  wheelClosed,
  WinNumber,
  DigitPressed,
  DigitReset,
} = wheelSlice.actions;
export default wheelSlice;
