
import { useEffect, useState } from "react";
interface User {
    id: number;
    name: string;
    email: string;
}
export default function StateTest() {
  const [point, setPoint] = useState(0);
  const [users, setUser] = useState<User[]>([])
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchUsers = async () => {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users")
        if(!res.ok){
            throw new Error("Failed to fetch")
        }
        const data:User[] = await res.json()
        setUser(data)
    } catch (error) {
        console.log(error)
    }finally {
        setLoading(false)
    }
  }
  fetchUsers()
  }, []);

  const clickHandel = () => {
    setPoint((prev) => {
      return prev + 1;
    });
  };
  const clickHandelReduce = () => {
    if (point === 0) {
      return;
    }
    setPoint(point - 1);
  };
  let varPoint = 1;
  const increaseVarPoint = () => {
    varPoint += 1;
    console.log(varPoint)
  }
  if(loading){
    return <p>Loading...</p>
  }

  if(error){
    return <p>Error: {error}</p>
  }
  
  return (
    <div>
        {users.map(user => <li key={user.id}>{user.email}</li>)}
      <h2>Point = {point}</h2>
      <p>{varPoint}</p>
      <button onClick={increaseVarPoint}>increase</button>
      <button
        onClick={clickHandel}
        className="py-2 cursor-pointer 
        pl-5 pr-5 bg-black text-white 
        text-sm rounded-md"
      >
        Add +
      </button>
      <button
        onClick={clickHandelReduce}
        className="py-2 cursor-pointer 
        pl-5 pr-5 bg-red-500 text-white 
        text-sm rounded-md"
      >
        Reduce -{" "}
      </button>
    </div>
  );
}