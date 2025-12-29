import { createStore, applyMiddleware, combineReducers } from 'redux'
import { thunk } from "redux-thunk";
import dataReducer from './reducers'

const rootReducer = combineReducers({
  data: dataReducer,
})

const composeEnhancers =
  window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(
  rootReducer,
  composeEnhancers(applyMiddleware(thunk))
);