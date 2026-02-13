import { useContext, useEffect } from "react";
import { useState } from "react";
import Post from "./Post";
import css from "./post.module.css";
import { PostList as PostListData } from "../store/post-list-store";
import WelcomeMessege from "./WelcomeMessege";
import Loading from "./Loading";

const PostList = () => {
  const { postList, addInitialPost } = useContext(PostListData);
  //  const [dataFetched, setDataFetched] = useState(false);
  // //console.log(postList);
  // if (dataFetched === false){
  //   fetch("https://dummyjson.com/posts")
  //     .then((res) => res.json())
  //     .then((data) => {
  //       // console.log(data);
  //        addInitialPost(data.posts);
  //     });
  //   setDataFetched(true);
  // }

  const [fetching, setFetching] = useState(false);


  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    setFetching(true);
    //console.log("fetch started");
    fetch("https://dummyjson.com/posts", { signal: signal } )
      .then((res) => res.json())
      .then((data) => {
        // console.log(data);
         addInitialPost(data.posts);
          setFetching(false); 
          // console.log("fetch returned");
      });
      //console.log("fetch ended");

      //when component is dying  return function is called
      return () => {
        console.log("cleanup function");
        controller.abort();
      };
  }, []);
  

  return (
    <>
    {fetching && <Loading/>}
      {!fetching && postList.length === 0 && <WelcomeMessege/>}
      {!fetching && postList.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </>
  );
};
export default PostList;
