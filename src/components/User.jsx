
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const User = () => {

    const [user, setUser] = useState({})

    const params = useParams();

    console.log(params);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/users/${params?.id}`)
            .then(response => response.json())
            .then(json => setUser(json))
    }, [])

    return (<>
        <h2>User Info</h2>
        <div>{user?.name}</div>
        <div>{user?.username}</div>
        <div>{user?.email}</div>
        <div>{user?.phone}</div>
    </>)
}

export default User;