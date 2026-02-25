import React, {lazy, useEffect, Suspense, useState} from "react";
import {Route} from 'react-router-dom';
import {connect, useDispatch, useSelector} from "react-redux";
import {path} from "ramda";
import {preventZoom} from "./util";

import socketActions from "./store/actions/socket";

import PlayerPage from './pages/PlayerPage';
import AppTopbarFn from './AppTopbarFn';

import {Container} from "./style";
import { tableSelector } from "./store/selectors";

const App = (props) => {

    const dispatch = useDispatch()
    const table = useSelector(tableSelector)
    const {pokerVariant = 'Texas', betLimit = 'No Limit'} = table.configData || {}

    useEffect(() => {
        preventZoom();
        dispatch(socketActions.socket.request());
    }, []);

    return (<Container pokerVariant={pokerVariant}>
        <AppTopbarFn/>

        <Route path="/" exact
            render={
                () => (<PlayerPage></PlayerPage>)
            }/>
    </Container>);

}

export default App;
