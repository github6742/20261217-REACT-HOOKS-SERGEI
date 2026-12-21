import { useReducer } from "react";
import useForm from "../hooks/useForm";

const initialState = [
  {
    id: new Date().getTime(),
    tarea: "Explicar Reducers",
    finalizada: false,
  },
];

const nuevaTarea = {
  id: new Date().getTime(),
  tarea: "Explicar useReducer",
  finalizada: false,
};

// const agregarTarea = {
//   type: "[TAREAS] Agregar Tarea",
//   payload: nuevaTarea,
// };

const editarTarea = {
  type: "[TAREAS] Editar Tarea",
  payload: nuevaTarea,
};

const eliminarTarea = {
  type: "[TAREAS] Eliminar Tarea",
};

const borrarTarea = {
  type: "[TAREAS] Borrar Tarea",
};

const tareaReducer = (state = initialState, action = {}) => {
  switch (action.type) {
    case "[TAREAS] Agregar Tarea":
      console.log("[TAREAS] Agregar Tarea");
      return [...state, action.payload];
    case "[TAREAS] Finalizar Tarea":
      console.log("[TAREAS] Finalizar Tarea");
      return state.map((tarea) => {
        if (tarea.id === action.payload) {
          return { ...tarea, finalizada: !tarea.finalizada };
        } else {
          return tarea;
        }
      });
    //return [...state, action.payload];
    case "[TAREAS] Eliminar Tarea":
      return state.filter((tarea) => tarea.id !== action.payload);
    //console.log("[TAREAS] Eliminar Tarea");
    //return [...state, action.payload];
    case "[TAREAS] Borrar Tarea":
      //console.log("[TAREAS] Borrar Tarea");
      return [];
    default:
      console.log("default");
      return state;
  }
  if (action.type === "[TAREAS] Agregar Tarea") {
    return [...state, action.payload];
  }

  return state;
};

//console.log(tareaReducer(initialState, agregarTarea));

export const ListaTareas = () => {
  //   const agregarTareaForm = (evento) => {
  //     evento.preventDefault();
  //   };

  const [tareasState, dispatch] = useReducer(tareaReducer, initialState);

  const { tarea, formState, onInputChange } = useForm({ tarea: "" });

  const agregarTarea = (event) => {
    event.preventDefault();
    if (formState.tarea == "") return;

    const tarea = {
      id: new Date().getTime(),
      tarea: formState.tarea,
      finalizada: false,
    };
    const action = {
      type: "[TAREAS] Agregar Tarea",
      payload: tarea,
    };
    dispatch(action);
  };

  const finalizarTarea = ({ id }) => {
    const action = {
      type: "[TAREAS] Finalizar Tarea",
      payload: id,
    };
    dispatch(action);
  };

  const eliminarTarea = ({ id }) => {
    const action = {
      type: "[TAREAS] Eliminar Tarea",
      payload: id,
    };
    dispatch(action);
  };

  const reset = () => {
    const action = {
      type: "[TAREAS] Borrar Tarea",
      payload: "",
    };
    dispatch(action);
  };

  return (
    <>
      <form onSubmit={agregarTarea}>
        <div className="form-group">
          <input
            type="text"
            className="form-control"
            id="tarea"
            name="tarea"
            placeholder="Ingrese tarea"
            value={tarea}
            onChange={onInputChange}
          />
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
          <button type="button" className="btn btn-danger" onClick={reset}>
            Reset
          </button>
        </div>
      </form>

      <hr />
      <ul className="list-group">
        {tareasState.map((item) => {
          return (
            <li
              key={item.id}
              className="list-group-item d-flex justify-content-between"
            >
              <span>{item.tarea}</span>
              <div>
                <input
                  type="checkbox"
                  value={item.finalizada}
                  onChange={() => finalizarTarea(item)}
                />
                <button
                  className="btn btn-danger"
                  onClick={() => eliminarTarea(item)}
                >
                  Borrar
                </button>
              </div>
              {/* {item.finaliza ? "✅" : "❌"} */}
            </li>
          );
        })}
      </ul>
    </>
  );
};
