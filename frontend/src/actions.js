import {
  FETCH_TODO_REQUEST,
  FETCH_TODO_SUCCESS,
  FETCH_TODO_FAILURE,
} from './constants'

export const fetchtodoRequest = () => ({
  type: FETCH_TODO_REQUEST,
})

export const fetchtodoSuccess = (TODO) => ({
  type: FETCH_TODO_SUCCESS,
  payload: TODO,
})

export const fetchtodoFailure = (error) => ({
  type: FETCH_TODO_FAILURE,
  payload: error,
})
