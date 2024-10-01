// import Strings from '../../constants/Strings';
import ReduxValues from '../ReduxValues';

const initialState = {
    DomainData : [],
}

const RestApiReducer = (oldstate = initialState , actions) =>{
    switch (actions.type) {
        case ReduxValues.RestApiActions.SET_ALL_DOMAINS:
            return{
                ...oldstate,
                DomainData:actions.payload,
            }
        // case ReduxValues.RestApiActions.SET_EMAIL:
        //     return{
        //         ...oldstate,
        //         emailId:actions.payload,
        //     }
            default: return oldstate
    }
}

export default RestApiReducer;