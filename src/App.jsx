import { useReducer, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import moment from "moment";
import "./App.css";
const ACTIONS = {
  INCREMENT: "increment",
  DECREMENT: "decrement",
  HANDLE_SLIDER_INPUT: "handle_slider",
  RESET: "reset",
};
const today = moment();
const initialState = {
  date: today,
  count: 0,
  value: 1,
};

const reducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.INCREMENT:
      return {
        ...state,
        date: state.date.clone().add(state.value, "days"),
        count: state.count + parseInt(state.value),
      };
    case ACTIONS.DECREMENT:
      return {
        ...state,
        date: state.date.clone().subtract(state.value, "days"),
        count: state.count - parseInt(state.value),
      };
    case ACTIONS.HANDLE_SLIDER_INPUT:
      return {
        ...state,
        [action.fieldName]: action.payload,
      };
    case ACTIONS.RESET:
      return initialState;
    default:
      return state;
  }
};

function App() {
  // const [count, setCount] = useState(0);
  // const [value, setValue] = useState(1);

  const [state, dispatch] = useReducer(reducer, initialState);
  const resetComponent = () => {
    dispatch({ type: ACTIONS.RESET });
  };
  const handleChange = (e) => {
    // Dispatch an action object with a type and necessary data (payload)
    dispatch({
      type: ACTIONS.HANDLE_SLIDER_INPUT,
      fieldName: e.target.name, // Use the input's 'name' attribute
      payload: e.target.value,
    });
  };
  return (
    <>
      <div className="flex flex-col items-center gap-4 justify-center min-h-screen bg-gray-100">
        <h3 className="text-[32px] font-bold mb-8 text-blue-600">
          Date {state.date.format("MMM Do YYYY")}
        </h3>
        <p>Current Selected Value: {state.value}</p>
        <input
          id="default-range"
          type="range"
          min={0}
          max={365}
          value={state.value}
          name="value"
          className="w-100 h-2 bg-blue-500 rounded-full appearance-none cursor-pointer"
          onChange={handleChange}
        />
        <div className="flex">
          <button
            className="bg-blue-500 text-white px-4 py-2"
            onClick={() => dispatch({ type: ACTIONS.DECREMENT })}
            // onClick={() => setCount((count) => count - value)}
          >
            -
          </button>
          <input
            type="text"
            className="border border-gray-300 rounded py-2 w-20 text-center"
            value={state.count}
          />
          <button
            className="bg-blue-500 text-white px-4 py-2"
            onClick={() => dispatch({ type: ACTIONS.INCREMENT })}
            // onClick={() => setCount((count) => count + value)}
          >
            +
          </button>
        </div>
        <button
          class="text-white bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:bg-gradient-to-l focus:ring-4 focus:outline-none focus:ring-pink-300 font-medium rounded-lg px-5 py-2.5"
          onClick={resetComponent}
        >
          Reset
        </button>
      </div>
    </>
  );
}

export default App;
