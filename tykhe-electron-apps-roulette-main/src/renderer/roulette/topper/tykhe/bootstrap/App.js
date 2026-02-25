import React, { lazy, useEffect, Suspense, useState } from "react";
import { connect, useDispatch, useSelector } from "react-redux";
import { path } from "ramda";
import { preventZoom } from "./util";

import { configActions } from "./store/slices";

import GameError from "./views/GameError";
const Game = lazy(() => import("./views/Game"));

const App = (props) => {

  //Reactive Values = Reactive States + Props + Local Variables
  const dispatch                = useDispatch()
  const error = {}              = useSelector(path(["error"])) 
  const preloaderConfig         = useSelector(path(["config", "preloader"]))
  const [loadGame, setLoadGame] = useState(false);

  //Reference Values(0)
  // - When you want your component to remember some information
  // - but you dont want that information to trigger new renders
  // - returns a plain javascript object with current property that you can read and modify manually!!
  // - you can pass it to any DOM node to get its reference attached as current

  //Event Handlers(0)
  // - Manual Triggered
  // - Adding Interactivity
  // - Contain Side Effects(that change program state) caused by specific user actions
  // - can read reactive values without reacting to their changes

  //Reactive Effects(2)
  // - Automatic Trigger
  // - Let you specify side effects that are caused by rendering itself, rather than any event
  // - Step out of react code and synchronize with external system
  // - Declare an effect, specify the effect dependencies, add cleanup if needed
  // - can also read reactive values , specify them as dependencies
  useEffect(() => {
    preventZoom();
    dispatch(configActions.configRequest());
  }, []);

  useEffect(() => {
    if (!error.code && preloaderConfig) {setLoadGame(true);}
  }, [error.code, preloaderConfig]);

  //Reactive Rendering Code
  // - decribe UI
  // - that return JSX based a set of dependant values like error, loadGame
  // - Rendering Code must be pure
  return error && error.code ? (<GameError error={error} />) : loadGame ? (<Suspense fallback=""><Game /></Suspense>) : null;

};


export default App;
