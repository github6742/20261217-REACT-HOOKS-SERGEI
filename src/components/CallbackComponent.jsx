import { Incrementar } from "./Incrementar";
import { useCallback, useState } from "react";

const CallbackComponent = () => {
  const [counter, setCounter] = useState(0);

  //   const incrementarPadre = (val) => {
  //     setCounter(counter + val);

  //   };
  const incrementarPadre = useCallback((val) => {
    setCounter((contador) => contador + val);
  }, []);
  return (
    <>
      <h1>Contador: {counter}</h1>
      <Incrementar incrementar={incrementarPadre}></Incrementar>
    </>
  );
};

export default CallbackComponent;
