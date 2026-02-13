import { useContext, useRef, useState } from "react";
import Post from "./Post";
import css from "./post.module.css";
import { PostList as PostListData } from "../store/post-list-store";
import WelcomeMessege from "./WelcomeMessege";

const PostList = () => {
  const { postList, addInitialPost } = useContext(PostListData);
  //console.log(postList);
  const handleGetPostsClick = () => {
    fetch("https://dummyjson.com/posts")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        // addInitialPost(data.posts);
      });
  };
  return (
    <>
      {postList.length === 0 && (
        <WelcomeMessege onGetPostsClick={handleGetPostsClick} />
      )}
      {postList.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </>
  );
};
export default PostList;
