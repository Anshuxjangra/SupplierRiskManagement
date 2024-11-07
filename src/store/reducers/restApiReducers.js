import ReduxValues from "../ReduxValues";

const initialState = {
  DomainData: [],
  iot: [],
  mes: [],
  wms: [],
  ems: [],
  rpa: [],
  aps: [],
};

const RestApiReducer = (oldstate = initialState, actions) => {
  switch (actions.type) {
    case ReduxValues.RestApiActions.SET_ALL_DOMAINS:
      return {
        ...oldstate,
        DomainData: actions.payload,
      };

    case ReduxValues.RestApiActions.SET_IOT:
      return {
        ...oldstate,
        iot: actions.payload,
      };

    case ReduxValues.RestApiActions.SET_MES:
      return {
        ...oldstate,
        mes: actions.payload,
      };

    case ReduxValues.RestApiActions.SET_WMS:
      return {
        ...oldstate,
        wms: actions.payload,
      };

    case ReduxValues.RestApiActions.SET_EMS:
      return {
        ...oldstate,
        ems: actions.payload,
      };

    case ReduxValues.RestApiActions.SET_RPA:
      return {
        ...oldstate,
        rpa: actions.payload,
      };

    case ReduxValues.RestApiActions.SET_APS:
      return {
        ...oldstate,
        aps: actions.payload,
      };

    default:
      return oldstate;
  }
};

export default RestApiReducer;
