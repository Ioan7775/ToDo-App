import {
  fetchtodoRequest,
  fetchtodoSuccess,
  fetchtodoFailure,
} from './actions'

export const fetchData = () => {
  return async (dispatch) => {
    dispatch(fetchtodoRequest())

    try {
      const res = await fetch('http://127.0.0.1:8000/api/todos', {
        headers: {
          // Replace with real credentials for a user that has an associated Profile
          Authorization: `Basic ${btoa('ionut:ionut')}`,
        },
      })
      console.log("Fetching data...");
      const data = await res.json()
      dispatch(fetchtodoSuccess(data))
    } catch (err) {
      dispatch(fetchtodoFailure(err.message))
    }
  }
}
