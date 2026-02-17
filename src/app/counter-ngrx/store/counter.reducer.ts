import { createReducer } from "@ngrx/store";
import { on } from "@ngrx/store";
import { increment, decrement, reset } from "./counter.action";
import { initialCounterState } from "./counter.state";


export const counterReducer = createReducer(
  initialCounterState,
  on(increment, (state) => ({ ...state, count: state.count + 1 })),
  on(decrement, (state) => ({ ...state, count: state.count - 1 })),
  on(reset, (state) => ({ ...state, count: 0 }))
);