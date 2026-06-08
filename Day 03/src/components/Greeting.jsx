function Greeting ({ isLoggedIn }){
    if (isLoggedIn) {
        return <p>Hello, users!</p>
    }
    return <p>Please log in.</p>
}

export default Greeting