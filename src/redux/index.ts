import {configureStore} from '@reduxjs/toolkit'
import config from './reducers/Config/reducer'
import diagram from './reducers/Graf/reducer'

const store = configureStore({
  reducer: {
    config,
    diagram
  },

})

export default store

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch


