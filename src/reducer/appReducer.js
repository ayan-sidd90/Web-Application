
export const initialState = {
  users: [
    {
      id: 1,
      name: "SwiftShip Admin",
      email: "admin@swiftship.com",
      password: "admin123",
      role: "admin"
    }
  ],
  currentUser: null,
  shipments: []
};

export function appReducer(state, action) {
  switch (action.type) {
    case "REGISTER":
      return {
        ...state,
        users: [...state.users, action.payload],
        currentUser: action.payload
      };

    case "LOGIN":
      return {
        ...state,
        currentUser: action.payload
      };

    case "LOGOUT":
      return {
        ...state,
        currentUser: null
      };

    case "ADD_SHIPMENT":
      return {
        ...state,
        shipments: [...state.shipments, action.payload]
      };

    
case "UPDATE_SHIPMENT":
  return {
    ...state,
    shipments: state.shipments.map((shipment) =>
      shipment.id === action.payload.id
        ? {
            ...shipment,
            ...action.payload,
            statusHistory: [
              ...(shipment.statusHistory || [
                {
                  status: shipment.status,
                  date: shipment.date
                }
              ]),
              {
                status: action.payload.status,
                date: new Date().toLocaleString()
              }
            ]
          }
        : shipment
    )
  };


    default:
      return state;
  }
}
