export const reducer=(state,acton)=>{
    switch(acton.type){
        case "Login":
            return{
                ...state,
                isLoggedIn:action.payload
            }
        default:
            return state
    }

}