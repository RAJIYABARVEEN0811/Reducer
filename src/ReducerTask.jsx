import { useReducer, useRef, useEffect } from "react";
function reducer(state, action) {
    switch (action.type) {
       case "INCREMENT":
            return state + 1;

        case "DECREMENT":
            return state - 1;

        case "RESET":
            return 0;

        default:
            return state;
    }
}
function ReducerTask() {
    const initialValue =
        Number(localStorage.getItem("count")) || 0;
    const [count, dispatch] =
        useReducer(reducer, initialValue);
    const inputRef = useRef();
    useEffect(() => {

        localStorage.setItem(
            "count",
            count
        );

    }, [count]);
    function focusInput() {

        inputRef.current.focus();

    }
  return (

        <div style={{ padding: "30px" }}>

            <h1>Counter : {count}</h1>

            <button
                onClick={() =>
                    dispatch({
                        type: "INCREMENT"
                    })
                }
            >
                +
            </button>

            <button
                onClick={() =>
                    dispatch({
                        type: "DECREMENT"
                    })
                }
            >
                -
            </button>

            <button
                onClick={() =>
                    dispatch({
                        type: "RESET"
                    })
                }
            >
                Reset
            </button>

            <hr />

            <input
                ref={inputRef}
                placeholder="Enter text"
            />

            <button
                onClick={focusInput}
            >
                Focus
            </button>

        </div>

    );

}

export default ReducerTask;