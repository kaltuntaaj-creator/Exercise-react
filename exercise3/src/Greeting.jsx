const Greeting = (props) => {

    return (
        <div>
            <h1>Hello, {props.CurrentUser}</h1>
            <p>Role: {props.Role}</p>
            <span>Age: {props.age}</span>
           
        </div>
    );

}
      
export default Greeting;