import Greeting from "./Greeting";  


function App (){
  const CurrentUser = "caasha";
  const Role = "admin";
  const age = 48;

  return(
    <>
      <Greeting
        CurrentUser={CurrentUser}
        Role={Role}
        age={age}
      />
      
      <Greeting
        CurrentUser="AYMAN"
        Role="nurse"
        age={20}
      />
      <Greeting
        CurrentUser="Sofia"
        Role="student"
        age={20}
        />
    </>
  )
}
export default App;