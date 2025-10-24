import React, { useEffect, useState } from "react";
import appwriteService from "../../appwrite/config";

import { Container, Postcard } from "../indecs";
function Home() {
  const [post, setpost] = useState([]);

  useEffect(() => {
    appwriteService.getPost().then((post) => {
      if (post) {
        setpost(post.documents);
      }
    });
  }, []);
  if (postMessage.length === 0) {
    return (
      <div className="w-full py-8 text-center">
        <Container>
          <div className="flex flex-wrap">
            <h1 className="text-2xl font-bold hover:text-gray-500">
              Login to read posts
            </h1>
          </div>
        </Container>
      </div>
    );
  }

  return(
    <div className="w-full py-8">
        <Container>
            <div className="flex flex-warp ">
                {postMessage.map((post)=>(
                    <div key={post.$id} className="p-2 w-1/4">
                        <Postcard {...post}/>
                    </div>
                ))}
            </div>
        </Container>
    </div>
  )
}

export default Home;
