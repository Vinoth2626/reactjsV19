import { useParams } from "react-router-dom";
import {useState} from 'react';

function Post(){
    const {id} = useParams();
    const [post, setPost] = useState(null);

     fetch(`http://localhost:3000/post/${id}`)
            .then((res) => res.json())
            .then((data) => setPost(data))
            .catch(err => {
                console.log(err)
            })

    return (
        <div>
           {post && <div className='container'>
            post: {id}
            <h2>{post.title}</h2>
            <h4>{post.count}</h4>
            </div>}
        </div>
    )
}
export default Post;