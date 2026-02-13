import { createContext, useReducer } from "react";

export const PostList = createContext({
  postList: [],
  addPost: () => {},
  addInitialPost: () => {},
  deletePost: () => {},
});

const postListReducer = (crrrentPostList, action) => {
  let newPostList = crrrentPostList;
  if (action.type === "DELETE_POST") {
    newPostList = crrrentPostList.filter(
      (post) => post.id !== action.payload.postId
    );
  } else if (action.type === "ADD_POST") {
    newPostList = [action.payload, ...crrrentPostList];
  }else if (action.type === "ADD_INITIAL_POST") {
    newPostList = [...action.payload.posts];
  }
  return newPostList;
};


const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(
    postListReducer,
    []
  );
  const addPost = (userId, postTitle, postBody, reations, tags) => {
    //console.log(`${userId},${postTitle}, ${postBody},${reations},${tags}`);
    dispatchPostList({
      type: "ADD_POST",
      payload: {
        id: Date.now(),
        title: postTitle,
        body: postBody,
        reations: reations,
        userId: userId,
        tags: tags,
      },
    });
  };
   const addInitialPost = (posts) => {
    //console.log(`${userId},${postTitle}, ${postBody},${reations},${tags}`);
    dispatchPostList({
      type: "ADD_INITIAL_POST",
      payload: {
        posts,
      },
    });
  };

  const deletePost = (postId) => {
    // postId comes from post.jsx by onclick
    dispatchPostList({
      type: "DELETE_POST",
      payload: {
        postId,
      },
    });
  };

  return (
    <PostList.Provider
      value={{
        postList: postList,
        addPost: addPost,
        deletePost: deletePost,
        addInitialPost: addInitialPost,
      }}
    >
      {children}
    </PostList.Provider>
  );
};

export default PostListProvider;
