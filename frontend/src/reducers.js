import {
  FETCH_TODO_REQUEST,
  FETCH_TODO_SUCCESS,
  FETCH_TODO_FAILURE,
} from './constants'

const initialState = {
  data: [],
  loading: false,
  error: null,
}

export default function dataReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_TODO_REQUEST:
      return { ...state, loading: true, error: null }
    case FETCH_TODO_SUCCESS:
      return { ...state, loading: false, data: action.payload }
    case FETCH_TODO_FAILURE:
      return { ...state, loading: false, error: action.payload }
    default:
      return state
  }
}
