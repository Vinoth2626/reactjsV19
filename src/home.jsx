import { Link , useNavigate} from "react-router-dom";
import { useEffect, useState, createContext} from 'react';
import Login from "./login";
import Counter from "./counter"; 
export const dataContext = createContext();


function Home() {
const navigate = useNavigate();


    const [posts, setPosts] = useState(null);
    const data='dataData'

    useEffect(() => {
        const controller = new AbortController();
        const signal = controller.signal;

        fetch("http://localhost:3000/post", { signal })
            .then((res) => res.json())
            .then((data) => setPosts(data))
            .catch(err => {
                console.log(err)
            })

        // cleanup function
        return () => {
            console.log('unmounted');
            controller.abort();
        }
    }, []);


    return (
        <div className="container">
            {/* <Link to='/login'>  Login</Link> */}

<dataContext.Provider value={data}>
    {/* <Login /> */}
     </dataContext.Provider>

            

            <div className="row justfy-content-conter m-3">
                {posts && posts.map(post => {
                    return (
                        <div key={post.id} className="card m-3" style={{ width: '18rem' }} onClick={()=>{navigate('/Post/'+post.id)}}>
                            <div className="card-body">
                                <h5 className="card-title">{post.title}</h5>
                               
                            </div>
                        </div>)
                })}

            </div>
        </div>
    );
}
export default Home;