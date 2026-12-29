
import { createContext, useEffect, useReducer } from "react";
import { appReducer, initialState } from "../reducer/appReducer";

export const AppContext = createContext();

function getInitialState() {
  try {
    const savedData = localStorage.getItem("swiftship-data");

    if (savedData) {
      const parsedData = JSON.parse(savedData);

      return {
        ...initialState,
        ...parsedData,
        shipments: parsedData.shipments || []
      };
    }
  } catch (error) {
    console.error("Error loading saved data:", error);
  }

  return initialState;
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, undefined, getInitialState);

  useEffect(() => {
    localStorage.setItem("swiftship-data", JSON.stringify(state));
  }, [state]);

  const register = (name, email, password) => {
    const existingUser = state.users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase()
    );

    if (existingUser) {
      return { success: false, message: "Email already registered." };
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      role: "customer"
    };

    dispatch({ type: "REGISTER", payload: newUser });

    return { success: true };
  };

  const login = (email, password) => {
    const user = state.users.find(
      (user) =>
        user.email.toLowerCase() === email.toLowerCase() &&
        user.password === password
    );

    if (!user) {
      return { success: false, message: "Invalid email or password." };
    }

    dispatch({ type: "LOGIN", payload: user });

    return { success: true, user };
  };

  const logout = () => {
    dispatch({ type: "LOGOUT" });
  };

  const addShipment = (shipment) => {
    dispatch({
      type: "ADD_SHIPMENT",
      payload: shipment
    });
  };
  const updateShipment = (shipment) => {
  dispatch({
    type: "UPDATE_SHIPMENT",
    payload: shipment
  });
};

  return (
    <AppContext.Provider
      value={{
        state,
        currentUser: state.currentUser,
        users: state.users,
        shipments: state.shipments,
        register,
        login,
        logout,
        addShipment,
        updateShipment
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
