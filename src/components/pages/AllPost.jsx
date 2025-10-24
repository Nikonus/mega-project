import React, {useState, useEffect} from 'react'
import appwriteService from "../../appwrite/config";
import { Container, Postcard } from '../indecs'
function AllPost() {
    const [post , setpost] = useState([])
    useEffect(()=>{},[])
    appwriteService.getPosts([]).then((posts)=>{
        if(posts){
            setpost(posts.documents)
        }
    })
  return (
    <div className='w-full py-8'>
        <Container>
          <div className="flex flex-wrap">
            {posts.map(()=>(
                <div key={post.$id} className='p-2 w-1'>
                    <Postcard post={post}
                    />
                </div>

            ))}
          </div>
        </Container>
    </div>
  )
}

export default AllPost