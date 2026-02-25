import React, { Suspense, useEffect, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { Route } from 'react-router-dom';

import AppTopbarFn from './AppTopbarFn';
import { configRequest } from './store/slices/common/configSlice';
import Home from './pages/Home';

const App = () => {
    const [loadGame, setLoadGame] = useState(false);
    const dispatch                = useDispatch()
    const error                   = useSelector((state) => state.error)
    const preloaderConfig         = useSelector((state) => state.config.preloader)

    useEffect(() => {
        dispatch(configRequest());
    }, [])

    useEffect(() => {
        if (!error.code && preloaderConfig) {
          setLoadGame(true);
        }
    }, [error.code, preloaderConfig]);

    return error && error.code ? null : loadGame ? (
        <div className={'layout-wrapper'} >
            <AppTopbarFn />
            <Route path="/" exact render={() => (<Home></Home>)} />
        </div>
    ) : null;
}

export default App;